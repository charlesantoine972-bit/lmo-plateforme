// Fabrique les captures du guide et le PDF, avec Microsoft Edge sans affichage (aucune dépendance).
// Prérequis : la démonstration tourne sur http://127.0.0.1:8765/ (Lancer-demo-LMO.cmd).
// Usage : node docs/guide/captures.js
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const BASE = 'http://127.0.0.1:8765';
const ICI = __dirname;
const IMG = path.join(ICI, 'img');
const PORT = 9333;
const pause = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  if (!EDGE) throw new Error('Microsoft Edge introuvable');
  fs.mkdirSync(IMG, { recursive: true });
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), 'lmo-guide-'));
  const edge = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`, '--no-first-run', '--hide-scrollbars', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  try {
    let cible;
    for (let i = 0; i < 40 && !cible; i++) {
      await pause(250);
      try { cible = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find(t => t.type === 'page'); } catch {}
    }
    if (!cible) throw new Error('Edge ne répond pas');
    const ws = new WebSocket(cible.webSocketDebuggerUrl);
    await new Promise((ok, ko) => { ws.onopen = ok; ws.onerror = ko; });
    let n = 0; const attente = new Map();
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && attente.has(m.id)) { attente.get(m.id)(m); attente.delete(m.id); } };
    const cdp = (method, params = {}) => new Promise((ok, ko) => { const id = ++n; attente.set(id, m => m.error ? ko(new Error(method + ' : ' + m.error.message)) : ok(m.result)); ws.send(JSON.stringify({ id, method, params })); });
    const js = async code => { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error('Erreur dans la page : ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r.result.value; };
    const taille = (w, h, mobile = false) => cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
    const aller = async (url, ms = 1200) => { await cdp('Page.navigate', { url }); await pause(ms); };
    const photo = async nom => { const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(IMG, nom + '.png'), Buffer.from(r.data, 'base64')); console.log('capture', nom); };
    const profilDe = async id => js(`const w=ms=>new Promise(r=>setTimeout(r,ms));
      document.querySelector('[data-logout]')?.click(); await w(300); location.hash='gestion'; await w(300);
      document.querySelector('[data-login="${id}"]').click(); await w(500);`);
    // Sans affichage, YouTube refuse la vidéo : on masque le lecteur pour une capture propre.
    const sansVideo = () => js("const z=d=>{d.querySelectorAll('iframe[src*=youtube]').forEach(i=>i.style.visibility='hidden');d.querySelectorAll('iframe').forEach(i=>{try{z(i.contentDocument)}catch{}})};z(document)");
    const ecran = async v => { await js(`location.hash='gestion-${v}'`); await pause(600); await js('window.scrollTo(0,0)'); };

    await cdp('Page.enable'); await cdp('Runtime.enable');
    await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
    await taille(1366, 820);

    await aller(BASE + '/', 1500); await js("document.getElementById('cote').click()"); await pause(3500); await sansVideo(); await photo('01-bureau');
    await aller(BASE + '/site/copie-site-actuel.html', 2500); await sansVideo(); await photo('02-site');
    await aller(BASE + '/portail/index.html#gestion', 1500); await photo('03-profils');
    await profilDe('sd'); await ecran('tableau'); await photo('04-tableau');
    await ecran('evenements'); await photo('05-evenements');
    await ecran('equipe'); await photo('06-equipe');
    await ecran('depenses'); await photo('07-depenses');
    await ecran('siteweb'); await photo('08-siteweb');
    await aller(BASE + '/portail/editeur-site.html', 1800); await photo('09-editeur');
    await aller(BASE + '/portail/index.html#gestion', 1200);
    await profilDe('cr'); await ecran('tableau'); await photo('10-onglets-accueil');
    await ecran('jeunes'); await photo('11-jeunes');
    await ecran('technique'); await photo('12-technique');
    await js(`document.querySelector('[data-mdp="sd"]')?.click()`); await pause(4500);
    await js(`[...document.querySelectorAll('.card h2')].find(h=>h.textContent==='Journal')?.scrollIntoView()`); await pause(300); await photo('13-journal');
    await profilDe('lm'); await ecran('tableau'); await photo('14-stagiaire');
    await taille(390, 844, true);
    await profilDe('cr'); await ecran('technique'); await photo('15-telephone');
    await taille(1366, 820);

    // Le guide, imprimé en PDF.
    await aller('file:///' + path.join(ICI, 'guide.html').replace(/\\/g, '/'), 2500);
    const pdf = await cdp('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
    fs.writeFileSync(path.join(ICI, 'Guide-portail-LMO.pdf'), Buffer.from(pdf.data, 'base64'));
    console.log('PDF : docs/guide/Guide-portail-LMO.pdf');
    ws.close();
  } finally {
    const fini = new Promise(ok => edge.once('exit', ok));
    edge.kill();
    await Promise.race([fini, pause(5000)]);
    try { fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
  }
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
