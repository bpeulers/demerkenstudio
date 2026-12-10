#!/usr/bin/env python3
"""Bouwt de statische, vindbare versie van demerkenstudio.nl.

Voor elke pagina, elk project en elke blog wordt een echte HTML-pagina gemaakt met
volledige tekst, titel, beschrijving, canonical, Open Graph en structured data.
Daarnaast: sitemap.xml, robots.txt, llms.txt, llms-full.txt en 404.html.

Gebruik (vanuit de hoofdmap):
    pip install playwright && playwright install chromium
    python3 scripts/build.py
"""
import asyncio, html, json, os, re, socketserver, threading, http.server, subprocess, sys, datetime
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://www.demerkenstudio.nl'
TEMPLATE = open(os.path.join(ROOT, 'scripts/template.html'), encoding='utf-8').read()
CHROME = os.environ.get('CHROME') or ('/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None)

SEG = {'home': '', 'portfolio': 'projecten', 'ondernemers': 'voor-ondernemers', 'werkwijze': 'werkwijze', 'product': 'product-design', 'ai': 'ai-prototyping',
       'artikelen': 'blog', 'about': 'over-mij', 'contact': 'contact', 'voorwaarden': 'algemene-voorwaarden'}

def path_of(l, h):
    p = 'projecten/' + h[5:] if h.startswith('case-') else ('blog/' + h[4:] if h.startswith('art-') else SEG[h])
    return '/' + (p + '/' if p else '')

def case_data():
    js = ("global.window={};require('./js/cases.js');require('./js/articles.js');"
          "console.log(JSON.stringify({nl:window.CASEDATA,arts:window.ARTICLES}))")
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
    def do_GET(self):
        f = os.path.join(ROOT, self.path.split('?')[0].lstrip('/'))
        if self.path.startswith(('/js/', '/css/', '/media/')) and os.path.isfile(f):
            return super().do_GET()
        body = TEMPLATE.replace('{{LANG}}', 'nl').encode()
        self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(body))); self.end_headers(); self.wfile.write(body)

def strip_runtime(h):
    h = re.sub(r'\sstyle="transform:[^"]*"', '', h)
    h = re.sub(r'\sstyle="border-radius:[^"]*"', '', h)
    return h

async def render_all(routes):
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), Handler); port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    out = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {}))
        pg = await b.new_page(viewport={'width': 1440, 'height': 900})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        for l, h in routes:
            await pg.goto(f'http://127.0.0.1:{port}{path_of(l, h)}', wait_until='domcontentloaded')
            await pg.wait_for_function('window.__route!==undefined')
            await pg.wait_for_timeout(150)
            out[(l, h)] = await pg.evaluate("""()=>{
              const keep=[...document.head.querySelectorAll('meta[name="description"],link[rel="canonical"],link[rel="alternate"][hreflang],meta[property^="og:"],meta[name^="twitter:"],script#ld-page')].map(e=>e.outerHTML);
              return {lang:document.documentElement.lang,title:document.title,head:keep,
                header:document.querySelector('header').outerHTML.replace(/ (solid|hide)/g,''),
                menu:document.querySelector('.mmenu').outerHTML,
                app:document.getElementById('app').innerHTML,route:window.__route}}""")
        await b.close()
    srv.shutdown()
    if errs: print('JS errors:', errs); sys.exit(1)
    return out

VER = datetime.datetime.now().strftime('%Y%m%d%H%M')

def page_html(r, noindex=False):
    t = TEMPLATE.replace('{{LANG}}', r['lang'])
    t = re.sub(r'(href="/css/[^"?]+|src="/js/[^"?]+)"', lambda m: m.group(1) + '?v=' + VER + '"', t)
    head = f"<title>{html.escape(r['title'])}</title>\n" + '\n'.join(r['head'])
    if noindex: head += '\n<meta name="robots" content="noindex">'
    t = t.replace('<!--HEAD-->', head, 1)
    t = re.sub(r'<header class="hdr" id="hdr">.*?</header>', lambda m: r['header'], t, count=1, flags=re.S)
    t = re.sub(r'<nav class="mmenu".*?</nav>', lambda m: r['menu'], t, count=1, flags=re.S)
    t = t.replace('<!--APP-->', strip_runtime(r['app']), 1)
    return t

def write(rel, text):
    f = os.path.join(ROOT, rel); os.makedirs(os.path.dirname(f) or ROOT, exist_ok=True)
    open(f, 'w', encoding='utf-8').write(text)

def txt(h):
    h = re.sub(r'<br\s*/?>', '\n', h); h = re.sub(r'</(p|h[1-6]|li)>', '\n', h)
    h = re.sub(r'<li>', '- ', h); h = re.sub(r'<h[1-6]>', '### ', h)
    h = re.sub(r'<[^>]+>', '', h); return html.unescape(re.sub(r'\n{3,}', '\n\n', h)).strip()

