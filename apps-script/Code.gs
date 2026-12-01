/**
 * Fundering & Vocht: aanvragen opslaan en doorsturen naar specialisten.
 *
 * Plak dit in Extensies > Apps Script van de Google Sheet "Aanvragen fundering en vocht".
 * Zie apps-script/README.md voor de stappen.
 *
 * Tabbladen (worden automatisch aangemaakt door setup):
 *  - Aanvragen:   elke aanvraag van een huiseigenaar, met naar wie hij is gestuurd en kolommen voor de facturatie.
 *  - Specialisten: de aangesloten bedrijven, met hun diensten en postcodegebied.
 *  - Aanmeldingen: bedrijven die zich via /voor-specialisten/ aanmelden.
 */

// ===== Instellingen =====
const CONFIG = {
  MERK: 'Fundering & Vocht',
  SITE: 'https://funderingenvocht.nl',
  MAIL_BEHEER: 'info@itandleisuresolutions.com', // krijgt elke aanvraag in kopie
  AFZENDER: 'Fundering & Vocht',
  MAX_PARTNERS: 3, // gelijk houden aan maxOffertes in src/data/site.ts
  TIJDZONE: 'Europe/Amsterdam',
};

const DIENSTEN = {
  'funderingsonderzoek': 'Funderingsonderzoek',
  'funderingsherstel': 'Funderingsherstel',
  'kelder': 'Kelder waterdicht maken',
  'optrekkend-vocht': 'Optrekkend vocht / vochtbestrijding',
  'weet-niet': 'Weet nog niet (scheuren, verzakking of iets anders)',
};

const KOLOMMEN_AANVRAGEN = [
  'Datum', 'Aanvraag-id', 'Dienst', 'Postcode', 'Huisnummer', 'Type woning', 'Bouwjaar', 'Situatie', 'Omschrijving',
  'Naam', 'Telefoon', 'E-mail', 'Pagina', 'Eerste pagina', 'Verwijzer', 'UTM',
  'Doorgestuurd naar', 'Aantal', 'Status', 'Gefactureerd', 'Notities',
];
const KOLOMMEN_SPECIALISTEN = [
  'Actief (ja/nee)', 'Bedrijf', 'E-mail aanvragen', 'Telefoon', 'Diensten (komma-gescheiden codes)',
  'Postcodes (bijv. 30-33, 1000-1109, of "alle")', 'Prijs per aanvraag', 'Max per maand', 'Notities',
];
const KOLOMMEN_AANMELDINGEN = ['Datum', 'Bedrijf', 'Naam', 'Telefoon', 'E-mail', 'Diensten', 'Werkgebied'];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return json_({ ok: true }); // honeypot
    if (d.type === 'partner') return aanmelding_(d);

    if (!d.naam || !d.email || !d.telefoon || !d.postcode || d.toestemming !== 'ja') {
      return json_({ ok: false, error: 'Verplichte velden ontbreken' });
    }
    const cache = CacheService.getScriptCache();
    if (d.id && cache.get(d.id)) return json_({ ok: true, dubbel: true });

    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const partners = kiesPartners_(d.dienst, d.postcode);
      const sh = tab_('Aanvragen', KOLOMMEN_AANVRAGEN);
      sh.appendRow([
        new Date(), d.id || '', DIENSTEN[d.dienst] || d.dienst || '', d.postcode, d.huisnummer || '', d.type_woning || '',
        d.bouwjaar || '', d.situatie || '', d.omschrijving || '', d.naam, "'" + d.telefoon, d.email, d.pagina || '',
        d.landing || '', d.referrer || '', d.utm || '', partners.map((p) => p.bedrijf).join(', '), partners.length,
        partners.length ? 'doorgestuurd' : 'NIET GEKOPPELD', '', '',
      ]);
      const rij = sh.getLastRow();
      if (d.id) cache.put(d.id, '1', 21600);
      partners.forEach((p) => mailPartner_(p, d));
      mailBeheer_(d, partners, rij);
      mailKlant_(d, partners.length);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json_({ ok: true, info: CONFIG.MERK + ' aanvragen-endpoint' });
}

