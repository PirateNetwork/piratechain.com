# Contributing to PirateChain.com

Contributions to the official Pirate Chain (ARRR) website are welcome, including documentation improvements, typo fixes, accessibility enhancements, and official blog submissions.

## Core Design & Privacy Standards

Every pull request must uphold the site's privacy-first engineering rules:

1. **Zero external trackers or CDNs:** Do not introduce Google Fonts, analytics scripts, external icon CDNs, social embeds, cookies, or third-party stylesheets into served pages. All fonts and assets must be self-hosted.
2. **Tor Safest Mode compatibility:** Navigation, wallet release matrices, FAQs, static blog pagination, and topic filters must work cleanly with JavaScript disabled. Client scripts are strictly progressive enhancements.
3. **Zero runtime dependencies:** Build and verification scripts use Node.js 22+ built-in APIs only (no `node_modules` or external bundler required).
4. **Verified links & security attributes:** Every external `<a>` tag must include `target="_blank"` and `rel="noopener noreferrer"` (adding `nofollow` for third-party sites). Never link to unverified wallet binaries or unofficial mirrors.
5. **Accessibility & clean markup:** Every `<img>` requires explicit `alt`, `width`, and `height` attributes; preserve semantic headings and keyboard navigation.

## Ways to Contribute

### 1. Suggest a Blog Correction or Submit a Draft (No Code Required)
- Use the [Suggest a Blog Correction](https://github.com/PirateNetwork/piratechain.com/issues/new?template=blog-correction.yml) form to report typos or outdated links.
- Use the [Submit a New Blog Post Draft](https://github.com/PirateNetwork/piratechain.com/issues/new?template=blog-submission.yml) form to propose an article.

### 2. Submit a Blog Post via Pull Request
1. Scaffold a new Markdown post:
   ```sh
   node scripts/new-post.mjs "Article Title" --author "Your Name" --topics "Monthly Updates,Wallets"
   ```
2. Edit the generated file in `content/blog/YYYY-MM-DD-slug.md`.
3. Optionally place a WebP cover image (`<= 1280px` wide) at `assets/img/blog/<slug>/<slug>-cover.webp` and reference `"cover": "blog/<slug>/<slug>-cover.webp"` in frontmatter.
4. Rebuild and verify before opening a PR:
   ```sh
   node scripts/build-blog.mjs && node scripts/verify-site.mjs
   ```

### 3. Website Code & Documentation Improvements
1. Fork the repository and create a descriptive branch from `main`.
2. Preview locally with Python's built-in HTTP server:
   ```sh
   python3 -m http.server 8080
   ```
3. Run the automated verification suite and make sure every check passes 100%:
   ```sh
   node scripts/verify-site.mjs
   ```
4. Open a pull request against `main`. GitHub Actions will automatically rebuild the blog and run `node scripts/verify-site.mjs` on your PR.

## License

By contributing to this repository, you agree that your contributions will be licensed under the [MIT License](LICENSE).
