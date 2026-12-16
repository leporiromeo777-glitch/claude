# Genera la sezione tour: /tours/, /tours/<città>/, /tours/zurich/<tour>/
import json
from urllib.parse import quote
from common import *
from tours_data import CITIES, ZURICH_TOURS, COMMON_INCLUDED, COMMON_EXCLUDED

CFG = json.loads((SITE / 'site-config.json').read_text())


def cfg_price(key, field='price'):
    for d in CFG.get('daytrips', []):
        if d.get('to') == key and not d.get('from'):
            return d.get(field)
    return None


def book_url(t, pax):
    return f"/prenota?mode=giornaliera&from=Zurich&to={quote(t['name'])}&pax={pax}"


def price_box(t, from_key='Zurigo'):
    p13 = cfg_price(t['key'])
    p47 = cfg_price(t['key'], 'price47')
    v13 = f'CHF {p13}' if p13 else 'On request'
    v47 = f'CHF {p47}' if p47 else 'On request'
    return f'''<div class="tp-box">
<div class="tour-price" data-to="{esc(t['key'])}" data-cat="small">
<div class="tp-cat">{ICON['users']}<span><b>1–3 guests</b><small>Sedan</small></span></div>
<div class="tp-val">{v13}</div>
<a class="btn btn-gold tp-btn" href="{book_url(t, 2)}">{'Book &amp; pay' if p13 else 'Request a quote'}</a>
</div>
<div class="tour-price" data-to="{esc(t['key'])}" data-cat="large">
<div class="tp-cat">{ICON['users']}<span><b>4–7 guests</b><small>Minivan</small></span></div>
<div class="tp-val">{v47}</div>
<a class="btn btn-ghost tp-btn" href="{book_url(t, 4)}">{'Book &amp; pay' if p47 else 'Request a quote'}</a>
</div>
<p class="tp-note">Price per vehicle, not per person · Free cancellation up to 24 h before</p>
</div>'''


def tour_card(t):
    p13 = cfg_price(t['key'])
    stops = ''.join(f'<li>{esc(s)}</li>' for st in t['itin'] for s in ([st[0]] if len(t['itin']) > 1 else []) + st[1][:3])
    return f'''<a class="dt-card dt-itin tour-card" href="/tours/zurich/{t['slug']}/">
<img class="dt-photo" src="/{t['img']}" alt="{esc(t['name'])}" loading="lazy">
<div class="dt-head"><h3>{esc(t['title'])}</h3><span class="dt-time">{t['hours']}</span></div>
<ul class="dt-stops">{stops}</ul>
<div class="dt-info"><span class="dt-cta">Details &amp; booking</span><span class="tour-price tc-price" data-to="{esc(t['key'])}" data-cat="small"><small>1–3 guests</small><span class="tp-val">{'CHF ' + str(p13) if p13 else 'On request'}</span></span></div>
</a>'''


def city_card(c, n_tours):
    label = f'{n_tours} tours' if n_tours else 'Tailor-made tours'
    main = ' cc-main' if n_tours else ''
    return f'''<a class="city-card{main}" href="/tours/{c['slug']}/">
<span class="cc-body"><small>Departing from</small><b>{esc(c['name'])}</b><em>{label} {ICON['arrow']}</em></span>
</a>'''


TOUR_FAQ = [
    ('Is the price per person or per vehicle?', 'Per vehicle. The price covers your whole group: one price for 1–3 guests and one for 4–7 guests. For larger groups we offer a Mercedes Sprinter on request.'),
    ('Can we change the itinerary or add stops?', 'Of course. It is a private tour: tell us what you would like to see when you book, or ask your chauffeur on the day. Longer itineraries may change the price, and we always confirm it before you pay.'),
    ('What happens if the weather is bad?', 'Mountain views depend on the weather. Write to us before the tour and we will suggest an alternative destination. Changes and cancellations are free up to 24 hours before departure.'),
    ('Are cable car and train tickets included?', 'No. The price includes the private chauffeur, the vehicle, fuel and tolls. Mountain railway, cable car and boat tickets, entrance fees and meals are paid on site. We are happy to help you plan them.'),
    ('How do I pay?', 'Online when you book, by credit or debit card, Apple Pay or Google Pay. You receive the confirmation and the invoice by email.'),
]


