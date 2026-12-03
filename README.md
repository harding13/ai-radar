# 📡 AI Radar

Un giornale personale sull'intelligenza artificiale per Windows: raccoglie in un'unica pagina notizie e
video sull'AI dalle fonti che scegli (feed RSS, siti, canali YouTube), li ordina per importanza e mette
in evidenza quelli di cui si parla di più. Anche un'AI può aggiungere contenuti per te.

**Nessuna installazione, nessuna dipendenza**: un piccolo server in Windows PowerShell 5.1 e un'interfaccia
HTML/CSS/JavaScript, aperta in una finestra dedicata di Edge (o Chrome) in modalità app.

## Funzioni
- **Prima pagina** che si compone da sola: in apertura la notizia più di tendenza, poi le notizie più vicine ai tuoi gusti (fonti e tag che usi di più), Da vedere, Video, Ultime notizie.
- **Di tendenza**: classifica per popolarità che combina quante fonti parlano dello stesso fatto, punti e commenti su [Hacker News](https://news.ycombinator.com), visualizzazioni/ora dei video YouTube ed eventuale voto di un'AI. Le notizie sullo stesso fatto sono raggruppate e scegli tu da quale fonte leggerle.
- **Stati**: nuovo, da vedere, visto, preferito, archiviato; tag e note personali.
- **Lettore**: video YouTube incorporati, modalità lettura per gli articoli, apertura nel browser predefinito.
- **Fonti**: feed RSS/Atom, siti (il feed viene trovato da solo), canali YouTube (anche `@nomecanale`).
- **Aggiunta rapida**: incolla un link con Ctrl+V ovunque; titolo, immagine e riassunto vengono recuperati in automatico.
- **Inbox per l'AI**: un'AI (es. Claude con un'attività programmata) può lasciare file JSON nella cartella `inbox/`. Formato in [ISTRUZIONI-AI.md](ISTRUZIONI-AI.md).
- Tema chiaro/scuro, tour guidato al primo avvio, scorciatoie da tastiera (`/` cerca, `N` aggiungi, `R` aggiorna).

## Avvio
1. Scarica il repository (*Code → Download ZIP*) ed estrailo dove vuoi.
2. Doppio clic su **`Avvia AI Radar.cmd`**: crea il collegamento "AI Radar" e apre l'app.
   Se Windows mostra un avviso: *Ulteriori informazioni* → *Esegui comunque*.
3. Le volte successive basta il collegamento **AI Radar** (si può fissare sulla barra delle applicazioni).

Requisiti: Windows 10/11 con Edge o Chrome. Su PC aziendali l'esecuzione di script PowerShell potrebbe essere bloccata dall'amministratore.

Altri dettagli d'uso in [LEGGIMI.md](LEGGIMI.md).

## Come è fatto
| File | Ruolo |
|---|---|
| `server.ps1` | server HTTP locale (`HttpListener` su `localhost:8765`): file statici, salvataggio dati in `data/db.json`, proxy per feed e pagine (niente CORS), lettura della inbox. Si chiude quando si chiude la finestra. |
| `app/` | interfaccia: `index.html`, `style.css`, `app.js` (JavaScript puro, nessun framework) |
| `fonti-condivise.json` | fonti iniziali usate da `Crea pacchetto.cmd` per lo zip da condividere |
| `crea-collegamento.ps1`, `crea-pacchetto.ps1` | collegamento Windows e pacchetto zip senza dati personali |

Le API locali accettano solo richieste dalla pagina dell'app (header dedicato + controllo di Host e Origin).
I dati restano sul tuo PC, nella cartella `data/` (esclusa dal repository).

## Licenza

[MIT](LICENSE)
