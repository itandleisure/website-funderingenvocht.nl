# Aanvraagformulier koppelen aan Google Sheet en e-mail

Elk formulier op de site stuurt de aanvraag naar een klein Google Apps Script. Dat script:

1. zet de aanvraag als regel in het tabblad **Aanvragen**;
2. zoekt in het tabblad **Specialisten** maximaal 3 actieve bedrijven die die dienst doen en in die postcode werken;
3. mailt die bedrijven de aanvraag (antwoorden gaan direct naar de klant);
4. mailt jou een kopie, met een duidelijke waarschuwing als er geen passende specialist was;
5. stuurt de klant een bevestiging.

Aanmeldingen van bedrijven via `/voor-specialisten/` komen in het tabblad **Aanmeldingen** en in je mail.

## Eenmalig instellen (ongeveer 10 minuten)

1. Maak in Google Drive een nieuwe Google Sheet: **Aanvragen fundering en vocht**.
2. Kies **Extensies > Apps Script**, verwijder de voorbeeldcode en plak `Code.gs`.
3. Controleer bovenin `CONFIG` (vooral `MAIL_BEHEER` en `SITE`).
4. Kies de functie **setup** en klik **Uitvoeren**. Geef toestemming voor Sheets en Gmail
   (bij "Google heeft deze app niet geverifieerd": Geavanceerd > Doorgaan).
5. **Implementeren > Nieuwe implementatie**, type **Web-app**, uitvoeren als **Ik**, toegang **Iedereen**.
6. Kopieer de URL (eindigt op `/exec`) en geef hem aan Claude, of zet hem zelf in `src/data/site.ts` bij `leadEndpoint`.

## Specialisten toevoegen

In het tabblad **Specialisten**, één regel per bedrijf:

| Kolom | Voorbeeld | Uitleg |
|---|---|---|
| Actief | `ja` | Alleen `ja` krijgt aanvragen |
| Diensten | `funderingsonderzoek, funderingsherstel` | Codes: `funderingsonderzoek`, `funderingsherstel`, `kelder`, `optrekkend-vocht`, of `alle` |
| Postcodes | `30-33, 2600-2699` | Twee cijfers = eerste twee van de postcode, vier cijfers = precieze reeks, of `alle` |
| Prijs per aanvraag | `45` | Voor je eigen facturatie |
| Max per maand | `20` | Leeg = geen limiet |

Aanvragen met "Ik weet het nog niet" gaan naar specialisten in die regio, ongeacht hun diensten.
Krijgt een bedrijf deze maand al veel aanvragen, dan gaan nieuwe aanvragen eerst naar de anderen.

Met de functie **testKoppeling** kun je controleren wie een aanvraag zou krijgen, zonder mail te versturen.

## Facturatie

In het tabblad Aanvragen staat per aanvraag naar welke bedrijven hij ging. Met een draaitabel
(bedrijf × maand) zie je direct wat je elk bedrijf kunt factureren. Kolommen **Status** en **Gefactureerd**
zijn voor je eigen administratie.

## Wijzigingen later

Pas `Code.gs` aan en kies **Implementeren > Implementaties beheren > bewerken > Nieuwe versie**. De URL blijft hetzelfde.

## Limieten

Een gratis Google-account kan ongeveer 100 e-mails per dag versturen (Google Workspace: 1.500).
Per aanvraag gaan er tot 5 mails uit (3 specialisten, jij, de klant), dus ongeveer 20 aanvragen per dag op een gratis account.
Verwacht je meer, gebruik dan een Workspace-account.
