# Genera /transfers/ (dalla vecchia pagina Servizi), le pagine delle tratte e /hourly-hire.
import json, re
from urllib.parse import quote
from common import *

CFG = json.loads((SITE / 'site-config.json').read_text())

ROUTES = [
    {'slug': 'zurich-airport-to-zermatt', 'to': 'Zermatt', 'img': 'zermatt-cervino.webp', 'alt': 'Zermatt and the Matterhorn', 'km': '240 km', 'time': '3.5–4 hours',
     'lead': 'Private transfer from Zurich Airport to Zermatt at a fixed price. Zermatt is car-free: we drive you to Täsch, at the foot of the Matterhorn valley, and see you onto the shuttle train for the last few minutes.',
     'about': ['Zermatt is one of the few car-free resorts in the Alps, so every road transfer ends in Täsch, the last village you can reach by car. Your chauffeur drops you at the Matterhorn Terminal, right next to the Zermatt Shuttle train, which runs every 20 minutes and reaches the village in about 12 minutes.',
               'The drive from Zurich Airport takes about 3.5 to 4 hours, depending on the season and the route. With a private transfer you travel door to door with all your luggage and ski equipment, without changing trains in Bern or Visp.'],
     'good': ['Electric taxis and hotel shuttles wait at Zermatt station to take you to your hotel.', 'Plenty of room for skis, snowboards and large suitcases: tell us what you bring when you book.', 'Book your return transfer from Täsch at the same time and travel without stress at the end of your holiday.'],
     'faq': [('Can you drive us all the way to Zermatt?', 'No private vehicle can enter Zermatt. We drop you at the Täsch Matterhorn Terminal, next to the Zermatt Shuttle train, which takes about 12 minutes to the village.'),
             ('How long is the transfer from Zurich Airport to Zermatt?', 'About 3.5 to 4 hours to Täsch, depending on traffic, the season and the route.')]},
    {'slug': 'zurich-airport-to-st-moritz', 'to': 'St. Moritz', 'img': 'chi-siamo-strada.webp', 'alt': 'Mercedes on a Swiss alpine road', 'km': '215 km', 'time': 'about 3 hours',
     'lead': 'Private transfer from Zurich Airport to St. Moritz at a fixed price, door to door, with a professional chauffeur who knows the alpine roads in every season.',
     'about': ['The route to St. Moritz crosses Graubünden via Chur and one of the scenic alpine passes into the Engadin valley. The drive takes about 3 hours and your chauffeur chooses the best road for the season and the weather.',
               'Travelling by private car means no changes between trains, no carrying luggage across stations and a direct drop-off at your hotel or chalet in St. Moritz, Celerina, Pontresina or Silvaplana.'],
     'good': ['We monitor your flight and adjust the pickup if you land early or late.', 'Room for skis, golf bags and extra luggage on request.', 'Perfect for winter events in the Engadin: book early for the busiest weeks.'],
     'faq': [('How long is the transfer from Zurich Airport to St. Moritz?', 'About 3 hours in normal traffic. In winter or with snow, the trip can take a little longer: we always plan the departure time with you.'),
             ('Can you also drive us to Pontresina, Celerina or Silvaplana?', 'Yes, we drive you to any address in the Engadin valley at a fixed price agreed before you book.')]},
    {'slug': 'zurich-airport-to-davos', 'to': 'Davos Platz', 'name': 'Davos', 'img': 'davos-platz.webp', 'alt': 'View of Davos Platz', 'km': '160 km', 'time': '2–2.5 hours',
     'lead': 'Private transfer from Zurich Airport to Davos and Klosters at a fixed price, for ski holidays, conferences and the World Economic Forum.',
     'about': ['Davos is about 2 to 2.5 hours from Zurich Airport, via Landquart and the Prättigau valley. Your chauffeur takes you straight to your hotel, conference venue or chalet in Davos Platz, Davos Dorf or Klosters.',
               'For business travellers, the trip is a chance to work in peace: our Business Sedan and Business Van are quiet, spacious and discreet, ideal for calls and preparation on the way.'],
     'good': ['During the World Economic Forum in January demand is very high: book as early as possible.', 'Space for ski equipment and luggage for the whole family.', 'Return transfers and hourly hire in Davos available on request.'],
     'faq': [('How long is the transfer from Zurich Airport to Davos?', 'About 2 to 2.5 hours, depending on traffic and road conditions.'),
             ('Do you provide transfers during the World Economic Forum?', 'Yes. We recommend booking well in advance, as vehicles are in high demand during the WEF week.')]},
    {'slug': 'zurich-airport-to-interlaken', 'to': 'Interlaken', 'img': 'dt-lauterbrunnen.webp', 'alt': 'Lauterbrunnen valley near Interlaken', 'km': '130 km', 'time': 'about 2 hours',
     'lead': 'Private transfer from Zurich Airport to Interlaken at a fixed price: the gateway to the Jungfrau region, Lauterbrunnen, Wengen and Mürren.',
     'about': ['Interlaken lies between Lake Thun and Lake Brienz, about 2 hours from Zurich Airport. Your chauffeur picks you up in the arrivals hall and takes you directly to your hotel, with no changes and no luggage to carry.',
               'From Interlaken we also drive you further into the valleys. For Wengen and Mürren, which are car-free, we take you to Lauterbrunnen, where the trains and cable cars to the villages depart.'],
     'good': ['Flight monitoring and 60 minutes of waiting included at the airport.', 'Ideal for families: child seats free of charge on request.', 'Combine your transfer with a stop in Lucerne on the way.'],
     'faq': [('How long is the transfer from Zurich Airport to Interlaken?', 'About 2 hours in normal traffic.'),
             ('Can you take us to Wengen or Mürren?', 'Both villages are car-free. We drive you to Lauterbrunnen, where trains and cable cars leave for Wengen and Mürren.')]},
    {'slug': 'zurich-airport-to-grindelwald', 'to': 'Grindelwald', 'img': 'dt-lauterbrunnen-2.webp', 'alt': 'The Jungfrau region in the Bernese Oberland', 'km': '150 km', 'time': '2–2.5 hours',
     'lead': 'Private transfer from Zurich Airport to Grindelwald at a fixed price, straight to your hotel or chalet at the foot of the Eiger.',
     'about': ['Grindelwald is about 2 to 2.5 hours from Zurich Airport. Unlike Wengen or Mürren, it can be reached by car, so your chauffeur drops you right at your door.',
               'It is a perfect base for skiing and hiking in the Jungfrau region and for the excursion to the Jungfraujoch. Travelling privately, you arrive rested and without changing trains in Interlaken.'],
     'good': ['Plenty of space for skis, boots and winter luggage.', 'We adjust the pickup time if your flight is delayed.', 'Return transfer to Zurich Airport or onward to another resort on request.'],
     'faq': [('How long is the transfer from Zurich Airport to Grindelwald?', 'About 2 to 2.5 hours, depending on traffic and the season.'),
             ('Do you drive to chalets outside the village centre?', 'Yes, we drive you to the exact address of your hotel or chalet in Grindelwald.')]},
    {'slug': 'zurich-airport-to-lucerne', 'to': 'Lucerne', 'img': 'dt-lucerna.webp', 'alt': 'Lucerne and the Chapel Bridge', 'km': '65 km', 'time': 'about 1 hour',
     'lead': 'Private transfer from Zurich Airport to Lucerne at a fixed price, to your hotel in the city or a resort on the lake.',
     'about': ['Lucerne is about one hour from Zurich Airport. Your chauffeur meets you in the arrivals hall and drives you directly to your hotel in the old town or to the resorts around Lake Lucerne.',
               'It is the ideal start to a stay in central Switzerland: from Lucerne you can book our private day tours to Pilatus, Rigi and Titlis with the same chauffeur service.'],
     'good': ['Meet and greet in the arrivals hall with a name sign.', 'Fixed price agreed before you book: no meter, no surprises.', 'Combine it with a private day tour from Lucerne.'],
     'faq': [('How long is the transfer from Zurich Airport to Lucerne?', 'About one hour in normal traffic.'),
             ('Can you drive us to hotels around the lake?', 'Yes, we drive to any address around Lake Lucerne at a fixed price.')]},
    {'slug': 'zurich-airport-to-geneva', 'to': 'Geneva', 'img': 'home-berlina.webp', 'alt': 'Swiss NCC chauffeur welcoming clients', 'km': '280 km', 'time': '3–3.5 hours',
     'lead': 'Private long-distance transfer from Zurich Airport to Geneva at a fixed price, door to door and with all your luggage.',
     'about': ['The drive from Zurich Airport to Geneva takes about 3 to 3.5 hours along the Swiss plateau. It is a comfortable alternative to the train when you travel with luggage, with children or in a group.',
               'On request we can stop on the way in Bern, Lausanne or along Lake Geneva, and we drive you to any address in Geneva, including Geneva Airport and the international organisations.'],
     'good': ['Work or rest on board: our business vehicles are quiet and spacious.', 'Stops on the way can be added when you book.', 'Fixed price for the whole vehicle, not per person.'],
     'faq': [('How long is the transfer from Zurich Airport to Geneva?', 'About 3 to 3.5 hours, depending on traffic.'),
             ('Can we stop in Bern or Lausanne on the way?', 'Yes. Tell us when you book and we include the stop in your fixed price.')]},
    {'slug': 'zurich-airport-to-lugano', 'to': 'Lugano', 'img': 'team-flotta.webp', 'alt': 'The Swiss NCC fleet', 'km': '220 km', 'time': 'about 3 hours',
     'lead': 'Private transfer from Zurich Airport to Lugano and Ticino at a fixed price, through the Gotthard to Italian-speaking Switzerland.',
     'about': ['The transfer from Zurich Airport to Lugano takes about 3 hours via the Gotthard road tunnel. During holiday weekends there can be queues at the tunnel, and our chauffeurs plan the best route and departure time with you.',
               'We drive you to any address in Lugano, Ascona, Locarno or around the lakes, and continue to northern Italy on request: Como, Milan and the Milan airports.'],
     'good': ['Your chauffeur checks the Gotthard traffic before departure.', 'Onward transfers to Como, Milan and Malpensa on request.', 'Also available: our chauffeur service in Lugano.'],
     'faq': [('How long is the transfer from Zurich Airport to Lugano?', 'About 3 hours in normal traffic. On busy holiday weekends the Gotthard tunnel can add waiting time.'),
             ('Do you also drive from Lugano to Zurich Airport?', 'Yes, every route is also available in the opposite direction, at a fixed price.')]},
]

