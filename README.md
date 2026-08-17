# AlienWeb Agency — Landing Page

Single-page marketing site for the AlienWeb website-agency business, hosted on
GitHub Pages at [agency.alienweb.in](https://agency.alienweb.in).

## Structure

- `index.html` — the entire landing page (self-contained, no build step)
- `CNAME` — GitHub Pages custom domain config (`agency.alienweb.in`)

## Editing

Edit `index.html` directly, commit, and push to `main` — GitHub Pages redeploys
automatically. See the comments near the top of the file for what to swap in
(WhatsApp number, real screenshots for the `.frame-body` placeholders, etc).

## DNS

`agency.alienweb.in` is a Cloudflare CNAME record pointing to
`sayedaminul01.github.io`, proxied through Cloudflare (same pattern as the
other `*.alienweb.in` subdomains). SSL is handled automatically by Cloudflare's
zone-wide Universal SSL certificate.
