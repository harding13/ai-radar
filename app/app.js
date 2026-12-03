'use strict';

/* =========================================================================
   AI Radar — interfaccia
   Dati in data/db.json (via server locale), contenuti AI da inbox/.
   ========================================================================= */

// ---------- icone (SVG statici, fidati) ----------
const ICONS = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>',
  inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  starFill: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7M9 8h3"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>',
  archive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5c3-1 5.5-1 8 1 2.5-2 5-2 8-1v14c-3-1-5.5-1-8 1-2.5-2-5-2-8-1z"/><path d="M12 6v14"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 6h6l2 2h10v11H3z"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M5 4h14v12l-4 4H5z"/><path d="M15 20v-4h4M9 9h6M9 13h4"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 21c-3.9 0-7-2.8-7-6.6 0-2.6 1.4-4.6 3-6.1.3 1.6 1.1 2.7 2.2 3.2C10 7.6 11.6 4.6 14 3c.2 3 1.6 4.6 3.1 6.2C18.4 10.6 19 12.3 19 14.4 19 18.2 15.9 21 12 21z"/><path d="M12 21c-1.7 0-3-1.3-3-3 0-1.6 1.2-2.6 2-3.5.3 1 .9 1.5 1.5 1.7.2-1.2.8-2.2 1.5-2.7.6 1.3 1.5 2.3 1.5 4 0 2-1.6 3.5-3.5 3.5z"/></svg>',
  undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
};

const DEFAULT_FEEDS = [
  ['OpenAI News', 'https://openai.com/news/rss.xml'],
  ['Google AI', 'https://blog.google/technology/ai/rss/'],
  ['Hugging Face', 'https://huggingface.co/blog/feed.xml'],
  ['The Verge · AI', 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml'],
  ['MIT Technology Review', 'https://www.technologyreview.com/topic/artificial-intelligence/feed'],
  ['Simon Willison', 'https://simonwillison.net/atom/everything/'],
  ['AI4Business', 'https://www.ai4business.it/feed/'],
  ['Two Minute Papers', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCbfYPyITQ-7l4upoX8nvctg'],
  ['AI Explained', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCNJ1Ymd5yFuUPtn21xtRbbw'],
  ['Yannic Kilcher', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCZHmQk67mSJgfCCTn7xBfew'],
];

const DEFAULT_SETTINGS = { theme: 'light', autoDone: true, interval: 30, purgeDays: 60 };
const PAGE = 48;

// ---------- utility ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

function icon(name) {
  const s = document.createElement('span');
  s.className = 'ico';
  s.innerHTML = ICONS[name] || '';
  return s;
}

function el(tag, attrs, ...children) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'text') n.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false || c === '') continue;
    n.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return n;
}

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const nowIso = () => new Date().toISOString();

function hostname(u) {
  try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; }
}