WHY = f'''
<section class="soft-bg">
<div class="wrap">
<div class="head center"><span class="eyebrow">Why Swiss NCC</span><h2>A private driver you can rely on</h2></div>
<div class="grid-3">
<div class="card"><div class="ic">{ICON['clock']}</div><h3>Fixed price, no surprises</h3><p>Your price is agreed before departure and never changes: no meter, no hidden fees, free cancellation up to 24 hours before.</p></div>
<div class="card"><div class="ic">{ICON['plane']}</div><h3>Flight monitoring &amp; meet &amp; greet</h3><p>We track your flight and adjust the pickup. Your chauffeur waits in the arrivals hall with a name sign, with 60 minutes of waiting included.</p></div>
<div class="card"><div class="ic">{ICON['car']}</div><h3>Mercedes fleet</h3><p>Sedans, vans and the Mercedes S-Class for business and leisure, with space for luggage, skis and child seats.</p></div>
</div>
</div>
</section>
'''


def rname(r):
    return r.get('name', r['to'])


def route_links(exclude=None):
    return ''.join(f'<a class="lp-route" href="/transfers/{r["slug"]}/"><b>Zurich Airport → {esc(rname(r))}</b><span>{r["time"]}</span></a>\n'
                   for r in ROUTES if r['slug'] != exclude)


