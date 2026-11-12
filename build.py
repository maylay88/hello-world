#!/usr/bin/env python3
"""Builds the static site: wraps each page body in src/ with the shared head, header and footer.

Run:  python3 build.py
Edit page content in src/*.html, the shared header/footer here, settings in assets/js/config.js.
"""
import pathlib

ROOT = pathlib.Path(__file__).parent
SITE_URL = "https://maylays.com/"
ACCENT = "burgundy"  # "burgundy" or "green"

# (source body, output path, nav key, title, description, extra scripts)
PAGES = [
    ("home.html", "index.html", "home", "MAYLAYS | Social, web and launches for Gulf brands",
     "Maylays runs social media, builds websites and landing pages, and supports launches and property marketing for brands in the Gulf and beyond.", []),
    ("work.html", "work/index.html", "work", "Our work | MAYLAYS",
     "Selected social, web, branding and property marketing work by Maylays.", []),
    ("tools.html", "tools/index.html", "tools", "Free marketing tools | MAYLAYS",
     "Free tools from Maylays: WhatsApp link and QR maker, content calendar generator, social image resizer, UTM builder and ad ROI calculator.", []),
    ("tool-whatsapp.html", "tools/whatsapp-link.html", "tools", "WhatsApp link and QR code maker | MAYLAYS",
     "Create a click-to-chat WhatsApp link and a QR code with a pre-filled message. Free, no sign-up.",
     ["assets/js/vendor/qrcode.js", "assets/js/tools/whatsapp.js"]),
    ("tool-calendar.html", "tools/content-calendar.html", "tools", "30-day content calendar generator | MAYLAYS",
     "Generate a 30-day social media posting plan by channel and content pillar, then download it as a spreadsheet. Free, no sign-up.",
     ["assets/js/tools/calendar.js"]),
    ("tool-resizer.html", "tools/image-resizer.html", "tools", "Social image sizes and resizer | MAYLAYS",
     "Crop and resize an image to the right size for Instagram, LinkedIn, TikTok, X, Facebook, YouTube and WhatsApp. Runs in your browser.",
     ["assets/js/tools/resizer.js"]),
    ("tool-utm.html", "tools/utm-builder.html", "tools", "UTM link builder | MAYLAYS",
     "Build campaign tracking links with UTM tags so you can see which posts and ads bring visitors. Free, no sign-up.",
     ["assets/js/tools/utm.js"]),
    ("tool-roi.html", "tools/roi-calculator.html", "tools", "Ad budget and ROI calculator | MAYLAYS",
     "Estimate clicks, leads, cost per lead and return from an ad budget in AED, SAR or USD.",
     ["assets/js/tools/roi.js"]),
    ("about.html", "about/index.html", "about", "About | MAYLAYS",
     "Who Maylays is, how we work, and the team behind the work.", []),
    ("contact.html", "contact/index.html", "contact", "Contact | MAYLAYS",
     "Talk to Maylays: send a brief, book a call, or message us on WhatsApp. We reply within one business day.", []),
]

NAV = [("work", "work/", "Work"), ("services", "index.html#services", "Services"),
       ("tools", "tools/", "Free tools"), ("about", "about/", "About"), ("contact", "contact/", "Contact")]

FAVICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23141416'/%3E"
           "%3Cpath d='M16 48V16h8l8 13 8-13h8v32h-8V30l-8 12-8-12v18z' fill='%23{c}'/%3E%3C/svg%3E")

JSON_LD = """<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Organization","name":"MAYLAYS LLC","url":"%s","telephone":"+1-619-617-0439",
"description":"Digital partner for brands in the Gulf and beyond: social media, websites, launches and property marketing."}
</script>""" % SITE_URL


def link(root, href):
    """Relative link that works on any host and from the file system."""
    if href.endswith("/"):
        return root + href + "index.html" if LOCAL_INDEX else root + href
    return root + href


LOCAL_INDEX = True  # link to folder/index.html so pages also open straight from disk


def scene(uid):
    """Dusk-over-the-dunes artwork used behind heroes and call-to-action bands."""
    return f"""<svg class="scene-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="sky{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#131116"/><stop offset=".34" stop-color="#3a1423"/><stop offset=".6" stop-color="#8f2f3c"/><stop offset=".84" stop-color="#d9825c"/><stop offset="1" stop-color="#f0bf8a"/></linearGradient>
    <radialGradient id="glow{uid}"><stop offset="0" stop-color="#ffd9a6" stop-opacity=".75"/><stop offset=".35" stop-color="#ffb07a" stop-opacity=".32"/><stop offset="1" stop-color="#ffb07a" stop-opacity="0"/></radialGradient>
    <linearGradient id="d1{uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b85a4c"/><stop offset="1" stop-color="#5a1f2b"/></linearGradient>
    <linearGradient id="d2{uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a2a34"/><stop offset="1" stop-color="#2c1119"/></linearGradient>
    <linearGradient id="d3{uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#42171f"/><stop offset="1" stop-color="#190d12"/></linearGradient>
    <linearGradient id="fade{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141416" stop-opacity="0"/><stop offset="1" stop-color="#141416" stop-opacity=".92"/></linearGradient>
  </defs>
  <rect width="1600" height="640" fill="url(#sky{uid})"/>
  <g fill="#f3f0ea"><circle cx="210" cy="90" r="1.4" opacity=".7"/><circle cx="520" cy="150" r="1.1" opacity=".5"/><circle cx="930" cy="70" r="1.3" opacity=".6"/><circle cx="1290" cy="130" r="1.1" opacity=".5"/><circle cx="1460" cy="60" r="1.5" opacity=".6"/><circle cx="700" cy="40" r="1" opacity=".5"/></g>
  <circle cx="920" cy="560" r="330" fill="url(#glow{uid})"/>
  <circle cx="920" cy="560" r="64" fill="#ffe2b8"/>
  <path d="M0 600C200 540 420 520 640 570S1000 640 1200 560S1500 520 1600 560V900H0Z" fill="url(#d1{uid})"/>
  <path d="M0 680C180 640 380 600 620 660S980 760 1240 660S1500 620 1600 650V900H0Z" fill="url(#d2{uid})"/>
  <path d="M0 760C260 700 520 720 760 780S1180 830 1600 730V900H0Z" fill="url(#d3{uid})"/>
  <path d="M0 846C300 796 700 852 1000 862S1400 824 1600 852V900H0Z" fill="#141416"/>
  <rect y="600" width="1600" height="300" fill="url(#fade{uid})"/>
</svg>"""


