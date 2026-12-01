import type { Page } from '../types';

const U = '2026-11-07';

export const fundering: Page[] = [
  {
    slug: 'funderingsonderzoek',
    kind: 'dienst',
    crumb: 'Funderingsonderzoek',
    title: 'Funderingsonderzoek laten doen: werkwijze, fases en offertes',
    description: 'Twijfel over je fundering? Lees hoe een funderingsonderzoek werkt, wat de fases betekenen en vraag gratis offertes aan bij onderzoeksbureaus in jouw regio.',
    h1: 'Funderingsonderzoek laten doen',
    lead: 'Scheuren in de gevel, klemmende deuren of een huis van voor 1970 op houten palen? Met een funderingsonderzoek weet je zeker hoe de fundering ervoor staat, voordat je koopt, verbouwt of herstelt.',
    dienst: 'funderingsonderzoek',
    updated: U,
    body: `
<h2 id="wat">Wat is een funderingsonderzoek?</h2>
<p>Bij een funderingsonderzoek bepaalt een gespecialiseerd bureau in welke staat de fundering van een woning is en hoe lang die nog meegaat. Het onderzoek geeft antwoord op drie vragen: waarop staat het huis, is de fundering aangetast, en moet er iets gebeuren, en zo ja wanneer.</p>
<p>Vooral in het westen en noorden van Nederland staan veel woningen van voor 1970 op houten palen of op een ondiepe fundering op staal in slappe grond. Bij een lage grondwaterstand kunnen houten paalkoppen gaan rotten, en een ondiepe fundering kan ongelijk wegzakken. Een onderzoek laat zien of dat bij jouw woning speelt.</p>

<h2 id="wanneer">Wanneer is een funderingsonderzoek verstandig?</h2>
<ul>
  <li><strong>Bij aankoop</strong> van een woning van voor 1970 in een gebied met slappe grond, of als de bouwkundige keuring twijfel uitspreekt.</li>
  <li><strong>Bij signalen</strong> zoals scheuren (vooral trapvormige scheuren in metselwerk), scheefstaande kozijnen, deuren en ramen die klemmen of aflopende vloeren. Zie <a href="/funderingsproblemen-herkennen/">funderingsproblemen herkennen</a>.</li>
  <li><strong>Voor een verbouwing</strong> zoals een opbouw, dakkapel of extra verdieping. Meer gewicht vraagt om zekerheid over de fundering.</li>
  <li><strong>Als de buren of het bouwblok</strong> al onderzoek hebben laten doen of de gemeente jouw straat aanwijst als risicogebied.</li>
  <li><strong>Bij verkoop</strong>, om kopers vooraf duidelijkheid te geven en discussies over de prijs te voorkomen.</li>
</ul>
<!--cta-->

<h2 id="fases">De fases van een funderingsonderzoek</h2>
<p>Een funderingsonderzoek gaat meestal stap voor stap. Je begint klein en gaat alleen verder als daar reden voor is. Bureaus gebruiken niet allemaal dezelfde namen, maar dit is de gangbare indeling:</p>
<table>
  <thead><tr><th>Fase</th><th>Wat gebeurt er</th><th>Uitkomst</th></tr></thead>
  <tbody>
    <tr><td>Quickscan of fase 0</td><td>Archiefonderzoek (bouwtekeningen, funderingstype), bekijken van de woning en de omgeving, vaak een eerste meting van scheefstand of vloerhoogtes.</td><td>Inschatting van het risico en advies of verder onderzoek nodig is.</td></tr>
    <tr><td>Fase 1</td><td>Uitgebreide metingen (hoogte, scheefstand, scheuren) en vaak een inspectieput bij de fundering, met houtmonsters van de palen als die er zijn.</td><td>Staat van de fundering, kwaliteitsklasse en restlevensduur.</td></tr>
    <tr><td>Fase 2</td><td>Aanvullend onderzoek, bijvoorbeeld extra inspectieputten, grondonderzoek (sondering) of monitoring over langere tijd.</td><td>Basis voor een herstelplan en vergunning.</td></tr>
  </tbody>
</table>
<p>Meer uitleg per fase staat op <a href="/funderingsonderzoek/fase-0-1-2/">fase 0, fase 1 en quickscan</a>.</p>

<h2 id="rapport">Wat staat er in het rapport?</h2>
<p>Een goed rapport beschrijft het funderingstype, de staat van palen of metselwerk, de gemeten verzakking en scheefstand, en een conclusie over de restlevensduur. Bij houten palen volgt het onderzoek meestal de landelijke richtlijn voor houten paalfunderingen (F3O) en krijgt de fundering een kwaliteitsklasse. Op basis daarvan zie je of herstel binnen een paar jaar nodig is, of dat de fundering nog decennia meekan.</p>
<div class="tip"><p><strong>Tip:</strong> woon je in een rijtje? Een onderzoek voor het hele bouwblok is per woning vaak goedkoper en zegt meer, omdat woningen in een blok samen op dezelfde fundering staan.</p></div>

<h2 id="kosten">Wat kost een funderingsonderzoek?</h2>
<p>Een quickscan kost een paar honderd euro, een volledig onderzoek met inspectieput een paar duizend euro per woning. De prijs hangt af van het type woning, de bereikbaarheid van de fundering en het aantal woningen. Alle bedragen staan op <a href="/kosten-funderingsonderzoek/">kosten funderingsonderzoek</a>.</p>

<h2 id="kiezen">Hoe kies je een goed onderzoeksbureau?</h2>
<ul>
  <li>Vraag of het bureau onafhankelijk is: een onderzoeker die zelf ook herstelt, heeft belang bij een negatieve uitkomst.</li>
  <li>Vraag naar ervaring met jouw type fundering en wijk, en naar een voorbeeldrapport.</li>
  <li>Vraag of het onderzoek de F3O-richtlijn volgt en of het rapport geschikt is voor een aanvraag bij gemeente of <a href="/subsidie-funderingsherstel/">funderingsfonds</a>.</li>
  <li>Vergelijk meerdere offertes. Prijzen lopen tussen bureaus flink uiteen.</li>
</ul>
<p>Via ons vraag je in één keer offertes aan bij maximaal drie bureaus in jouw regio. Zo vergelijk je prijs, aanpak en planning zonder zelf te bellen.</p>
`,
    faq: [
      { q: 'Hoe lang duurt een funderingsonderzoek?', a: 'Een quickscan is vaak binnen een dagdeel gedaan. Een onderzoek met inspectieput kost op locatie meestal één tot twee dagen. Het rapport volgt doorgaans binnen enkele weken, omdat houtmonsters in een laboratorium worden onderzocht.' },
      { q: 'Moet ik bij een inspectieput mijn tuin of vloer openbreken?', a: 'Er wordt een gat gegraven tot onder de fundering, meestal aan de voor- of achterkant van de woning, soms binnen. Na het onderzoek wordt het gat weer dichtgemaakt. Bestrating en tuin worden zo goed mogelijk hersteld; vraag vooraf wat in de prijs zit.' },
      { q: 'Is een funderingsonderzoek verplicht bij aankoop?', a: 'Nee, wettelijk niet. Wel kan een hypotheekverstrekker of gemeente het in sommige gevallen vragen, en het is verstandig bij oudere woningen in risicogebieden. Lees meer op onze pagina over funderingsonderzoek bij aankoop.' },
      { q: 'Kan ik het onderzoek samen met de buren doen?', a: 'Ja, en dat is vaak slim. Woningen in een blok delen meestal dezelfde fundering. Een blokonderzoek verdeelt de kosten en geeft een betrouwbaarder beeld.' },
    ],
    related: ['funderingsonderzoek/fase-0-1-2', 'kosten-funderingsonderzoek', 'funderingsonderzoek-verplicht'],
  },
  {
    slug: 'funderingsonderzoek/fase-0-1-2',
    kind: 'dienst',
    crumb: 'Fase 0, fase 1 en quickscan',
    title: 'Funderingsonderzoek fase 0, fase 1 en quickscan: verschil en kosten',
    description: 'Wat is het verschil tussen een quickscan, fase 0, fase 1 en fase 2 funderingsonderzoek? Uitleg per fase, wanneer je welke nodig hebt en wat het kost.',
    h1: 'Funderingsonderzoek fase 0, fase 1 en quickscan',
    lead: 'Funderingsonderzoek gaat in fases. Je begint met een snelle, goedkope inschatting en gaat pas verder als het nodig is. Hier lees je wat elke fase inhoudt en welke jij nodig hebt.',
    dienst: 'funderingsonderzoek',
    updated: U,
    body: `
<div class="toc"><strong>Op deze pagina</strong><ol><li><a href="#quickscan">Quickscan en fase 0</a></li><li><a href="#fase1">Fase 1</a></li><li><a href="#fase2">Fase 2</a></li><li><a href="#welke">Welke fase heb ik nodig?</a></li><li><a href="#kosten">Kosten per fase</a></li></ol></div>

<p>Let op: onderzoeksbureaus gebruiken de namen niet allemaal op dezelfde manier. Het ene bureau noemt het archief- en vooronderzoek "fase 0", het andere "fase 1". Kijk daarom altijd naar wat er precies gebeurt en wat er in het rapport staat, niet alleen naar de naam.</p>

<h2 id="quickscan">Quickscan en fase 0: is er reden tot zorg?</h2>
<p>De quickscan of fase 0 is een vooronderzoek zonder te graven. De onderzoeker:</p>
<ul>
  <li>zoekt in het archief van de gemeente naar bouwtekeningen en het funderingstype;</li>
  <li>bekijkt de woning en de buren van buiten en van binnen op scheuren en scheefstand;</li>
  <li>doet vaak een eerste meting van vloerhoogtes of de scheefstand van de gevel;</li>
  <li>kijkt naar de omgeving: bodemtype, grondwaterstand, bekende problemen in de straat.</li>
</ul>
<p>De uitkomst is een risico-inschatting: laag, gemiddeld of hoog, met het advies of verder onderzoek nodig is. Bij een aankoop is dit vaak genoeg om te beslissen of je een ontbindende voorwaarde moet opnemen of doorzet naar fase 1.</p>
<!--cta-->

<h2 id="fase1">Fase 1: de fundering zelf bekijken</h2>
<p>In fase 1 kijkt de onderzoeker echt naar de fundering. Er wordt een inspectieput gegraven tot onder het funderingsmetselwerk en de bovenkant van de palen. Daarbij:</p>
<ul>
  <li>wordt de opbouw van de fundering vastgelegd (metselwerk, balken, palen);</li>
  <li>worden bij houten palen houtmonsters genomen die in een lab worden getest op bacteriële en schimmelaantasting;</li>
  <li>wordt de grondwaterstand in de put gemeten;</li>
  <li>worden hoogte en scheefstand van de woning nauwkeurig ingemeten.</li>
</ul>
<p>Het rapport geeft een kwaliteitsklasse en een verwachte restlevensduur, meestal volgens de landelijke richtlijn voor houten paalfunderingen (F3O). Dit is het rapport dat banken, kopers en gemeenten willen zien.</p>

<h2 id="fase2">Fase 2: aanvullend onderzoek en herstelplan</h2>
<p>Fase 2 is nodig als fase 1 geen eenduidig antwoord geeft, of als herstel in beeld komt. Denk aan extra inspectieputten, een sondering van de bodem, monitoring van de zakking over één of meer jaren, of het opstellen van een herstelplan voor de omgevingsvergunning.</p>

<h2 id="welke">Welke fase heb ik nodig?</h2>
<table>
  <thead><tr><th>Situatie</th><th>Advies</th></tr></thead>
  <tbody>
    <tr><td>Je overweegt een woning van voor 1970 te kopen</td><td>Quickscan of fase 0, bij twijfel fase 1</td></tr>
    <tr><td>Je ziet scheuren of klemmende deuren</td><td>Fase 0 met metingen, vaak direct fase 1</td></tr>
    <tr><td>De gemeente of de buren melden funderingsproblemen</td><td>Fase 1, liefst met het hele bouwblok</td></tr>
    <tr><td>Herstel lijkt nodig</td><td>Fase 1 en 2 als basis voor ontwerp en vergunning</td></tr>
  </tbody>
</table>

<h2 id="kosten">Kosten per fase</h2>
<table>
  <thead><tr><th>Onderzoek</th><th>Indicatie per woning</th></tr></thead>
  <tbody>
    <tr><td>Quickscan of fase 0</td><td>€ 350 tot € 1.000</td></tr>
    <tr><td>Fase 1 met inspectieput en houtonderzoek</td><td>€ 2.000 tot € 5.000</td></tr>
    <tr><td>Fase 2 en monitoring</td><td>op aanvraag, vaak € 1.500 of meer</td></tr>
  </tbody>
</table>
<p class="note">Indicaties inclusief btw. Bij een blokonderzoek met meerdere woningen ligt de prijs per woning lager. Meer op <a href="/kosten-funderingsonderzoek/">kosten funderingsonderzoek</a>.</p>
<!--todo:prijsindicaties laten controleren door een aangesloten onderzoeksbureau-->
`,
    faq: [
      { q: 'Is fase 0 funderingsonderzoek verplicht?', a: 'Nee. Geen enkele fase is wettelijk verplicht voor particulieren. Fase 0 is wel een goedkope manier om te zien of je je zorgen moet maken.' },
      { q: 'Kan ik fase 0 overslaan en direct fase 1 laten doen?', a: 'Ja. Bij duidelijke signalen of als je zeker wilt zijn bij aankoop, gaan veel mensen direct naar fase 1. Het archiefonderzoek uit fase 0 zit dan vaak in fase 1.' },
      { q: 'Hoe snel kan een quickscan worden gedaan?', a: 'Vaak binnen één tot twee weken, soms sneller bij een aankoop met een deadline. Geef in je aanvraag aan als het om een koop gaat, dan houden de bureaus daar rekening mee.' },
    ],
    related: ['funderingsonderzoek', 'kosten-funderingsonderzoek', 'houten-palen-paalrot'],
  },
  {
    slug: 'funderingsherstel',
    kind: 'dienst',
    crumb: 'Funderingsherstel',
    title: 'Funderingsherstel: methodes, verloop en offertes vergelijken',
    description: 'Fundering herstellen of verstevigen? Lees welke methodes er zijn, hoe het verloopt en wat het kost. Vraag gratis offertes aan bij funderingsherstellers in jouw regio.',
    h1: 'Funderingsherstel',
    lead: 'Blijkt uit onderzoek dat de fundering het niet meer houdt, dan is herstel de enige duurzame oplossing. Het is een grote ingreep, dus goed vergelijken loont. Hier lees je welke methodes er zijn en waar je op let.',
    dienst: 'funderingsherstel',
    updated: U,
    body: `
<h2 id="wanneer">Wanneer is funderingsherstel nodig?</h2>
<p>Funderingsherstel is nodig als een <a href="/funderingsonderzoek/">funderingsonderzoek</a> laat zien dat de fundering binnen afzienbare tijd haar werk niet meer doet. Bijvoorbeeld door rotte houten paalkoppen, te korte palen (kleefpalen) die blijven zakken, of een ondiepe fundering die ongelijk wegzakt. Hoe eerder je herstelt, hoe minder schade aan de rest van de woning.</p>

<h2 id="methodes">Methodes van funderingsherstel</h2>
<h3>Paalkophuitwisseling (oplangen)</h3>
<p>Bij houten palen waarvan alleen de bovenkant is aangetast, wordt de rotte paalkop afgezaagd en vervangen door een betonnen opzetstuk. Dit kan als de palen verder nog gezond zijn en lang genoeg. Het is de minst ingrijpende vorm van herstel.</p>
<h3>Nieuwe fundering met nieuwe palen</h3>
<p>Bij ernstige aantasting komt er een complete nieuwe fundering: nieuwe palen (vaak stalen buispalen of schroefpalen die in delen worden ingebracht) met een nieuwe betonnen balk onder de muren. Dit gebeurt vaak van binnenuit, waarbij de begane-grondvloer tijdelijk verdwijnt.</p>
<h3>Tafelconstructie</h3>
<p>Bij een tafelconstructie komen de nieuwe palen naast de woning en dragen stalen of betonnen balken door de gevel het gewicht over. Bewoners kunnen soms deels in huis blijven. Het wordt vooral gebruikt bij rijen woningen waar binnen werken lastig is.</p>
<h3>Funderingsherstel van buitenaf</h3>
<p>Bij sommige woningen kan de nieuwe fundering langs de buitenkant worden aangebracht, met palen langs de gevel. Dat scheelt overlast binnen, maar het kan niet bij elke woning en vraagt ruimte buiten.</p>
<h3>Injectie en grondverbetering</h3>
<p>Bij ondiepe funderingen wordt soms de grond onder de fundering versterkt met injecties (bijvoorbeeld jetgrouting of harsinjectie). Dit is maatwerk en alleen geschikt bij bepaalde grondsoorten.</p>
<!--cta-->

<h2 id="verloop">Hoe verloopt funderingsherstel?</h2>
<ol>
  <li><strong>Onderzoek en ontwerp:</strong> op basis van het onderzoek maakt een constructeur een herstelontwerp.</li>
  <li><strong>Vergunning:</strong> voor funderingsherstel is vrijwel altijd een omgevingsvergunning nodig. Reken op enkele weken tot maanden.</li>
  <li><strong>Financiering:</strong> eigen geld, een <a href="/subsidie-funderingsherstel/">lening van het Fonds Duurzaam Funderingsherstel</a> of een gemeentelijke regeling.</li>
  <li><strong>Uitvoering:</strong> meestal vier tot tien weken per woning of blok. Bij herstel van binnenuit woon je in die tijd vaak elders.</li>
  <li><strong>Afwerking:</strong> vloer, leidingen, tuin en eventuele scheuren worden hersteld.</li>
</ol>

<h2 id="blok">Samen herstellen met de buren</h2>
<p>Woningen in een rij delen vaak één fundering. Herstel je alleen je eigen woning, dan kan er spanning ontstaan op de overgang naar de buren. Daarom gebeurt herstel vaak per bouwblok. Dat is technisch beter en per woning goedkoper. Gemeenten met een funderingsloket helpen eigenaren vaak om samen op te trekken.</p>

<h2 id="kosten">Wat kost funderingsherstel?</h2>
<p>Funderingsherstel kost voor een gemiddelde tussenwoning al snel € 50.000 tot € 120.000, afhankelijk van de methode, de grootte van de woning en of je samen met de buren herstelt. Een uitgebreide uitleg staat op <a href="/kosten-funderingsherstel/">kosten funderingsherstel</a>.</p>

<h2 id="kiezen">Waar let je op bij het kiezen van een hersteller?</h2>
<ul>
  <li>Laat het ontwerp maken of controleren door een onafhankelijke constructeur.</li>
  <li>Vraag naar garantie op de nieuwe fundering en of die verzekerd is (bijvoorbeeld via een garantie- of waarborgregeling).</li>
  <li>Vraag referenties in vergelijkbare woningen en wijken.</li>
  <li>Vergelijk niet alleen de prijs, maar ook de methode, de planning en wat er aan afwerking inbegrepen is.</li>
</ul>
`,
    faq: [
      { q: 'Kan ik in huis blijven wonen tijdens funderingsherstel?', a: 'Dat hangt af van de methode. Bij herstel van binnenuit is de begane grond weken onbruikbaar en wonen de meeste mensen elders. Bij een tafelconstructie of herstel van buitenaf kan je soms blijven.' },
      { q: 'Hoe lang gaat een nieuwe fundering mee?', a: 'Een nieuwe fundering met betonnen of stalen palen wordt ontworpen voor minimaal 50 jaar en gaat in de praktijk vaak veel langer mee.' },
      { q: 'Betaalt de verzekering funderingsherstel?', a: 'Meestal niet. Een opstalverzekering dekt funderingsschade door geleidelijke aantasting of verzakking vrijwel nooit. Bij schade door bijvoorbeeld bouwwerkzaamheden in de buurt of een gesprongen leiding kan dat anders zijn.' },
      { q: 'Stijgt de waarde van mijn huis na funderingsherstel?', a: 'Een woning met een herstelde fundering en rapport verkoopt doorgaans makkelijker en zonder prijsdiscussie over de fundering. Hoeveel de waarde stijgt, verschilt per markt.' },
    ],
    related: ['kosten-funderingsherstel', 'subsidie-funderingsherstel', 'houten-palen-paalrot'],
  },
];
