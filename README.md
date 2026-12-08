# Sukhdev — Property, Land & Construction

A 4-page static marketing website for **Sukhdev** (property selling, land selling and turnkey construction).
No build step, no dependencies, no framework — plain HTML, CSS and vanilla JS. Ready for GitHub Pages.

## Pages
| File | Purpose |
|---|---|
| `index.html` | Home — animated hero, three services, stats, why-us, featured listings, process timeline, testimonials |
| `properties.html` | Properties & Land — 9 filterable listings (plots / land / homes / commercial) + "sell with us" section |
| `construction.html` | Construction — scope of work, 6-stage method, 3 rate packages, stats, FAQ |
| `contact.html` | Contact — enquiry form, direct lines, stylised location map, FAQ |

## Features
- Dark premium theme with gold accent, Playfair Display + Outfit typography
- Preloader, scroll-progress bar, cursor glow, card spotlight hover
- Masked line hero with staggered text reveal and mouse parallax
- IntersectionObserver scroll reveals with per-element delays
- Animated number counters, infinite marquee, floating stat cards
- Property category filtering, accordion FAQs, validated enquiry form
- Sticky blurred nav with animated mobile drawer
- Fully responsive; honours `prefers-reduced-motion`
- All imagery is inline SVG — nothing to download, nothing to break

## Deploy to GitHub Pages
```bash
git init
git add .
git commit -m "Sukhdev website"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```
Then: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save.**
Live at `https://<user>.github.io/<repo>/` within a minute or two.

`.nojekyll` is included so GitHub serves the files as-is.

## Local preview
Open `index.html` directly, or run `python -m http.server 8000`.

## Before handing to the client — replace the placeholders
- Phone numbers: `+91 98765 43210`, `+91 98765 00000` (also in the `wa.me/919876543210` WhatsApp links)
- Email: `hello@sukhdev.in`
- Address: *Sukhdev Estates, Plot 14, Main Market Road, Shanti Nagar — 000001*
- Social links in the footer (`href="#"`)
- All listings, prices, rate slabs, stats and testimonials are sample content
- The enquiry form shows a success message client-side only — it does not send mail.
  For a working form on GitHub Pages, point it at Formspree / FormSubmit / Google Forms:
  set `action="https://formspree.io/f/XXXX" method="POST"` on `#enquiry` and delete the
  submit handler at the end of `js/main.js`.