def build_tour_page(t):
    path = f"/tours/zurich/{t['slug']}/"
    p13 = cfg_price(t['key'])
    itin_html = '<li class="it-node it-end"><b>Pickup in Zurich</b><span>At your hotel or address, at the time you choose</span></li>\n'
    for name, pts in t['itin']:
        chips = ''.join(f'<li>{esc(p)}</li>' for p in pts)
        itin_html += f'<li class="it-node"><b>{esc(name)}</b>' + (f'<ul class="dt-stops">{chips}</ul>' if chips else '') + '</li>\n'
    itin_html += '<li class="it-node it-end"><b>Back in Zurich</b><span>Drop-off at your hotel in the evening</span></li>'
    inc = ''.join(f'<li>{ICON["check"]}{esc(x)}</li>' for x in COMMON_INCLUDED)
    exc = ''.join(f'<li>{ICON["x"]}{esc(x)}</li>' for x in COMMON_EXCLUDED)
    others = [o for o in ZURICH_TOURS if o['slug'] != t['slug']][:3]
    related = ''.join(tour_card(o) for o in others)
    crumbs = [('Home', '/'), ('Day tours', '/tours/'), ('From Zurich', '/tours/zurich/'), (t['name'], path)]
    ld = {
        '@context': 'https://schema.org', '@type': 'TouristTrip', 'name': t['seo_title'].split(' | ')[0],
        'description': t['lead'], 'url': BASE + path, 'image': BASE + '/' + t['img'],
        'touristType': 'Private tour',
        'itinerary': {'@type': 'ItemList', 'itemListElement': [
            {'@type': 'ListItem', 'position': i + 1, 'item': {'@type': 'Place', 'name': n}} for i, (n, _) in enumerate(t['itin'])]},
        'provider': {'@type': 'LocalBusiness', 'name': 'Swiss NCC', 'url': BASE + '/', 'telephone': '+41767565725'},
    }
    if p13:
        ld['offers'] = {'@type': 'Offer', 'price': str(p13), 'priceCurrency': 'CHF', 'url': BASE + path,
                        'availability': 'https://schema.org/InStock', 'description': 'Private vehicle for 1–3 guests'}
    page = head(t['seo_title'], t['seo_desc'], path, img=t['img'], jsonld=[ld, crumbs_ld(crumbs), faq_ld(TOUR_FAQ)])
    page += header('tours')
    page += f'''
<section class="tour-hero">
<div class="wrap">
{crumbs_html(crumbs)}
<div class="tour-hero-grid">
<div>
<span class="eyebrow">Private day tour · {t['hours']}</span>
<h1>{t['h1']}</h1>
<p class="lp-sub">{esc(t['lead'])}</p>
<div class="tour-facts">
<span>{ICON['clock']}{t['hours']}</span><span>{ICON['pin']}Pickup at your hotel in Zurich</span><span>{ICON['car']}Private chauffeur</span>
</div>
</div>
<div class="tour-photos"><img src="/{t['img']}" alt="{esc(t['name'])}"><img src="/{t['img2']}" alt="{esc(t['name'])} — second view" loading="lazy"></div>
</div>
</div>
</section>

<section class="tour-main">
<div class="wrap tour-cols">
<div class="tour-body">
<h2>Itinerary</h2>
<ol class="tour-itin">
{itin_html}
</ol>
<p class="tour-tip"><b>Good to know</b> {esc(t['tip'])}</p>
<div class="tour-inc">
<div><h3>Included</h3><ul class="inc">{inc}</ul></div>
<div><h3>Not included</h3><ul class="exc">{exc}</ul></div>
</div>
</div>
<aside class="tour-side">
<div class="tp-card">
<h2>Prices</h2>
{price_box(t)}
{wa_button('Hi! I would like information about the private tour ' + t['title'] + '.', 'Questions? WhatsApp us')}
</div>
</aside>
</div>
</section>
'''
    page += faq(TOUR_FAQ, soft=True)
    page += f'''
<section>
<div class="wrap">
<div class="head center"><span class="eyebrow">More from Zurich</span><h2>You may also like</h2></div>
<div class="dt-grid">{related}</div>
<p class="center-link"><a class="btn btn-ghost" href="/tours/zurich/">All tours from Zurich</a></p>
</div>
</section>
'''
    page += footer()
    write(path.strip('/') + '/index.html', page)


