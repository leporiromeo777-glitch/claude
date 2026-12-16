# Genera sitemap.xml (pagine con canonical e senza noindex) e _redirects (vecchi URL italiani)
import re, datetime
from common import SITE

TODAY = datetime.date.today().isoformat()
REDIRECTS = [('/servizi', '/transfers/'), ('/daytrip', '/tours/zurich/'), ('/chi-siamo', '/about'),
             ('/contatti', '/contact'), ('/termini', '/terms')]


def main():
    urls = []
    for f in sorted(SITE.rglob('*.html')):
        s = f.read_text()
        m = re.search(r'<link rel="canonical" href="([^"]+)">', s)
        if not m or re.search(r'<meta name="robots" content="[^"]*noindex', s):
            continue
        urls.append(m.group(1))
    order = lambda u: (u.count('/'), u)
    urls = sorted(set(urls), key=order)
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    xml += ''.join(f'<url><loc>{u}</loc><lastmod>{TODAY}</lastmod></url>\n' for u in urls)
    xml += '</urlset>\n'
    (SITE / 'sitemap.xml').write_text(xml)
    red = '# Vecchi indirizzi italiani -> nuove pagine inglesi (i parametri, es. gclid, passano da soli)\n'
    for old, new in REDIRECTS:
        red += f'{old:<16} {new:<16} 301\n{old + ".html":<16} {new:<16} 301\n'
    (SITE / '_redirects').write_text(red)
    print('sitemap:', len(urls), 'url')


if __name__ == '__main__':
    main()