def render(src, out, key, title, desc, scripts):
    depth = out.count("/")
    root = "../" * depth
    body = (ROOT / "src" / src).read_text().replace("{{root}}", root)
    for k, href, _ in NAV:
        body = body.replace("{{%s}}" % k, link(root, href))
    body = body.replace("{{home}}", root + "index.html")
    body = body.replace("{{scene}}", scene("a"))
    body = body.replace('<section class="page-hero grain">', '<section class="page-hero grain">' + scene("a"))
    body = body.replace('<section class="cta-band grain">', '<section class="cta-band grain">' + scene("b"))
    nav = "\n".join(
        '      <li><a href="%s"%s>%s</a></li>' % (link(root, href), ' aria-current="page"' if k == key else "", label)
        for k, href, label in NAV)
    canonical = SITE_URL + ("" if out == "index.html" else out.replace("index.html", ""))
    accent_attr = ' data-accent="green"' if ACCENT == "green" else ""
    fav = FAVICON.format(c="1f5a44" if ACCENT == "green" else "982a3d")
    script_tags = "\n".join('<script src="%s%s"></script>' % (root, s) for s in ["assets/js/config.js", "assets/js/site.js"] + scripts)
    html = f"""<!DOCTYPE html>
<html lang="en"{accent_attr}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MAYLAYS">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{SITE_URL}assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#141416">
<link rel="icon" type="image/svg+xml" href="{fav}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{root}assets/css/site.css">
{JSON_LD if key == "home" else ""}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header" id="site-header">
  <nav class="site-nav wrap" aria-label="Primary">
    <a class="logo" href="{root}index.html">MAYLAYS</a>
    <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu"><span></span><span></span><span></span></button>
    <ul class="nav-links" id="nav-links">
{nav}
      <li class="nav-cta-mobile"><a class="btn btn-primary" href="{link(root, 'contact/')}#book">Book a call</a></li>
    </ul>
    <a class="btn btn-primary btn-sm nav-cta-bar" href="{link(root, 'contact/')}#book">Book a call</a>
  </nav>
</header>
<main id="main">
{body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="logo" href="{root}index.html">MAYLAYS</a>
        <p>Social, web and launches for brands in the Gulf and beyond.</p>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="{link(root, 'work/')}">Work</a></li>
          <li><a href="{root}index.html#services">Services</a></li>
          <li><a href="{link(root, 'about/')}">About</a></li>
          <li><a href="{link(root, 'contact/')}">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Free tools</h4>
        <ul>
          <li><a href="{root}tools/whatsapp-link.html">WhatsApp link + QR</a></li>
          <li><a href="{root}tools/content-calendar.html">Content calendar</a></li>
          <li><a href="{root}tools/image-resizer.html">Image resizer</a></li>
          <li><a href="{root}tools/utm-builder.html">UTM builder</a></li>
          <li><a href="{root}tools/roi-calculator.html">ROI calculator</a></li>
        </ul>
      </div>
      <div>
        <h4>Talk to us</h4>
        <ul>
          <li><a href="#" data-wa="Hi Maylays, I would like to talk about a project.">WhatsApp</a></li>
          <li><a href="tel:+16196170439">(619) 617-0439</a></li>
          <li><a href="{link(root, 'contact/')}#book">Book a call</a></li>
        </ul>
        <ul data-socials style="margin-top:9px"></ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 MAYLAYS LLC. All rights reserved.</span>
      <span>Digital presence, executed with care.</span>
    </div>
  </div>
</footer>
{script_tags}
</body>
</html>
"""
    dest = ROOT / out
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(html)


def sitemap():
    urls = "\n".join("  <url><loc>%s%s</loc></url>" % (SITE_URL, "" if o == "index.html" else o.replace("index.html", ""))
                     for _, o, *_ in PAGES)
    (ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n%s\n</urlset>\n' % urls)
    (ROOT / "robots.txt").write_text("User-agent: *\nAllow: /\nSitemap: %ssitemap.xml\n" % SITE_URL)


if __name__ == "__main__":
    for page in PAGES:
        render(*page)
    sitemap()
    print("Built %d pages" % len(PAGES))