def build_route(r):
    path = f"/transfers/{r['slug']}/"
    name = rname(r)
    book = f"/prenota?from={quote('Zurich Airport')}&to={quote(r['to'])}"
    crumbs = [('Home', '/'), ('Transfers', '/transfers/'), (f'Zurich Airport to {name}', path)]
    title = f'Zurich Airport to {name} Transfer | Private Driver, Fixed Price | Swiss NCC'
    desc = f'Private transfer from Zurich Airport to {name}: {r["km"]}, {r["time"]}. Fixed price, flight monitoring, meet & greet and Mercedes fleet. Book and pay online.'
    good = ''.join(f'<li>{ICON["check"]}{esc(g)}</li>' for g in r['good'])
    faq_items = r['faq'] + [
        ('How much does the transfer cost?', 'Enter your exact pickup and drop-off address in the booking form to see your fixed price immediately. The price is per vehicle, not per person, and it does not change after booking.'),
        ('What if my flight is delayed?', 'We monitor your flight and adjust the pickup at no extra cost. At the airport, 60 minutes of waiting from landing are included.'),
    ]
    ld = {'@context': 'https://schema.org', '@type': 'Service', 'serviceType': 'Private airport transfer',
          'name': f'Zurich Airport to {name} private transfer', 'description': r['lead'], 'url': BASE + path,
          'areaServed': [{'@type': 'Place', 'name': 'Zurich Airport'}, {'@type': 'Place', 'name': name}],
          'provider': {'@type': 'LocalBusiness', 'name': 'Swiss NCC', 'url': BASE + '/', 'telephone': '+41767565725'}}
    page = head(title, desc, path, img=r['img'], jsonld=[ld, crumbs_ld(crumbs), faq_ld(faq_items)])
    page += header('transfers')
    page += f'''
<section class="lp-hero">
<div class="wrap">
{crumbs_html(crumbs)}
<span class="eyebrow">Private transfer · Zurich Airport (ZRH)</span>
<h1>Zurich Airport to <span>{esc(name)}</span></h1>
<p class="lp-sub">{esc(r['lead'])}</p>
<div class="btns">
<a class="btn btn-gold" href="{book}">See your fixed price</a>
{wa_button(f'Hi! I would like a quote for a private transfer from Zurich Airport to {name}.', 'Get a quote on WhatsApp')}
</div>
<div class="route-facts"><span>{ICON['pin']}<b>{r['km']}</b> distance</span><span>{ICON['clock']}<b>{r['time']}</b> by car</span><span>{ICON['users']}<b>1–12</b> passengers</span></div>
</div>
</section>

<section>
<div class="wrap route-cols">
<div>
<span class="eyebrow">The route</span>
<h2>Your transfer to {esc(name)}</h2>
<p>{esc(r['about'][0])}</p>
<p>{esc(r['about'][1])}</p>
</div>
<div class="route-side">
<img src="/{r['img']}" alt="{esc(r.get('alt', name))}" loading="lazy">
<h3>Good to know</h3>
<ul class="inc">{good}</ul>
</div>
</div>
</section>
'''
    page += WHY
    page += f'''
<section>
<div class="wrap">
<div class="head center"><span class="eyebrow">Popular routes</span><h2>Other transfers from Zurich Airport</h2></div>
<div class="lp-routes">
{route_links(r['slug'])}</div>
</div>
</section>
'''
    page += faq(faq_items, soft=True)
    page += cta_band('Ready to <span>go?</span>', f'Enter your addresses and see your fixed price for Zurich Airport – {esc(name)} in one minute.', book)
    page += footer()
    write(path.strip('/') + '/index.html', page)


