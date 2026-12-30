# AlienWeb Agency — Landing Page

Single-page marketing site for the AlienWeb website-agency business, hosted on
GitHub Pages at [agency.alienweb.in](https://agency.alienweb.in).

## Structure

- `index.html` — the India page (₹ prices, WhatsApp-first); `international/index.html` — the international page (USD prices, email + WhatsApp). No build step.
- `guwahati/index.html` — business setup in Guwahati (registrations, Google, website, marketplaces) with launch-offer prices valid till 31 March 2027 and the later price shown under each
- `assets/site.css`, `assets/site.js` — styles and script shared by both pages (bump the `?v=` in all three pages after editing)
- `assets/` — logo, icons, share image (`og.jpg`) and portfolio screenshots in `assets/work/` (`<site>-desk.webp` 1200×750, `<site>-mob.webp` 360×740)
- `404.html`, `robots.txt`, `sitemap.xml` (with hreflang), `llms.txt`, IndexNow key file
- `CNAME` — GitHub Pages custom domain config (`agency.alienweb.in`)

## Editing

Edit `index.html` directly, commit, and push to `main` — GitHub Pages redeploys
automatically. To add a project, copy one `<article class="proj">` block in the
Work section and add its two screenshots to `assets/work/`. Prices appear in each page's
Pricing and Care plans sections, the contact form's "What do you need?" list,
the ProfessionalService schema in the head and the FAQ schema at the bottom:
change them together.

## DNS

`agency.alienweb.in` is a Cloudflare CNAME record pointing to
`sayedaminul01.github.io`, proxied through Cloudflare (same pattern as the
other `*.alienweb.in` subdomains). SSL is handled automatically by Cloudflare's
zone-wide Universal SSL certificate.

## Two audiences

The India page (`/`) and the international page (`/international/`) link to each other with a switch in the header and `hreflang` tags. A small banner suggests the other version based on the visitor's time zone (Asia/Kolkata or not); there is no automatic redirect.
