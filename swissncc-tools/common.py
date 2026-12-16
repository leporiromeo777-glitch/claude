# Componenti condivisi per le pagine del sito Swiss NCC (solo inglese).
import json, re, html as _h
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / 'swissncc'
BASE = 'https://swissncc.ch'
CSS_V = '65'
JS_V = '24'
I18N_V = '38'
WA = '41767565725'

_src = (SITE / 'index.html').read_text() if (SITE / 'index.html').exists() else ''


def _grab(pattern, text, flags=re.S):
    m = re.search(pattern, text, flags)
    return m.group(0) if m else ''


# blocchi presi dalla homepage originale (icone social, pulsante WhatsApp, Google Ads)
SOCIALS = _grab(r'<div class="socials">.*?</div>', _src)
WA_FLOAT = _grab(r'<a class="wa" href="https://wa.me/[^"]*".*?</a>', _src)
GTAG = _grab(r'<!-- Google tag \(gtag\.js\) - Google Ads -->.*?</script>\s*<script>.*?</script>', _src)
WA_ICON = _grab(r'<svg viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">.*?</svg>', WA_FLOAT)


def esc(s):
    return _h.escape(s, quote=True)


def head(title, desc, path, img='hero-night.webp', robots=None, jsonld=None, extra=''):
    ld = ''
    for block in (jsonld or []):
        ld += '<script type="application/ld+json">' + json.dumps(block, ensure_ascii=False, separators=(',', ':')) + '</script>\n'
    rb = f'<meta name="robots" content="{robots}">\n' if robots else ''
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/favicon.ico?v=2" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=2">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#0e0e0e">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{BASE}{path}">
{rb}<meta property="og:type" content="website">
<meta property="og:site_name" content="Swiss NCC">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{BASE}{path}">
<meta property="og:image" content="{BASE}/{img.split('?')[0]}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css?v={CSS_V}">
{GTAG}
{ld}{extra}</head>
<body>
'''


NAV = [('transfers', '/transfers/', 'Transfers'), ('tours', '/tours/', 'Day Tours'),
       ('hourly', '/hourly-hire', 'Hourly Hire'), ('fleet', '/#flotta', 'Fleet'),
       ('about', '/about', 'About'), ('contact', '/contact', 'Contact')]


def header(active=''):
    act = ' class="active"'
    items = ''.join("<li><a" + (act if k == active else '') + f" href='{u}'>{t}</a></li>\n" for k, u, t in NAV)
    return f'''
<header>
<div class="wrap nav">
<a aria-label='Swiss NCC' class='logo' href='/'><img src="/logo.webp?v=5" alt="Swiss NCC"></a>
<ul class="menu" id="menu">
{items}<li class="menu-cta"><a href='/prenota'>Book now</a></li></ul>
<div class="nav-right">
<a class="btn btn-primary nav-book" href="/prenota">Book now</a>
{SOCIALS}
<button class="burger" id="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
</div>
</div>
</header>
'''


def footer(address_js=False):
    a = '\n<script src="/address.js?v=3"></script>' if address_js else ''
    return f'''