def build_hub():
    """/transfers/ — parte dal contenuto della vecchia pagina Servizi (già tradotta)."""
    src = (Path(__file__).resolve().parent / 'source' / 'servizi.html').read_text()
    body = src[src.index('</header>') + len('</header>'):src.index('<footer>')]
    body = re.sub(r'<div class="phead">.*?</div>\s*</div>', f'''<div class="phead">
<div class="wrap">
{crumbs_html([('Home', '/'), ('Transfers', '/transfers/')])}
<span class="eyebrow">Private transfers</span>
<h1>Private transfers in Switzerland, <span>at a fixed price</span></h1>
<p>Airport transfers, city-to-city rides and ski resort transfers with a professional chauffeur. Your price is fixed before you book and never changes.</p>
<div class="btns phead-btns"><a class="btn btn-gold" href="/prenota">See your fixed price</a></div>
</div>
</div>''', body, count=1, flags=re.S)
    # coerenza con i termini: 60 minuti di attesa inclusi in aeroporto
    body = body.replace('Your driver waits even if the flight is delayed, with 15 minutes of free waiting.',
                        'Your driver waits even if the flight is delayed, with 60 minutes of free waiting from landing.')
    # la card "a ore" porta alla nuova pagina Hourly Hire
    body = body.replace('<h3>Chauffeur by the hour</h3>', '<h3><a href="/hourly-hire">Chauffeur by the hour</a></h3>')
    routes = f'''
<!-- TRATTE -->
<section class="soft-bg">
<div class="wrap">
<div class="head center"><span class="eyebrow">Popular routes</span><h2>Transfers from Zurich Airport</h2>
<p>Fixed-price private transfers to the main Swiss destinations. Every route is also available in the opposite direction.</p></div>
<div class="lp-routes">
{route_links()}<a class="lp-route" href="/zurich-airport-chauffeur-service"><b>All routes from Zurich Airport</b><span>see more</span></a>
</div>
</div>
</section>
'''
    body = body.replace('<!-- BAND -->', routes + '\n<!-- BAND -->', 1)
    body = body.replace('href="/contatti"', 'href="/contact"').replace("href='/contatti'", "href='/contact'")
    crumbs = [('Home', '/'), ('Transfers', '/transfers/')]
    title = 'Private Transfers in Switzerland | Airport & City Chauffeur | Swiss NCC'
    desc = 'Private transfers in Switzerland at a fixed price: Zurich Airport, city-to-city and ski resorts like Zermatt, St. Moritz and Davos. Mercedes fleet, flight monitoring, book online.'
    page = head(title, desc, '/transfers/', img='home-berlina.webp', jsonld=[crumbs_ld(crumbs)])
    page += header('transfers') + body + footer()
    # percorsi assoluti per le immagini (la pagina sta in /transfers/)
    page = re.sub(r'src="(?!/|https?:|data:)([^"]+)"', r'src="/\1"', page)
    write('transfers/index.html', page)