function ytId(u) {
  if (!u) return null;
  const m = String(u).match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

function normUrl(u) {
  if (!u) return '';
  const id = ytId(u);
  if (id) return 'https://www.youtube.com/watch?v=' + id;
  try {
    const x = new URL(u.trim());
    x.hash = '';
    for (const k of [...x.searchParams.keys()]) {
      if (/^(utm_|fbclid|gclid|mc_|ref$|ref_src)/i.test(k)) x.searchParams.delete(k);
    }
    x.hostname = x.hostname.toLowerCase();
    let s = x.toString();
    if (s.endsWith('/') && x.pathname !== '/') s = s.slice(0, -1);
    return s;
  } catch { return u.trim(); }
}

function validDate(v) {
  if (!v) return null;
  const d = new Date(v);
  return isNaN(d) ? null : d.toISOString();
}

function htmlToText(s) {
  if (!s) return '';
  if (!/[<&]/.test(s)) return s.replace(/\s+/g, ' ').trim();
  const doc = new DOMParser().parseFromString(s, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}

function firstImg(html, base) {
  if (!html || !/<img/i.test(html)) return null;
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const img = doc.querySelector('img[src]');
  if (!img) return null;
  try { return new URL(img.getAttribute('src'), base).href; } catch { return null; }
}

function clip(s, n) {
  s = s || '';
  return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s;
}

function timeAgo(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const s = (Date.now() - d) / 1000;
  if (isNaN(s)) return '';
  if (s < 60) return 'adesso';
  if (s < 3600) return Math.floor(s / 60) + ' min fa';
  if (s < 86400) return Math.floor(s / 3600) + ' h fa';
  if (s < 86400 * 7) { const g = Math.floor(s / 86400); return g === 1 ? 'ieri' : g + ' giorni fa'; }
  const opt = { day: 'numeric', month: 'short' };
  if (d.getFullYear() !== new Date().getFullYear()) opt.year = 'numeric';
  return d.toLocaleDateString('it-IT', opt);
}

function hashHue(s) {
  let h = 0;
  for (const c of s || '?') h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

async function pool(list, n, fn) {
  const queue = [...list];
  const workers = Array.from({ length: Math.min(n, queue.length) }, async () => {
    while (queue.length) await fn(queue.shift());
  });
  await Promise.all(workers);
}

// ---------- server ----------
function api(path, opts = {}) {
  return fetch(path, { ...opts, headers: { 'X-AIRadar': '1', ...(opts.headers || {}) } })
    .then(r => { $('#offline').hidden = true; return r; })
    .catch(e => { $('#offline').hidden = false; throw e; });
}

async function proxy(url) {
  const r = await api('/api/fetch?url=' + encodeURIComponent(url));
  if (!r.ok) throw new Error((await r.text()) || ('HTTP ' + r.status));
  const buf = await r.arrayBuffer();
  const ct = r.headers.get('Content-Type') || '';
  let cs = (ct.match(/charset=([\w-]+)/i) || [])[1];
  let text;
  try { text = new TextDecoder(cs || 'utf-8').decode(buf); } catch { text = new TextDecoder('utf-8').decode(buf); }
  if (!cs) {
    const m = text.slice(0, 2000).match(/<meta[^>]+charset=["']?([\w-]+)/i) || text.slice(0, 200).match(/encoding=["']([\w-]+)/i);
    if (m && !/utf-?8/i.test(m[1])) { try { text = new TextDecoder(m[1]).decode(buf); } catch {} }
  }
  return { text, finalUrl: r.headers.get('X-Final-Url') || url, type: ct };
}

function openExternal(url) {
  api('/api/open', { method: 'POST', body: url }).catch(() => window.open(url, '_blank'));
}

// ---------- stato ----------
let db = { version: 1, items: [], feeds: [], removed: [], settings: { ...DEFAULT_SETTINGS }, lastRefresh: null };
const state = { view: 'home', tag: null, source: null, q: '', limit: PAGE, openId: null };
let refreshing = false;
let saveTimer = null, savePending = false;

function save() {
  savePending = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(doSave, 400);
}

async function doSave() {
  clearTimeout(saveTimer);
  if (!savePending) return;
  savePending = false;
  try {
    const r = await api('/api/data', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(db) });
    if (!r.ok) throw new Error(await r.text());
  } catch (e) {
    toast('Errore nel salvataggio: ' + e.message, { error: true });
  }
}

async function load() {
  const r = await api('/api/data');
  const data = await r.json();
  if (data && Array.isArray(data.items)) {
    db = { ...db, ...data, settings: { ...DEFAULT_SETTINGS, ...(data.settings || {}) } };
    db.removed = db.removed || [];
    db.feeds = db.feeds || [];
    // installazioni già in uso prima del tour: non lo mostro
    if (!data.settings || !('tourDone' in data.settings)) db.settings.tourDone = true;
  } else {
    // primo avvio: fonti iniziali del pacchetto (app/fonti-iniziali.json) oppure quelle predefinite
    let starter = null;
    try {
      const r2 = await fetch('fonti-iniziali.json', { cache: 'no-store' });
      if (r2.ok) starter = (await r2.json()).filter(f => f && f.url).map(f => [f.name || hostname(f.url), f.url]);
    } catch {}
    db.feeds = (starter && starter.length ? starter : DEFAULT_FEEDS).map(([name, url]) => makeFeed(name, url));
    db.settings.tourDone = false;
    save();
  }
}

function makeFeed(name, url) {
  return { id: uid(), name, url, type: /youtube\.com\/feeds/.test(url) ? 'video' : 'article', enabled: true, lastFetch: null, error: null };
}

const byId = id => db.items.find(i => i.id === id);
const urlIndex = () => new Map(db.items.filter(i => i.url).map(i => [normUrl(i.url), i]));

function makeItem(d) {
  const url = d.url ? normUrl(d.url) : '';
  const vid = ytId(url);
  return {
    id: uid(),
    url,
    title: clip(htmlToText(d.title) || hostname(url) || 'Senza titolo', 300),
    summary: clip(htmlToText(d.summary || d.description || ''), 1200),
    image: d.image || (vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : ''),
    type: d.type === 'note' ? 'note' : (vid || d.type === 'video' ? 'video' : 'article'),
    source: d.source || hostname(url) || 'Nota',
    feedId: d.feedId || null,
    published: validDate(d.published) || null,
    added: nowIso(),
    updated: nowIso(),
    status: ['new', 'later', 'done'].includes(d.status) ? d.status : 'new',
    favorite: !!d.favorite,
    hidden: false,
    tags: normTags(d.tags),
    note: d.note || '',
    addedBy: d.addedBy || 'me',
  };
}

function normTags(t) {
  if (!t) return [];
  const arr = Array.isArray(t) ? t : String(t).split(',');
  return [...new Set(arr.map(x => String(x).trim().toLowerCase().replace(/^#/, '')).filter(Boolean))].slice(0, 20);
}

function touch(item) { item.updated = nowIso(); save(); }

function setStatus(item, s) {
  item.status = s;
  if (s === 'later') item.laterAt = nowIso();
  if (s === 'done') item.doneAt = nowIso();
  touch(item);
}

// ---------- feed ----------
function parseFeed(text, base) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.getElementsByTagName('parsererror').length) throw new Error('Il contenuto non è un feed RSS/Atom valido');
  const root = doc.documentElement.localName;
  const isAtom = root === 'feed';
  if (!isAtom && root !== 'rss' && root !== 'RDF') throw new Error('Formato feed non riconosciuto');
  const title = htmlToText((isAtom ? [...doc.documentElement.children] : [...(doc.getElementsByTagName('channel')[0]?.children || [])])
    .find(c => c.localName === 'title')?.textContent || '');
  const nodes = isAtom ? [...doc.getElementsByTagNameNS('*', 'entry')] : [...doc.getElementsByTagName('item')];
  const items = [];
  for (const n of nodes.slice(0, 20)) {
    const kids = [...n.children];
    const child = name => kids.find(c => c.localName === name);
    const txt = name => (child(name)?.textContent || '').trim();
    let link = '';
    if (isAtom) {
      const links = kids.filter(c => c.localName === 'link');
      const alt = links.find(l => (l.getAttribute('rel') || 'alternate') === 'alternate') || links[0];
      link = alt?.getAttribute('href') || '';
    } else {
      link = txt('link');
      const g = child('guid');
      if (!link && g && g.getAttribute('isPermaLink') !== 'false') link = g.textContent.trim();
    }
    if (!link) continue;
    try { link = new URL(link, base).href; } catch { continue; }

    const rich = txt('encoded') || txt('content') || '';
    const desc = txt('description') || txt('summary') || (n.getElementsByTagNameNS('*', 'description')[0]?.textContent || '') || rich;
    let image = null;
    const thumb = n.getElementsByTagNameNS('*', 'thumbnail')[0];
    if (thumb) image = thumb.getAttribute('url');
    if (!image) {
      const mc = [...n.getElementsByTagNameNS('*', 'content')].find(c => c.getAttribute('url') && (c.getAttribute('medium') === 'image' || /^image\//.test(c.getAttribute('type') || '') || /\.(jpe?g|png|webp|gif)(\?|$)/i.test(c.getAttribute('url'))));
      if (mc) image = mc.getAttribute('url');
    }
    if (!image) {
      const enc = child('enclosure');
      if (enc && /^image\//.test(enc.getAttribute('type') || '')) image = enc.getAttribute('url');
    }
    if (!image) image = firstImg(rich, link) || firstImg(desc, link);
    // visualizzazioni (feed YouTube: <media:statistics views="...">)
    const stats = n.getElementsByTagNameNS('*', 'statistics')[0];
    const views = stats ? Number(stats.getAttribute('views')) : NaN;

    items.push({
      url: link,
      title: txt('title'),
      summary: htmlToText(desc),
      image,
      published: txt('pubDate') || txt('published') || txt('updated') || txt('date'),
      views: Number.isFinite(views) ? views : null,
    });
  }
  return { title, items };
}

function addFeedItems(feed, parsed) {
  const idx = urlIndex();
  const removed = new Set(db.removed);
  let added = 0;
  for (const p of parsed.items) {
    const key = normUrl(p.url);
    const ex = idx.get(key);
    if (ex) {
      // già presente: aggiorno solo le metriche di popolarità
      if (p.views != null) { ex.views = p.views; ex.viewsAt = nowIso(); }
      continue;
    }
    if (removed.has(key)) continue;
    const it = makeItem({ ...p, source: feed.name, feedId: feed.id, addedBy: 'feed', type: feed.type === 'video' ? 'video' : undefined, tags: feed.tags });
    if (p.views != null) { it.views = p.views; it.viewsAt = nowIso(); }
    db.items.push(it);
    idx.set(key, it);
    added++;
  }
  return added;
}

async function refreshAll({ silent = false } = {}) {
  if (refreshing) return;
  refreshing = true;
  const btn = $('#btnRefresh');
  btn.classList.add('spin');
  btn.disabled = true;
  let added = 0, errors = 0;
  try {
    added += await importInbox();
    const feeds = db.feeds.filter(f => f.enabled !== false);
    let done = 0;
    setStatusText(`Aggiorno 0/${feeds.length}…`);
    await pool(feeds, 3, async f => {
      try {
        const r = await proxy(f.url);
        const parsed = parseFeed(r.text, r.finalUrl);
        f.count = parsed.items.length;
        added += addFeedItems(f, parsed);
        f.error = null;
      } catch (e) {
        f.error = String(e.message || e).slice(0, 200);
        errors++;
      }
      f.lastFetch = nowIso();
      setStatusText(`Aggiorno ${++done}/${feeds.length}…`);
    });
    setStatusText('Controllo Hacker News…');
    try { added += await fetchHN(); } catch (e) { errors++; db.hnError = String(e.message || e).slice(0, 200); }
    purge();
    db.lastRefresh = nowIso();
    save();
    render();
    if (!silent || added) toast(added ? `${added} nuovi contenuti` + (errors ? ` · ${errors} fonti con errori` : '') : 'Nessuna novità' + (errors ? ` · ${errors} fonti con errori` : ''));
  } finally {
    refreshing = false;
    btn.classList.remove('spin');
    btn.disabled = false;
    updateStatusText();
  }
}

function purge() {
  const days = Number(db.settings.purgeDays) || 0;
  if (!days) return;
  const limit = Date.now() - days * 86400000;
  const before = db.items.length;
  db.items = db.items.filter(i => {
    if (i.addedBy !== 'feed' || i.status !== 'new' || i.favorite || i.tags.length || i.note) return true;
    const d = new Date(i.published || i.added).getTime();
    if (d < limit) { remember(i.url); return false; }
    return true;
  });
  return before - db.items.length;
}

function remember(url) {
  if (!url) return;
  db.removed.push(normUrl(url));
  if (db.removed.length > 5000) db.removed = db.removed.slice(-5000);
}

// Risolve l'input "aggiungi fonte" in un URL di feed
async function resolveFeed(input) {
  let s = input.trim();
  if (/^UC[\w-]{22}$/.test(s)) s = 'https://www.youtube.com/channel/' + s;
  if (/^@[\w.-]+$/.test(s)) s = 'https://www.youtube.com/' + s;
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  const u = new URL(s);
  if (/(^|\.)youtube\.com$/.test(u.hostname) && !/\/feeds\/videos\.xml/.test(u.pathname)) {
    let id = (u.pathname.match(/\/channel\/(UC[\w-]{22})/) || [])[1];
    let name = '';
    if (!id || !name) {
      const r = await proxy(u.href);
      id = id || (r.text.match(/"externalId":"(UC[\w-]{22})"/) || r.text.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/) || r.text.match(/"channelId":"(UC[\w-]{22})"/) || [])[1];
      const doc = new DOMParser().parseFromString(r.text, 'text/html');
      name = doc.querySelector('meta[property="og:title"]')?.getAttribute('content') || '';
    }
    if (!id) throw new Error('Non trovo l\'ID del canale YouTube');
    const url = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + id;
    const r2 = await proxy(url);
    const p = parseFeed(r2.text, url);
    return { url, name: name || p.title, type: 'video', count: p.items.length };
  }
  const r = await proxy(u.href);
  const head = r.text.slice(0, 1500);
  if (/<(rss|feed|rdf:RDF)[\s>]/i.test(head)) {
    const p = parseFeed(r.text, r.finalUrl);
    return { url: u.href, name: p.title || hostname(u.href), type: 'article', count: p.items.length };
  }
  const doc = new DOMParser().parseFromString(r.text, 'text/html');
  const alt = doc.querySelector('link[rel="alternate"][type*="rss"], link[rel="alternate"][type*="atom"]');
  if (!alt) throw new Error('Questa pagina non pubblica un feed RSS');
  const feedUrl = new URL(alt.getAttribute('href'), r.finalUrl).href;
  const r2 = await proxy(feedUrl);
  const p = parseFeed(r2.text, r2.finalUrl);
  return { url: feedUrl, name: p.title || doc.title || hostname(feedUrl), type: 'article', count: p.items.length };
}

// ---------- inbox AI ----------
async function importInbox() {
  let files;
  try { files = await (await api('/api/inbox')).json(); } catch { return 0; }
  if (!files.length) return 0;
  const idx = urlIndex();
  let added = 0;
  const toEnrich = [];
  for (const f of files) {
    let entries = [];
    try {
      if (/\.json$/i.test(f.file)) {
        const j = JSON.parse(f.text.replace(/^﻿/, ''));
        entries = Array.isArray(j) ? j : (Array.isArray(j.items) ? j.items : [j]);
      } else {
        entries = (f.text.match(/https?:\/\/[^\s<>()"']+/g) || []).map(url => ({ url }));
      }
    } catch (e) {
      toast(`File inbox "${f.file}" non leggibile: ${e.message}`, { error: true });
      continue;
    }
    for (const e of entries) {
      if (!e || typeof e !== 'object' || (!e.url && !e.title)) continue;
      const key = e.url ? normUrl(e.url) : null;
      const ex = key && idx.get(key);
      if (ex) {
        // già presente: unisco tag e note, voto AI, eventualmente aggiorno lo stato
        ex.tags = normTags([...ex.tags, ...normTags(e.tags)]);
        if (e.note && !ex.note.includes(e.note)) ex.note = (ex.note ? ex.note + '\n\n' : '') + e.note;
        if (e.status === 'later' && ex.status === 'new') setStatus(ex, 'later');
        applyAiVote(ex, e);
        if (ex.hidden && (e.title || e.status)) ex.hidden = false;
        continue;
      }
      const it = makeItem({ addedBy: 'ai', ...e });
      applyAiVote(it, e);
      if (key) db.removed = db.removed.filter(u => u !== key);
      db.items.push(it);
      if (key) idx.set(key, it);
      added++;
      if (it.url && (!e.title || !e.image)) toEnrich.push([it, e]);
    }
  }
  if (added) toast(`${added} contenuti aggiunti dall'AI`);
  save();
  // arricchisco in background quelli senza titolo/immagine
  pool(toEnrich, 2, async ([it, e]) => {
    try {
      const m = await fetchMeta(it.url);
      if (!e.title && m.title) it.title = clip(m.title, 300);
      if (!e.image && m.image) it.image = m.image;
      if (!e.summary && !e.description && m.summary) it.summary = clip(m.summary, 1200);
      if (!e.source && m.source) it.source = m.source;
      if (!it.published && m.published) it.published = m.published;
      if (!e.type && m.type) it.type = m.type;
      save();
      render();
    } catch {}
  });
  return added;
}

// voto di rilevanza dato da Claude (1-5) + argomento opzionale per il raggruppamento
function applyAiVote(item, e) {
  const s = Number(e.score);
  if (s >= 1 && s <= 5) {
    item.aiScore = Math.round(s);
    item.aiReason = clip(String(e.scoreReason || e.reason || ''), 300);
    item.aiScoreAt = nowIso();
  }
  if (e.topic) item.topic = String(e.topic).trim().toLowerCase().slice(0, 80);
}

// ---------- Hacker News (punti e commenti) ----------
const AI_RX = /\b(ai|a\.i\.|llms?|gpt[\w.-]*|chatgpt|claude|anthropic|openai|gemini|deepmind|mistral|llama|qwen|deepseek|copilot|codex|agents?|agentic|transformers?|diffusion|neural|machine learning|deep learning|inference|fine-?tun\w*|rag|embeddings?|hugging ?face|nvidia|gpu|prompt\w*|intelligenza artificiale)\b/i;

async function fetchHN() {
  const since = Math.floor(Date.now() / 1000) - 4 * 86400;
  const url = `https://hn.algolia.com/api/v1/search_by_date?tags=story&numericFilters=created_at_i>${since},points>5&hitsPerPage=1000`;
  const r = await proxy(url);
  const hits = JSON.parse(r.text).hits || [];
  const byUrl = new Map();
  for (const h of hits) if (h.url) {
    const k = normUrl(h.url);
    const prev = byUrl.get(k);
    if (!prev || prev.points < h.points) byUrl.set(k, h);
  }
  const at = nowIso();
  // 1) aggiorno punti/commenti dei contenuti già nel radar
  for (const i of db.items) {
    const h = i.url && byUrl.get(normUrl(i.url));
    if (h) i.hn = { id: h.objectID, points: h.points || 0, comments: h.num_comments || 0, at };
  }
  // 2) aggiungo le storie AI più votate che non ho ancora
  let added = 0;
  if (db.settings.hnImport !== false) {
    const idx = urlIndex();
    const removed = new Set(db.removed);
    const top = hits
      .filter(h => h.url && h.points >= 120 && AI_RX.test(h.title || ''))
      .sort((a, b) => b.points - a.points)
      .slice(0, 12);
    for (const h of top) {
      const k = normUrl(h.url);
      if (idx.has(k) || removed.has(k)) continue;
      const it = makeItem({ url: h.url, title: h.title, source: hostname(h.url), published: h.created_at, addedBy: 'feed' });
      it.via = 'Hacker News';
      it.feedId = 'hn';
      it.hn = { id: h.objectID, points: h.points || 0, comments: h.num_comments || 0, at };
      db.items.push(it);
      idx.set(k, it);
      added++;
    }
  }
  db.hnError = null;
  db.hnLast = at;
  return added;
}

// ---------- raggruppamento notizie sullo stesso argomento ----------
const STOP = new Set(('the and for with from into your you our are was were will can how why what who when this that these those its it\'s not but all more than have has had new now about after over just out one two use using via get got make made says said here there their they them his her him she just also like into onto only very much many most some such any each per con che una uno gli dei delle della dello degli del dal dalla dalle alla alle allo agli nel nella nelle negli nei sul sulla sulle sui come cosa sono non più piu anche tra fra suo sua suoi sue loro questo questa questi queste quello quella perché perche quando dove ecco ora già gia oggi nuovo nuova nuovi nuove ancora tutto tutti molto' +
  ' ai a.i intelligence artificial intelligenza artificiale model models modello modelli video blog news post update updates announces announcing introducing launch launches review guide').split(/\s+/));

function tokensOf(i) {
  const text = (i.title + ' ' + (i.summary || '').slice(0, 220)).normalize('NFD').replace(/[̀-ͯ]/g, '');
  const words = text.match(/[A-Za-z0-9][A-Za-z0-9.+\-]*[A-Za-z0-9+]|[A-Za-z0-9]/g) || [];
  const out = new Map(); // token -> peso (titolo pesa di più)
  const titleLen = (i.title.match(/\S+/g) || []).length;
  words.forEach((w, n) => {
    let t = w.toLowerCase().replace(/[.\-]+$/, '');
    if (t.length < 3 && !/\d/.test(t)) return;
    if (/^(https?|www)|\.(com|it|net|org|io|ly|be)$/.test(t)) return; // link e domini nelle descrizioni
    if (STOP.has(t) || /^\d+$/.test(t) && t.length < 4) return;
    if (t.length > 4 && t.endsWith('s') && !/\d/.test(t)) t = t.slice(0, -1); // plurale inglese
    const wgt = n < titleLen ? 2 : 1;
    out.set(t, Math.max(out.get(t) || 0, wgt));
  });
  return out;
}

let clusterCache = { key: '', map: new Map(), list: [] };

function clusters() {
  const key = db.items.length + '|' + (db.lastRefresh || '') + '|' + db.items.reduce((s, i) => s + (i.topic ? 1 : 0) + (i.hidden ? 2 : 0), 0);
  if (clusterCache.key === key) return clusterCache;
  const horizon = Date.now() - 6 * 86400000;
  const recent = db.items.filter(i => i.type !== 'note' && dateOf(i) > horizon);
  const toks = recent.map(tokensOf);
  // frequenza dei termini per IDF
  const df = new Map();
  for (const t of toks) for (const k of t.keys()) df.set(k, (df.get(k) || 0) + 1);
  const N = recent.length || 1;
  const idf = k => Math.log(1 + N / (df.get(k) || 1));
  const vec = toks.map(t => {
    const v = new Map(); let norm = 0;
    for (const [k, w] of t) { const x = w * idf(k); v.set(k, x); norm += x * x; }
    return { v, norm: Math.sqrt(norm) || 1 };
  });
  const parent = recent.map((_, n) => n);
  const find = x => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const join = (a, b) => { parent[find(a)] = find(b); };

  for (let a = 0; a < recent.length; a++) {
    for (let b = a + 1; b < recent.length; b++) {
      const A = recent[a], B = recent[b];
      if (Math.abs(dateOf(A) - dateOf(B)) > 4 * 86400000) continue;
      if (A.topic && A.topic === B.topic) { join(a, b); continue; }
      const sameSource = A.source === B.source;
      let dot = 0, strong = 0, rare = 0;
      const [small, big] = vec[a].v.size < vec[b].v.size ? [vec[a].v, vec[b].v] : [vec[b].v, vec[a].v];
      for (const [k, x] of small) {
        const y = big.get(k);
        if (y == null) continue;
        dot += x * y;
        const d = df.get(k) || 1;
        // nome di modello/versione raro, es. glm-5.4, gpt-6.2 (ma non taglie come 27b, 70b)
        if (d <= 6 && k.length >= 4 && /\d/.test(k) && /[a-z]/.test(k) && !/^\d+(\.\d+)?[bkmgt]$/.test(k)) strong++;
        if (d <= 4 && k.length >= 4) rare++;
      }
      const cos = dot / (vec[a].norm * vec[b].norm);
      // la stessa fonte raramente ripete la stessa notizia: per lei serve una somiglianza molto alta
      if (sameSource ? cos >= 0.55 : (strong >= 1 && cos >= 0.12 || cos >= 0.34 || rare >= 3 && cos >= 0.18)) join(a, b);
    }
  }
  const groups = new Map();
  recent.forEach((i, n) => {
    const r = find(n);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(i);
  });
  const list = [];
  const map = new Map();
  for (const items of groups.values()) {
    if (items.length > 15) continue; // gruppo troppo grande = raggruppamento sbagliato, lo ignoro
    const c = { id: items.map(i => i.id).sort()[0], items };
    list.push(c);
    for (const i of items) map.set(i.id, c);
  }
  clusterCache = { key, map, list };
  return clusterCache;
}

const groupOf = item => clusters().map.get(item.id);
const othersOf = item => (groupOf(item)?.items || []).filter(i => i.id !== item.id && !i.hidden);
const othersCount = item => new Set(othersOf(item).filter(i => i.source !== item.source).map(i => i.source)).size;

// ---------- punteggio di tendenza ----------
function trendInfo(c) {
  const items = c.items.filter(i => !i.hidden);
  if (!items.length) return null;
  const sources = new Set(items.map(i => (i.source || '').toLowerCase()));
  const hn = items.reduce((m, i) => (i.hn && i.hn.points > (m?.points || 0) ? i.hn : m), null);
  const now = Date.now();
  let vph = 0;
  for (const i of items) if (i.views) {
    const h = Math.max(2, (new Date(i.viewsAt || now) - dateOf(i)) / 3.6e6);
    vph = Math.max(vph, i.views / h);
  }
  const ai = items.reduce((m, i) => Math.max(m, i.aiScore || 0), 0);
  const aiItem = items.find(i => i.aiScore === ai && ai);
  const first = Math.min(...items.map(dateOf));
  const ageH = Math.max(0, (now - first) / 3.6e6);

  const raw = (sources.size - 1) * 2
    + (hn ? Math.log10(1 + hn.points) * 1.5 + Math.log10(1 + hn.comments) * 0.5 : 0)
    + (vph ? Math.max(0, Math.log10(1 + vph) - 1.5) * 1.2 : 0)
    + (ai ? (ai - 1) * 0.9 : 0);
  const score = raw / (1 + ageH / 48);

  const why = [];
  if (sources.size > 1) why.push(`${sources.size} fonti`);
  if (hn) why.push(`${hn.points} punti HN · ${hn.comments} commenti`);
  if (vph >= 100) why.push(`${fmtNum(vph)} visualizz./ora`);
  if (ai) why.push(`voto AI ${ai}/5`);
  return { score, raw, why, hn, vph, ai, aiReason: aiItem?.aiReason || '', sources: sources.size, ageH };
}

function fmtNum(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace('.', ',') + ' mln';
  if (n >= 1e4) return Math.round(n / 1e3) + 'k';
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace('.', ',') + 'k';
  return String(Math.round(n));
}

function trending() {
  return clusters().list
    .map(c => ({ c, t: trendInfo(c) }))
    .filter(x => x.t && x.t.raw >= 2 && x.t.ageH < 6 * 24)
    .sort((a, b) => b.t.score - a.t.score);
}

// l'articolo "capofila" del gruppo: con immagine, non visto, più votato
function leadOf(c) {
  const items = c.items.filter(i => !i.hidden);
  const w = i => (i.image ? 2 : 0) + (i.status !== 'done' ? 1 : 0) + (i.hn ? Math.log10(1 + i.hn.points) : 0) + (i.aiScore || 0) * 0.3 + (i.addedBy === 'me' ? 1 : 0);
  return items.sort((a, b) => w(b) - w(a))[0];
}

// ---------- metadati di una pagina ----------
async function fetchMeta(url) {
  const out = { url, type: 'article' };
  const id = ytId(url);
  if (id) {
    out.type = 'video';
    out.image = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    try {
      const r = await proxy('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id));
      const j = JSON.parse(r.text);
      out.title = j.title;
      out.source = j.author_name;
    } catch {}
    try {
      const r = await proxy('https://www.youtube.com/watch?v=' + id);
      const doc = new DOMParser().parseFromString(r.text, 'text/html');
      out.summary = doc.querySelector('meta[name="description"]')?.getAttribute('content') || '';
      out.title = out.title || doc.querySelector('meta[property="og:title"]')?.getAttribute('content');
      const pub = doc.querySelector('meta[itemprop="datePublished"], meta[itemprop="uploadDate"]')?.getAttribute('content');
      out.published = validDate(pub);
    } catch {}
    return out;
  }
  const r = await proxy(url);
  const doc = new DOMParser().parseFromString(r.text, 'text/html');
  const m = sel => doc.querySelector(sel)?.getAttribute('content')?.trim() || '';
  out.title = m('meta[property="og:title"]') || m('meta[name="twitter:title"]') || (doc.title || '').trim();
  out.summary = m('meta[property="og:description"]') || m('meta[name="description"]') || m('meta[name="twitter:description"]');
  const img = m('meta[property="og:image"]') || m('meta[property="og:image:url"]') || m('meta[name="twitter:image"]') || m('meta[name="twitter:image:src"]');
  if (img) { try { out.image = new URL(img, r.finalUrl).href; } catch {} }
  out.source = m('meta[property="og:site_name"]') || hostname(r.finalUrl);
  if (/^video/.test(m('meta[property="og:type"]'))) out.type = 'video';
  out.published = validDate(m('meta[property="article:published_time"]') || m('meta[name="date"]') || m('meta[itemprop="datePublished"]'));
  return out;
}

// Estrazione semplice del testo dell'articolo (modalità lettura)
async function extractArticle(url) {
  const r = await proxy(url);
  const doc = new DOMParser().parseFromString(r.text, 'text/html');
  $$('script,style,noscript,nav,header,footer,aside,form,iframe,svg,button,[role="navigation"],[aria-hidden="true"],.share,.social,.related,.newsletter,.comments', doc).forEach(n => n.remove());
  let root = doc.querySelector('article [itemprop="articleBody"], [itemprop="articleBody"], article, main, .post-content, .entry-content, .article-body');
  if (!root || root.textContent.trim().length < 400) {
    let best = null, bestLen = 0;
    for (const c of $$('div, section', doc)) {
      const len = [...c.children].filter(x => x.tagName === 'P').reduce((s, p) => s + p.textContent.length, 0);
      if (len > bestLen) { best = c; bestLen = len; }
    }
    if (best && bestLen > 300) root = best;
  }
  if (!root) root = doc.body;
  const out = document.createElement('div');
  const seen = new Set();
  for (const n of $$('p, h2, h3, h4, li, blockquote, pre, img, figcaption', root)) {
    if (n.closest('li') && n.tagName !== 'LI') continue;
    if (n.tagName === 'IMG') {
      const src = n.getAttribute('src') || n.getAttribute('data-src');
      if (!src || /^data:/.test(src)) continue;
      try {
        const abs = new URL(src, r.finalUrl).href;
        if (seen.has(abs)) continue;
        seen.add(abs);
        out.append(el('img', { src: abs, loading: 'lazy', referrerpolicy: 'no-referrer', alt: n.getAttribute('alt') || '' }));
      } catch {}
      continue;
    }
    const t = n.textContent.replace(/\s+/g, n.tagName === 'PRE' ? '$&' : ' ').trim();
    if (!t || t.length < 2 || seen.has(t)) continue;
    seen.add(t);
    const tag = { H2: 'h2', H3: 'h3', H4: 'h3', LI: 'li', BLOCKQUOTE: 'blockquote', PRE: 'pre', FIGCAPTION: 'p' }[n.tagName] || 'p';
    out.append(el(tag, { text: n.tagName === 'PRE' ? n.textContent : t }));
  }
  if (out.textContent.trim().length < 200) throw new Error('Non riesco a estrarre il testo di questa pagina');
  return out;
}

// Anteprime mancanti: per le card visibili senza immagine cerco l'og:image della pagina
const imgQueue = new Set();
let imgRunning = false;

function wantImage(item) {
  if (!item.image && !item.imgTried && item.url && item.type !== 'note') imgQueue.add(item.id);
}

async function fixImages() {
  if (imgRunning || refreshing || !imgQueue.size) return;
  imgRunning = true;
  try {
    while (imgQueue.size && !refreshing) {
      const batch = [...imgQueue].slice(0, 2);
      batch.forEach(id => imgQueue.delete(id));
      let changed = false;
      await Promise.all(batch.map(async id => {
        const it = byId(id);
        if (!it || it.image) return;
        it.imgTried = true;
        try {
          const m = await fetchMeta(it.url);
          if (m.image) { it.image = m.image; changed = true; }
          if (!it.summary && m.summary) { it.summary = clip(m.summary, 1200); changed = true; }
        } catch {}
      }));
      save();
      if (changed) patchCards(batch);
    }
  } finally { imgRunning = false; }
}

// aggiorna solo le card interessate, senza ridisegnare tutta la pagina
function patchCards(ids) {
  for (const id of ids) {
    const it = byId(id);
    if (!it || !it.image) continue;
    for (const c of $$(`.card[data-id="${id}"] .thumb`)) {
      const ph = c.querySelector('.ph');
      if (ph) ph.replaceWith(thumbImg(it));
    }
  }
}

// ---------- punteggio "prima pagina" ----------
function affinity() {
  const src = {}, tag = {};
  for (const i of db.items) {
    const w = (i.favorite ? 3 : 0) + (i.status === 'done' ? 1 : 0) + (i.status === 'later' ? 2 : 0) + (i.tags.length ? 1 : 0);
    if (!w) continue;
    src[i.source] = (src[i.source] || 0) + w;
    for (const t of i.tags) tag[t] = (tag[t] || 0) + w;
  }
  return { src, tag };
}

function score(i, aff) {
  const age = Math.max(0, (Date.now() - new Date(i.published || i.added)) / 3.6e6);
  const fresh = 1 / (1 + age / 20);
  const a = Math.log1p(aff.src[i.source] || 0) * 0.22 + i.tags.reduce((s, t) => s + Math.log1p(aff.tag[t] || 0) * 0.18, 0);
  return fresh + a + (i.addedBy === 'ai' ? 0.5 : 0) + (i.addedBy === 'me' ? 0.4 : 0) + (i.image ? 0.08 : 0);
}

const dateOf = i => new Date(i.published || i.added).getTime() || 0;

// ---------- render ----------
const VIEWS = [
  ['home', 'Prima pagina', 'home'],
  ['trend', 'Di tendenza', 'flame'],
  ['new', 'Novità', 'inbox'],
  ['later', 'Da vedere', 'clock'],
  ['done', 'Visti', 'check'],
  ['fav', 'Preferiti', 'star'],
  ['sep'],
  ['video', 'Video', 'video'],
  ['article', 'Articoli e note', 'doc'],
  ['ai', 'Suggeriti dall\'AI', 'sparkle'],
  ['mine', 'Aggiunti da me', 'note'],
  ['sep'],
  ['all', 'Tutti', 'book'],
  ['archive', 'Archiviati', 'archive'],
];

function inView(i, view) {
  if (view === 'archive') return i.hidden;
  if (i.hidden) return false;
  switch (view) {
    case 'new': return i.status === 'new';
    case 'later': return i.status === 'later';
    case 'done': return i.status === 'done';
    case 'fav': return i.favorite;
    case 'video': return i.type === 'video';
    case 'article': return i.type !== 'video';
    case 'ai': return i.addedBy === 'ai';
    case 'mine': return i.addedBy === 'me';
    default: return true;
  }
}

function matches(i) {
  if (state.tag && !i.tags.includes(state.tag)) return false;
  if (state.source && i.source !== state.source) return false;
  if (state.q) {
    const hay = (i.title + ' ' + i.summary + ' ' + i.source + ' ' + i.tags.join(' ') + ' ' + i.note).toLowerCase();
    if (!state.q.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w))) return false;
  }
  return true;
}

function render() {
  renderSidebar();
  renderFilterChip();
  const c = $('#content');
  c.replaceChildren();
  const filtering = state.tag || state.source || state.q;
  if (state.view === 'home' && !filtering) renderHome(c);
  else if (state.view === 'trend' && !filtering) renderTrend(c);
  else renderList(c);
  if (state.openId && !$('#reader').hidden) renderReader();
  setTimeout(fixImages, 300);
  if (tourStep >= 0) requestAnimationFrame(showTourStep);
}

function renderSidebar() {
  const nav = $('#nav');
  nav.replaceChildren();
  for (const [id, label, ic] of VIEWS) {
    if (id === 'sep') { nav.append(el('div', { class: 'nav-sep' })); continue; }
    const n = id === 'home' ? db.items.filter(i => !i.hidden && i.status === 'new').length
      : id === 'trend' ? trending().length
      : db.items.filter(i => inView(i, id)).length;
    const hot = (id === 'new' || id === 'home') && n > 0;
    nav.append(el('button', {
      class: 'nav-item' + (state.view === id ? ' active' : ''),
      'data-view': id,
      onclick: () => go({ view: id, tag: null, source: null }),
    }, icon(ic), el('span', { text: label }), id === 'home' ? null : el('span', { class: 'count' + (id === 'new' && hot ? ' hot' : ''), text: n || '' })));
  }

  // tag
  const tags = {};
  for (const i of db.items) if (!i.hidden) for (const t of i.tags) tags[t] = (tags[t] || 0) + 1;
  const tl = $('#tagList');
  tl.replaceChildren();
  const sorted = Object.entries(tags).sort((a, b) => b[1] - a[1]);
  if (!sorted.length) tl.append(el('div', { class: 'empty-small', text: 'Nessun tag ancora. Aggiungili dal lettore.' }));
  for (const [t, n] of sorted.slice(0, 40)) {
    tl.append(el('button', { class: 'chip' + (state.tag === t ? ' active' : ''), onclick: () => go({ tag: state.tag === t ? null : t }) }, '#' + t, el('span', { class: 'n', text: n })));
  }
  $('#tagOptions').replaceChildren(...sorted.map(([t]) => el('option', { value: t })));

  // fonti
  const src = {};
  for (const i of db.items) if (!i.hidden) {
    src[i.source] = src[i.source] || { n: 0, fresh: 0 };
    src[i.source].n++;
    if (i.status === 'new') src[i.source].fresh++;
  }
  const sl = $('#sourceList');
  sl.replaceChildren();
  const feedErr = new Set(db.feeds.filter(f => f.error && f.enabled !== false).map(f => f.name));
  for (const [name, v] of Object.entries(src).sort((a, b) => b[1].fresh - a[1].fresh || a[0].localeCompare(b[0]))) {
    sl.append(el('button', {
      class: 'source-item' + (state.source === name ? ' active' : ''),
      title: feedErr.has(name) ? 'Ultimo aggiornamento fallito' : name,
      onclick: () => go({ source: state.source === name ? null : name }),
    }, el('span', { class: 'name', text: name }), feedErr.has(name) ? el('span', { class: 'err', text: '!' }) : null, el('span', { class: 'count', text: v.fresh || '' })));
  }
}

function renderFilterChip() {
  const chip = $('#filterChip');
  const parts = [];
  if (state.tag) parts.push('#' + state.tag);
  if (state.source) parts.push(state.source);
  chip.hidden = !parts.length;
  if (parts.length) {
    chip.replaceChildren(el('span', { text: parts.join(' · ') }), el('button', { title: 'Togli filtro', onclick: () => go({ tag: null, source: null }) }, icon('x')));
  }
}

function go(patch) {
  Object.assign(state, patch, { limit: PAGE });
  render();
  $('#main').scrollTo({ top: 0, behavior: 'instant' });
}

function renderHome(c) {
  const visible = db.items.filter(i => !i.hidden);
  const fresh = visible.filter(i => i.status === 'new');
  const later = visible.filter(i => i.status === 'later').sort((a, b) => new Date(b.laterAt || b.updated) - new Date(a.laterAt || a.updated));
  const aff = affinity();
  const ranked = fresh.map(i => [i, score(i, aff)]).sort((a, b) => b[1] - a[1]).map(x => x[0]);

  const today = new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  c.append(el('div', { class: 'masthead' },
    el('div', {}, el('h1', { text: 'AI Radar' }), el('div', { class: 'date', text: today })),
    el('div', { class: 'stats' },
      el('div', {}, el('b', { text: fresh.length }), ' novità · ', el('b', { text: later.length }), ' da vedere'),
      el('div', { text: db.lastRefresh ? 'Aggiornato ' + timeAgo(db.lastRefresh) : 'Mai aggiornato' }))));

  if (!fresh.length && !later.length) {
    c.append(el('div', { class: 'empty' },
      el('h2', { text: db.items.length ? 'Sei in pari!' : 'Benvenuto in AI Radar' }),
      el('div', { text: db.items.length ? 'Hai visto tutto. Aggiorna per cercare novità o aggiungi un contenuto.' : 'Premi Aggiorna per scaricare le ultime notizie dalle fonti predefinite.' }),
      el('button', { class: 'btn primary', onclick: () => refreshAll() }, icon('refresh'), 'Aggiorna ora')));
    return;
  }

  // una sola card per gruppo di notizie sullo stesso argomento
  const used = new Set();
  const use = i => { used.add(i.id); for (const o of othersOf(i)) used.add(o.id); };
  const take = (list, n) => { const out = []; for (const i of list) { if (out.length >= n) break; if (!used.has(i.id)) { out.push(i); use(i); } } return out; };

  // in apertura la notizia più di tendenza non ancora vista, altrimenti la più affine ai tuoi gusti
  const hot = trending().filter(x => x.c.items.some(i => i.status === 'new' && !i.hidden));
  // per l'apertura uso una versione non ancora vista della notizia, meglio se con immagine
  const unseenLead = x => { const u = x.c.items.filter(i => i.status === 'new' && !i.hidden); return u.find(i => i.image) || u[0]; };
  const heroHot = hot.slice(0, 3).find(x => unseenLead(x)?.image) || hot[0];
  const topHot = heroHot && unseenLead(heroHot);
  if (ranked.length || topHot) {
    const heroItem = topHot || ranked.find(i => i.image) || ranked[0];
    use(heroItem);
    const side = take(ranked, 4);
    c.append(el('div', { class: 'front' },
      el('div', {}, card(heroItem, 'hero'), topHot ? heroTrendLine(heroHot, hot.indexOf(heroHot) + 1) : null),
      el('div', { class: 'front-side' }, side.map(i => card(i, 'compact')))));
  }

  const hotRow = hot.filter(x => x !== heroHot && !x.c.items.some(i => used.has(i.id))).slice(0, 8);
  if (hotRow.length) {
    for (const x of hotRow) for (const i of x.c.items) used.add(i.id);
    c.append(section('In tendenza', hotRow.map(x => trendBlock(x, hot.indexOf(x) + 1, true)), 'row trend-row', () => go({ view: 'trend' })));
  }

  if (later.length) c.append(section('Da vedere', later.slice(0, 12).map(i => card(i)), 'row', later.length > 12 ? () => go({ view: 'later' }) : null, later.length));

  const ai = take(ranked.filter(i => i.addedBy === 'ai' || i.addedBy === 'me'), 8);
  if (ai.length) c.append(section('Scelti per te', ai.map(i => card(i)), 'row'));

  const vids = take(ranked.filter(i => i.type === 'video'), 10);
  if (vids.length) c.append(section('Video', vids.map(i => card(i)), 'row', () => go({ view: 'video' })));

  const rest = [];
  for (const i of fresh.slice().sort((a, b) => dateOf(b) - dateOf(a))) if (!used.has(i.id)) { rest.push(i); use(i); }
  if (rest.length) {
    const shown = rest.slice(0, state.limit);
    const sec = section('Ultime notizie', shown.map(i => card(i)), 'grid', null, rest.length);
    c.append(sec);
    if (rest.length > shown.length) c.append(loadMore());
  }
}

// blocco "di tendenza": posizione, motivi, card capofila e scelta della fonte
function trendBlock({ c, t }, rank, compact = false) {
  const lead = leadOf(c);
  const items = c.items.filter(i => !i.hidden).sort((a, b) => dateOf(a) - dateOf(b));
  return el('div', { class: 'trend' + (compact ? ' compact' : '') },
    el('div', { class: 'trend-head' },
      el('span', { class: 'rank', text: rank }),
      el('span', { class: 'why', text: t.why.join(' · ') })),
    card(lead),
    !compact && t.aiReason ? el('div', { class: 'ai-reason' }, icon('sparkle'), el('span', { text: t.aiReason })) : null,
    items.length > 1 ? el('div', { class: 'src-pick' },
      el('span', { class: 'lbl', text: `Leggi da (${items.length}):` }),
      items.map(i => el('button', {
        class: 'src-chip' + (i.id === lead.id ? ' lead' : '') + (i.status === 'done' ? ' seen' : ''),
        title: i.title,
        onclick: e => { e.stopPropagation(); openReader(i.id); },
      }, i.status === 'done' ? icon('check') : null, el('span', { text: i.source })))) : null);
}

function heroTrendLine({ c, t }, rank) {
  const items = c.items.filter(i => !i.hidden).sort((a, b) => dateOf(a) - dateOf(b));
  return el('div', { class: 'hero-trend' },
    el('div', { class: 'why' }, icon('flame'), el('span', { text: `N.${rank} di tendenza · ` + t.why.join(' · ') })),
    items.length > 1 ? el('div', { class: 'src-pick' },
      el('span', { class: 'lbl', text: `Leggi da (${items.length}):` }),
      items.map(i => el('button', {
        class: 'src-chip' + (i.status === 'done' ? ' seen' : ''), title: i.title,
        onclick: () => openReader(i.id),
      }, i.status === 'done' ? icon('check') : null, el('span', { text: i.source })))) : null);
}

function renderTrend(c) {
  const list = trending();
  c.append(el('div', { class: 'view-head' },
    el('div', {},
      el('h1', { text: 'Di tendenza' }),
      el('div', { class: 'sub', text: 'Le notizie AI di cui si parla di più negli ultimi giorni, in ordine di popolarità. Le notizie sullo stesso fatto sono raggruppate: scegli tu da quale fonte leggerle.' })),
    el('div', { class: 'legend muted small', text: 'Segnali: fonti che ne parlano · punti e commenti su Hacker News · visualizzazioni/ora dei video · voto AI' })));
  if (!list.length) {
    c.append(el('div', { class: 'empty' }, el('h2', { text: 'Ancora niente di caldo' }), el('div', { text: 'Premi Aggiorna: servono le notizie degli ultimi giorni da più fonti e i dati di Hacker News.' })));
    return;
  }
  c.append(el('div', { class: 'grid trend-grid' }, list.slice(0, state.limit).map((x, n) => trendBlock(x, n + 1))));
  if (list.length > state.limit) c.append(loadMore());
}

function section(title, cards, layout, onMore, count) {
  return el('section', { class: 'section' },
    el('div', { class: 'section-head' },
      el('h2', { text: title }),
      count ? el('span', { class: 'count', text: count }) : null,
      onMore ? el('button', { class: 'more', onclick: onMore, text: 'Vedi tutti →' }) : null),
    el('div', { class: layout }, cards));
}

function loadMore() {
  return el('div', { class: 'load-more' }, el('button', { class: 'btn', onclick: () => { state.limit += PAGE; render(); } }, 'Mostra altri'));
}

function renderList(c) {
  const v = VIEWS.find(x => x[0] === state.view) || VIEWS[0];
  let list = db.items.filter(i => inView(i, state.view === 'home' ? 'all' : state.view) && matches(i));
  if (state.view === 'later') list.sort((a, b) => new Date(b.laterAt || b.updated) - new Date(a.laterAt || a.updated));
  else if (state.view === 'done') list.sort((a, b) => new Date(b.doneAt || b.updated) - new Date(a.doneAt || a.updated));
  else list.sort((a, b) => dateOf(b) - dateOf(a));

  let title = state.view === 'home' ? 'Risultati' : v[1];
  const sub = [];
  if (state.q) sub.push(`ricerca "${state.q}"`);
  if (state.tag) sub.push('#' + state.tag);
  if (state.source) sub.push(state.source);

  const tools = el('div', { class: 'list-tools' });
  const newOnes = list.filter(i => i.status === 'new');
  if (newOnes.length && state.view !== 'done') {
    tools.append(el('button', {
      class: 'btn small', onclick: () => {
        const ids = newOnes.map(i => i.id);
        newOnes.forEach(i => { i.status = 'done'; i.doneAt = nowIso(); });
        save(); render();
        toast(`${ids.length} segnati come visti`, { undo: () => { ids.forEach(id => { const i = byId(id); if (i) i.status = 'new'; }); save(); render(); } });
      },
    }, icon('check'), `Segna ${newOnes.length} come visti`));
  }

  c.append(el('div', { class: 'view-head' },
    el('div', {}, el('h1', { text: title }), el('div', { class: 'sub', text: `${list.length} contenuti` + (sub.length ? ' · ' + sub.join(' · ') : '') })),
    tools));

  if (!list.length) {
    const msg = {
      later: 'Niente in coda. Usa l\'icona dell\'orologio su una notizia per metterla da vedere.',
      fav: 'Nessun preferito. Usa la stella per salvare i contenuti migliori.',
      ai: 'L\'AI non ha ancora suggerito nulla. Chiedi a Claude di cercare notizie e metterle nella inbox.',
      archive: 'Nessun contenuto archiviato.',
    }[state.view] || 'Nessun contenuto trovato.';
    c.append(el('div', { class: 'empty' }, el('h2', { text: 'Vuoto' }), el('div', { text: msg })));
    return;
  }
  c.append(el('div', { class: 'grid' }, list.slice(0, state.limit).map(i => card(i))));
  if (list.length > state.limit) c.append(loadMore());
}

function placeholder(item) {
  const h = hashHue(item.source);
  return el('div', {
    class: 'ph',
    style: `background: linear-gradient(135deg, hsl(${h} 45% 42%), hsl(${(h + 40) % 360} 55% 28%))`,
    text: (item.source || item.title || '?').trim().charAt(0).toUpperCase(),
  });
}

function thumbImg(item) {
  if (!item.image) return placeholder(item);
  const img = el('img', { src: item.image, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' });
  img.addEventListener('error', () => img.replaceWith(placeholder(item)), { once: true });
  return img;
}

function actBtn(name, on, title, fn, extraClass) {
  return el('button', {
    class: 'act ' + extraClass + (on ? ' on' : ''), title,
    onclick: e => { e.stopPropagation(); fn(); },
  }, icon(name));
}

function card(item, variant = '') {
  const badges = [];
  if (item.addedBy === 'ai') badges.push(el('span', { class: 'badge ai', text: 'AI' }));
  if (item.status === 'later') badges.push(el('span', { class: 'badge later', text: 'Da vedere' }));
  if (item.status === 'done' && state.view !== 'done') badges.push(el('span', { class: 'badge done', text: 'Visto' }));
  if (item.type === 'note') badges.push(el('span', { class: 'badge me', text: 'Nota' }));

  const thumb = el('div', { class: 'thumb' },
    thumbImg(item),
    item.type === 'video' ? el('div', { class: 'play' }, el('span', {}, icon('play'))) : null,
    badges.length ? el('div', { class: 'badges' }, badges) : null,
    item.favorite ? el('div', { class: 'fav-mark' }, icon('starFill')) : null,
    el('div', { class: 'actions' },
      actBtn(item.favorite ? 'starFill' : 'star', item.favorite, item.favorite ? 'Togli dai preferiti' : 'Preferito', () => { item.favorite = !item.favorite; touch(item); render(); }, 'fav'),
      actBtn('clock', item.status === 'later', item.status === 'later' ? 'Togli da "da vedere"' : 'Da vedere', () => { setStatus(item, item.status === 'later' ? 'new' : 'later'); render(); }, 'later'),
      actBtn('check', item.status === 'done', item.status === 'done' ? 'Segna come non visto' : 'Segna come visto', () => { setStatus(item, item.status === 'done' ? 'new' : 'done'); render(); }, 'done')));

  const body = el('div', { class: 'body' },
    el('div', { class: 'meta' },
      el('span', { class: 'src', text: item.source }),
      el('span', { text: '· ' + timeAgo(item.published || item.added) }),
      item.hn && item.hn.points >= 20 ? el('span', { class: 'pop', title: `${item.hn.points} punti e ${item.hn.comments} commenti su Hacker News`, text: '▲ ' + fmtNum(item.hn.points) }) : null,
      item.views ? el('span', { class: 'pop', title: 'Visualizzazioni', text: fmtNum(item.views) + ' visualizz.' }) : null,
      othersCount(item) ? el('span', { class: 'more-src', title: 'Stessa notizia da altre fonti', text: '+' + othersCount(item) + ' fonti' }) : null),
    el('h3', { class: 'title', text: item.title }),
    item.summary && variant !== 'row-mini' ? el('p', { class: 'summary', text: item.summary }) : null,
    item.tags.length ? el('div', { class: 'chips' }, item.tags.slice(0, 4).map(t => el('span', { class: 'chip', text: '#' + t, onclick: e => { e.stopPropagation(); go({ tag: t }); } }))) : null);

  wantImage(item);
  return el('article', {
    class: `card ${variant} ${item.status}`,
    'data-id': item.id,
    onclick: () => openReader(item.id),
  }, thumb, body);
}

// ---------- lettore ----------
let readerArticle = null;

function openReader(id) {
  const item = byId(id);
  if (!item) return;
  state.openId = id;
  readerArticle = null;
  if (db.settings.autoDone && item.status !== 'done') {
    item._prev = item.status;
    setStatus(item, 'done');
  }
  $('#reader').hidden = false;
  renderReader();
  $('.reader-panel').scrollTop = 0;
  renderSidebar();
}

function closeReader() {
  const iframe = $('#reader iframe');
  if (iframe) iframe.src = 'about:blank';
  $('#reader').hidden = true;
  state.openId = null;
  readerArticle = null;
  render();
}

function tbtn(name, label, on, fn, cls = '') {
  return el('button', { class: `tbtn ${cls}${on ? ' on' : ''}`, onclick: fn }, icon(name), label ? el('span', { text: label }) : null);
}

function renderReader() {
  const item = byId(state.openId);
  const body = $('#readerBody');
  if (!item) { closeReader(); return; }
  const keepVideo = body.querySelector('iframe') && body.dataset.id === item.id;
  const videoNode = keepVideo ? body.querySelector('.r-video') : null;
  const scroll = $('.reader-panel').scrollTop;
  body.dataset.id = item.id;
  body.replaceChildren();

  const vid = ytId(item.url);
  const bar = el('div', { class: 'r-bar' },
    tbtn('x', '', false, closeReader),
    el('div', { class: 'spacer' }),
    tbtn(item.favorite ? 'starFill' : 'star', 'Preferito', item.favorite, () => { item.favorite = !item.favorite; touch(item); renderReader(); }, 'fav'),
    tbtn('clock', 'Da vedere', item.status === 'later', () => { setStatus(item, item.status === 'later' ? 'new' : 'later'); renderReader(); }, 'later'),
    tbtn('check', 'Visto', item.status === 'done', () => { setStatus(item, item.status === 'done' ? 'new' : 'done'); renderReader(); }, 'done'),
    tbtn('archive', item.hidden ? 'Ripristina' : 'Archivia', false, () => {
      item.hidden = !item.hidden; touch(item);
      if (item.hidden) { closeReader(); toast('Archiviato', { undo: () => { item.hidden = false; touch(item); render(); } }); } else renderReader();
    }),
    tbtn('trash', '', false, () => deleteItem(item), 'danger'));
  body.append(bar);

  if (vid) {
    body.append(videoNode || el('div', { class: 'r-video' }, el('iframe', {
      src: `https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0&hl=it`,
      allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen',
      allowfullscreen: true,
      referrerpolicy: 'strict-origin-when-cross-origin',
    })));
  }

  const wrap = el('div', { class: 'r-wrap' });
  if (!vid && item.image) {
    const img = el('img', { class: 'r-hero', src: item.image, alt: '', referrerpolicy: 'no-referrer' });
    img.addEventListener('error', () => img.remove(), { once: true });
    wrap.append(img);
  }
  const by = item.via ? 'via ' + item.via : ({ ai: 'suggerito dall\'AI', me: 'aggiunto da te', feed: 'dal feed' }[item.addedBy] || '');
  wrap.append(
    el('div', { class: 'r-meta' },
      el('span', { class: 'src', text: item.source }),
      el('span', { text: '· ' + (item.published ? new Date(item.published).toLocaleString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'aggiunto ' + timeAgo(item.added)) }),
      by ? el('span', { text: '· ' + by }) : null),
    el('h1', { class: 'r-title', text: item.title }),
    item.summary ? el('p', { class: 'r-summary', text: item.summary }) : null);

  if (item.url) {
    const links = el('div', { class: 'r-links' },
      el('button', { class: 'btn primary', onclick: () => openExternal(item.url) }, icon('external'), vid ? 'Apri su YouTube' : 'Apri l\'originale nel browser'));
    if (!vid && item.type !== 'video') {
      const rb = el('button', { class: 'btn', onclick: async () => {
        rb.disabled = true;
        rb.lastChild.textContent = 'Carico il testo…';
        try {
          readerArticle = { id: item.id, node: await extractArticle(item.url) };
          renderReader();
        } catch (e) {
          rb.disabled = false;
          rb.lastChild.textContent = 'Leggi qui';
          toast(e.message, { error: true });
        }
      } }, icon('book'), el('span', { text: 'Leggi qui' }));
      if (!(readerArticle && readerArticle.id === item.id)) links.append(rb);
    }
    if (item.hn) {
      links.append(el('button', { class: 'btn', title: 'Apri la discussione su Hacker News', onclick: () => openExternal('https://news.ycombinator.com/item?id=' + item.hn.id) },
        el('span', { class: 'hn-logo', text: 'Y' }), `Discussione HN · ${item.hn.points} punti · ${item.hn.comments} commenti`));
    }
    wrap.append(links);
  }

  // popolarità e voto AI
  const g = groupOf(item);
  const ti = g && trendInfo(g);
  if (ti && ti.why.length) {
    const rank = trending().findIndex(x => x.c === g);
    wrap.append(el('div', { class: 'r-trend' }, icon('flame'),
      el('span', { text: (rank >= 0 && rank < 30 ? `N.${rank + 1} di tendenza · ` : '') + ti.why.join(' · ') })));
  }
  if (item.aiScore) {
    wrap.append(el('div', { class: 'r-ai' }, icon('sparkle'),
      el('span', {}, el('b', { text: `Voto AI ${item.aiScore}/5` }), item.aiReason ? ' — ' + item.aiReason : '')));
  }

  // stessa notizia da altre fonti
  const others = othersOf(item).sort((a, b) => dateOf(a) - dateOf(b));
  if (others.length) {
    wrap.append(el('div', { class: 'r-box r-others' },
      el('div', { class: 'side-title', text: `Stessa notizia da altre fonti (${others.length})` }),
      others.map(o => el('button', { class: 'other', onclick: () => openReader(o.id) },
        el('span', { class: 'o-src', text: o.source }),
        el('span', { class: 'o-title', text: o.title }),
        el('span', { class: 'o-meta', text: (o.status === 'done' ? '✓ visto · ' : '') + timeAgo(o.published || o.added) + (o.hn ? ` · ▲ ${o.hn.points}` : '') })))));
  }

  if (readerArticle && readerArticle.id === item.id) wrap.append(el('div', { class: 'r-article' }, readerArticle.node));

  // tag
  const tagInput = el('input', { placeholder: '+ aggiungi tag', list: 'tagOptions' });
  const addTag = () => {
    const t = normTags(tagInput.value);
    if (!t.length) return;
    item.tags = normTags([...item.tags, ...t]);
    touch(item);
    renderReader();
    renderSidebar();
    $('.tag-edit input')?.focus();
  };
  tagInput.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(); } });
  tagInput.addEventListener('change', addTag);
  wrap.append(el('div', { class: 'r-box' },
    el('div', { class: 'side-title', text: 'Tag' }),
    el('div', { class: 'tag-edit' },
      item.tags.map(t => el('span', { class: 'chip' }, '#' + t, el('button', { title: 'Rimuovi', onclick: () => { item.tags = item.tags.filter(x => x !== t); touch(item); renderReader(); renderSidebar(); } }, icon('x')))),
      tagInput)));

  // note
  const note = el('textarea', { class: 'note', placeholder: 'Appunti personali su questo contenuto…' });
  note.value = item.note || '';
  note.addEventListener('input', () => { item.note = note.value; touch(item); });
  wrap.append(el('div', { class: 'r-box' }, el('div', { class: 'side-title', text: 'Note' }), note));

  body.append(wrap);
  $('.reader-panel').scrollTop = scroll;
}

function deleteItem(item) {
  const idx = db.items.indexOf(item);
  if (idx < 0) return;
  db.items.splice(idx, 1);
  remember(item.url);
  save();
  if (state.openId === item.id) closeReader(); else render();
  toast('Eliminato', {
    undo: () => {
      db.items.splice(idx, 0, item);
      db.removed = db.removed.filter(u => u !== normUrl(item.url));
      save(); render();
    },
  });
}

// ---------- dialog: aggiungi ----------
let metaTimer = null, metaSeq = 0;

function openAdd(prefillUrl) {
  const f = $('#formAdd');
  f.reset();
  f.status.value = 'later';
  $('#addFetchState').textContent = '';
  updateAddPreview();
  $('#dlgAdd').returnValue = '';
  $('#dlgAdd').showModal();
  if (prefillUrl) { f.url.value = prefillUrl; onAddUrl(); }
  f.url.focus();
}

function formDraft() {
  const f = $('#formAdd');
  return {
    url: f.url.value.trim(),
    title: f.title.value.trim() || 'Titolo…',
    summary: f.summary.value.trim(),
    image: f.image.value.trim(),
    type: f.type.value,
    status: f.status.value,
    tags: f.tags.value,
    source: f.source.value || hostname(f.url.value) || 'Nota',
    published: f.published.value || null,
  };
}

function updateAddPreview() {
  const d = formDraft();
  const it = makeItem({ ...d, addedBy: 'me' });
  it.type = d.type;
  $('#addPreview').replaceChildren(card(it));
}

function onAddUrl() {
  clearTimeout(metaTimer);
  const f = $('#formAdd');
  const url = f.url.value.trim();
  if (!/^https?:\/\/\S+\.\S+/.test(url)) { updateAddPreview(); return; }
  const dup = urlIndex().get(normUrl(url));
  metaTimer = setTimeout(async () => {
    const seq = ++metaSeq;
    $('#addFetchState').textContent = dup ? 'Attenzione: questo link è già presente nel radar.' : 'Recupero anteprima…';
    try {
      const m = await fetchMeta(url);
      if (seq !== metaSeq) return;
      if (m.title && !f.title.value) f.title.value = clip(m.title, 300);
      if (m.summary && !f.summary.value) f.summary.value = clip(m.summary, 1200);
      if (m.image && !f.image.value) f.image.value = m.image;
      if (m.source) f.source.value = m.source;
      if (m.published) f.published.value = m.published;
      f.type.value = m.type;
      $('#addFetchState').textContent = dup ? 'Attenzione: questo link è già presente nel radar.' : '';
    } catch (e) {
      if (seq !== metaSeq) return;
      $('#addFetchState').textContent = 'Anteprima non disponibile (' + e.message + '). Compila a mano.';
      if (ytId(url)) f.type.value = 'video';
    }
    updateAddPreview();
  }, 450);
}

function saveAdd() {
  const d = formDraft();
  if (!$('#formAdd').title.value.trim()) return false;
  const ex = d.url && urlIndex().get(normUrl(d.url));
  if (ex) {
    ex.tags = normTags([...ex.tags, ...normTags(d.tags)]);
    ex.hidden = false;
    setStatus(ex, d.status);
    toast('Già presente: aggiornato');
  } else {
    const it = makeItem({ ...d, addedBy: 'me' });
    it.type = d.type;
    if (d.status === 'later') it.laterAt = nowIso();
    db.items.push(it);
    db.removed = db.removed.filter(u => u !== it.url);
    save();
    toast('Aggiunto');
  }
  render();
  return true;
}

// ---------- dialog: impostazioni ----------
function openSettings() {
  renderFeeds();
  $('#setAutoDone').checked = !!db.settings.autoDone;
  $('#setHn').checked = db.settings.hnImport !== false;
  $('#setInterval').value = String(db.settings.interval);
  $('#setPurge').value = String(db.settings.purgeDays);
  $('#feedAddState').textContent = '';
  $('#dlgSettings').showModal();
}

function renderFeeds() {
  const list = $('#feedList');
  list.replaceChildren();
  if (!db.feeds.length) list.append(el('div', { class: 'feed-row' }, el('span', { class: 'muted', text: 'Nessuna fonte.' })));
  for (const f of db.feeds) {
    const cb = el('input', { type: 'checkbox', title: 'Attiva/disattiva' });
    cb.checked = f.enabled !== false;
    cb.addEventListener('change', () => { f.enabled = cb.checked; save(); renderFeeds(); });
    const n = db.items.filter(i => i.feedId === f.id).length;
    list.append(el('div', { class: 'feed-row' + (f.enabled === false ? ' off' : '') },
      cb,
      el('div', { style: 'min-width:0' },
        el('div', { class: 'fname' }, f.type === 'video' ? '▶ ' : '', f.name),
        el('div', { class: 'furl', text: f.url, title: f.url }),
        f.error ? el('div', { class: 'ferr', text: 'Errore: ' + f.error }) : null),
      el('div', { class: 'fstat' }, `${n} contenuti`, el('br'), f.lastFetch ? timeAgo(f.lastFetch) : 'mai'),
      el('button', {
        class: 'btn icon ghost danger', title: 'Rimuovi fonte',
        onclick: () => {
          if (!confirm(`Rimuovere la fonte "${f.name}"?\nI contenuti già scaricati restano.`)) return;
          db.feeds = db.feeds.filter(x => x !== f);
          save(); renderFeeds(); render();
        },
      }, icon('trash'))));
  }
}

async function addFeed(e) {
  e.preventDefault();
  const f = e.target;
  const input = f.feedUrl.value.trim();
  if (!input) return;
  const btn = f.querySelector('button');
  btn.disabled = true;
  $('#feedAddState').textContent = 'Cerco il feed…';
  try {
    const r = await resolveFeed(input);
    if (db.feeds.some(x => x.url === r.url)) throw new Error('Fonte già presente');
    const feed = makeFeed(f.feedName.value.trim() || r.name || hostname(r.url), r.url);
    feed.type = r.type;
    db.feeds.push(feed);
    $('#feedAddState').textContent = `Aggiunta "${feed.name}" (${r.count} elementi nel feed). Scarico i contenuti…`;
    f.reset();
    renderFeeds();
    try {
      const rr = await proxy(feed.url);
      const added = addFeedItems(feed, parseFeed(rr.text, rr.finalUrl));
      feed.lastFetch = nowIso();
      $('#feedAddState').textContent = `Aggiunta "${feed.name}": ${added} nuovi contenuti.`;
    } catch (err) { feed.error = err.message; }
    save(); renderFeeds(); render();
  } catch (err) {
    $('#feedAddState').textContent = 'Errore: ' + err.message;
  } finally {
    btn.disabled = false;
  }
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
  const a = el('a', { href: URL.createObjectURL(blob), download: `ai-radar-backup-${new Date().toISOString().slice(0, 10)}.json` });
  document.body.append(a);
  a.click();
  a.remove();
}

// ---------- varie UI ----------
function toast(msg, { error = false, undo = null } = {}) {
  const t = el('div', { class: 'toast' + (error ? ' err' : '') }, el('span', { text: msg }));
  if (undo) t.append(el('button', { text: 'Annulla', onclick: () => { undo(); t.remove(); } }));
  $('#toasts').append(t);
  setTimeout(() => t.remove(), undo ? 6000 : 3500);
}

function setStatusText(s) { $('#status').textContent = s; }
function updateStatusText() { setStatusText(db.lastRefresh ? 'Aggiornato ' + timeAgo(db.lastRefresh) : ''); }

function applyTheme() {
  document.documentElement.dataset.theme = db.settings.theme;
  $('#btnTheme').replaceChildren(icon(db.settings.theme === 'dark' ? 'sun' : 'moon'));
}

let autoTimer = null;
function scheduleAuto() {
  clearInterval(autoTimer);
  const m = Number(db.settings.interval) || 0;
  if (m) autoTimer = setInterval(() => refreshAll({ silent: true }), m * 60000);
}

function hydrateIcons() {
  for (const n of $$('[data-icon]')) { n.innerHTML = ICONS[n.dataset.icon] || ''; n.classList.add('ico'); }
}

function bind() {
  hydrateIcons();
  $('#btnRefresh').addEventListener('click', () => refreshAll());
  $('#btnAdd').addEventListener('click', () => openAdd());
  $('#btnSettings').addEventListener('click', openSettings);
  $('#btnTheme').addEventListener('click', () => { db.settings.theme = db.settings.theme === 'dark' ? 'light' : 'dark'; applyTheme(); save(); });

  let qTimer;
  $('#search').addEventListener('input', e => { clearTimeout(qTimer); qTimer = setTimeout(() => go({ q: e.target.value.trim() }), 200); });

  $('#reader').addEventListener('click', e => { if (e.target.hasAttribute('data-close')) closeReader(); });

  // aggiungi
  const fa = $('#formAdd');
  fa.url.addEventListener('input', onAddUrl);
  for (const n of ['title', 'summary', 'image', 'type', 'status', 'tags']) fa[n].addEventListener('input', updateAddPreview);
  $('#dlgAdd').addEventListener('close', () => { if ($('#dlgAdd').returnValue === 'save') saveAdd(); });
  fa.addEventListener('submit', e => { if (e.submitter?.value === 'save' && !fa.title.value.trim()) e.preventDefault(); });

  // impostazioni
  $('#formFeed').addEventListener('submit', addFeed);
  $$('[data-close-dialog]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
  $('#setAutoDone').addEventListener('change', e => { db.settings.autoDone = e.target.checked; save(); });
  $('#setHn').addEventListener('change', e => { db.settings.hnImport = e.target.checked; save(); });
  $('#setInterval').addEventListener('change', e => { db.settings.interval = Number(e.target.value); save(); scheduleAuto(); });
  $('#setPurge').addEventListener('change', e => { db.settings.purgeDays = Number(e.target.value); save(); });
  $('#btnInbox').addEventListener('click', () => api('/api/open-folder', { method: 'POST' }));
  $('#btnExport').addEventListener('click', exportBackup);
  $('#btnTour').addEventListener('click', () => { $('#dlgSettings').close(); startTour(); });

  // tastiera
  document.addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
    if (e.key === 'Escape' && !$('#reader').hidden && !document.querySelector('dialog[open]')) { closeReader(); return; }
    if (typing) return;
    if (e.key === '/') { e.preventDefault(); $('#search').focus(); }
    else if (e.key === 'n' || e.key === 'N') { e.preventDefault(); openAdd(); }
    else if (e.key === 'r' || e.key === 'R') refreshAll();
  });

  // incolla un link ovunque → apre "aggiungi"
  document.addEventListener('paste', e => {
    if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName) || document.querySelector('dialog[open]')) return;
    const t = (e.clipboardData?.getData('text') || '').trim();
    if (/^https?:\/\/\S+$/.test(t)) openAdd(t);
  });

  window.addEventListener('beforeunload', () => { if (savePending) doSave(); });

  // battito + inbox ogni minuto
  setInterval(() => { api('/api/ping').catch(() => {}); }, 30000);
  setInterval(async () => { if (!refreshing && await importInbox()) render(); }, 60000);
  setInterval(updateStatusText, 60000);
}

async function init() {
  bind();
  try { await load(); } catch (e) {
    $('#content').replaceChildren(el('div', { class: 'empty' }, el('h2', { text: 'Impossibile caricare i dati' }), el('div', { text: String(e.message || e) })));
    return;
  }
  applyTheme();
  render();
  updateStatusText();
  scheduleAuto();
  const stale = !db.lastRefresh || Date.now() - new Date(db.lastRefresh) > 20 * 60000;
  if (!db.settings.tourDone) setTimeout(startTour, 400);
  if (stale) refreshAll({ silent: true });
  else if (await importInbox()) render();
}

// ---------- tour guidato (primo avvio, o da Impostazioni → Rivedi il tour) ----------
const firstCard = () => $('.front-side .card') || $('.card:not(.hero)') || $('.card');
const TOUR = [
  { title: 'Benvenuto in AI Radar 👋', text: 'Il tuo giornale personale sull\'intelligenza artificiale: notizie e video dalle fonti che scegli, più quello che aggiungi tu o un\'AI. In un minuto ti mostro come funziona. Intanto scarico le prime notizie.' },
  { sel: '[data-view="home"]', title: 'Prima pagina', text: 'Si compone da sola: in apertura la notizia più di tendenza, poi quelle più vicine ai tuoi gusti. Più usi preferiti, tag e "da vedere", più impara cosa ti interessa.' },
  { sel: '[data-view="trend"]', title: 'Di tendenza', text: 'Le notizie di cui si parla di più, in ordine di popolarità: quante fonti ne parlano, voti su Hacker News, visualizzazioni dei video. Le notizie sullo stesso fatto sono raggruppate: con "Leggi da:" scegli la fonte.' },
  { sel: firstCard, actions: true, title: 'Le notizie', text: 'Clicca una card per aprirla: i video si guardano qui dentro, gli articoli si leggono con "Leggi qui" o nel browser. Passando sopra con il mouse: ★ preferito · 🕒 da vedere · ✓ visto.' },
  { sel: '[data-view="later"]', title: 'Da vedere e Visti', text: 'Quello che metti da parte finisce in "Da vedere". Quando apri un contenuto viene segnato come visto (si può cambiare nelle impostazioni).' },
  { sel: '#btnAdd', title: 'Aggiungi un contenuto', text: 'Un articolo, un video YouTube o una nota tua. Ancora più veloce: copia un link e premi Ctrl+V in qualsiasi punto della finestra. Titolo e immagine li recupera l\'app.' },
  { sel: '.search', title: 'Cerca', text: 'Cerca in titoli, fonti, tag e note. Scorciatoia: tasto /. Nel lettore puoi aggiungere tag ai contenuti e poi filtrarli dalla colonna di sinistra.' },
  { sel: '#btnRefresh', title: 'Aggiorna', text: 'Scarica le novità da tutte le fonti (lo fa anche da solo ogni 30 minuti). Scorciatoia: tasto R.' },
  { sel: '#btnSettings', title: 'Fonti e impostazioni', text: 'Aggiungi altre fonti: un feed RSS, un sito o un canale YouTube (anche solo @nomecanale). Da qui apri anche la cartella "inbox", dove un\'AI può lasciare contenuti per te (vedi ISTRUZIONI-AI.md).' },
  { title: 'Tutto qui!', text: 'Buona lettura. Puoi rivedere questo tour quando vuoi da Fonti e impostazioni → "Rivedi il tour".' },
];
let tourStep = -1;

function startTour() {
  if ($('#reader') && !$('#reader').hidden) closeReader();
  if (state.view !== 'home') go({ view: 'home', tag: null, source: null, q: '' });
  tourStep = 0;
  showTourStep();
}

function endTour() {
  tourStep = -1;
  $('#tour')?.remove();
  $$('.tour-actions').forEach(c => c.classList.remove('tour-actions'));
  db.settings.tourDone = true;
  save();
}

function tourMove(d) {
  const n = tourStep + d;
  if (n < 0) return;
  if (n >= TOUR.length) { endTour(); return; }
  tourStep = n;
  showTourStep();
}

function showTourStep() {
  let root = $('#tour');
  if (!root) {
    root = el('div', { id: 'tour', class: 'tour' },
      ['t', 'b', 'l', 'r'].map(k => el('div', { class: 'tour-dim', 'data-k': k })),
      el('div', { class: 'tour-spot' }), el('div', { class: 'tour-pop', role: 'dialog' }));
    document.body.append(root);
  }
  $$('.tour-actions').forEach(c => c.classList.remove('tour-actions'));
  const s = TOUR[tourStep];
  let target = typeof s.sel === 'function' ? s.sel() : (s.sel ? $(s.sel) : null);
  if (target && !target.getClientRects().length) target = null;
  const spot = $('.tour-spot', root), pop = $('.tour-pop', root);
  const last = tourStep === TOUR.length - 1;

  pop.replaceChildren(
    el('div', { class: 'tour-count', text: tourStep === 0 ? 'Tour guidato' : `${tourStep} di ${TOUR.length - 2}` }),
    el('h3', { text: s.title }),
    el('p', { text: s.text }),
    el('div', { class: 'tour-btns' },
      last ? null : el('button', { class: 'btn ghost small', onclick: endTour, text: 'Salta il tour' }),
      el('span', { class: 'spacer' }),
      tourStep > 0 && !last ? el('button', { class: 'btn small', onclick: () => tourMove(-1), text: 'Indietro' }) : null,
      el('button', { class: 'btn primary small', onclick: () => tourMove(1), text: tourStep === 0 ? 'Iniziamo' : last ? 'Fine' : 'Avanti' })));

  if (!target) {
    root.classList.add('center');
    spot.hidden = true;
    $$('.tour-dim', root).forEach(x => { x.hidden = true; });
    pop.style.left = pop.style.top = '';
  } else {
    root.classList.remove('center');
    if (s.actions) target.classList.add('tour-actions');
    target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    const r = target.getBoundingClientRect();
    const pad = 6;
    const L = r.left - pad, T = r.top - pad, R = r.right + pad, B = r.bottom + pad;
    Object.assign(spot.style, { left: L + 'px', top: T + 'px', width: R - L + 'px', height: B - T + 'px' });
    spot.hidden = false;
    // quattro pannelli scuri attorno all'elemento evidenziato
    const box = {
      t: ['0px', '0px', '100%', Math.max(0, T) + 'px'],
      b: ['0px', B + 'px', '100%', `calc(100% - ${B}px)`],
      l: ['0px', T + 'px', Math.max(0, L) + 'px', B - T + 'px'],
      r: [R + 'px', T + 'px', `calc(100% - ${R}px)`, B - T + 'px'],
    };
    $$('.tour-dim', root).forEach(x => {
      const [left, top, width, height] = box[x.dataset.k];
      Object.assign(x.style, { left, top, width, height });
      x.hidden = false;
    });
    // fumetto: sotto, sopra o a destra del bersaglio, sempre dentro la finestra
    const pw = 340, ph = pop.offsetHeight || 190, m = 14, W = innerWidth, H = innerHeight;
    let left, top;
    if (r.right + m + pw < W && r.height > H * 0.4) { left = r.right + m; top = r.top; }
    else if (r.bottom + m + ph < H) { left = r.left; top = r.bottom + m; }
    else if (r.top - m - ph > 0) { left = r.left; top = r.top - m - ph; }
    else { left = r.right + m; top = r.top; }
    pop.style.left = Math.max(12, Math.min(left, W - pw - 12)) + 'px';
    pop.style.top = Math.max(12, Math.min(top, H - ph - 12)) + 'px';
  }
  pop.querySelector('.btn.primary')?.focus();
}

window.addEventListener('resize', () => { if (tourStep >= 0) showTourStep(); });
document.addEventListener('keydown', e => {
  if (tourStep < 0) return;
  if (e.key === 'Escape') { e.stopImmediatePropagation(); endTour(); }
  else if (e.key === 'ArrowRight') tourMove(1);
  else if (e.key === 'ArrowLeft') tourMove(-1);
  else if (!['Tab', 'Enter', ' '].includes(e.key)) e.stopPropagation(); // niente scorciatoie durante il tour
}, true);

init();