def build_city_page(c):
    path = f"/tours/{c['slug']}/"
    crumbs = [('Home', '/'), ('Day tours', '/tours/'), (f"From {c['name']}", path)]
    if c['slug'] == 'zurich':
        cards = ''.join(tour_card(t) for t in ZURICH_TOURS)
        title = 'Private Day Tours from Zurich with Chauffeur | Swiss NCC'
        desc = 'Private day trips from Zurich with your own chauffeur: Lucerne, Pilatus, Rigi, Titlis, Interlaken & Grindelwald, Bern, Basel, Rhine Falls, Appenzell and Liechtenstein. Fixed prices, book online.'
        body = f'''
<section>
<div class="wrap">
<div class="head center"><span class="eyebrow">{len(ZURICH_TOURS)} tours</span><h2>Choose your tour</h2>
<p>Fixed price per vehicle for 1–3 or 4–7 guests. Pickup at your hotel, return the same day.</p></div>
<div class="dt-grid">{cards}</div>
</div>
</section>
'''
        robots = None
        ld = [crumbs_ld(crumbs), {'@context': 'https://schema.org', '@type': 'ItemList', 'itemListElement': [
            {'@type': 'ListItem', 'position': i + 1, 'url': f"{BASE}/tours/zurich/{t['slug']}/", 'name': t['title']} for i, t in enumerate(ZURICH_TOURS)]}]
    else:
        ideas = ''.join(f'<li>{esc(x)}</li>' for x in c['ideas'])
        title = f"Private Day Tours from {c['name']} with Chauffeur | Swiss NCC"
        desc = f"Tailor-made private day tours from {c['name']} with your own chauffeur. Tell us where you want to go and get a fixed price."
        book = f"/prenota?mode=giornaliera&from={quote(c['name'])}"
        if c['img']:
            img_html = f'<img src="/{c["img"]}" alt="Private day tour from {esc(c["name"])}" loading="lazy">'
            cls = 'city-custom'
        else:
            img_html, cls = '', 'city-custom no-img'
        body = f'''
<section>
<div class="wrap">
<div class="{cls}">
<div>
<span class="eyebrow">Tailor-made</span>
<h2>Design your day from {esc(c['name'])}</h2>
<p>Tell us where you would like to go: we plan the route and the stops and send you a fixed price for your group before you pay.</p>
<h3>Popular ideas</h3>
<ul class="dt-stops city-ideas">{ideas}</ul>
<div class="btns">
<a class="btn btn-gold" href="{book}">Request your tour</a>
{wa_button('Hi! I would like a private day tour from ' + c['name'] + '.', 'Plan it on WhatsApp')}
</div>
</div>
{img_html}
</div>
</div>
</section>
'''
        robots = 'noindex, follow'   # da indicizzare quando ci saranno i tour con prezzi
        ld = [crumbs_ld(crumbs)]
    page = head(title, desc, path, img=c['img'] or 'dt-lucerna.webp', robots=robots, jsonld=ld)
    page += header('tours')
    page += f'''
<div class="phead">
<div class="wrap">
{crumbs_html(crumbs)}
<span class="eyebrow">Private day tours</span>
<h1>Day tours from <span>{esc(c['name'])}</span></h1>
<p>{esc(c['intro'])}</p>
</div>
</div>
{city_switch(c['slug'])}
'''
    page += body
    page += cta_band('Prefer a <span>custom route?</span>', 'Any destination, any duration: tell us your plan and we send you a fixed price.',
                     f"/prenota?mode=giornaliera&from={quote(c['name'])}", ('WhatsApp us', wa_link('Hi! I would like a private day tour from ' + c['name'] + '.')))
    page += footer()
    write(path.strip('/') + '/index.html', page)


