# Netflix in React

Progetto settimanale 9: un clone della homepage di Netflix fatto con React e Vite.

## Tecnologie
- React e Vite
- React-Bootstrap e react-icons
- API di OMDb per i film
- API Strive per i commenti

## Come avviarlo
1. Installare i pacchetti: `npm install`
2. Creare un file `.env` nella cartella principale con le proprie chiavi:

```
VITE_OMDB_KEY=chiave
VITE_API_TOKEN=token
```

3. Avviare il progetto: `npm run dev`

4. Ho usato `npm.cmd` perché PowerShell bloccava `npm` (che avvia lo script `npm.ps1`), mentre `npm.cmd` non viene bloccato.

## Funzionalità
- Tre gallerie: Harry Potter, Avengers, Star Wars
- Ricerca dei film per titolo (con la ricerca vuota tornano le gallerie)
- Cliccando una locandina si apre una finestra con i commenti
- Si possono leggere, aggiungere ed eliminare i commenti
- Le locandine si ingrandiscono al passaggio del mouse
- Layout responsive: 2, 4 o 6 locandine per riga

Navbar, riga del titolo e footer sono solo grafici, tranne la ricerca e il logo.

## Extra
- Rotellina di caricamento e messaggi di errore
- Carosello con alcuni film in cima del Signore degli Anelli (:
- Scheda del film nella finestra: trama, anno, genere, attori e voto IMDb
- Pulsante che cerca il trailer su YouTube
- Titolo al posto della locandina quando OMDb non la fornisce
- Messaggio quando un film non ha ancora recensioni
- Pulsante Invia disattivato durante l'invio

## Limiti
- La trama è in inglese, come la fornisce OMDb
- Alcune locandine di OMDb non si caricano
- La ricerca con caratteri come `&` o `#` può dare risultati sbagliati

## Aiuti usati
Per velocizzare il lavoro mi sono fatto aiutare da Claude con il CSS e con le spiegazioni, per esempio su `npm.cmd`.