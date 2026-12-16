# Aggiorna le pagine esistenti: nuovo menu e footer, titoli e meta in inglese,
# canonical/og, link alle nuove sezioni, nuovi nomi file (about, contact, terms).
# Legge sempre dalle copie di partenza in source/pages (già tradotte), così si può rilanciare.
import re, sys, json
from pathlib import Path
from common import *
from common import header as _header, footer as _footer
from build_tours import tour_card
from tours_data import ZURICH_TOURS

SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent / 'source' / 'pages'

PAGES = [
    # file originale, nuovo file, voce di menu attiva, titolo, descrizione, percorso, robots
    ('index.html', 'index.html', '',
     'Private Chauffeur & Transfers in Switzerland | Swiss NCC',
     'Private chauffeur service in Switzerland: fixed-price airport transfers, private day tours from Zurich and hourly hire with a professional driver. Mercedes fleet, available 24/7.',
     '/', None),
    ('chi-siamo.html', 'about.html', 'about',
     'About Swiss NCC — Private Chauffeur Company in Zurich',
     'The story of Swiss NCC: over ten years of professional passenger transport in Switzerland and Europe, with selected chauffeurs and a Mercedes fleet.',
     '/about', None),
    ('contatti.html', 'contact.html', 'contact',
     'Contact Swiss NCC — Book a Private Chauffeur in Switzerland',
     'Contact Swiss NCC to book your private transfer, day tour or hourly chauffeur in Switzerland: phone, WhatsApp and email. We reply quickly.',
     '/contact', None),
    ('termini.html', 'terms.html', '',
     'Terms and Conditions | Swiss NCC',
     'Terms and conditions of the Swiss NCC private chauffeur service: bookings, prices, payments, cancellations and liability.',
     '/terms', None),
    ('team.html', 'team.html', 'about',
     'Our Team — Professional Chauffeurs | Swiss NCC',
     'The Swiss NCC team: professional, discreet and multilingual chauffeurs led by founder Andrei Ciumau.',
     '/team', None),
    ('prenota.html', 'prenota.html', '',
     'Book Your Ride | Swiss NCC',
     'Book your Swiss NCC private transfer, day tour or hourly chauffeur in a few steps: route, vehicle and contact details. Fixed price, secure online payment.',
     '/prenota', 'noindex, follow'),
    ('pagamento.html', 'pagamento.html', '',
     'Online Payment | Swiss NCC',
     'Pay your Swiss NCC booking securely online by card, Apple Pay or Google Pay.',
     '/pagamento', None),
    ('zurich-airport-chauffeur-service.html', None, 'transfers', None, None, None, None),
    ('zurich-chauffeur-service.html', None, 'transfers', None, None, None, None),
    ('lugano-chauffeur-service.html', None, 'transfers', None, None, None, None),
]

LINKS = [('servizi', '/transfers/'), ('daytrip', '/tours/zurich/'), ('chi-siamo', '/about'),
         ('contatti', '/contact'), ('termini', '/terms')]

FOOTER_BLOCK = re.search(r'<footer>.*?</footer>', _footer(), re.S).group(0)

