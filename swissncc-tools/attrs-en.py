# Traduce alt / aria-label ricorrenti (sostituzioni esatte).
import sys, re, pathlib
M = {
 'aria-label="Lingua"': 'aria-label="Language"',
 'aria-label="Apri menu"': 'aria-label="Open menu"',
 'aria-label="Scrivici su WhatsApp"': 'aria-label="Message us on WhatsApp"',
 'aria-label="Passeggeri e bagagli"': 'aria-label="Passengers and luggage"',
 'aria-label="Chiudi"': 'aria-label="Close"',
 'alt="Standard Van — Volkswagen nero"': 'alt="Standard Van — black Volkswagen van"',
 'alt="Standard Sedan — berlina nera"': 'alt="Standard Sedan — black sedan"',
 'alt="MPV — Volkswagen Touran nero"': 'alt="MPV — black Volkswagen Touran"',
 'alt="First Class — Mercedes-Benz Classe S"': 'alt="First Class — Mercedes-Benz S-Class"',
 'alt="Business Van — Mercedes-Benz Classe V"': 'alt="Business Van — Mercedes-Benz V-Class"',
 'alt="Business Sedan — Mercedes-Benz Classe E"': 'alt="Business Sedan — Mercedes-Benz E-Class"',
 'alt="Zermatt e il Cervino"': 'alt="Zermatt and the Matterhorn"',
 'alt="Panorama di Davos Platz"': 'alt="View of Davos Platz"',
 'alt="Monte Titlis"': 'alt="Mount Titlis"',
 'alt="Monte Rigi"': 'alt="Mount Rigi"',
 'alt="Monte Pilatus"': 'alt="Mount Pilatus"',
 'alt="Mercedes nera su strada alpina svizzera"': 'alt="Black Mercedes on a Swiss alpine road"',
 'alt="Lucerna — Ponte della Cappella"': 'alt="Lucerne — Chapel Bridge"',
 'alt="Lauterbrunnen e Grindelwald"': 'alt="Lauterbrunnen and Grindelwald"',
 'alt="La flotta Swiss NCC"': 'alt="The Swiss NCC fleet"',
 'alt="Cliente al lavoro a bordo di una Mercedes Swiss NCC"': 'alt="Client working on board a Swiss NCC Mercedes"',
 'alt="Cascate del Reno"': 'alt="Rhine Falls"',
 'alt="Berna — centro storico"': 'alt="Bern — old town"',
 'alt="Basilea — cattedrale e Reno"': 'alt="Basel — cathedral and the Rhine"',
 'alt="Autista Swiss NCC accoglie i clienti all\'aeroporto"': 'alt="Swiss NCC chauffeur welcoming clients at the airport"',
 '>Mercedes Classe E <': '>Mercedes E-Class <', '>Mercedes Classe V <': '>Mercedes V-Class <', '>Mercedes Classe S <': '>Mercedes S-Class <',
}
for f in sys.argv[1:]:
    p = pathlib.Path(f); s = p.read_text()
    for a, b in M.items(): s = s.replace(a, b)
    p.write_text(s)
