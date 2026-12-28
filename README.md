# AlienWeb Agency — Landing Page

Single-page marketing site for the AlienWeb website-agency business, hosted on
GitHub Pages at [agency.alienweb.in](https://agency.alienweb.in).

## Structure

- `index.html` — the entire landing page (self-contained, no build step)
- `assets/` — logo, icons, share image (`og.jpg`) and portfolio screenshots in `assets/work/` (`<site>-desk.webp` 1200×750, `<site>-mob.webp` 360×740)
- `404.html`, `robots.txt`, `sitemap.xml`
- `CNAME` — GitHub Pages custom domain config (`agency.alienweb.in`)

## Editing

Edit `index.html` directly, commit, and push to `main` — GitHub Pages redeploys
automatically. To add a project, copy one `<article class="proj">` block in the
Work section and add its two screenshots to `assets/work/`. Prices appear in the
Pricing and Care plans sections, the contact form's "What do you need?" list,
the ProfessionalService schema in the head and the FAQ schema at the bottom:
change them together.

## DNS

`agency.alienweb.in` is a Cloudflare CNAME record pointing to
`sayedaminul01.github.io`, proxied through Cloudflare (same pattern as the
other `*.alienweb.in` subdomains). SSL is handled automatically by Cloudflare's
zone-wide Universal SSL certificate.