/** Kiest maximaal MAX_PARTNERS actieve specialisten die de dienst doen en in het postcodegebied werken. */
function kiesPartners_(dienst, postcode) {
  const sh = tab_('Specialisten', KOLOMMEN_SPECIALISTEN);
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, KOLOMMEN_SPECIALISTEN.length).getValues() : [];
  const pc = parseInt(String(postcode).replace(/\D/g, '').slice(0, 4), 10);
  const maandTelling = tellingDezeMaand_();
  const kandidaten = rows
    .map((r) => ({
      actief: String(r[0]).trim().toLowerCase() === 'ja',
      bedrijf: String(r[1]).trim(),
      email: String(r[2]).trim(),
      diensten: String(r[4]).toLowerCase().split(',').map((s) => s.trim()).filter(String),
      gebied: String(r[5]).trim(),
      max: Number(r[7]) || 0,
    }))
    .filter((p) => p.actief && p.email && p.bedrijf)
    .filter((p) => dienst === 'weet-niet' ? true : p.diensten.indexOf(dienst) !== -1 || p.diensten.indexOf('alle') !== -1)
    .filter((p) => inGebied_(pc, p.gebied))
    .filter((p) => !p.max || (maandTelling[p.bedrijf] || 0) < p.max);
  // Eerlijk verdelen: wie deze maand het minst kreeg, komt eerst. Daarna willekeurig.
  kandidaten.sort((a, b) => (maandTelling[a.bedrijf] || 0) - (maandTelling[b.bedrijf] || 0) || Math.random() - 0.5);
  return kandidaten.slice(0, CONFIG.MAX_PARTNERS);
}

/** "alle", "30-33" (eerste twee cijfers), "3000-3099" (vier cijfers) of losse waarden, komma-gescheiden. */
function inGebied_(pc, gebied) {
  if (!gebied || /alle/i.test(gebied)) return true;
  if (isNaN(pc)) return false;
  return gebied.split(',').some((deel) => {
    const m = deel.trim().match(/^(\d{2,4})(?:\s*-\s*(\d{2,4}))?$/);
    if (!m) return false;
    const len = m[1].length;
    const waarde = Math.floor(pc / Math.pow(10, 4 - len));
    const van = parseInt(m[1], 10);
    const tot = m[2] ? parseInt(m[2], 10) : van;
    return waarde >= van && waarde <= tot;
  });
}

function tellingDezeMaand_() {
  const sh = tab_('Aanvragen', KOLOMMEN_AANVRAGEN);
  const telling = {};
  if (sh.getLastRow() < 2) return telling;
  const nu = new Date();
  sh.getRange(2, 1, sh.getLastRow() - 1, 17).getValues().forEach((r) => {
    const dt = r[0] instanceof Date ? r[0] : new Date(r[0]);
    if (dt.getFullYear() !== nu.getFullYear() || dt.getMonth() !== nu.getMonth()) return;
    String(r[16]).split(',').map((s) => s.trim()).filter(String).forEach((b) => (telling[b] = (telling[b] || 0) + 1));
  });
  return telling;
}

function aanmelding_(d) {
  tab_('Aanmeldingen', KOLOMMEN_AANMELDINGEN).appendRow([new Date(), d.bedrijf || '', d.naam || '', "'" + (d.telefoon || ''), d.email || '', d.diensten || '', d.werkgebied || '']);
  send_({
    to: CONFIG.MAIL_BEHEER,
    subject: `Nieuwe aanmelding specialist: ${d.bedrijf || 'onbekend'}`,
    htmlBody: tabel_([['Bedrijf', d.bedrijf], ['Naam', d.naam], ['Telefoon', d.telefoon], ['E-mail', d.email], ['Diensten', d.diensten], ['Werkgebied', d.werkgebied]]),
    replyTo: d.email,
  });
  return json_({ ok: true });
}

function regels_(d) {
  return [
    ['Dienst', DIENSTEN[d.dienst] || d.dienst], ['Postcode', d.postcode], ['Huisnummer', d.huisnummer],
    ['Type woning', d.type_woning], ['Bouwjaar', d.bouwjaar], ['Situatie', d.situatie], ['Omschrijving', d.omschrijving],
    ['Naam', d.naam], ['Telefoon', d.telefoon], ['E-mail', d.email],
  ];
}

function mailPartner_(p, d) {
  send_({
    to: p.email,
    replyTo: d.email,
    subject: `Nieuwe aanvraag: ${DIENSTEN[d.dienst] || d.dienst} in ${d.postcode} (${d.naam})`,
    htmlBody: `<p>Beste ${esc_(p.bedrijf)},</p>
      <p>Er is een nieuwe aanvraag via ${CONFIG.MERK} die past bij jullie diensten en werkgebied. Deze aanvraag is naar maximaal ${CONFIG.MAX_PARTNERS} specialisten gestuurd.</p>
      ${tabel_(regels_(d))}
      <p><b>Graag binnen 2 werkdagen contact opnemen met de klant.</b> Klopt er iets niet aan de aanvraag (onbereikbaar, buiten je vakgebied)? Antwoord dan binnen 7 dagen op ${CONFIG.MAIL_BEHEER}.</p>
      <p>Met vriendelijke groet,<br>${CONFIG.MERK}</p>`,
  });
}

