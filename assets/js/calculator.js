/**
 * Pirate Chain Equihash (200,9) Mining Profitability & Halving Calculator
 * One public explorer request after load. All calculator inputs stay local.
 */
(() => {
  'use strict';

  const form = document.getElementById('mining-calculator-form');
  if (!form) return;

  const BLOCKS_PER_DAY = 1440; // 60-second block target
  const HALVING_INTERVAL = 388885;

  const inputs = {
    miner: document.getElementById('calc-miner-hash'),
    network: document.getElementById('calc-network-hash'),
    reward: document.getElementById('calc-block-reward'),
    fee: document.getElementById('calc-pool-fee'),
    watts: document.getElementById('calc-power-watts'),
    kwhCost: document.getElementById('calc-kwh-cost'),
    price: document.getElementById('calc-arrr-price'),
  };

  const outputs = {
    dailyArrr: document.getElementById('out-daily-arrr'),
    monthlyArrr: document.getElementById('out-monthly-arrr'),
    yearlyArrr: document.getElementById('out-yearly-arrr'),
    dailyPower: document.getElementById('out-daily-power'),
    dailyNetUsd: document.getElementById('out-daily-net-usd'),
    sharePct: document.getElementById('out-network-share'),
    status: document.getElementById('calc-status'),
  };

  const fmtArrr = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });

  const fmtUsd = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  function num(el, fallback = 0) {
    if (!el) return fallback;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : fallback;
  }

  function calculate() {
    const miner = Math.max(0, num(inputs.miner, 0));
    const network = Math.max(0.001, num(inputs.network, 1));
    const reward = Math.max(0, num(inputs.reward, Number(inputs.reward.defaultValue)));
    const feePct = Math.min(99, Math.max(0, num(inputs.fee, 1)));
    const watts = Math.max(0, num(inputs.watts, 0));
    const kwhCost = Math.max(0, num(inputs.kwhCost, 0));
    const price = Math.max(0, num(inputs.price, 0));

    if (miner > network) {
      if (outputs.status) {
        outputs.status.textContent = 'Your hashrate cannot exceed total network hashrate.';
      }
      return;
    }

    const share = miner / network;
    const grossDailyArrr = share * BLOCKS_PER_DAY * reward;
    const netDailyArrr = grossDailyArrr * (1 - feePct / 100);
    const monthlyArrr = netDailyArrr * 30.4375;
    const yearlyArrr = netDailyArrr * 365.25;

    const dailyKwh = (watts / 1000) * 24;
    const dailyPowerUsd = dailyKwh * kwhCost;
    const dailyRevenueUsd = netDailyArrr * price;
    const dailyNetUsd = dailyRevenueUsd - dailyPowerUsd;

    if (outputs.dailyArrr) outputs.dailyArrr.textContent = `${fmtArrr.format(netDailyArrr)} ARRR`;
    if (outputs.monthlyArrr) outputs.monthlyArrr.textContent = `${fmtArrr.format(monthlyArrr)} ARRR`;
    if (outputs.yearlyArrr) outputs.yearlyArrr.textContent = `${fmtArrr.format(yearlyArrr)} ARRR`;
    if (outputs.sharePct) outputs.sharePct.textContent = `${(share * 100).toFixed(4)}%`;
    if (outputs.dailyPower) {
      outputs.dailyPower.textContent = `${fmtUsd.format(dailyPowerUsd)} (${dailyKwh.toFixed(1)} kWh)`;
    }
    if (outputs.dailyNetUsd) {
      outputs.dailyNetUsd.textContent =
        price > 0 ? `${fmtUsd.format(dailyNetUsd)} / day` : 'Enter ARRR price';
    }
    if (outputs.status) {
      outputs.status.textContent = `Estimate updated for ${miner} kSol/s at ${reward} ARRR per block after ${feePct}% pool fee.`;
    }
  }

  const presets = document.querySelectorAll('[data-reward-preset]');
  presets.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-reward-preset');
      if (val && inputs.reward) {
        inputs.reward.value = val;
        calculate();
      }
    });
  });

  form.addEventListener('input', calculate);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    calculate();
  });

  calculate();

  function startCountdown(eta) {
    const clock = document.getElementById('halving-countdown');
    function tick() {
      // Use the absolute ETA so background tabs and sleeping devices catch up.
      const seconds = Math.ceil(eta - Date.now() / 1000);
      if (seconds <= 0) {
        clock.textContent = 'Estimate reached';
        document.getElementById('next-halving').textContent = 'Reload to check whether the network has reached the halving block.';
        return;
      }
      const days = Math.floor(seconds / 86400);
      const hours = Math.floor(seconds / 3600) % 24;
      const minutes = Math.floor(seconds / 60) % 60;
      const pad = (n) => String(n).padStart(2, '0');
      clock.textContent = `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds % 60)}s`;
      setTimeout(tick, 1000);
    }
    tick();
  }

  // Each halving rounds down to whole units of 0.00000001 ARRR.
  function subsidy(halvings) {
    return Math.floor(256e8 / 2 ** halvings) / 1e8;
  }

  function updateSchedule(eras) {
    const table = document.getElementById('halving-schedule');
    const month = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

    // Fill any gaps beyond the static rows. The explorer numbers eras from zero.
    const last = Number(table.lastElementChild.dataset.era);
    for (let n = last + 1; n <= eras[2].era + 1; n++) {
      const row = table.lastElementChild.cloneNode(true);
      const start = (n - 1) * HALVING_INTERVAL;
      const reward = subsidy(n - 1);
      row.dataset.era = n;
      row.cells[0].textContent = `Era ${n}`;
      row.cells[1].textContent = `${start.toLocaleString('en-US')} - ${(start + HALVING_INTERVAL - 1).toLocaleString('en-US')}`;
      row.cells[2].textContent = 'Completed';
      row.cells[3].textContent = `${reward} ARRR`;
      row.cells[4].textContent = Math.round(HALVING_INTERVAL * reward).toLocaleString('en-US');
      const share = (100 * (1 - 2 ** -n)).toFixed(3);
      row.querySelector('.halving-bar-fill').style.width = `${share}%`;
      row.querySelector('.meta-updated').textContent = share === '100.000' ? '>99.999%' : `${share}%`;
      table.append(row);
    }

    presets.forEach((btn, i) => {
      const { era, reward, eta } = eras[i];
      const label = `Era ${era + 1}`;
      btn.dataset.rewardPreset = reward;
      btn.textContent = `${label} (${reward})`;

      const row = table.querySelector(`[data-era="${era + 1}"]`);
      row.classList.toggle('col-highlight', i === 0);
      row.cells[0].textContent = label + [' (Current)', ' (Next)', ''][i];
      const end = month.format(eras[i + 1].eta * 1000);
      row.cells[2].textContent = i === 0 ? `Est. end ${end}` : `Est. ${month.format(eta * 1000)} - ${end}`;
      row.cells[3].textContent = `${reward} ARRR`;
    });
  }

  async function refreshRewards() {
    const response = await fetch('https://explorer.piratechain.com/stats/stats.json', {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      priority: 'low',
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return;
    const { updated, height, reward, nextReward, nextHalvingHeight, nextHalvingEta, emission } = await response.json();
    // Check the snapshot before replacing any part of the static example.
    if (!Number.isSafeInteger(updated) || Math.abs(Date.now() / 1000 - updated) > 3600) return;
    if (!Number.isSafeInteger(height) || reward > Number(inputs.reward.defaultValue)) return;
    const current = Math.floor(height / HALVING_INTERVAL);
    const eras = emission.eras.slice(0, 4);
    if (eras.length !== 4) return;
    if (reward !== eras[0].reward || nextReward !== eras[1].reward ||
        nextHalvingHeight !== eras[1].height || nextHalvingEta !== eras[1].eta) return;
    for (const [i, entry] of eras.entries()) {
      if (entry.era !== current + i || entry.height !== entry.era * HALVING_INTERVAL) return;
      if (entry.reward !== subsidy(entry.era) || entry.reward <= 0) return;
      if (i > 0 && (!Number.isSafeInteger(entry.eta) || entry.eta <= updated || entry.eta > updated + 4 * 365 * 86400)) return;
    }

    const label = `Era ${current + 1}`;
    document.getElementById('mining-reward-badge').textContent = `Current · ${label}: ${reward} ARRR / Block`;
    document.getElementById('mining-era').textContent = label;
    document.getElementById('mining-reward').textContent = `${reward} ARRR`;
    // Updating defaultValue preserves a reward the visitor has already edited.
    inputs.reward.defaultValue = reward;
    calculate();
    updateSchedule(eras);
    const date = new Date(nextHalvingEta * 1000).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
    document.getElementById('next-halving').textContent =
      `At block ${nextHalvingHeight.toLocaleString('en-US')} (estimated ${date} UTC), the reward drops to ${nextReward} ARRR.`;
    startCountdown(nextHalvingEta);
  }

  window.addEventListener('load', () => {
    // Leave the static example in place on network errors and timeouts.
    setTimeout(() => refreshRewards().catch(() => {}), 0);
  }, { once: true });
})();
