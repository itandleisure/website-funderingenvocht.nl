# Nog invullen voor livegang

Zolang `launchReady` in `src/data/site.ts` op `false` staat, is de site een testversie: Google indexeert niets,
`robots.txt` blokkeert alles, er staat een gele balk bovenaan en gele "Nog invullen"-blokken op de pagina's.

## Van Frans

- [x] **Domeinnaam** funderingenvocht.nl geregistreerd en ingevuld in `src/data/site.ts`, `astro.config.mjs`,
  `apps-script/Code.gs` en `public/CNAME`.
- [ ] **DNS** bij de registrar naar GitHub Pages laten wijzen en GitHub Pages aanzetten (Settings > Pages > Source: GitHub Actions).
- [ ] Eventueel funderingvocht.nl registreren als doorverwijzing.
- [ ] **Merknaam** bevestigen ("Fundering & Vocht" is voorlopig).
- [ ] **Bedrijfsgegevens** voor de privacyverklaring: naam, KvK, adres, e-mail (`site.operator`).
- [ ] **Google Sheet + Apps Script** instellen (zie `apps-script/README.md`) en de `/exec`-URL in `site.leadEndpoint` zetten.
- [ ] **Meetcodes**: nieuwe GA4- en Clarity-ID's voor deze site in `site.gaId` en `site.clarityId` (niet die van axarquiahome).
  De cookiebalk verschijnt vanzelf zodra er een ID staat.
- [ ] **Google Search Console** aanmaken na livegang en `sitemap.xml` indienen.
- [ ] **Prijsmodel voor specialisten** (pagina `/voor-specialisten/`).

## Van de eerste specialisten

- [ ] Minimaal 3 bedrijven in het tabblad Specialisten, liefst één per dienst in Rotterdam, Amsterdam en Zaanstad.
- [ ] Prijsindicaties op de kostenpagina's laten controleren door twee specialisten.
- [ ] Per regio: kloppen de regelingen van de gemeente (funderingsloket) en de links?
- [ ] Actuele voorwaarden van de lening funderingsherstel (Fonds Duurzaam Funderingsherstel / SVn).

## Pas daarna

- [ ] `launchReady: true` zetten. Dan gaan de gele blokken weg en mag Google indexeren.
