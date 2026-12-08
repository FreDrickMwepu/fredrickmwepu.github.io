// Share-preview images (Open Graph, 1200 x 630) for every page, in the site's look.
// One card per project from its front matter (group, kind, title, cover or loop poster), plus the FRED/RICK
// poster for the home page and the other pages. Renders with headless Chrome; writes public/og/<name>.jpg.
// usage (from the project folder): node tools/og/make_og.mjs
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '../..');
const OG = join(ROOT, 'tools/og');
const OUT = join(ROOT, 'public/og');
const CONTENT = join(ROOT, 'src/content/projects');
const GROUPS = { robots: 'Robots', boards: 'Boards and machines', software: 'Software', teaching: 'Teaching', design: 'Posters and design', experiments: 'Experiments' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function front(md) {
  const head = md.split('\n---', 1)[0];
  const get = (k) => (head.match(new RegExp(`^${k}:\\s*(.*)$`, 'm')) || [])[1]?.trim().replace(/^['"]|['"]$/g, '');
  return { title: get('title'), kind: get('kind'), group: get('group'), cover: get('cover'), coverFit: get('coverFit'), draft: get('draft') === 'true', loop: get('loop') };
}

const cards = [];
for (const f of readdirSync(CONTENT).filter((f) => f.endsWith('.md'))) {
  const d = front(readFileSync(join(CONTENT, f), 'utf8'));
  if (d.draft) continue;
  const slug = f.replace(/\.md$/, '');
  let img = d.cover ? resolve(CONTENT, d.cover) : null;
  if (!img && d.loop) img = join(ROOT, 'public', d.loop.replace(/\.(mp4|webm)$/, '.webp'));
  const contain = d.coverFit === 'contain' || (img && /\.(png|webp)$/.test(img) && !img.includes('/loops/'));
  const size = d.title.length > 34 ? 50 : d.title.length > 22 ? 58 : 66;
  cards.push({ name: slug, html: `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${pathToFileURL(join(OG, 'card.css')).href}"></head>
<body class="grain"><div class="frame"><div class="card grain"><div class="text">
<p class="group">${esc(GROUPS[d.group] || '')}</p><span class="tag">${esc(d.kind || '')}</span><h1 style="font-size:${size}px">${esc(d.title)}</h1>
<p class="who">Fredrick Mwepu<br><b>fredrickmwepu.github.io</b></p></div>
<div class="media${contain ? ' contain' : ''}">${img && existsSync(img) ? `<img src="${pathToFileURL(img).href}">` : ''}</div></div></div></body></html>` });
}

// the home poster: FRED / RICK in wood letters with the red linocut robot (as on the home page)
const A = (p) => pathToFileURL(join(ROOT, 'src/assets', p)).href;
cards.push({ name: 'home', html: `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${pathToFileURL(join(OG, 'card.css')).href}">
<style>
.pw { position: absolute; left: 46px; top: 40px; font-weight: 900; font-stretch: 125%; font-size: 262px; line-height: .8; letter-spacing: -0.04em;
  color: transparent; -webkit-text-fill-color: transparent; background-color: var(--cream);
  background-image: url('${A('textures/wood-cream.webp')}'), var(--grain-d), var(--grain-l); background-size: 1000px 640px, 240px 240px, 240px 240px;
  -webkit-background-clip: text; background-clip: text; }
.pw span { display: block; }
.uno { position: absolute; right: -20px; top: 18px; width: 300px; rotate: 14deg; opacity: .8; }
.art { position: absolute; right: 26px; top: 96px; width: 560px; rotate: -11deg; }
.art img { width: 100%; display: block; }
.copy { position: absolute; left: 50px; bottom: 40px; }
.eyebrow { font-family: 'JBMono', monospace; font-size: 19px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
.eyebrow b { color: var(--red); }
.h { margin-top: 8px; font-size: 46px; font-weight: 900; font-stretch: 115%; letter-spacing: -0.02em; line-height: 1; }
</style></head><body class="grain">
<img class="uno" src="${A('parts/uno-line.webp')}"><p class="pw"><span>FRED</span><span>RICK</span></p>
<div class="art"><img src="${A('art/robot-linocut.png')}"></div>
<div class="copy"><p class="eyebrow">Fredrick Mwepu <b>✦</b> Zambia</p><p class="h">CAD, embedded hardware and robotics</p></div>
</body></html>` });

// render them all in one headless Chrome
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'og-'))}`, '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
let target;
for (let i = 0; i < 60 && !target; i++) { await sleep(200); try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {} }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result?.result?.value;
await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
await send('Page.enable');
const page = join(tmpdir(), `og-page-${process.pid}.html`);
for (const c of cards) {
  writeFileSync(page, c.html);
  await send('Page.navigate', { url: pathToFileURL(page).href });
  await sleep(500);
  await ev('document.fonts.ready.then(() => true)');
  await ev('Promise.all([...document.images].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; })))');
  // shrink a title that still runs past its box
  await ev(`(() => { const h = document.querySelector('h1'); if (!h) return; let s = parseFloat(getComputedStyle(h).fontSize); while (h.scrollHeight > 300 && s > 30) { s -= 2; h.style.fontSize = s + 'px'; } })()`);
  await sleep(150);
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 86 });
  writeFileSync(join(OUT, `${c.name}.jpg`), Buffer.from(shot.result.data, 'base64'));
}
ws.close(); chrome.kill();
console.log('wrote', cards.length, 'cards to public/og');
