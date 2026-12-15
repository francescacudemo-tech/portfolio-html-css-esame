# Portfolio HTML e CSS · Francesca Cudemo

Portfolio bilingue di Francesca Cudemo, Junior UX/UI Designer, adattato per il progetto HTML e CSS di start2impact. Questa copia è dedicata alla valutazione didattica. Il portfolio professionale viene gestito separatamente.

**Repository previsto** `portfolio-html-css-esame`  
**Indirizzo GitHub Pages previsto** [francescacudemo-tech.github.io/portfolio-html-css-esame/](https://francescacudemo-tech.github.io/portfolio-html-css-esame/)

## Pagine

Il sito comprende otto pagine per lingua. Un unico collegamento circolare mostra la lingua di destinazione. **EN** apre la versione inglese della pagina corrente e **IT** riporta alla stessa pagina in italiano.

| Sezione | Italiano | Inglese |
| --- | --- | --- |
| Homepage | [Home](index.html) | [Home](en/index.html) |
| Presentazione | [About](about.html) | [About](en/about.html) |
| Curriculum in HTML | [CV](cv.html) | [CV](en/cv.html) |
| Contatti | [Contattami](contattami.html) | [Contact](en/contact.html) |
| Privacy | [Informativa privacy](privacy.html) | [Privacy notice](en/privacy.html) |
| Prototipo conversazionale | [Buddhify Guide](case-studies/buddhify-guide.html) | [Buddhify Guide](en/case-studies/buddhify-guide.html) |
| Redesign dell’app | [Buddhify](case-studies/buddhify-redesign.html) | [Buddhify](en/case-studies/buddhify-redesign.html) |
| Identità visiva | [MeditActive](case-studies/meditactive.html) | [MeditActive](en/case-studies/meditactive.html) |

## Scelte tecniche e interazioni

La versione per l’esame conserva il layout Bento del portfolio. CSS Grid e Flexbox gestiscono la composizione e gli allineamenti. Sass raccoglie variabili, mixin e stili dei componenti. Bootstrap 5.3.3 è servito localmente nelle pagine che lo utilizzano, con classi come `form-control`, `form-select` e `visually-hidden`. I font WOFF2 sono inclusi nel progetto.

Le interazioni sono state adattate ai controlli nativi del browser.

- Il Mini Bento è scritto direttamente nell’HTML. Il pulsante usa `popovertarget` e il pannello usa `popover="auto"`. Il browser gestisce apertura e chiusura, anche con Esc. Il CSS anima le card e trasforma l’hamburger in una X.
- Su desktop l’hamburger è centrato rispetto alla finestra, con il cambio lingua subito a destra. Il Mini Bento si apre verso il basso. Su smartphone il cambio lingua è in alto a destra e il menu si apre verso l’alto. L’hamburger fisso in basso al centro è raggiungibile con il pollice di entrambe le mani. Il contenuto scorre sopra una fascia riservata che tiene conto della safe area. Quando un campo del form riceve il focus sui dispositivi touch, il pulsante lascia spazio alla compilazione.
- Le copertine dei progetti sono collegamenti diretti. La Hello Bar e gli accordion usano `details` e `summary`. Le gallerie e il carosello usano CSS Scroll Snap e collegamenti interni. I video dispongono di controlli HTML nativi.
- Il CV è leggibile e stampabile direttamente dall’HTML. I download in [italiano](assets/docs/CV-pubblico-IT.pdf) e [inglese](assets/docs/CV-pubblico-EN.pdf) usano le copie pubbliche senza email e numero di telefono. Gli originali privati sono esclusi da Git.
- Il sito rispetta le preferenze di tema e movimento tramite `prefers-color-scheme` e `prefers-reduced-motion`. Sono presenti collegamenti per saltare la navigazione, indicatori di focus e testi alternativi.

## Avvio locale e compilazione

I CSS compilati sono inclusi. Dalla radice del progetto, con Python 3 disponibile, eseguire

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Aprire [localhost:8000](http://localhost:8000/). È consigliato un browser aggiornato con supporto per i popover HTML.

Per lavorare sui sorgenti Sass con Node.js e npm eseguire

```sh
npm install
npm run sass
```

`npm run watch` ricompila durante lo sviluppo. In alternativa, con Dart Sass installato, eseguire

```sh
sass --no-source-map scss/main.scss:css/main.css scss/mini-bento.scss:css/mini-bento.css
```

Le modifiche agli stili vanno apportate in `scss/`. Dopo la compilazione mantenere allineate le versioni dei rispettivi fogli in tutte le pagine.

## Form ed EmailJS

Nome, email e messaggio sono obbligatori. L’oggetto è facoltativo. La validazione è nativa HTML. L’unico JavaScript del sito riguarda l’integrazione opzionale di EmailJS nelle due pagine di contatto.

**EmailJS è configurato in entrambe le lingue.** Il modulo usa POST e il metodo `sendForm` dell’SDK browser v4. Il template riceve `from_name`, `reply_to`, `subject` e `message`. Il destinatario è impostato nella dashboard. Il codice client contiene la chiave pubblica e gli identificativi di servizio e template.

Durante l’invio il pulsante resta disabilitato. Il limite locale dell’SDK è di un tentativo ogni 10 secondi, condiviso fra le due lingue sulla stessa origine. In caso di errore il modulo conserva i dati. I campi si svuotano solo dopo la conferma di EmailJS. Se JavaScript o l’SDK non sono disponibili, il pulsante resta disabilitato e viene indicato LinkedIn come alternativa.

La titolare ha confermato la ricezione di messaggi di prova dai form italiano e inglese. EmailJS usa Gmail per l’invio e iCloud Mail per la ricezione. L’opzione `Do not save private data` è attiva. Google Analytics e reCAPTCHA sono disattivati.

## Privacy e memoria locale

Il form e i footer collegano le informative italiana e inglese. L’SDK EmailJS memorizza in `localStorage` il timestamp `portfolio-contact` per limitare gli invii. La durata del limite non determina la cancellazione della voce. Il sito prevede GitHub Pages come hosting. Solo le pagine di contatto richiedono a jsDelivr l’SDK EmailJS. Nei test locali non sono stati rilevati cookie o voci in `sessionStorage`. Non è stato aggiunto un banner.

La corrispondenza viene conservata per il tempo necessario a gestire la richiesta e i relativi seguiti. Se un obbligo di legge impone di conservare dati specifici, l’eccezione riguarda solo quei dati e il periodo prescritto. Per le richieste privacy sono disponibili il modulo e LinkedIn. È possibile aggiungere un recapito dedicato.

### Verifiche prima della pubblicazione

- Documentare necessità, proporzionalità e bilanciamento del legittimo interesse per le richieste generiche, la disponibilità del sito e la prevenzione degli abusi. Verificare anche la necessità di richiedere il nome completo. Le misure precontrattuali riguardano solo i passi necessari richiesti dalla persona che sarebbe parte del contratto.
- Le [condizioni EmailJS](https://www.emailjs.com/legal/terms-of-service/) incorporano automaticamente il [DPA](https://www.emailjs.com/legal/data-protection-agreement/) per i dati soggetti al GDPR. Conservare la versione applicabile al contratto e verificare subfornitori e garanzie per i trasferimenti effettivi. L’opzione sulla cronologia non cancella le copie nelle caselle email.
- Verificare i ruoli e i contratti delle caselle utilizzate. Il [Cloud Data Processing Addendum](https://cloud.google.com/terms/data-processing-addendum/) riguarda i servizi coperti dal relativo contratto e non si presume applicabile a un Gmail personale. I [termini iCloud](https://www.apple.com/legal/internet-services/icloud/it/terms.html) descrivono un servizio per uso personale e individuale. Verificare l’idoneità all’uso previsto e gli accordi necessari ai sensi dell’art. 28 GDPR.
- Confermare per ciascun trasferimento extra SEE il meccanismo applicabile e le modalità di accesso alle garanzie. Ricontrollare richieste e archiviazione sul dominio pubblico.

### Risorse locali e licenze

Le [homepage](assets/fonts/home.css) e le [pagine interne](assets/fonts/inner.css) mantengono i rispettivi pesi, stili, intervalli Unicode e la strategia `font-display: swap`. I due fogli condividono 12 file WOFF2 complessivi, con percorsi relativi alla cartella `assets/fonts/`. Le pagine che precaricano Inter e Syne usano gli stessi file latini dichiarati dal CSS.

| Risorsa | Homepage | Pagine interne | Licenza inclusa |
| --- | --- | --- | --- |
| Inter | 400, 500, 600, 700 | 400, 500, 600 | [SIL OFL 1.1](assets/fonts/inter/OFL.txt) |
| Syne | 400, 500, 600, 700, 800 | 400, 500, 600, 700 | [SIL OFL 1.1](assets/fonts/syne/OFL.txt) |
| Instrument Serif | 400 corsivo | — | [SIL OFL 1.1](assets/fonts/instrumentserif/OFL.txt) |
| Bootstrap 5.3.3 | Solo CSS | Solo CSS, escluso About | [MIT](assets/vendor/bootstrap-5.3.3/LICENSE) |

Il [foglio Bootstrap](assets/vendor/bootstrap-5.3.3/bootstrap.min.css) precede gli stili del portfolio. Font, libreria e licenze vanno distribuiti insieme. La compilazione Sass riguarda gli stili del portfolio e non sovrascrive queste risorse. Non servono connessioni a Google Fonts o alla CDN di Bootstrap.

## Consegna e verifiche

La pubblicazione prevista è tramite GitHub Pages dalla radice del repository. I percorsi interni sono relativi. Canonical, hreflang, Open Graph e Twitter Card usano il percorso della copia d’esame. La direttiva `noindex, follow` chiede ai motori di ricerca di non indicizzare le pagine. Chi possiede il link può comunque accedervi.

Durante l’adattamento sono stati usati strumenti di intelligenza artificiale, tra cui Codex, per analizzare il codice, adattare le interazioni, eseguire controlli automatizzati e preparare la documentazione. Le verifiche di layout in Chrome hanno coperto le 16 pagine in tema chiaro e scuro a 320, 375, 390, 768, 1024, 1440 e 1920 px. Restano da verificare su dispositivi fisici la tastiera virtuale, le barre dinamiche dei browser e le aree di sicurezza. Prima della consegna verificare anche gli URL pubblici, i download e i permessi di accesso ai prototipi.

## Profili

[LinkedIn](https://www.linkedin.com/in/francesca-cudemo-a488b8225/) · [GitHub](https://github.com/francescacudemo-tech)
