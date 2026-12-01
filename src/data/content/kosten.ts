import type { Page } from '../types';

const U = '2026-11-07';
const verify = '<!--todo:prijzen laten controleren door twee aangesloten specialisten en jaarlijks bijwerken-->';

export const kosten: Page[] = [
  {
    slug: 'kosten-funderingsonderzoek',
    kind: 'kosten',
    crumb: 'Kosten funderingsonderzoek',
    title: 'Wat kost een funderingsonderzoek? Prijzen per fase (2026)',
    description: 'Een funderingsonderzoek kost van een paar honderd euro voor een quickscan tot een paar duizend euro met inspectieput. Bekijk de prijzen per fase en wat de prijs bepaalt.',
    h1: 'Wat kost een funderingsonderzoek?',
    lead: 'Een quickscan kost een paar honderd euro, een volledig onderzoek met inspectieput en houtonderzoek een paar duizend euro. Hieronder de prijzen per fase, wat de prijs bepaalt en hoe je bespaart.',
    dienst: 'funderingsonderzoek',
    formTitle: 'Vergelijk prijzen van onderzoeksbureaus',
    updated: U,
    body: `
<h2 id="tabel">Prijzen per fase</h2>
<div class="table-scroll"><table>
  <thead><tr><th>Onderzoek</th><th>Wat zit erin</th><th>Indicatie per woning</th></tr></thead>
  <tbody>
    <tr><td>Quickscan of fase 0</td><td>Archief, visuele inspectie, eerste meting</td><td>€ 350 – € 1.000</td></tr>
    <tr><td>Fase 1</td><td>Inspectieput, houtmonsters, hoogte- en scheefstandmeting, rapport</td><td>€ 2.000 – € 5.000</td></tr>
    <tr><td>Fase 2</td><td>Extra putten, sondering, monitoring, herstelplan</td><td>vanaf € 1.500</td></tr>
    <tr><td>Blokonderzoek (per woning)</td><td>Fase 1 voor een heel bouwblok</td><td>vaak € 1.000 – € 2.500</td></tr>
  </tbody>
</table></div>
<p class="note">Indicaties inclusief btw, gebaseerd op gangbare marktprijzen. De werkelijke prijs hoor je pas na een offerte.</p>
${verify}

<h2 id="factoren">Wat bepaalt de prijs?</h2>
<ul>
  <li><strong>De fase:</strong> graven en laboratoriumonderzoek maken fase 1 duurder dan een quickscan.</li>
  <li><strong>Bereikbaarheid:</strong> een inspectieput in de voortuin is goedkoper dan binnen of onder een betonvloer.</li>
  <li><strong>Grootte en type woning:</strong> een vrijstaande woning vraagt meer meetpunten dan een tussenwoning.</li>
  <li><strong>Aantal woningen:</strong> bij een blokonderzoek worden de vaste kosten gedeeld.</li>
  <li><strong>Spoed:</strong> bij een aankoop met een korte termijn rekenen sommige bureaus een toeslag.</li>
  <li><strong>Herstel van bestrating of vloer:</strong> zit dat in de prijs of niet? Vraag het na.</li>
</ul>
<!--cta-->

<h2 id="besparen">Zo bespaar je op een funderingsonderzoek</h2>
<ul>
  <li>Begin met een quickscan als je nog geen duidelijke signalen ziet.</li>
  <li>Doe het onderzoek samen met de buren in je bouwblok.</li>
  <li>Kijk of je gemeente een regeling of funderingsloket heeft. Sommige gemeenten vergoeden (een deel van) het onderzoek in risicogebieden. Zie <a href="/subsidie-funderingsherstel/">subsidie en lening</a>.</li>
  <li>Vergelijk offertes. Prijsverschillen van honderden euro's voor hetzelfde onderzoek zijn normaal.</li>
</ul>

<h2 id="aankoop">Kosten bij aankoop van een huis</h2>
<p>Overweeg je een woning te kopen, dan kun je de kosten van het onderzoek soms met de verkoper bespreken, zeker als die zelf geen rapport heeft. Neem een ontbindende voorwaarde voor de uitkomst op in de koopovereenkomst. Lees meer in <a href="/funderingsonderzoek-verplicht/">is een funderingsonderzoek verplicht?</a></p>
`,
    faq: [
      { q: 'Wat kost een funderingsonderzoek fase 0?', a: 'Een fase 0 of quickscan kost doorgaans tussen € 350 en € 1.000 per woning, afhankelijk van wat er precies in zit en of er wordt gemeten.' },
      { q: 'Wat kost een funderingsonderzoek fase 1?', a: 'Reken op € 2.000 tot € 5.000 per woning voor een onderzoek met inspectieput, houtonderzoek en metingen. In een blok ligt de prijs per woning lager.' },
      { q: 'Zijn de kosten van een funderingsonderzoek aftrekbaar?', a: 'Voor een eigen woning zijn kosten van onderzoek en onderhoud niet aftrekbaar van de inkomstenbelasting. Kosten die direct samenhangen met de aankoop kunnen in sommige gevallen wel meegefinancierd worden. Vraag je hypotheekadviseur.' },
    ],
    related: ['funderingsonderzoek', 'funderingsonderzoek/fase-0-1-2', 'kosten-funderingsherstel'],
  },
  {
    slug: 'kosten-funderingsherstel',
    kind: 'kosten',
    crumb: 'Kosten funderingsherstel',
    title: 'Wat kost funderingsherstel? Prijzen per woning en per m² (2026)',
    description: 'Funderingsherstel kost voor een tussenwoning al snel € 50.000 tot € 120.000. Bekijk prijzen per methode, per m², wat de prijs bepaalt en hoe je het financiert.',
    h1: 'Wat kost funderingsherstel?',
    lead: 'Funderingsherstel is een van de duurste ingrepen aan een huis. Voor een gemiddelde tussenwoning ligt de prijs meestal tussen € 50.000 en € 120.000. Hieronder zie je waar dat bedrag van afhangt en hoe je het kunt betalen.',
    dienst: 'funderingsherstel',
    formTitle: 'Vergelijk prijzen van funderingsherstellers',
    updated: U,
    body: `
<h2 id="tabel">Prijzen per methode</h2>
<div class="table-scroll"><table>
  <thead><tr><th>Methode</th><th>Wanneer</th><th>Indicatie per tussenwoning</th></tr></thead>
  <tbody>
    <tr><td>Paalkophuitwisseling</td><td>Alleen de paalkoppen zijn aangetast</td><td>€ 30.000 – € 60.000</td></tr>
    <tr><td>Nieuwe fundering van binnenuit</td><td>Palen of fundering ernstig aangetast</td><td>€ 60.000 – € 120.000</td></tr>
    <tr><td>Tafelconstructie of van buitenaf</td><td>Binnen werken lastig of ongewenst</td><td>€ 70.000 – € 150.000</td></tr>
    <tr><td>Grondinjectie (ondiepe fundering)</td><td>Fundering op staal in geschikte grond</td><td>€ 15.000 – € 50.000</td></tr>
  </tbody>
</table></div>
<p class="note">Indicaties inclusief btw, voor een gemiddelde tussenwoning, exclusief bijkomende kosten. De werkelijke prijs hangt sterk af van de woning en de ondergrond.</p>
${verify}

<h2 id="m2">Kosten per m²</h2>
<p>Herstellers rekenen vaak met een prijs per vierkante meter grondoppervlak (de oppervlakte van de begane grond). Voor complete vervanging ligt dat ruwweg tussen € 1.000 en € 2.000 per m². Een tussenwoning van 50 m² komt dan uit op € 50.000 tot € 100.000. Een prijs per m² is een grove schatting; de offerte op basis van onderzoek is leidend.</p>

<h2 id="bijkomend">Bijkomende kosten</h2>
<ul>
  <li>Funderingsonderzoek en herstelontwerp door een constructeur.</li>
  <li>Omgevingsvergunning (leges verschillen per gemeente).</li>
  <li>Tijdelijke woonruimte en opslag van spullen tijdens het werk.</li>
  <li>Nieuwe begane-grondvloer, leidingen en afwerking als de vloer eruit moet.</li>
  <li>Herstel van scheuren, kozijnen en tuin.</li>
  <li>Toezicht en eventueel bouwbegeleiding.</li>
</ul>
<!--cta-->

<h2 id="factoren">Wat bepaalt de prijs?</h2>
<ul>
  <li><strong>Methode:</strong> paalkoppen vervangen is veel goedkoper dan een complete nieuwe fundering.</li>
  <li><strong>Diepte van de draagkrachtige zandlaag:</strong> hoe dieper, hoe langer en duurder de palen.</li>
  <li><strong>Aantal woningen:</strong> per woning is herstel in een blok goedkoper.</li>
  <li><strong>Bereikbaarheid:</strong> smalle straten, geen kraanruimte of een kelder maken het duurder.</li>
  <li><strong>Afwerking:</strong> wat zit er in de offerte en wat moet je zelf regelen?</li>
</ul>

<h2 id="verzakking">Verzakking herstellen zonder volledig funderingsherstel</h2>
<p>Niet elke verzakking betekent een nieuwe fundering. Is de zakking gestopt, wat blijkt uit metingen over langere tijd, dan kan het soms bij het herstel van scheuren en kozijnen blijven. Een onderzoek met monitoring geeft daar uitsluitsel over.</p>

<h2 id="financieren">Hoe betaal je funderingsherstel?</h2>
<ul>
  <li><strong>Lening funderingsherstel:</strong> via het Fonds Duurzaam Funderingsherstel, ook voor eigenaren die geen gewone lening kunnen krijgen.</li>
  <li><strong>Gemeentelijke regelingen:</strong> sommige gemeenten geven een bijdrage of extra gunstige lening.</li>
  <li><strong>Hypotheek verhogen:</strong> als de waarde van de woning dat toelaat.</li>
</ul>
<p>Alles over regelingen lees je op <a href="/subsidie-funderingsherstel/">subsidie, fonds en lening voor funderingsherstel</a>.</p>
`,
    faq: [
      { q: 'Wat kost funderingsherstel voor een rijtjeshuis?', a: 'Voor een gemiddelde tussenwoning ligt het meestal tussen € 50.000 en € 120.000, afhankelijk van de methode en of je samen met de buren herstelt.' },
      { q: 'Wat kost het herstellen van een verzakt huis?', a: 'Dat varieert van enkele duizenden euro\'s als alleen scheuren en kozijnen hersteld worden (bij een gestopte zakking) tot ruim € 100.000 voor een complete nieuwe fundering.' },
      { q: 'Is funderingsherstel goedkoper met de buren?', a: 'Ja, meestal wel. Vaste kosten zoals onderzoek, ontwerp, vergunning en het opzetten van de bouwplaats worden gedeeld, en het werk is efficiënter.' },
    ],
    related: ['funderingsherstel', 'subsidie-funderingsherstel', 'kosten-funderingsonderzoek'],
  },
  {
    slug: 'kosten-kelder-waterdicht-maken',
    kind: 'kosten',
    crumb: 'Kosten kelder waterdicht maken',
    title: 'Kelder waterdicht maken: kosten en prijs per m² (2026)',
    description: 'Wat kost het om een kelder waterdicht te maken? Bekijk prijzen per methode en per m², van coating tot drainagemembraan en afdichting van buitenaf.',
    h1: 'Wat kost een kelder waterdicht maken?',
    lead: 'Een kelder waterdicht maken kost meestal tussen € 2.500 en € 15.000. Het hangt vooral af van de methode, de grootte van de kelder en of je van binnen of van buiten werkt.',
    dienst: 'kelder',
    formTitle: 'Vergelijk prijzen voor je kelder',
    updated: U,
    body: `
<h2 id="tabel">Prijzen per methode</h2>
<div class="table-scroll"><table>
  <thead><tr><th>Methode</th><th>Indicatie</th></tr></thead>
  <tbody>
    <tr><td>Scheuren en naden injecteren</td><td>€ 50 – € 150 per strekkende meter</td></tr>
    <tr><td>Waterdichte coating binnenkant (wanden en vloer)</td><td>€ 60 – € 150 per m²</td></tr>
    <tr><td>Drainagemembraan met pompput</td><td>€ 100 – € 250 per m², pompput vanaf € 1.500</td></tr>
    <tr><td>Afdichten van buitenaf inclusief graafwerk</td><td>€ 300 – € 600 per m² wand</td></tr>
  </tbody>
</table></div>
<p class="note">Indicaties inclusief btw. Wand- en vloeroppervlak samen bepalen het totaal.</p>
${verify}

<h2 id="voorbeeld">Rekenvoorbeeld</h2>
<p>Een kelder van 4 bij 4 meter en 2,2 meter hoog heeft ongeveer 35 m² wand en 16 m² vloer. Met een coating aan de binnenkant kom je dan op zo'n € 3.000 tot € 7.500. Met een drainagemembraan en pompput eerder op € 6.500 tot € 14.000.</p>
<!--cta-->

<h2 id="factoren">Wat bepaalt de prijs?</h2>
<ul>
  <li>De oorzaak: grondwater onder druk vraagt om zwaardere oplossingen dan vocht.</li>
  <li>De staat van de kelder: oud metselwerk vraagt eerst om voegherstel.</li>
  <li>Bereikbaarheid en de hoeveelheid spullen of installaties die weg moeten.</li>
  <li>Afwerking: tegels, stucwerk of een vloer erbij.</li>
</ul>

<h2 id="besparen">Besparen</h2>
<p>Laat eerst de oorzaak vaststellen. Condens oplossen met ventilatie is veel goedkoper dan afdichten, en afdichten helpt dan niet eens. Vergelijk daarna offertes van specialisten die dezelfde oorzaak noemen.</p>
`,
    faq: [
      { q: 'Wat kost een kelder waterdicht maken per m²?', a: 'Van binnenuit ongeveer € 60 tot € 250 per m², afhankelijk van coating of membraan. Van buitenaf met graafwerk € 300 tot € 600 per m² wand.' },
      { q: 'Is een kelder waterdicht maken van buiten beter?', a: 'Van buitenaf houdt het water tegen voordat het de muur bereikt en is het meest duurzaam. Het is wel veel duurder en vaak niet mogelijk bij rijwoningen. Een goed membraan binnen is in veel gevallen net zo effectief.' },
    ],
    related: ['kelder-waterdicht-maken', 'vochtige-kelder', 'kosten-optrekkend-vocht'],
  },
  {
    slug: 'kosten-optrekkend-vocht',
    kind: 'kosten',
    crumb: 'Kosten optrekkend vocht',
    title: 'Kosten optrekkend vocht behandelen: injecteren per meter (2026)',
    description: 'Wat kost het om optrekkend vocht te laten behandelen? Prijzen voor injecteren per strekkende meter, saneerpleister en een complete behandeling.',
    h1: 'Wat kost optrekkend vocht behandelen?',
    lead: 'Injecteren tegen optrekkend vocht kost ongeveer € 40 tot € 90 per strekkende meter. Met het vervangen van de pleister erbij komt een gemiddelde behandeling op € 1.500 tot € 5.000.',
    dienst: 'optrekkend-vocht',
    formTitle: 'Vergelijk prijzen van vochtbestrijders',
    updated: U,
    body: `
<h2 id="tabel">Prijzen</h2>
<div class="table-scroll"><table>
  <thead><tr><th>Onderdeel</th><th>Indicatie</th></tr></thead>
  <tbody>
    <tr><td>Vochtinspectie en meting</td><td>gratis tot € 250</td></tr>
    <tr><td>Injecteren (crème of vloeistof)</td><td>€ 40 – € 90 per strekkende meter</td></tr>
    <tr><td>Oude pleister verwijderen en saneerpleister aanbrengen</td><td>€ 50 – € 90 per m²</td></tr>
    <tr><td>Mechanische horizontale scheiding</td><td>€ 150 – € 300 per strekkende meter</td></tr>
    <tr><td>Kruipruimte afsluiten met folie of schelpen</td><td>€ 15 – € 40 per m²</td></tr>
  </tbody>
</table></div>
<p class="note">Indicaties inclusief btw.</p>
${verify}

<h2 id="voorbeeld">Rekenvoorbeeld</h2>
<p>Een benedenverdieping met 20 strekkende meter aangetaste muur: injecteren € 800 tot € 1.800, saneerpleister op 20 m² muur € 1.000 tot € 1.800. Samen ongeveer € 1.800 tot € 3.600.</p>
<!--cta-->

<h2 id="factoren">Wat bepaalt de prijs?</h2>
<ul>
  <li>De dikte van de muur: dikkere muren vragen meer middel.</li>
  <li>Binnen- of buitenmuur, en of er aan twee kanten geïnjecteerd moet worden.</li>
  <li>Hoe hoog het vocht is opgetrokken, en dus hoeveel pleister vervangen moet worden.</li>
  <li>Bijkomend werk zoals plinten, leidingen en schilderwerk.</li>
</ul>
`,
    faq: [
      { q: 'Wat kost injecteren tegen optrekkend vocht?', a: 'Ongeveer € 40 tot € 90 per strekkende meter muur, afhankelijk van de muurdikte en het middel.' },
      { q: 'Is het goedkoper om het zelf te doen?', a: 'Een doe-het-zelfset is goedkoper, maar zonder juiste diagnose en zonder garantie. Bij een verkeerde oorzaak verdwijnt het vocht niet.' },
    ],
    related: ['optrekkend-vocht', 'vochtbestrijding', 'optrekkend-vocht-oorzaak'],
  },
];
