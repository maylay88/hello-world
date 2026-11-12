# MAYLAYS website

Static site: no framework, hosts anywhere (GitHub Pages, Vercel, Netlify).

## Pages
- `index.html` Home
- `work/` Showcase
- `tools/` Free tools: WhatsApp link + QR, content calendar, image resizer, UTM builder, ROI calculator
- `about/` About and team
- `contact/` Contact form, book a call, phone and WhatsApp

## Editing
- **Settings** (phone numbers, email, form endpoint, booking link, socials): `assets/js/config.js`
- **Page content**: `src/*.html`, then run `python3 build.py` to regenerate the pages
- **Header, footer, page titles, accent colour** (`ACCENT = "burgundy"` or `"green"`): `build.py`
- **Styles**: `assets/css/site.css`

Search the `src/` folder for `TODO` to find every placeholder that still needs real content
(client logos, projects, results, testimonials, team, founder story).

## Preview locally
```bash
python3 -m http.server 8000
```
