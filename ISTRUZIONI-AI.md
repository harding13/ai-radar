# Come un'AI aggiunge contenuti ad AI Radar

AI Radar legge la cartella `inbox/` all'avvio, a ogni "Aggiorna" e ogni minuto mentre è aperta.
Ogni file importato viene spostato in `inbox/importati/`.

**Regole per l'AI**
- Scrivi SOLO file nuovi in `inbox/`. Non modificare mai `data/db.json`.
- Nome file: `AAAA-MM-GG_argomento.json` (es. `2026-11-24_agenti.json`), codifica UTF-8.
- Se un link è già presente nel radar non viene duplicato: vengono solo uniti tag e note.

## Formato JSON

Un array di oggetti (oppure un singolo oggetto, oppure `{ "items": [...] }`):

```json
[
  {
    "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX",
    "title": "Titolo (facoltativo: se manca lo recupera l'app)",
    "summary": "Riassunto in italiano, 2-4 frasi: perché vale la pena vederlo.",
    "image": "https://... (facoltativo, altrimenti usa l'anteprima della pagina)",
    "type": "video",
    "source": "Nome fonte (facoltativo)",
    "published": "2026-11-20",
    "tags": ["agenti", "claude", "tutorial"],
    "status": "later",
    "note": "Nota personale facoltativa"
  }
]
```

| Campo | Valori |
|---|---|
| `url` | link al contenuto (obbligatorio, salvo note testuali con solo `title`) |
| `type` | `article`, `video`, `note` (i link YouTube diventano video da soli) |
| `status` | `new` (default, finisce in Novità), `later` (Da vedere), `done` (Visto) |
| `tags` | parole chiave minuscole, in italiano |
| `score` | voto di rilevanza/popolarità 1-5 (5 = se ne parla ovunque, imperdibile) |
| `scoreReason` | una frase in italiano che motiva il voto (es. "ripresa da Reuters, The Verge e 900 punti su HN") |
| `topic` | facoltativo: etichetta breve e stabile del fatto (es. `glm-5.4-rilascio`); contenuti con lo stesso `topic` vengono raggruppati |

## Votare notizie già presenti

Per dare un voto a una notizia che è già nel radar (es. arrivata da un feed) basta
un elemento con solo `url`, `score` e `scoreReason` (ed eventualmente `topic`): l'app
aggiorna il voto senza duplicare niente. Il voto AI entra nel punteggio di "Di tendenza"
insieme a numero di fonti, punti/commenti su Hacker News e visualizzazioni/ora dei video.

I contenuti messi dall'AI hanno il badge viola **AI** e compaiono in "Suggeriti dall'AI"
e nella sezione "Scelti per te" della prima pagina.

## Alternativa veloce

Un file `.txt` o `.md` con un link per riga: l'app importa tutti gli URL trovati e
recupera da sola titolo, immagine e descrizione.
