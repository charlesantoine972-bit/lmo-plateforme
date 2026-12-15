// Enregistre le film de présentation (presentation/film.html) en vidéo avec le son, grâce à Microsoft Edge sans affichage.
// Aucune dépendance. Usage : node presentation/enregistrer.js   →   presentation/Presentation-portail-LMO.mp4
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const RACINE = path.resolve(__dirname, '..');
const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const PORT_WEB = 8766, PORT_CDP = 9334;
const pause = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.js': 'text/javascript' };

async function main() {
  if (!EDGE) throw new Error('Microsoft Edge introuvable');
  // Petit serveur local en lecture seule : les images doivent venir de la même adresse que la page pour être filmées.
  const serveur = http.createServer((q, r) => {
    const p = path.join(RACINE, decodeURIComponent(q.url.split('?')[0]));
    if (!p.startsWith(RACINE)) { r.writeHead(403); return r.end(); }
    fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(d); });
  }).listen(PORT_WEB, '127.0.0.1');
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), 'lmo-film-'));
  const edge = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${PORT_CDP}`, `--user-data-dir=${profil}`, '--no-first-run', '--autoplay-policy=no-user-gesture-required', '--window-size=1920,1080', 'about:blank'], { stdio: 'ignore' });
  try {
    let cible;
    for (let i = 0; i < 40 && !cible; i++) { await pause(250); try { cible = (await (await fetch(`http://127.0.0.1:${PORT_CDP}/json/list`)).json()).find(t => t.type === 'page'); } catch {} }
    if (!cible) throw new Error('Edge ne répond pas');
    const ws = new WebSocket(cible.webSocketDebuggerUrl);
    await new Promise((ok, ko) => { ws.onopen = ok; ws.onerror = ko; });
    let n = 0; const attente = new Map();
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && attente.has(m.id)) { attente.get(m.id)(m); attente.delete(m.id); } };
    const cdp = (method, params = {}) => new Promise((ok, ko) => { const id = ++n; attente.set(id, m => m.error ? ko(new Error(method + ' : ' + m.error.message)) : ok(m.result)); ws.send(JSON.stringify({ id, method, params })); });
    await cdp('Page.enable');
    await cdp('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
    await cdp('Page.navigate', { url: `http://127.0.0.1:${PORT_WEB}/presentation/film.html?auto` });
    await pause(2500);
    console.log('Enregistrement en cours (environ 45 secondes)…');
    const r = await cdp('Runtime.evaluate', { expression: 'window.enregistrer()', awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error('Erreur dans la page : ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    const { type, base64 } = r.result.value;
    const nom = 'Presentation-portail-LMO.' + (type.startsWith('video/mp4') ? 'mp4' : 'webm');
    fs.writeFileSync(path.join(__dirname, nom), Buffer.from(base64, 'base64'));
    console.log(`Vidéo : presentation/${nom} (${type}, ${Math.round(base64.length * 0.75 / 1024)} Ko)`);
    ws.close();
  } finally {
    const fini = new Promise(ok => edge.once('exit', ok));
    edge.kill(); serveur.close();
    await Promise.race([fini, pause(5000)]);
    try { fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
  }
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
