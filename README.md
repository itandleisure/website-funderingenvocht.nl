# Fundering & Vocht (leadgen-site)

Statische site in [Astro](https://astro.build) die offerteaanvragen verzamelt voor funderingsonderzoek,
funderingsherstel, kelder waterdicht maken en optrekkend vocht, en die doorstuurt naar maximaal 3 specialisten per postcode.

- `npm install` en `npm run dev` voor lokaal bekijken, `npm run build` voor de productieversie in `dist/`.
- Elke push naar `main` publiceert via GitHub Actions op GitHub Pages (`.github/workflows/deploy.yml`).
- Wat er nog moet gebeuren voor livegang staat in **INVULLEN.md**.

## Waar staat wat

| Wat | Bestand |
|---|---|
| Instellingen, testmodus, formulier-URL, meetcodes | `src/data/site.ts` |
| Menu | `src/data/nav.ts` |
| Teksten dienst-, kosten- en gidspagina's | `src/data/content/*.ts` |
| Regiopagina's | `src/data/plaatsen.ts` |
| Aanvraagformulier | `src/components/LeadForm.astro` |
| Doorsturen naar specialisten (Google Apps Script) | `apps-script/` |

In de teksten staat `<!--cta-->` voor een tussentijdse oproep en `<!--todo:...-->` voor iets dat nog moet worden
aangeleverd (zichtbaar zolang `launchReady` op `false` staat).