def city_switch(active):
    links = ''.join(f'<a class="{"sel" if c["slug"] == active else ""}" href="/tours/{c["slug"]}/">{esc(c["name"])}</a>' for c in CITIES)
    return f'<div class="city-switch"><div class="wrap"><span>Departure city</span><nav>{links}</nav></div></div>'


def build_hub():
    path = '/tours/'
    crumbs = [('Home', '/'), ('Day tours', path)]
    cities = ''.join(city_card(c, len(ZURICH_TOURS) if c['slug'] == 'zurich' else 0) for c in CITIES)
    featured = ''.join(tour_card(t) for t in ZURICH_TOURS if t['slug'] in ('lucerne', 'mount-titlis', 'interlaken-grindelwald'))
    title = 'Private Day Tours in Switzerland with Chauffeur | Swiss NCC'
    desc = 'Private day tours with your own chauffeur from Zurich, Basel, Lucerne, Milan, Como and Lugano. Fixed price per vehicle for 1–3 or 4–7 guests, hotel pickup, book and pay online.'
    page = head(title, desc, path, img='dt-lucerna.webp', jsonld=[crumbs_ld(crumbs), faq_ld(TOUR_FAQ)])
    page += header('tours')
    page += f'''
<div class="phead">
<div class="wrap">
{crumbs_html(crumbs)}
<span class="eyebrow">Private day tours</span>
<h1>Switzerland in a day, <span>with your own chauffeur</span></h1>
<p>Choose your departure city and discover lakes, mountains and old towns at your own pace. Fixed price per vehicle, hotel pickup and return the same day.</p>
</div>
</div>

<section>
<div class="wrap">
<div class="head center"><span class="eyebrow">Step 1</span><h2>Where do you start from?</h2></div>
<div class="city-grid">{cities}</div>
</div>
</section>

<section class="soft-bg">
<div class="wrap">
<div class="head center"><span class="eyebrow">Most booked</span><h2>Popular tours from Zurich</h2></div>
<div class="dt-grid">{featured}</div>
<p class="center-link"><a class="btn btn-ghost" href="/tours/zurich/">All tours from Zurich</a></p>
</div>
</section>

<section>
<div class="wrap">
<div class="grid-3">
<div class="card"><div class="ic">{ICON['users']}</div><h3>Two simple prices</h3><p>One price per vehicle for 1–3 guests and one for 4–7 guests. No per-person fees, no surprises.</p></div>
<div class="card"><div class="ic">{ICON['pin']}</div><h3>Door to door</h3><p>Your chauffeur picks you up at your hotel in the morning and brings you back in the evening.</p></div>
<div class="card"><div class="ic">{ICON['check']}</div><h3>Book and pay online</h3><p>Choose the date, pay securely by card, Apple Pay or Google Pay and receive instant confirmation.</p></div>
</div>
</div>
</section>
'''
    page += faq(TOUR_FAQ, soft=True)
    page += footer()
    write('tours/index.html', page)


if __name__ == '__main__':
    build_hub()
    for c in CITIES:
        build_city_page(c)
    for t in ZURICH_TOURS:
        build_tour_page(t)
    print('tours ok:', 1 + len(CITIES) + len(ZURICH_TOURS), 'pages')
