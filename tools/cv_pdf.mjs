// Makes public/fredrick-mwepu-cv.pdf from the CV page with Chrome's print engine (the page's own print styles).
// Start the dev server first, then: node tools/cv_pdf.mjs [http://localhost:4327/record/]
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const pageUrl = process.argv[2] || 'http://localhost:4327/record/';
const out = 'public/fredrick-mwepu-cv.pdf';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'cv-pdf-'))}`, 'about:blank'], { stdio: 'ignore' });
let target;
for (let i = 0; i < 60 && !target; i++) { await sleep(200); try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {} }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result?.result?.value;
await send('Page.enable');
await send('Page.navigate', { url: pageUrl });
await sleep(2500);
await ev('document.fonts.ready.then(() => true)');
// the dev server's own toolbar must not end up in the PDF
await ev(`document.querySelectorAll('astro-dev-toolbar, astro-dev-overlay').forEach((e) => e.remove())`);
const pdf = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, paperWidth: 8.27, paperHeight: 11.69,
  marginTop: 0.45, marginBottom: 0.45, marginLeft: 0.5, marginRight: 0.5 });
writeFileSync(out, Buffer.from(pdf.result.data, 'base64'));
console.log('wrote', out);
ws.close(); chrome.kill();