<footer>
<div class="wrap foot">
<div>
<a aria-label='Swiss NCC' class='logo' href='/'><img src="/logo.webp?v=5" alt="Swiss NCC"></a>
<p class="f-about">Professional passenger transport based in Zurich, across Switzerland and Europe. Over ten years of experience serving your journey.</p>
</div>
<div>
<h4>Services</h4>
<ul>
<li><a href='/transfers/'>Private transfers</a></li>
<li><a href='/tours/'>Private day tours</a></li>
<li><a href='/hourly-hire'>Hourly hire</a></li>
<li><a href='/#flotta'>Fleet</a></li>
<li><a href='/zurich-airport-chauffeur-service'>Zurich Airport chauffeur</a></li>
<li><a href='/zurich-chauffeur-service'>Zurich chauffeur service</a></li>
<li><a href='/lugano-chauffeur-service'>Lugano chauffeur service</a></li>
</ul>
</div>
<div>
<h4>Day tours from</h4>
<ul>
<li><a href='/tours/zurich/'>Zurich</a></li>
<li><a href='/tours/basel/'>Basel</a></li>
<li><a href='/tours/lucerne/'>Lucerne</a></li>
<li><a href='/tours/milan/'>Milan</a></li>
<li><a href='/tours/como/'>Como</a></li>
<li><a href='/tours/lugano/'>Lugano</a></li>
</ul>
</div>
<div>
<h4>Contact</h4>
<div class="fct"><b>Tel.</b><a href="tel:+41767565725">+41 76 756 57 25</a></div>
<div class="fct"><b>Email</b><a href="mailto:info@swissncc.ch">info@swissncc.ch</a></div>
<div class="fct"><b>Location</b><span>Zurich, Switzerland</span></div>
<ul class="f-links">
<li><a href='/about'>About us</a></li>
<li><a href='/team'>Team</a></li>
<li><a href='/pagamento'>Pay online</a></li>
<li><a href='/terms'>Terms and conditions</a></li>
</ul>
</div>
</div>
<div class="copy">© 2026 Swiss NCC · Business Comfort Ciumau · UID CHE-388.957.335 · All rights reserved</div>
</footer>

{WA_FLOAT}

<script src="/script.js?v={JS_V}"></script>
<script src="/i18n.js?v={I18N_V}"></script>{a}
</body>
</html>
'''


def wa_link(text):
    from urllib.parse import quote
    return f'https://wa.me/{WA}?text={quote(text)}'


def wa_button(text, label='Ask on WhatsApp'):
    return f'<a class="lp-wa" href="{wa_link(text)}" target="_blank" rel="noopener">{WA_ICON}{label}</a>'


def cta_band(title_html, text, book_href, second=('Contact us', '/contact')):
    return f'''
<section style="padding-top:0">
<div class="wrap">
<div class="cta-band">
<h2>{title_html}</h2>
<p>{text}</p>
<div class="btns">
<a class="btn btn-gold" href="{book_href}">Book now</a>
<a class="btn btn-ghost" href="{second[1]}">{second[0]}</a>
</div>
</div>
</div>
</section>
'''


def faq(items, title='Frequently asked questions', soft=False):
    rows = ''.join(f'<details><summary>{esc(q)}</summary><p>{a}</p></details>\n' for q, a in items)
    return f'''
<section{' class="soft-bg"' if soft else ''}>
<div class="wrap">
<div class="head center">
<span class="eyebrow">FAQ</span>
<h2>{title}</h2>
</div>
<div class="lp-faq">
{rows}</div>
</div>
</section>
'''


def faq_ld(items):
    return {'@context': 'https://schema.org', '@type': 'FAQPage',
            'mainEntity': [{'@type': 'Question', 'name': q,
                            'acceptedAnswer': {'@type': 'Answer', 'text': re.sub('<[^>]+>', '', a)}} for q, a in items]}


def crumbs_ld(items):
    return {'@context': 'https://schema.org', '@type': 'BreadcrumbList',
            'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': BASE + u}
                                for i, (n, u) in enumerate(items)]}


def crumbs_html(items):
    parts = []
    for i, (n, u) in enumerate(items):
        parts.append(f'<a href="{u}">{esc(n)}</a>' if i < len(items) - 1 else f'<span>{esc(n)}</span>')
    return '<nav class="crumbs" aria-label="Breadcrumb">' + ' <i>/</i> '.join(parts) + '</nav>'


def write(path, content):
    p = SITE / path
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content)
    return p


ICON = {
    'plane': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    'mountain': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/><path d="m4.14 15.08 2.86-1.08 3 2 3-2 3.5 1.5"/></svg>',
    'clock': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
    'arrow': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    'pin': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    'users': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.5a6.5 6.5 0 013.5 5.5"/></svg>',
    'check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    'x': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    'car': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 17h14M6 12l1.5-4.5A2 2 0 019.4 6h5.2a2 2 0 011.9 1.5L18 12M6 12h12a2 2 0 012 2v3h-2m-12 0H4v-3a2 2 0 012-2z"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/></svg>',
}
