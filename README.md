<div align="center">

<a href="https://piratechain.com/">
  <img src="assets/img/og-default.png" alt="Pirate Chain (ARRR) - Money made private. Mandatory zk-SNARKs, Ironwood shielded pool, and dPoW 51% attack protection." width="820">
</a>

<h1>Pirate Chain (ARRR) Website</h1>

<p>
  <strong>Official static website for Pirate Chain (ARRR): privacy-by-default cryptocurrency with mandatory zk-SNARKs, the Ironwood shielded pool, Delayed Proof of Work (dPoW), Stashi Wallet, and vARRR.</strong>
</p>

<p>
  <a href="https://github.com/PirateNetwork/piratechain.com/actions/workflows/deploy-pages.yml">
    <img src="https://github.com/PirateNetwork/piratechain.com/actions/workflows/deploy-pages.yml/badge.svg" alt="Deploy to GitHub Pages">
  </a>
  <a href="https://github.com/PirateNetwork/piratechain.com/actions/workflows/sync-wallet-releases.yml">
    <img src="https://github.com/PirateNetwork/piratechain.com/actions/workflows/sync-wallet-releases.yml/badge.svg" alt="Sync Wallet Releases">
  </a>
  <a href="scripts/verify-site.mjs">
    <img src="https://img.shields.io/badge/integrity%20audit-100%25%20passing-2ea043?style=flat&labelColor=101111" alt="Site Integrity Audit 100% Passing">
  </a>
  <a href="#architecture--integrity-guarantees">
    <img src="https://img.shields.io/badge/runtime%20deps-0-2ea043?style=flat&labelColor=101111" alt="Zero Runtime Dependencies">
  </a>
  <a href="#architecture--integrity-guarantees">
    <img src="https://img.shields.io/badge/trackers%20%26%20cookies-none-2ea043?style=flat&labelColor=101111" alt="Zero Trackers and Cookies">
  </a>
  <a href="#architecture--integrity-guarantees">
    <img src="https://img.shields.io/badge/Tor%20Safest%20Mode-compatible-2ea043?style=flat&labelColor=101111" alt="Tor Safest Mode Compatible">
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/github/license/PirateNetwork/piratechain.com?style=flat&color=c4b27a&labelColor=101111" alt="MIT License">
  </a>
</p>

<p>
  <a href="https://piratechain.com/"><strong>Website</strong></a> ·
  <a href="https://piratenetwork.github.io/piratechain.com/">Preview</a> ·
  <a href="https://piratechain.com/wallets/">Wallets</a> ·
  <a href="https://piratechain.com/ironwood/">Ironwood</a> ·
  <a href="https://piratechain.com/varrr/">vARRR</a> ·
  <a href="https://piratechain.com/blog/">Blog</a> ·
  <a href="SECURITY.md">Security</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

</div>

---

## Pirate Chain Ecosystem Highlights

<table>
  <tr>
    <td align="center" width="20%">
      <a href="https://piratechain.com/technology/">
        <img src="assets/img/pirate-p.svg" alt="Pirate Chain" width="48" height="48"><br>
        <strong>100% Shielded</strong>
      </a><br>
      <sub>Mandatory zk-SNARKs for every P2P transaction</sub>
    </td>
    <td align="center" width="20%">
      <a href="https://piratechain.com/wallets/">
        <img src="assets/img/stashi/stashi-gold-mark.svg" alt="Stashi Wallet" width="48" height="48"><br>
        <strong>Stashi Wallet</strong>
      </a><br>
      <sub>Supernova Sync, Tor/I2P routing &amp; atomic swaps</sub>
    </td>
    <td align="center" width="20%">
      <a href="https://piratechain.com/ironwood/">
        <img src="assets/img/pools/ironwood.svg" alt="Ironwood Shielded Pool" width="48" height="48"><br>
        <strong>Ironwood Pool</strong>
      </a><br>
      <sub>Unified <code>pirate1...</code> shielded addresses</sub>
    </td>
    <td align="center" width="20%">
      <a href="https://piratechain.com/mining/">
        <img src="assets/img/icons/dpow-gold.svg" alt="Delayed Proof of Work" width="48" height="48"><br>
        <strong>Equihash + dPoW</strong>
      </a><br>
      <sub>Litecoin notarization for 51% attack protection</sub>
    </td>
    <td align="center" width="20%">
      <a href="https://piratechain.com/varrr/">
        <img src="assets/img/explore/varrr-gold.svg" alt="vARRR PBaaS Chain" width="48" height="48"><br>
        <strong>vARRR PBaaS</strong>
      </a><br>
      <sub>1:1 ARRR-backed Layer-1 Verus chain</sub>
    </td>
  </tr>
