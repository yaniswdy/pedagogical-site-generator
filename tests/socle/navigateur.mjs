// Pilote Edge sans interface par le protocole DevTools, sans dépendance (Node 22 ou plus). Réseau bloqué.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// SOCLE_NAVIGATEUR : chemin d'un autre navigateur Chromium (Chrome par exemple).
const EXE = process.env.SOCLE_NAVIGATEUR || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
export const pause = (ms) => new Promise((r) => setTimeout(r, ms));

// profil : dossier d'un navigateur déjà fermé avec fermer(true), pour le rouvrir avec ses données
export async function ouvrir(profil = mkdtempSync(join(tmpdir(), 'socle-'))) {
  rmSync(join(profil, 'DevToolsActivePort'), { force: true });
  spawn(EXE, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profil}`,
    '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1', 'about:blank'], { stdio: 'ignore' });
  const f = join(profil, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !existsSync(f); i++) await pause(100);
  await pause(200);
  const port = readFileSync(f, 'utf8').split('\n')[0];
  const cible = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((c) => c.type === 'page');
  const premier = await onglet(cible);
  return Object.assign(premier, {
    profil,
    nouvelOnglet: async () => onglet(await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json()),
    async fermer(garder) { await premier.cdp('Browser.close').catch(() => {}); await pause(1200); if (!garder) try { rmSync(profil, { recursive: true, force: true }); } catch {} },
  });
}

async function onglet(cible) {
  const ws = new WebSocket(cible.webSocketDebuggerUrl);
  await new Promise((r) => { ws.onopen = r; });
  let id = 0; const attente = new Map(), erreurs = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) { const a = attente.get(d.id); attente.delete(d.id); d.error ? a[1](new Error(d.error.message)) : a[0](d.result); }
    if (d.method === 'Runtime.exceptionThrown') erreurs.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  };
  const cdp = (method, params = {}) => new Promise((ok, ko) => { attente.set(++id, [ok, ko]); ws.send(JSON.stringify({ id, method, params })); });
  await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Emulation.setFocusEmulationEnabled', { enabled: true });
  const js = async (expression) => {
    const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  return {
    erreurs, js, cdp,
    async taille(l, h, reduit = false, dpr = 1) {
      await cdp('Emulation.setDeviceMetricsOverride', { width: l, height: h, deviceScaleFactor: dpr, mobile: l < 760 });
      await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduit ? 'reduce' : 'no-preference' }] });
    },
    async aller(url) {
      await cdp('Page.navigate', { url: 'about:blank' });
      await cdp('Page.navigate', { url });
      for (let i = 0; i < 100 && !(await js('document.readyState === "complete" && location.href !== "about:blank"').catch(() => false)); i++) await pause(50);
      await js('document.fonts.ready.then(() => 1)'); await pause(250);
    },
    async touche(key) {
      const code = { Enter: 13, Escape: 27, Tab: 9, End: 35, Home: 36, ArrowLeft: 37, ArrowRight: 39 }[key];
      for (const type of ['rawKeyDown', ...(key === 'Enter' ? ['char'] : []), 'keyUp'])
        await cdp('Input.dispatchKeyEvent', { type, key, code: key, windowsVirtualKeyCode: code, ...(type === 'char' ? { text: '\r' } : {}) });
      await pause(30);
    },
    async clic(x, y) {
      for (const type of ['mousePressed', 'mouseReleased']) await cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
      await pause(30);
    },
    image: async () => Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64'),
  };
}
