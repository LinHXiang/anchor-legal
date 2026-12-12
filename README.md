# Anchor · Heart's Compass — Legal & Support Site

Static English legal and support website for **Anchor · Heart's Compass** (iOS App).

## Live Routes

| Page | Relative Path | GitHub Pages URL |
| --- | --- | --- |
| Overview | `./` | `https://linhxiang.github.io/anchor-legal/` |
| Privacy Policy | `./privacy/` | `https://linhxiang.github.io/anchor-legal/privacy/` |
| Terms of Use | `./terms/` | `https://linhxiang.github.io/anchor-legal/terms/` |
| Support & FAQ | `./support/` | `https://linhxiang.github.io/anchor-legal/support/` |

## Design & Architecture

- **Zero external dependencies**: No third-party fonts, scripts, CDNs, or build steps.
- **Pure relative paths**: All stylesheets and navigation links use relative paths (`./styles.css`, `../styles.css`, `./privacy/`, `../terms/`, etc.) so the entire site is portable without modifying a single line of HTML or CSS.
- **Adaptive theme**: Automatically follows system Light (`Porcelain White`) and Dark (`Obsidian Halo`) appearance via `@media (prefers-color-scheme: dark)`.
- **Jekyll disabled**: Includes `.nojekyll` so GitHub Pages serves files verbatim.

## Migrating to a Custom Domain or Self-Hosted Server

### Option 1: GitHub Pages Custom Domain
1. Add a `CNAME` file at the repository root containing your domain (for example `legal.example.com`).
2. Configure a `CNAME` DNS record pointing to `linhxiang.github.io` and enable **Enforce HTTPS** in GitHub Pages settings.

### Option 2: Nginx / Caddy Self-Hosting
Copy the repository contents as-is into your static web root (e.g. `/var/www/anchor-legal`):

- **Caddy**:
  ```caddy
  legal.example.com {
      root * /var/www/anchor-legal
      file_server
  }
  ```
- **Nginx**:
  ```nginx
  server {
      listen 443 ssl http2;
      server_name legal.example.com;
      root /var/www/anchor-legal;
      index index.html;

      location / {
          try_files $uri $uri/ =404;
      }
  }
  ```

Because all links and asset references are relative, serving the site from `/` or any subpath (such as `/legal/`) works with zero changes.

## Contact

`lin7946dev@outlook.com` — © 2026 Anchor