BUSINESS = {
    '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': BASE + '/#business',
    'name': 'Swiss NCC', 'legalName': 'Business Comfort Ciumau', 'url': BASE + '/',
    'logo': BASE + '/logo.webp', 'image': BASE + '/hero-night.webp',
    'telephone': '+41 76 756 57 25', 'email': 'info@swissncc.ch', 'priceRange': 'CHF',
    'address': {'@type': 'PostalAddress', 'addressLocality': 'Zurich', 'addressCountry': 'CH'},
    'areaServed': ['Switzerland', 'Northern Italy'],
    'openingHoursSpecification': {'@type': 'OpeningHoursSpecification',
                                  'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                                  'opens': '00:00', 'closes': '23:59'},
    'sameAs': ['https://www.instagram.com/swissncczurich/', 'https://www.facebook.com/profile.php?id=61568146164208',
               'https://www.tiktok.com/@swissncc'],
    'makesOffer': [
        {'@type': 'Offer', 'itemOffered': {'@type': 'Service', 'name': 'Private transfers', 'url': BASE + '/transfers/'}},
        {'@type': 'Offer', 'itemOffered': {'@type': 'Service', 'name': 'Private day tours', 'url': BASE + '/tours/'}},
        {'@type': 'Offer', 'itemOffered': {'@type': 'Service', 'name': 'Hourly chauffeur hire', 'url': BASE + '/hourly-hire'}},
    ],
}


def sub1(pattern, repl, s, flags=re.S):
    new, n = re.subn(pattern, repl, s, count=1, flags=flags)
    assert n == 1, pattern
    return new


def fix_head(s, title, desc, path, robots, jsonld=None):
    s = s.replace("<script>document.documentElement.className+=' i18n-pending'</script>\n", '')
    s = s.replace('href="styles.css?v=64"', f'href="/styles.css?v={CSS_V}"')
    if title is None:
        return s
    s = sub1(r'<title>.*?</title>', f'<title>{esc(title)}</title>', s)
    meta = (f'<meta name="description" content="{esc(desc)}">\n'
            f'<link rel="canonical" href="{BASE}{path}">\n'
            + (f'<meta name="robots" content="{robots}">\n' if robots else '')
            + '<meta property="og:type" content="website">\n'
            '<meta property="og:site_name" content="Swiss NCC">\n'
            f'<meta property="og:title" content="{esc(title)}">\n'
            f'<meta property="og:description" content="{esc(desc)}">\n'
            f'<meta property="og:url" content="{BASE}{path}">\n'
            f'<meta property="og:image" content="{BASE}/hero-night.webp">\n')
    if '<meta name="description"' in s:
        s = sub1(r'<meta name="description" content="[^"]*">\n', meta, s)
    else:  # pagamento: nessuna descrizione in origine
        s = sub1(r'(</title>\n)', r'\1' + meta.replace('\\', r'\\'), s)
    if jsonld:
        ld = ''.join('<script type="application/ld+json">' + json.dumps(b, ensure_ascii=False, separators=(',', ':')) + '</script>\n' for b in jsonld)
        s = s.replace('</head>', ld + '</head>', 1)
    return s


def fix_links(s):
    for old, new in LINKS:
        s = re.sub(r'''(href=['"])/%s(?:\.html)?(?=['"#?])''' % re.escape(old), r'\g<1>' + new, s)
    s = s.replace('src="script.js?v=23"', f'src="/script.js?v={JS_V}"')
    s = s.replace('src="i18n.js?v=38"', f'src="/i18n.js?v={I18N_V}"')
    s = s.replace('src="address.js?v=3"', 'src="/address.js?v=3"')
    return s


# ---------- homepage ---------------------------------------------------------
SVC = [
    ('/transfers/', 'zermatt-cervino.webp', 'Zermatt and the Matterhorn', 'plane', 'Private transfers',
     'Airport pick-ups and door-to-door rides to cities, ski resorts and across Europe, at a price fixed in advance.',
     ['Airports, cities and ski resorts', 'Flight monitoring, meet &amp; greet', 'Sedan, van or First Class'],
     'Transfers'),
    ('/tours/', 'dt-lucerna.webp', 'Lucerne and Lake Lucerne', 'mountain', 'Private day tours',
     'Lucerne, Mount Pilatus, Interlaken, the Rhine Falls and more, with your own chauffeur for the whole day.',
     ['From Zurich, Basel, Lucerne, Milan, Como, Lugano', 'One price per vehicle: 1–3 or 4–7 guests', 'Book and pay online'],
     'Day tours'),
    ('/hourly-hire', 'hero-business.webp', 'Client working on board a Swiss NCC Mercedes', 'clock', 'Hourly hire',
     'A chauffeur at your disposal for meetings, events, shopping or an evening out. You set the stops and the pace.',
     ['From 2 hours, 40 km per hour included', 'Ideal for business days and roadshows', 'Business sedan, van or First Class'],
     'Hourly hire'),
]


def home_services():
    cards = ''
    for href, img, alt, ic, title, text, points, go in SVC:
        lis = ''.join(f'<li>{p}</li>' for p in points)
        cards += f'''<a class="svc reveal" href="{href}">
<span class="svc-img"><img src="/{img}" alt="{alt}" loading="lazy"><span class="svc-ic">{ICON[ic]}</span></span>
<span class="svc-body">
<b class="svc-t">{title}</b>
<span class="svc-p">{text}</span>
<ul class="svc-list">{lis}</ul>
<span class="svc-go">{go} {ICON['arrow']}</span>
</span>
</a>
'''
    return f'''<!-- SERVIZI -->
<section>
<div class="wrap">
<div class="head center reveal">
<span class="eyebrow">Our services</span>
<h2>Three ways to travel with us</h2>
<p>A professional chauffeur and a Mercedes, whatever your plan: a fixed-price transfer, a full day exploring Switzerland or a driver at your disposal by the hour.</p>
</div>
<div class="svc3">
{cards}</div>
</div>
</section>

<!-- TOUR -->
<section class="soft-bg">
<div class="wrap">
<div class="head center reveal">
<span class="eyebrow">Private day tours</span>
<h2>Popular day tours from Zurich</h2>
<p>Door-to-door from your hotel, with one price per vehicle. Tailor-made tours also from Basel, Lucerne, Milan, Como and Lugano.</p>
</div>
<div class="dt-grid">{''.join(tour_card(t) for t in ZURICH_TOURS if t['slug'] in ('lucerne', 'mount-pilatus', 'interlaken-grindelwald'))}</div>
<p class="center-link"><a class="btn btn-ghost btn-lg" href="/tours/">All day tours</a></p>
</div>
</section>

'''


ROUTE_PAGES = {'Zermatt': 'zermatt', 'St.%20Moritz': 'st-moritz', 'Davos%20Platz': 'davos', 'Grindelwald': 'grindelwald',
               'Interlaken': 'interlaken', 'Ginevra': 'geneva', 'Lucerna': 'lucerne'}

FAQ_TOURS = ('<div class="qa"><button>Do you organise private day tours?<span class="pl">+</span></button>'
             '<div class="ans"><p>Yes. We offer <a href="/tours/zurich/">private day tours from Zurich</a> to Lucerne, '
             'Mount Pilatus, Interlaken, the Rhine Falls and more, plus tailor-made tours from Basel, Lucerne, Milan, '
             'Como and Lugano. One price per vehicle, for 1–3 or 4–7 guests. <a href="/tours/">See all day tours</a>.</p></div></div>\n')


def patch_home(s):
    s = sub1(r'<h3>Book your ride<br>From/To Zurich</h3>',
             '<h1 class="qb-h1">Private chauffeur in Switzerland<small>Transfers · Day tours · Hourly hire</small></h1>', s)
    s = sub1(r'<!-- SERVIZI -->.*?(?=<!-- CHI SIAMO SPLIT -->)', lambda m: home_services(), s)
    for k, slug in ROUTE_PAGES.items():
        s = sub1(r"href='/prenota\?from=Aeroporto%20di%20Zurigo&to=" + re.escape(k) + "'",
                 f"href='/transfers/zurich-airport-to-{slug}/'", s)
    s = sub1(r"href='/prenota\?from=Aeroporto%20di%20Zurigo&to=Zurigo%20Citt%C3%A0'",
             "href='/prenota?from=Zurich%20Airport&to=Zurich'", s)
    s = sub1(r'(<div class="routes reveal">.*?</div>\n)',
             r'\1<div style="text-align:center;margin-top:34px" class="reveal"><a class="btn btn-ghost btn-lg" href="/transfers/">All transfers and routes</a></div>\n', s)
    s = sub1(r'(<p>Absolutely\. Contact us and we\'ll arrange it: we\'re flexible and always find a solution\.</p></div></div>\n)',
             lambda m: FAQ_TOURS + m.group(1), s)
    return s


def main():
    for src, dst, active, title, desc, path, robots in PAGES:
        s = (SRC / src).read_text()
        s = fix_head(s, title, desc, path, robots, [BUSINESS] if src == 'index.html' else None)
        s = sub1(r'\n<header>.*?</header>\n', lambda m: _header(active), s)
        s = sub1(r'<footer>.*?</footer>', lambda m: FOOTER_BLOCK, s)
        s = fix_links(s)
        if src == 'index.html':
            s = patch_home(s)
        if src == 'prenota.html':
            # il passo 1 (data e ora) deve poter comparire quando il link non le passa
            s = s.replace('<div class="wiz-step" data-step="1" style="display:none">', '<div class="wiz-step" data-step="1">')
        out = dst or src
        (SITE / out).write_text(s)
        if out != src and (SITE / src).exists():
            (SITE / src).unlink()
        print('ok', out)


if __name__ == '__main__':
    main()
