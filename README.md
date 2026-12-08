# SB2refresh

Refreshed version of the SB2 Advisors website: a light visual update of the static copy of https://sb2consultants.com/ (the original WordPress 7.1 site with the Thesis theme). The unrefreshed copy lives in `mlopezCorstar/sb2advisors-site`.

Page text and images are the same as the original. The refresh lives in two files layered over the original theme:
- `assets/refresh.css`: fonts (Lora and Source Sans 3), spacing, buttons, card-style service highlights, sticky header, and a responsive mobile layout.
- `assets/refresh.js`: the tap-to-open menu on phones.

Each page links these files from its `<head>` and has a mobile viewport tag. Remove that block to go back to the original look.

Plain HTML/CSS/JS, no build step. All links are relative, so the site works from a GitHub Pages project URL or a custom domain.

## Deploy with GitHub Pages
1. Repo **Settings > Pages** > Source: *Deploy from a branch*, branch `main`, folder `/ (root)`. The site appears at `https://mlopezcorstar.github.io/SB2refresh/`.
2. For a custom domain (e.g. `sb2advisors.com`): enter it under **Settings > Pages > Custom domain** and tick **Enforce HTTPS**.
3. DNS at the registrar:
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` for `www` -> `mlopezcorstar.github.io`

A domain can point at only one GitHub Pages site, so choose either this repo or `sb2advisors-site` for it.

## Changes from the original
- **Name:** the firm now reads "SB2 Advisors" everywhere (page titles, text, logo). The logo keeps the original SB2 mark and tagline; only the word was redrawn, in the original font (Bahnschrift Light). Generic words like "outside consultants" and the "Certified Management Consultant" credential are unchanged.
- **Home slider:** `wp-content/thesis/boxes/business-slider/js/jquery.slitslider.js` is patched (search for "SB2 fix"). The original locked up halfway through a slide change when the browser was busy, so the dots stopped working. Now every slide change finishes, and a dot click during an animation jumps straight to the chosen slide.

## Known limits
- Email links and the Mailchimp form address still use `sb2consultants.com`, because sb2advisors.com has no mailboxes yet. Update them once email moves to the new domain.
- The newsletter form posts to Mailchimp; there is no WordPress admin, comments, search or RSS feed.
- `sample-page/` is the WordPress default page from the original site; delete it if unwanted.