</table>

---

## Architecture & Integrity Guarantees

This repository powers **piratechain.com** using pure static HTML5, modular CSS3, and progressive-enhancement Vanilla ES6+ with zero runtime npm packages and zero third-party requests.

| Pillar | Implementation |
| :--- | :--- |
| **Zero Trackers & CDNs** | Zero analytics, zero cookies, zero external font or script CDNs. `Inter` and `IBM Plex Mono` (`.woff2`) and all SVG/WebP assets are self-hosted. |
| **Tor Safest Mode Ready** | Navigation, wallet release matrices, FAQs, static blog pagination (`/blog/page/N/`), static topic hubs (`/blog/topics/<slug>/`), and YouTube preview cards work with JavaScript completely disabled. |
| **Automated Wallet Sync** | [`.github/workflows/sync-wallet-releases.yml`](.github/workflows/sync-wallet-releases.yml) runs on upstream `repository_dispatch` release events (and manual dispatch) from `PirateNetwork` wallet repos to update download links, SHA-256 checksums, GPG signatures, and JSON-LD metadata automatically. |
| **First-Party Blog Media** | 117 official posts (2018 through 2026) with Atom feed (`/blog/feed.xml`) and local JSON search index. Historical archive media is served from first-party [`PirateNetwork/piratechain-media`](https://github.com/PirateNetwork/piratechain-media) (`media.piratechain.com`), while 2026 covers live locally in `assets/img/blog/`. |
| **Automated CI Integrity Gate** | Every PR and deployment runs [`scripts/verify-site.mjs`](scripts/verify-site.mjs) to enforce zero external trackers, valid internal links & asset dimensions, valid JSON-LD schemas, official donation address and Ironwood viewing key guards, and release manifest checks. |

### Automated Build, Verification & Release Pipeline

```mermaid
flowchart LR
  A["Upstream Releases<br/>pirate · Stashi-Wallet · lite-recovery"] --> B["Sync Wallet Releases<br/>(repository_dispatch)"]
  C["Blog Posts & Site Edits<br/>content/blog/*.md & HTML"] --> D["build-blog.mjs"]
  B --> E["verify-site.mjs<br/>Zero-Tracker · Links · Keys · Schema"]
  D --> E
  E --> F["stage-site.mjs<br/>Content-Hash ?v= Cache Busting"]
  F --> G["GitHub Pages<br/>piratechain.com"]
```

---

## Tech Stack

- **Markup:** Semantic static HTML5 across folder-based routes (`/wallets/`, `/technology/`, `/exchanges/`, `/mining/`, `/ironwood/`, `/varrr/`, `/ecosystem/`, `/blog/`, `/donate/`, `/about/`, `/faq/`, `/contact/`, `/brand/`, `/privacy/`, `/terms/`, `/comparisons/pirate-chain-vs-monero/`, `/comparisons/pirate-chain-vs-zcash/`)
- **Styling:** Modular vanilla CSS (`assets/css/tokens.css`, `base.css`, `layout.css`, `components.css`, `blog.css`) with self-hosted `.woff2` typography
- **Client Scripts:** Progressive-enhancement Vanilla ES6+ (`assets/js/main.js`, `wallets.js`, `calculator.js`, `blog.js`)
- **Automation:** Zero-dependency Node.js 22+ build, sync, staging, and verification scripts in `scripts/`

## Folder Structure

```text
.
├── .github/                 # CI/CD workflows, PR template, and blog issue forms
├── .well-known/             # RFC 9116 security.txt policy
├── assets/                  # Self-hosted fonts, brand SVGs, OG image, CSS, and vanilla JS
├── blog/                    # Generated static blog archive, topic hubs, Atom feed & search index
├── content/blog/            # Editable Markdown (.md) and sanitized HTML blog source files
├── data/                    # Synced wallet release metadata & blog media dimension manifest
├── scripts/                 # Zero-dependency Node.js 22+ build, sync, stage, and audit scripts
├── wallets/ ... varrr/      # Canonical static route directories
├── index.html               # Homepage
├── 404.html                 # Custom error page
├── robots.txt               # Crawler directives
├── llms.txt                 # Machine-readable protocol & site summary
├── sitemap.xml              # Core pages XML sitemap
├── sitemap-blog.xml         # Generated blog XML sitemap
├── CONTRIBUTING.md          # Contribution & blog submission guidelines
├── SECURITY.md              # Vulnerability disclosure & integrity policy
└── LICENSE                  # MIT License
```

---

## Writing & Publishing Blog Posts

No CMS, database, or third-party editor is required. Posts live in `content/blog/` as standard Markdown (`.md`) or sanitized `.html` files with JSON frontmatter.

1. **In Browser via GitHub (Community & Maintainers):**
   - Open [`/blog/contributing/`](https://piratechain.com/blog/contributing/) and click **Create New Post on GitHub**.
   - Rename the dated `.md` file, write in standard Markdown, and open a Pull Request.
   - GitHub Actions runs `node scripts/build-blog.mjs` and `node scripts/verify-site.mjs` on every PR and deploys to GitHub Pages on merge to `main`.
2. **No-Code Draft Submission:**
   - Use the [Submit a New Blog Post Draft](https://github.com/PirateNetwork/piratechain.com/issues/new?template=blog-submission.yml) form or the [Suggest a Blog Correction](https://github.com/PirateNetwork/piratechain.com/issues/new?template=blog-correction.yml) form.
3. **Local Maintainer CLI Workflow:**
   ```sh
   node scripts/new-post.mjs "Article Title" --author "KOSIUS" --topics "Monthly Updates,Wallets"
   node scripts/build-blog.mjs && node scripts/verify-site.mjs
   ```

---

## Local Setup, Preview & Verification

Requires only **Node.js 22+** and **Python 3** (for local static HTTP preview). No `npm install` or bundler is needed.

| Task | Command |
| :--- | :--- |
| Preview locally at root URL (`http://127.0.0.1:8080/`) | `python3 -m http.server 8080` |
| Rebuild blog pages, Atom feed, search index, homepage strip & `sitemap-blog.xml` | `node scripts/build-blog.mjs` |
| Sync latest upstream wallet releases from `PirateNetwork/*` | `node scripts/sync-releases.mjs` |
| Run full quality, SEO, schema, link, key & zero-tracker verification suite | `node scripts/verify-site.mjs` |
| Stage clean cache-busted production artifact into `_site/` | `node scripts/stage-site.mjs` |

### Environment Variables

| Variable | Required | Description |
| :--- | :--- | :--- |
| `GITHUB_TOKEN` | Optional locally *(auto in Actions)* | Raises GitHub Releases API rate limit for `scripts/sync-releases.mjs` |
| `BLOG_REPO` | Optional *(defaults to `PirateNetwork/piratechain.com`)* | Target repository for blog edit, correction, and submission links |
| `MEDIA_BASE_URL` | Optional *(defaults to `https://media.piratechain.com`)* | Origin for first-party archived blog media and cached YouTube thumbnails |
| `PAGES_BASE_PATH` / `PAGES_BASE_URL` | Optional *(auto in Actions)* | Rewrites root-relative paths and preview social URLs inside `_site/` for subpath previews when no `CNAME` file is present |

---

## Security & Contributing

- **Security:** Report security issues privately following [SECURITY.md](SECURITY.md) or [`.well-known/security.txt`](.well-known/security.txt). Never post seed phrases or spending keys in issues or pull requests.
- **Contributing:** See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on submitting pull requests, website fixes, and blog posts.

## License

Released under the [MIT License](LICENSE). Third-party font and brand icon attribution notices are included in [`assets/fonts/`](assets/fonts/) and [`assets/img/icons/FONT-AWESOME-LICENSE.txt`](assets/img/icons/FONT-AWESOME-LICENSE.txt).
