// Centrale instellingen. Alles met [VUL IN] moet nog worden ingevuld (zie INVULLEN.md).
export const TODO = '[VUL IN]';
export const isFilled = (v?: string) => !!v && !v.startsWith(TODO);

export const site = {
  // false = testmodus: noindex, robots.txt blokkeert alles en gele "nog aanleveren"-blokken zijn zichtbaar.
  launchReady: false,
  brand: 'Fundering & Vocht',
  domain: 'funderingenvocht.nl',
  url: 'https://funderingenvocht.nl',
  tagline: 'Offertes van specialisten in funderingsonderzoek, funderingsherstel en vochtbestrijding',
  operator: {
    name: 'IT & Leisure Solutions', // [VUL IN] juiste bedrijfsnaam controleren
    kvk: `${TODO} KvK-nummer`,
    address: `${TODO} vestigingsadres`,
    email: `${TODO} info@domein.nl`,
  },
  // Web-app-URL van het Google Apps Script (apps-script/README.md). Leeg = formulier staat in testmodus.
  leadEndpoint: `${TODO} https://script.google.com/macros/s/.../exec`,
  // Nieuwe, eigen meetcodes voor deze site (niet die van axarquiahome). Leeg laten = niets laden.
  gaId: '',
  clarityId: '',
  // Hoeveel specialisten maximaal een aanvraag krijgen. Moet gelijk zijn aan MAX_PARTNERS in Code.gs.
  maxOffertes: 3,
};

// Diensten zoals ze in het formulier staan. De waarde gaat mee naar de sheet.
export const diensten = [
  { v: 'funderingsonderzoek', t: 'Funderingsonderzoek', s: 'Quickscan, fase 0 of 1, bij aankoop' },
  { v: 'funderingsherstel', t: 'Funderingsherstel', s: 'Fundering vervangen of verstevigen' },
  { v: 'kelder', t: 'Kelder waterdicht maken', s: 'Lekkage, grondwater, vochtige kelder' },
  { v: 'optrekkend-vocht', t: 'Optrekkend vocht', s: 'Natte muren, zoutuitbloei, kruipruimte' },
  { v: 'weet-niet', t: 'Ik weet het nog niet', s: 'Scheuren, verzakking of iets anders' },
] as const;
export type Dienst = (typeof diensten)[number]['v'];
