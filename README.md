# Portfolio personale — Francesca Cudemo

Sono Francesca, Junior UX/UI Designer. Ho sviluppato questo portfolio bilingue per il progetto HTML e CSS del Master in UX/UI Design e Agenti AI di start2impact.

L'obiettivo è raccontare chi sono, presentare i miei progetti e mostrare come le mie competenze di design possano tradursi in un'interfaccia funzionante, responsive e accessibile.

[Visita il portfolio](https://francescacudemo-tech.github.io/portfolio-html-css-esame/)

## Tecnologie utilizzate

- HTML5 semantico
- CSS3, Flexbox e CSS Grid
- Sass
- Bootstrap 5.3.3
- HTML Popover API
- EmailJS
- Git e GitHub Pages

JavaScript è utilizzato esclusivamente per l'integrazione opzionale di EmailJS.

## Struttura del sito

Il portfolio comprende 16 pagine, otto per ciascuna lingua.

| Sezione           | Italiano    | Inglese        |
| ----------------- | ----------- | -------------- |
| Homepage          | Home        | Home           |
| About             | About       | About          |
| Curriculum        | CV          | CV             |
| Contatti          | Contattami  | Contact        |
| Buddhify Guide    | Progetto    | Project        |
| Buddhify Redesign | Progetto    | Project        |
| MeditActive       | Progetto    | Project        |
| Privacy           | Informativa | Privacy notice |

## Scelte progettuali

Ho scelto un layout Bento per organizzare i contenuti in moduli indipendenti, mantenendo una gerarchia visiva chiara e un'identità riconoscibile.

- Homepage responsive realizzata con Flexbox.
- Mini Bento di navigazione realizzato con CSS Grid e HTML Popover API.
- Navigazione adattiva, posizionata in alto su desktop e in basso su smartphone e tablet verticali.
- Tema chiaro e scuro basato sulle preferenze di sistema.
- Microinterazioni realizzate prevalentemente con CSS.
- Curriculum consultabile in HTML e scaricabile in PDF.
- Form di contatto funzionante attraverso EmailJS.
- Favicon e metadati Open Graph.

## Avvio locale

Per visualizzare il progetto in locale, dalla cartella principale eseguire:

```
python3 -m http.server 8000 --bind 127.0.0.1
```

Aprire `http://localhost:8000/` nel browser.

Per compilare i sorgenti Sass:

```
npm install
npm run sass
```

Durante lo sviluppo è possibile utilizzare `npm run watch`.

## Responsive design e accessibilità

Ho prestato particolare attenzione alla leggibilità, alla raggiungibilità dei controlli, alla navigazione da tastiera e alla disposizione dei contenuti sui diversi schermi.

Il sito include indicatori di focus, skip link, testi alternativi, controlli HTML nativi e supporto alle preferenze di movimento ridotto.

Sono state effettuate verifiche automatizzate in Chrome sulle 16 pagine, in entrambi i temi e a sette larghezze dello schermo, da 320 a 1920 px. L'invio dei messaggi è stato verificato in entrambe le lingue.

Restano da approfondire i test di compatibilità su dispositivi fisici e con tecnologie assistive.

## Privacy e risorse

Il sito include un'informativa privacy in italiano e inglese. I font e Bootstrap sono ospitati localmente, insieme alle rispettive licenze SIL OFL e MIT.

Le versioni pubbliche del CV non contengono recapiti personali. EmailJS viene utilizzato esclusivamente per il funzionamento del form, con una limitazione locale della frequenza di invio.

Le verifiche relative ai servizi esterni e al trattamento dei dati restano documentate separatamente.

## Supporto dell'intelligenza artificiale

Durante lo sviluppo ho utilizzato Codex come supporto per l'analisi del codice, l'implementazione tecnica, il debugging, i test automatizzati e la documentazione.

## Contatti

[LinkedIn](https://www.linkedin.com/in/francesca-cudemo-a488b8225/) · [GitHub](https://github.com/francescacudemo-tech)

---