def main():
    cd = case_data()
    slugs = [c['slug'] for c in cd['nl']]
    pages = list(SEG.keys())
    arts = ['art-' + a['slug'] for a in cd['arts']['nl']]
    allh = pages + ['case-' + s for s in slugs] + arts
    res = asyncio.run(render_all([('nl', h) for h in allh]))
    for (l, h), r in res.items():
        write(path_of(l, h).lstrip('/') + 'index.html', page_html(r))
    write('404.html', page_html(res[('nl', 'home')], noindex=True))

    today = datetime.date.today().isoformat()
    urls = [f'<url><loc>{SITE}{path_of("nl", h)}</loc><lastmod>{today}</lastmod><priority>{"1.0" if h=="home" else ("0.8" if h in pages else "0.7")}</priority></url>' for h in allh]
    write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join(urls) + '\n</urlset>\n')
    write('robots.txt', 'User-agent: *\nAllow: /\n\n# AI-zoekmachines en assistenten zijn welkom\n'
          + ''.join(f'User-agent: {a}\nAllow: /\n\n' for a in ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'])
          + f'Sitemap: {SITE}/sitemap.xml\n')

    llms = f"""# De Merkenstudio — Bram Peulers, designer en creatief strateeg

> De Merkenstudio is de studio van Bram Peulers uit Hoogland (Amersfoort). Hij helpt ondernemers en mkb-bedrijven een nieuw product, dienst of bedrijf in de markt te zetten: hij denkt mee als creatief strateeg, maakt het als designer (positionering, merk, huisstijl, website, marketingmiddelen) en ontwikkelt het daarna door, op vaste prijs of uurbasis. Daarnaast werkt hij als senior product designer (UX & UI), UX lead en AI-prototyper voor productteams, met 15 jaar ervaring in onder meer energie, finance en verzekeringen. Hij gebruikt AI als creatieve assistent. Persoonlijke portfolio: https://www.brampeulers.com/

## Diensten
- [Voor ondernemers]({SITE}/voor-ondernemers/): van idee tot in de markt; positionering en verhaal, merk en huisstijl, website, marketingmiddelen, lancering en campagne. Werkwijze: kennismaken, startsessie, maken, doorontwikkelen.
- [Voor productteams]({SITE}/product-design/): inhuren als senior product designer (UX & UI) of UX lead.
- [AI-prototyping]({SITE}/ai-prototyping/): van idee naar een werkend prototype in echte code, getest met echte klanten (case: Essent).
- [Werkwijze]({SITE}/werkwijze/): hoe AI als creatieve assistent wordt ingezet, en wat de mens blijft doen.

## Projecten
""" + '\n'.join(f"- [{c['client']} — {c['title']}]({SITE}{path_of('nl', 'case-' + c['slug'])}): {c['role']}, {c['period']}." for c in cd['nl']) + '\n\n## Blog\n' + '\n'.join(f"- [{a['title']}]({SITE}{path_of('nl', 'art-' + a['slug'])}): {a['summary']}" for a in cd['arts']['nl']) + """

## Meer informatie
- [Volledige tekst van alle projecten, blogs en veelgestelde vragen](https://www.demerkenstudio.nl/llms-full.txt)

## Contact
- E-mail: info@demerkenstudio.nl
- Telefoon: +31 6 30 73 10 62
- Adres: Kraailand 21, Hoogland · KVK 88593541
- LinkedIn: https://www.linkedin.com/in/brampeulers/
"""
    write('llms.txt', llms)
    full = ['# De Merkenstudio — projecten en blogs (volledige tekst)\n']
    for c in cd['nl']:
        full.append(f"\n## {c['client']} — {c['title']}\n\nURL: {SITE}{path_of('nl', 'case-' + c['slug'])}\nRol: {c['role']} · Periode: {c['period']}\n\n{txt(c['intro'])}\n")
        for b in c['blocks']:
            if b[0] == 't': full.append(txt(b[1]) + '\n')
            elif b[0] == 'q': full.append('> ' + txt(b[1]).replace('\n', '\n> ') + f'\n> — {b[2]}\n')
            elif b[0] == 'c': full.extend(f"### {x[1]}\n{txt(x[2])}\n" for x in b[1])
    for a in cd['arts']['nl']:
        full.append(f"\n## Blog: {a['title']}\n\nURL: {SITE}{path_of('nl', 'art-' + a['slug'])}\n\n{txt(a['body'])}\n")
    faq = json.loads(re.search(r'const FAQ=(\{.*?\});\n', open(os.path.join(ROOT, 'js/main.js'), encoding='utf-8').read()).group(1))
    names = {'ondernemers': 'Voor ondernemers', 'ai': 'AI-prototyping', 'product': 'Voor productteams (product design)'}
    full.append('\n## Veelgestelde vragen\n')
    for k, qs in faq.items():
        full.append(f"### {names.get(k, k)} ({SITE}{path_of('nl', k)})\n" + '\n'.join(f"**{q}**\n{a}\n" for q, a in qs))
    write('llms-full.txt', '\n'.join(full))
    print(f"Gebouwd: {len(res)} pagina's, sitemap ({len(urls)} URL's), robots.txt, llms.txt, llms-full.txt, 404.html")

if __name__ == '__main__':
    main()
