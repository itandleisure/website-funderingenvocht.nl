// Regiopagina's. 'lokaal' is HTML met de lokale situatie; de vaste blokken (diensten, kosten) komen uit [plaats].astro.
export interface Plaats {
  slug: string;
  naam: string; // zoals in de kop
  focus: 'fundering' | 'vocht';
  title: string;
  description: string;
  lead: string;
  wijken: string[];
  lokaal: string;
  todo?: string;
  faq: { q: string; a: string }[];
}

export const plaatsen: Plaats[] = [
  {
    slug: 'rotterdam',
    naam: 'Rotterdam',
    focus: 'fundering',
    title: 'Funderingsonderzoek en funderingsherstel in Rotterdam',
    description: 'Funderingsproblemen in Rotterdam? Vraag gratis offertes aan voor funderingsonderzoek, funderingsherstel en vochtbestrijding bij specialisten uit de regio Rotterdam.',
    lead: 'Rotterdam heeft een van de grootste opgaves van Nederland: tienduizenden woningen van voor 1970 staan op houten palen in slappe grond. Vergelijk offertes van onderzoeksbureaus en herstellers die de Rotterdamse wijken kennen.',
    wijken: ['Oude Noorden', 'Crooswijk', 'Kralingen', 'Delfshaven', 'Spangen', 'Bospolder-Tussendijken', 'Bloemhof', 'Hillesluis', 'Tarwewijk', 'Katendrecht', 'Charlois', 'Feijenoord'],
    lokaal: `
<p>Een groot deel van de vooroorlogse woningen in Rotterdam staat op houten palen, vaak met een houten kesp en langshout op de paalkoppen. Door droge zomers, lekkende riolen en bodemdaling staan die paalkoppen op steeds meer plekken een deel van het jaar droog. Daarnaast zijn er wijken met kleefpalen die blijven zakken.</p>
<p>De gemeente Rotterdam heeft een funderingsloket voor eigenaren. Daar krijg je informatie over onderzoek, herstel en financiering, en hulp bij het samen optrekken met je bouwblok.</p>`,
    todo: 'actuele regelingen van het Funderingsloket Rotterdam controleren en de link toevoegen',
    faq: [
      { q: 'Heeft Rotterdam subsidie voor funderingsherstel?', a: 'De gemeente heeft een funderingsloket en heeft in het verleden bijdragen en leningen aangeboden in aangewezen gebieden. Kijk voor de actuele regels op rotterdam.nl of vraag het het funderingsloket.' },
      { q: 'Welke wijken in Rotterdam hebben de meeste funderingsproblemen?', a: 'Vooral vooroorlogse wijken op houten palen, zoals delen van Noord, Kralingen-Crooswijk, Delfshaven, Charlois en Feijenoord. Maar ook binnen een wijk verschilt het per bouwblok.' },
    ],
  },
  {
    slug: 'amsterdam',
    naam: 'Amsterdam',
    focus: 'fundering',
    title: 'Funderingsonderzoek, funderingsherstel en kelders in Amsterdam',
    description: 'Woning in Amsterdam op houten palen of last van een natte kelder? Vergelijk gratis offertes voor funderingsonderzoek, funderingsherstel en kelder waterdicht maken in Amsterdam.',
    lead: 'Vrijwel heel vooroorlogs Amsterdam staat op houten palen. Daarnaast zijn souterrains en kelders gevoelig voor vocht en grondwater. Vergelijk offertes van specialisten die ervaring hebben met Amsterdamse panden.',
    wijken: ['Binnenstad en grachtengordel', 'Jordaan', 'De Pijp', 'Oud-West', 'Oud-Zuid', 'Oost', 'Indische Buurt', 'Westerpark', 'Noord'],
    lokaal: `
<p>Amsterdamse panden van voor 1940 staan bijna allemaal op houten palen, vaak met een "Amsterdamse fundering" van twee palen naast elkaar met een dwarsbalk. Zolang de palen onder water staan, kunnen ze lang mee. Bij een lage grondwaterstand of bacteriële aantasting ontstaan problemen. In de binnenstad zie je dat aan scheefstaande gevels.</p>
<p>Daarnaast hebben veel Amsterdamse woningen een souterrain of kelder onder het grondwaterpeil. Lekkage en vocht zijn daar een veelvoorkomend probleem, en waterdicht maken vraagt om een specialist die met oude kelders en hoge waterdruk kan werken.</p>`,
    todo: 'actuele aanpak en regelingen van de gemeente Amsterdam voor funderingsproblemen controleren en een link toevoegen',
    faq: [
      { q: 'Wat kost funderingsherstel in Amsterdam?', a: 'In Amsterdam ligt de prijs vaak hoger dan gemiddeld door de beperkte bereikbaarheid, smalle straten en grotere panden. Reken op een ton of meer voor een volledig herstel van een grachtenpand. Vergelijk offertes voor een realistisch beeld.' },
      { q: 'Kan een souterrain in Amsterdam waterdicht worden gemaakt?', a: 'Ja. Meestal van binnenuit met een waterdichte kuip of drainagemembraan met pompput, omdat de buitenkant onder de buren en de straat ligt.' },
    ],
  },
  {
    slug: 'haarlem',
    naam: 'Haarlem',
    focus: 'fundering',
    title: 'Funderingsonderzoek en vochtbestrijding in Haarlem',
    description: 'Funderingsonderzoek, funderingsherstel of vochtbestrijding in Haarlem? Vraag gratis offertes aan bij specialisten uit Haarlem en omgeving.',
    lead: 'Haarlem heeft veel woningen van voor 1940, deels op houten palen en deels op een fundering op staal. Ook optrekkend vocht komt in de oudere wijken veel voor. Vergelijk offertes van lokale specialisten.',
    wijken: ['Centrum', 'Kleverpark', 'Transvaalwijk', 'Indische Buurt', 'Garenkokerskwartier', 'Leidsevaartbuurt', 'Rozenprieel', 'Haarlem-Noord', 'Haarlem-Oost'],
    lokaal: `
<p>In Haarlem wisselt de bodem sterk: aan de westkant zand van de binnenduinrand, aan de oostkant veen en klei richting het Spaarne. Woningen op slappe grond hebben vaker last van zakking. Veel oudere panden in de binnenstad en de 19e-eeuwse wijken hebben daarnaast last van optrekkend vocht.</p>`,
    todo: 'controleren of de gemeente Haarlem een regeling of loket voor funderingsproblemen heeft',
    faq: [
      { q: 'Hebben veel huizen in Haarlem funderingsproblemen?', a: 'Vooral oudere woningen op veen- en kleigrond aan de oostkant van de stad hebben risico. Op de zandgrond aan de westkant komen minder problemen voor.' },
    ],
  },
  {
    slug: 'zaanstad',
    naam: 'Zaanstad en Zaandam',
    focus: 'fundering',
    title: 'Funderingsherstel en funderingsonderzoek in Zaanstad en Zaandam',
    description: 'Funderingsproblemen in Zaandam, Koog, Wormerveer of Krommenie? Vergelijk gratis offertes van funderingsspecialisten in Zaanstad.',
    lead: 'In Zaanstad staan duizenden oudere woningen op houten palen of op staal in veengrond. De gemeente pakt funderingsproblemen actief aan. Vergelijk offertes van specialisten die Zaanse woningen kennen.',
    wijken: ['Zaandam', 'Koog aan de Zaan', 'Zaandijk', 'Wormerveer', 'Krommenie', 'Westzaan', 'Assendelft', 'Oostzaan'],
    lokaal: `
<p>De Zaanstreek ligt op dikke veenlagen. Veel karakteristieke Zaanse woningen, waaronder de houten huizen langs de dijken, staan op een ondiepe fundering of op korte houten palen. Door bodemdaling en droogte zakken ze ongelijk. Zaanstad is daarom een van de gemeenten met een eigen funderingsloket en funderingskaart.</p>`,
    todo: 'actuele regelingen van het funderingsloket Zaanstad en de link naar de funderingskaart controleren en toevoegen',
    faq: [
      { q: 'Wat kost funderingsherstel in Zaanstad?', a: 'Vergelijkbaar met de rest van Nederland: voor een gemiddelde woning vaak € 50.000 tot € 120.000. Lichte houten woningen kunnen soms goedkoper worden hersteld. Vraag offertes aan voor een prijs op maat.' },
      { q: 'Is er subsidie voor funderingsherstel in Zaanstad?', a: 'Zaanstad heeft een funderingsloket dat eigenaren ondersteunt. Of er actueel een financiële bijdrage is, verschilt per periode en gebied. Vraag het na bij de gemeente.' },
    ],
  },
  {
    slug: 'dordrecht',
    naam: 'Dordrecht',
    focus: 'fundering',
    title: 'Funderingsproblemen en funderingsherstel in Dordrecht',
    description: 'Funderingsproblemen of paalrot in Dordrecht? Vraag gratis offertes aan voor funderingsonderzoek en funderingsherstel bij specialisten in Dordrecht en de Drechtsteden.',
    lead: 'De historische binnenstad en vooroorlogse wijken van Dordrecht staan op klei en veen, vaak op houten palen. Vergelijk offertes van specialisten in Dordrecht en de Drechtsteden.',
    wijken: ['Binnenstad', 'Bleijenhoek', 'Krispijn', 'Reeland', 'Staart', 'Vogelbuurt', 'Wielwijk', 'Zwijndrecht en Papendrecht'],
    lokaal: `
<p>Dordrecht is een van de oudste steden van Nederland en ligt in het rivierengebied. In de binnenstad en wijken als Krispijn en Bleijenhoek staan veel woningen op houten palen. Paalrot door een wisselende grondwaterstand is hier een bekend probleem.</p>`,
    todo: 'controleren welke regelingen de gemeente Dordrecht heeft voor funderingsproblemen',
    faq: [
      { q: 'Komt paalrot veel voor in Dordrecht?', a: 'In de oudere wijken op houten palen wel. Een funderingsonderzoek met houtmonsters laat zien of jouw woning aangetast is.' },
    ],
  },
  {
    slug: 'den-haag',
    naam: 'Den Haag',
    focus: 'vocht',
    title: 'Vochtbestrijding en kelder waterdicht maken in Den Haag',
    description: 'Optrekkend vocht, een natte kelder of funderingsproblemen in Den Haag? Vergelijk gratis offertes van vochtbestrijders en funderingsspecialisten in Den Haag.',
    lead: 'In de oudere Haagse wijken zijn vochtproblemen de meest gehoorde klacht: optrekkend vocht, natte souterrains en vochtige kruipruimtes. Vergelijk offertes van specialisten uit Den Haag en omgeving.',
    wijken: ['Zeeheldenkwartier', 'Archipelbuurt', 'Duinoord', 'Statenkwartier', 'Regentessekwartier', 'Valkenboskwartier', 'Schilderswijk', 'Transvaal', 'Laak'],
    lokaal: `
<p>Den Haag ligt deels op zand (de oude duinen) en deels op veen en klei, vooral richting Laak en de oostkant. In de wijken op zand komen minder funderingsproblemen voor, maar veel herenhuizen en portiekwoningen van rond 1900 hebben last van optrekkend vocht en vochtige souterrains. In de wijken op slappe grond spelen ook funderingsproblemen.</p>`,
    faq: [
      { q: 'Wat kost vochtbestrijding in Den Haag?', a: 'Een injectie tegen optrekkend vocht kost ongeveer € 40 tot € 90 per strekkende meter. Een souterrain waterdicht maken vaak enkele duizenden euro\'s. Vergelijk offertes voor een eerlijke prijs.' },
    ],
  },
  {
    slug: 'utrecht',
    naam: 'Utrecht',
    focus: 'fundering',
    title: 'Funderingsonderzoek en vochtbestrijding in Utrecht',
    description: 'Funderingsonderzoek, optrekkend vocht of een natte kelder in Utrecht? Vergelijk gratis offertes van specialisten in Utrecht.',
    lead: 'De binnenstad van Utrecht heeft eeuwenoude panden met kelders, en de 19e-eeuwse wijken staan deels op houten palen. Vergelijk offertes van specialisten die Utrechtse panden kennen.',
    wijken: ['Binnenstad', 'Wittevrouwen', 'Oudwijk', 'Lombok', 'Ondiep', 'Zuilen', 'Lunetten', 'Tuinwijk'],
    lokaal: `
<p>Utrecht ligt op de overgang van zand naar rivierklei en veen. In de binnenstad zitten onder veel panden oude kelders, waar vocht en lekkage veel voorkomen. In de wijken op slappere grond, zoals rond de Vecht, komen funderingsproblemen voor bij woningen op houten palen of op staal.</p>`,
    faq: [
      { q: 'Heeft Utrecht veel funderingsproblemen?', a: 'Minder dan Rotterdam of Amsterdam, maar in delen van de stad op klei en veen wel. Vochtproblemen in oude kelders en benedenwoningen komen veel voor.' },
    ],
  },
  {
    slug: 'groningen',
    naam: 'Groningen',
    focus: 'vocht',
    title: 'Vochtbestrijding, kelder en fundering in Groningen',
    description: 'Vochtproblemen, een natte kelder of funderingsschade in Groningen? Vergelijk gratis offertes van specialisten in de stad en provincie Groningen.',
    lead: 'In Groningen spelen vocht, inklinkende veengrond en mijnbouw door elkaar. Vergelijk offertes van vochtbestrijders en funderingsspecialisten uit de regio.',
    wijken: ['Stad Groningen', 'Schildersbuurt', 'Oosterpoort', 'Korrewegwijk', 'Hoogezand', 'Veendam', 'Appingedam', 'Delfzijl'],
    lokaal: `
<p>In de stad Groningen hebben veel vooroorlogse woningen last van optrekkend vocht en vochtige kelders. In het veenkoloniale gebied en de kleigebieden speelt bodemdaling, en in het aardbevingsgebied kan schade aan de fundering ook door mijnbouw ontstaan.</p>
<p>Denk je dat je schade door gaswinning hebt? Dan meld je die bij het Instituut Mijnbouwschade Groningen. Voor schade die daar niet onder valt, of als je zelf wilt laten onderzoeken of herstellen, kun je via ons offertes vergelijken.</p>`,
    faq: [
      { q: 'Moet ik funderingsschade in Groningen bij het IMG melden?', a: 'Als je denkt dat de schade door gaswinning komt, ja. Het IMG beoordeelt mijnbouwschade. Voor andere oorzaken, zoals vocht of zakking door de bodem, schakel je zelf een specialist in.' },
    ],
  },
  {
    slug: 'schiedam',
    naam: 'Schiedam en Vlaardingen',
    focus: 'fundering',
    title: 'Funderingsherstel en funderingsonderzoek in Schiedam en Vlaardingen',
    description: 'Funderingsproblemen in Schiedam of Vlaardingen? Vraag gratis offertes aan bij funderingsspecialisten uit de regio Rotterdam-West.',
    lead: 'Net als in Rotterdam staan veel vooroorlogse woningen in Schiedam en Vlaardingen op houten palen in slappe grond. Vergelijk offertes van specialisten uit de regio.',
    wijken: ['Schiedam Centrum', 'Schiedam-Oost', 'Schiedam-West', 'Oost-Vlaardingen', 'Vlaardingen Centrum', 'Westwijk'],
    lokaal: `
<p>De historische binnenstad van Schiedam en de oudere wijken van Vlaardingen liggen op klei en veen langs de Maas. Woningen van voor 1970 staan hier vaak op houten palen, met dezelfde risico's als in Rotterdam: paalrot bij droogstand en zakking door kleefpalen.</p>`,
    faq: [
      { q: 'Kan ik als inwoner van Schiedam ook terecht bij het Rotterdamse funderingsloket?', a: 'Nee, het funderingsloket van Rotterdam is voor Rotterdamse woningen. Vraag bij je eigen gemeente na welke ondersteuning er is.' },
    ],
  },
  {
    slug: 'gouda',
    naam: 'Gouda',
    focus: 'fundering',
    title: 'Funderingsproblemen en funderingsherstel in Gouda',
    description: 'Gouda ligt op veen en kent veel funderingsproblemen. Vergelijk gratis offertes voor funderingsonderzoek en funderingsherstel in Gouda en het Groene Hart.',
    lead: 'Gouda ligt midden in het veengebied van het Groene Hart en is een van de snelst dalende steden van Nederland. De historische binnenstad heeft veel woningen op houten palen. Vergelijk offertes van specialisten uit de regio.',
    wijken: ['Binnenstad', 'Korte Akkeren', 'Kort Haarlem', 'Gouda-Oost', 'Bloemendaal', 'Waddinxveen en Bodegraven'],
    lokaal: `
<p>De binnenstad van Gouda staat op dikke veenlagen die inklinken. Dat geeft verzakking van straten en woningen, en een dalende grondwaterstand die houten palen bedreigt. De gemeente werkt al jaren aan de aanpak van bodemdaling in de binnenstad.</p>`,
    faq: [
      { q: 'Waarom zakt Gouda zo hard?', a: 'Gouda ligt op veen. Veen klinkt in en oxideert als het droog komt te liggen, waardoor de bodem daalt. Dat raakt straten, riolering en funderingen.' },
    ],
  },
  {
    slug: 'friesland',
    naam: 'Friesland',
    focus: 'fundering',
    title: 'Funderingsherstel en kelder waterdicht maken in Friesland',
    description: 'Funderingsproblemen of een natte kelder in Friesland? Vergelijk gratis offertes van specialisten in Leeuwarden, Sneek en de rest van Friesland.',
    lead: 'In de veenweidegebieden en oude stadjes van Friesland komen funderingsproblemen en natte kelders veel voor. Vergelijk offertes van specialisten in jouw regio.',
    wijken: ['Leeuwarden', 'Sneek', 'Harlingen', 'Franeker', 'Bolsward', 'Heerenveen', 'Drachten', 'Dokkum'],
    lokaal: `
<p>Friesland heeft veel veengrond en oude woningen, vooral in de elf steden. Bodemdaling in het veenweidegebied geeft zakking en droogstand van houten palen. In de historische binnensteden hebben veel panden een kelder die gevoelig is voor grondwater.</p>`,
    faq: [
      { q: 'Werken de specialisten in heel Friesland?', a: 'De meeste specialisten werken in de hele provincie. Vul je postcode in, dan ontvang je offertes van bedrijven die bij jou in de buurt actief zijn.' },
    ],
  },
];
