# AI Radar

Il tuo giornale personale sull'intelligenza artificiale: notizie e video dalle fonti che scegli,
più i contenuti che aggiungi tu o un'AI.

## Avvio
- **La prima volta** (dopo aver estratto lo zip): doppio clic su `Avvia AI Radar.cmd`. Crea il collegamento
  "AI Radar" e parte un breve tour guidato. Se Windows mostra un avviso di sicurezza: *Ulteriori informazioni* → *Esegui comunque*.
- Dalle volte successive: doppio clic su **AI Radar** (il collegamento con l'icona arancione).
- Si apre una finestra dedicata (Edge in modalità app). Quando la chiudi, il motore si spegne da solo.
- **Barra delle applicazioni**: tasto destro su "AI Radar" → *Mostra altre opzioni* → *Aggiungi alla barra delle applicazioni*.
- Se sposti la cartella, fai doppio clic su `Ricrea collegamento.cmd`.

Nessuna installazione: usa solo PowerShell ed Edge, già presenti in Windows.

**Condividerla con qualcuno**: doppio clic su `Crea pacchetto.cmd`. Sul Desktop compare
`AI Radar (da condividere).zip`, senza i tuoi dati (contenuti, note, profilo browser). Le fonti
iniziali per chi lo riceve sono in `fonti-condivise.json`. Il tour si può rivedere da Fonti e impostazioni.

## Uso
- **Prima pagina**: si compone da sola mettendo in alto le novità delle fonti e dei tag che segui di più
  (preferiti, visti, da vedere), più quello che aggiungete tu e l'AI.
- **Di tendenza**: le notizie di cui si parla di più, in ordine di popolarità. Conta quante fonti ne
  parlano, punti e commenti su Hacker News, visualizzazioni/ora dei video e il voto di Claude.
  Le notizie sullo stesso fatto sono raggruppate: con "Leggi da:" scegli la fonte.
- Sulle card: ★ preferito · 🕒 da vedere · ✓ visto. Clic sulla card per aprire il lettore:
  i video YouTube si guardano dentro l'app, gli articoli si leggono con **Leggi qui** o nel browser.
- Nel lettore puoi aggiungere **tag** e **note**.
- **Aggiungi** (o tasto `N`, o incolla un link con Ctrl+V ovunque): recupera da solo titolo, immagine e riassunto.
- **Fonti** (icona impostazioni): aggiungi feed RSS, siti web o canali YouTube (anche `@nomecanale`).
- Scorciatoie: `/` cerca, `N` aggiungi, `R` aggiorna, `Esc` chiude il lettore.

## Contenuti dall'AI
Vedi `ISTRUZIONI-AI.md`: l'AI lascia un file JSON in `inbox/` e l'app lo importa.

## Dati
- `data/db.json` — tutti i tuoi contenuti (backup automatico in `data/db.backup.json`).
- Esporta un backup completo da Impostazioni → *Esporta backup*.
- `data/server.log` — log del motore, utile se qualcosa non parte.