def build_hourly():
    path = '/hourly-hire'
    veh = [('Business Sedan', 'Mercedes E-Class or similar', 'car-e-class.webp', 'Up to 2 passengers'),
           ('Business Van', 'Mercedes V-Class or similar', 'car-v-class.webp', 'Up to 6 passengers'),
           ('First Class', 'Mercedes S-Class or similar', 'car-s-class.webp', 'Up to 2 passengers')]
    P = CFG['pricing']['vehicles']
    cards = ''.join(f'''<div class="veh hr-veh">
<div class="veh-img"><img src="/{img}?v=5" alt="{esc(n)} — {esc(m)}" loading="lazy"></div>
<div class="veh-b"><h3>{esc(n)}</h3><p class="veh-or">{esc(m)}</p><p class="hr-pax">{esc(pax)}</p>
<div class="hr-rate" data-veh="{esc(n)}"><span class="hr-val">CHF {P.get(n, {}).get('hour', '')} / hour</span></div>
<a class="btn btn-ghost" href="/?type=ore#qbform">Book by the hour</a></div>
</div>''' for n, m, img, pax in veh)
    faq_items = [
        ('What is the minimum booking?', 'Hourly hire starts from 2 hours. Each booked hour includes 40 km; longer distances can be added as a transfer.'),
        ('Can I change the programme during the day?', 'Yes. Your chauffeur stays with you for the hours booked and follows your schedule: meetings, shopping, restaurants or sightseeing.'),
        ('Can I extend the booking on the day?', 'Usually yes, depending on availability. Ask your chauffeur and we confirm the extra time and its price.'),
        ('Do you offer hourly hire outside Zurich?', 'Yes, in all of Switzerland. For services starting far from Zurich, travel time may be added: we confirm the price before you book.'),
    ]
    crumbs = [('Home', '/'), ('Hourly hire', path)]
    title = 'Chauffeur by the Hour in Zurich & Switzerland | Hourly Hire | Swiss NCC'
    desc = 'Hire a private chauffeur by the hour in Zurich and across Switzerland: business meetings, roadshows, shopping and events. Mercedes fleet, from 2 hours, book online.'
    ld = {'@context': 'https://schema.org', '@type': 'Service', 'serviceType': 'Chauffeur hourly hire', 'name': 'Chauffeur by the hour',
          'url': BASE + path, 'areaServed': 'Switzerland', 'description': desc,
          'provider': {'@type': 'LocalBusiness', 'name': 'Swiss NCC', 'url': BASE + '/', 'telephone': '+41767565725'}}
    page = head(title, desc, path, img='hero-business.webp', jsonld=[ld, crumbs_ld(crumbs), faq_ld(faq_items)])
    page += header('hourly')
    page += f'''
<section class="lp-hero">
<div class="wrap">
{crumbs_html(crumbs)}
<span class="eyebrow">Hourly hire</span>
<h1>Your chauffeur <span>by the hour</span></h1>
<p class="lp-sub">A private driver at your disposal in Zurich and across Switzerland: business meetings, roadshows, shopping, events or a day out. You decide the schedule and the stops.</p>
<div class="btns">
<a class="btn btn-gold" href="/?type=ore#qbform">Book by the hour</a>
{wa_button('Hi! I would like to book a chauffeur by the hour.', 'Ask on WhatsApp')}
</div>
<div class="route-facts"><span>{ICON['clock']}<b>From 2 hours</b></span><span>{ICON['pin']}<b>40 km</b> included per hour</span><span>{ICON['car']}<b>Mercedes</b> fleet</span></div>
</div>
</section>

<section>
<div class="wrap">
<div class="head center"><span class="eyebrow">Hourly rates</span><h2>Choose your vehicle</h2><p>Price per vehicle and per hour, chauffeur and fuel included.</p></div>
<div class="hr-grid">{cards}</div>
</div>
</section>

<section class="soft-bg">
<div class="wrap">
<div class="grid-3">
<div class="card"><div class="ic">{ICON['users']}</div><h3>Business &amp; roadshows</h3><p>Several meetings in one day, with a chauffeur waiting outside each venue. Work on board between appointments.</p></div>
<div class="card"><div class="ic">{ICON['pin']}</div><h3>Shopping &amp; sightseeing</h3><p>Bahnhofstrasse, the old town and the lake: your driver follows your pace and looks after your bags.</p></div>
<div class="card"><div class="ic">{ICON['clock']}</div><h3>Events &amp; evenings out</h3><p>Dinners, concerts and gala evenings: arrive in style and go home safely, without looking for a taxi.</p></div>
</div>
</div>
</section>
'''
    page += faq(faq_items)
    page += cta_band('Book your <span>chauffeur</span>', 'Choose the date, the hours and the vehicle: you see the price immediately and pay online.', '/?type=ore#qbform')
    page += footer()
    write('hourly-hire.html', page)


if __name__ == '__main__':
    build_hub()
    for r in ROUTES:
        build_route(r)
    build_hourly()
    print('transfers ok:', 2 + len(ROUTES), 'pages')
