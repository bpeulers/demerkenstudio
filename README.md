# De Merkenstudio — website

Statische website (HTML, CSS en JavaScript) voor https://demerkenstudio.nl, in dezelfde stijl en met dezelfde techniek als www.brampeulers.com.

## Pagina's

`/` · `/projecten/` · `/projecten/<slug>/` · `/product-design/` · `/huisstijl/` · `/websites/` · `/blog/` · `/blog/<slug>/` · `/over-mij/` · `/contact/`

Oude WordPress-adressen (`/portfolio-item/...`, oude blogadressen, `/category/...`) worden in `vercel.json` doorgestuurd naar de nieuwe pagina's.

## Structuur

```
scripts/template.html  # Bron-template (header, logo, menu)
scripts/build.py       # Genereert alle pagina's, sitemap, robots.txt, llms.txt
css/style.css          # Opmaak (gelijk aan brampeulers.com + aanvullingen onderaan)
js/main.js             # Routing, pagina-inhoud, animaties
js/cases.js            # Inhoud van de projectpagina's
js/articles.js         # Inhoud van de blogs
media/                 # Afbeeldingen (WebP)
```

## Na een wijziging opnieuw bouwen

```bash
pip install playwright && playwright install chromium
python3 scripts/build.py
```

## Online zetten (Vercel)

1. Maak op GitHub een nieuwe repository, bijvoorbeeld `demerkenstudio`, en upload de inhoud van deze map.
2. Importeer de repository in Vercel (Framework preset: *Other*, geen build-commando, output: hoofdmap).
3. Koppel het domein demerkenstudio.nl in Vercel en zet bij Mijndomein de DNS-records die Vercel aangeeft.

## Nog toevoegen

- `media/algemene-voorwaarden-de-merkenstudio.pdf` (de algemene voorwaarden; nu nog te vinden op de oude WordPress-site).