function mailBeheer_(d, partners, rij) {
  send_({
    to: CONFIG.MAIL_BEHEER,
    replyTo: d.email,
    subject: `${partners.length ? '' : '[NIET GEKOPPELD] '}Aanvraag ${DIENSTEN[d.dienst] || d.dienst} ${d.postcode} (${d.naam})`,
    htmlBody: `<p>Regel ${rij} in de sheet. Doorgestuurd naar: <b>${partners.length ? esc_(partners.map((p) => p.bedrijf).join(', ')) : 'niemand, er is geen passende specialist. Zelf doorzetten!'}</b></p>
      ${tabel_(regels_(d).concat([['Pagina', d.pagina], ['Eerste pagina', d.landing], ['Verwijzer', d.referrer], ['UTM', d.utm]]))}
      <p><a href="${SpreadsheetApp.getActiveSpreadsheet().getUrl()}">Open de sheet</a></p>`,
  });
}

function mailKlant_(d, aantal) {
  const n = aantal || CONFIG.MAX_PARTNERS;
  send_({
    to: d.email,
    replyTo: CONFIG.MAIL_BEHEER,
    subject: 'We hebben je aanvraag ontvangen',
    htmlBody: `<p>Beste ${esc_(d.naam)},</p>
      <p>Bedankt voor je aanvraag voor <b>${esc_(DIENSTEN[d.dienst] || d.dienst)}</b>. ${aantal ? `We hebben hem doorgestuurd naar ${n} specialist${n > 1 ? 'en' : ''} bij jou in de buurt.` : 'We zoeken er de juiste specialisten bij.'} Zij nemen meestal binnen twee werkdagen contact met je op.</p>
      <p>Tip: leg alvast foto's van scheuren of vochtplekken klaar en zoek het bouwjaar van je woning op.</p>
      <p>Vragen? Antwoord gewoon op deze e-mail.</p>
      <p>Met vriendelijke groet,<br>${CONFIG.MERK}<br><a href="${CONFIG.SITE}">${CONFIG.SITE.replace('https://', '')}</a></p>`,
  });
}

function tabel_(regels) {
  return `<table cellpadding="6" style="border-collapse:collapse">${regels.filter(([, v]) => v).map(([k, v]) =>
    `<tr><td style="color:#666;vertical-align:top">${k}</td><td>${esc_(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`;
}

function send_(o) {
  const opts = { htmlBody: o.htmlBody, name: CONFIG.AFZENDER, replyTo: o.replyTo || CONFIG.MAIL_BEHEER };
  GmailApp.sendEmail(o.to, o.subject, '', opts);
}

function tab_(naam, kolommen) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(naam);
  if (!sh) sh = ss.insertSheet(naam);
  if (sh.getLastRow() === 0) {
    sh.appendRow(kolommen);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, kolommen.length).setFontWeight('bold');
  }
  return sh;
}

function esc_(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Eenmalig handmatig uitvoeren: maakt de tabbladen aan en vraagt toestemming voor Sheets en Gmail. */
function setup() {
  tab_('Aanvragen', KOLOMMEN_AANVRAGEN);
  const sp = tab_('Specialisten', KOLOMMEN_SPECIALISTEN);
  if (sp.getLastRow() === 1) {
    sp.appendRow(['nee', 'Voorbeeld BV (verwijder mij)', 'aanvragen@voorbeeld.nl', '010-1234567', 'funderingsonderzoek, funderingsherstel', '30-33, 2600-2699', 45, 20, 'Codes: funderingsonderzoek, funderingsherstel, kelder, optrekkend-vocht, alle']);
  }
  tab_('Aanmeldingen', KOLOMMEN_AANMELDINGEN);
  GmailApp.getAliases();
}

/** Test zonder mail te versturen: welke specialisten krijgen een aanvraag voor deze dienst en postcode? */
function testKoppeling() {
  console.log(kiesPartners_('funderingsonderzoek', '3021 AB').map((p) => p.bedrijf));
}
