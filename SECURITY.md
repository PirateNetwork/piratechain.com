# Security Policy

Security and privacy are foundational to Pirate Chain (ARRR). We appreciate responsible disclosure of any security issue affecting `piratechain.com`, its build scripts, its GitHub Actions workflows, or linked infrastructure.

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues or pull requests.**

Report security issues privately through either official channel:

- **GitHub Private Security Advisory (Protocol, Wallets & Infrastructure):**  
  https://github.com/PirateNetwork/pirate/security/advisories/new
- **Security Email:**  
  `security@piratechain.com`
- **RFC 9116 Policy File:**  
  [`.well-known/security.txt`](.well-known/security.txt) (`https://piratechain.com/.well-known/security.txt`)

Please include:
- A clear description of the vulnerability and affected file(s) or route(s)
- Step-by-step reproduction details or proof of concept
- Potential impact and any suggested remediation

## Scope & Integrity Guarantees

This repository enforces automated integrity checks in CI (`node scripts/verify-site.mjs`) on every pull request and deployment:

- **Zero third-party scripts, CDNs, analytics, or cookies** on any served page
- **Verified official donation addresses and Ironwood viewing keys** guarded against unintended edits
- **Automated upstream release sync** pulling binaries, SHA-256 checksums, and GPG signatures strictly from official `PirateNetwork/*` GitHub Releases
- **Sanitized blog generation** rejecting `<script>`, inline event handlers, and external hotlinked embeds

## User Safety Reminder

Never include seed phrases, spending keys, private wallet backups, or personally identifying data in issues, pull requests, or emails. Official Pirate Chain maintainers will never ask you for your seed phrase or private keys.
