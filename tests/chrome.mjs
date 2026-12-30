/*
 * tests/chrome.mjs — serveur local et Chrome sans fenêtre pour les tests
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Attend une place (places.mjs), puis lance son propre serveur et son propre Chrome ; arreter() les arrête et rend la place.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, existsSync, statSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert';
import { prendrePlace } from './places.mjs';

const js = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const captures = path.join(js, 'captures');
mkdirSync(captures, { recursive: true });
// Un test refait remplace toutes ses captures : celles d'avant, dont le nom commence de même, sont effacées.
export const effacerCaptures = debut => readdirSync(captures).filter(n => n.startsWith(debut) && /\.(png|jpg)$/.test(n)).forEach(n => rmSync(path.join(captures, n), { force: true }));

// Avant tout le reste : l'attente ne compte dans aucun délai des tests.
const place = await prendrePlace();

// Petit serveur de fichiers : port 8792, ou un port libre s'il est pris (plusieurs agents peuvent tester en même temps).
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const serveur = createServer((q, r) => {
  const f = path.normalize(path.join(js, decodeURIComponent(q.url.split('?')[0])));
  if (!f.startsWith(js + path.sep) || !existsSync(f) || !statSync(f).isFile()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  r.end(readFileSync(f));
});
const ecouter = port => new Promise((ok, ko) => { serveur.once('error', ko); serveur.listen(port, '127.0.0.1', () => ok(serveur.address().port)); });
const port = await ecouter(8792).catch(() => ecouter(0));
export const BASE = 'http://127.0.0.1:' + port + '/';
export const pause = ms => new Promise(r => setTimeout(r, ms));

const profil = mkdtempSync(path.join(tmpdir(), 'mep-essai-' + process.pid + '-'));
const chrome = spawn(process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--disable-component-update',
    '--disable-extensions', '--remote-debugging-pipe', '--user-data-dir=' + profil, 'about:blank'], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
let suite = 0, tampon = '';
const attentes = new Map(), ecouteurs = [];
chrome.stdio[4].on('data', d => {
  tampon += d;
  let i;
  while ((i = tampon.indexOf('\0')) >= 0) {
    const m = JSON.parse(tampon.slice(0, i));
    tampon = tampon.slice(i + 1);
    if (m.id) { const a = attentes.get(m.id); if (!a) continue; /* réponse arrivée après le délai */ attentes.delete(m.id); clearTimeout(a[2]); m.error ? a[1](new Error(JSON.stringify(m.error))) : a[0](m.result); }
    else ecouteurs.forEach(f => f(m));
  }
});
// Sur un Mac très chargé, un appel peut rester sans réponse pour toujours : au bout du délai, il échoue au lieu de bloquer le test.
const DELAI = +process.env.MEP_DELAI_CHROME || 120000;
const cdp = (method, params = {}, sessionId) => new Promise((ok, ko) => {
  const id = ++suite, detail = params.expression ? ' (' + params.expression.slice(0, 120) + ')' : '';
  const minuteur = setTimeout(() => { attentes.delete(id); ko(new Error('Chrome ne répond plus : aucune réponse à ' + method + detail + ' en ' + DELAI / 1000 + ' s. Mac trop chargé, sans doute : relancer ce test.')); }, DELAI);
  minuteur.unref(); // n'empêche pas le test de se terminer
  attentes.set(id, [ok, ko, minuteur]);
  chrome.stdio[3].write(JSON.stringify({ id: suite, method, params, sessionId }) + '\0');
});

export async function ouvrir(page, format, tactile) {
  const { targetId } = await cdp('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp('Target.attachToTarget', { targetId, flatten: true });
  const o = { erreurs: [], requetes: [], tactile };
  const c = (m, p) => cdp(m, p, sessionId);
  ecouteurs.push(m => {
    if (m.sessionId !== sessionId) return;
    if (m.method === 'Runtime.exceptionThrown') o.erreurs.push(m.params.exceptionDetails.exception.description);
    if (m.method === 'Network.requestWillBeSent') o.requetes.push(m.params.request.url);
  });
  await c('Page.enable'); await c('Runtime.enable'); await c('Network.enable');
  await c('Emulation.setDeviceMetricsOverride', { width: format[0], height: format[1], deviceScaleFactor: format[2], mobile: tactile });
  if (tactile) await c('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await c('Page.addScriptToEvaluateOnNewDocument', { source: "window.scores=[];document.addEventListener('mathenpoche:score',e=>scores.push(e.detail));"
    // Le plan des instruments, la partie et la dernière réponse lue sont rendus accessibles au test.
    + "Object.defineProperty(window,'MEP',{configurable:true,get(){return this._m},set(m){if(m===this._m)return;this._m=m;const garder=(nom,faire)=>{let f;Object.defineProperty(m,nom,{configurable:true,get(){return f&&faire(f)},set(v){f=v}});};"
    + "garder('creerPlan',f=>(z,o)=>window.plan=f(z,o));garder('creerPartie',f=>(...a)=>{const p=window.partie=f(...a),v=p.valider;window.exoPartie=a[0];p.valider=(r,o)=>{window.lue=JSON.parse(JSON.stringify(r));return v(r,o);};return p;});}});" });
  await c('Page.navigate', { url: BASE + page });
  o.eval = async e => {
    const r = await c('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(e + ' : ' + JSON.stringify(r.exceptionDetails.exception));
    return r.result.value;
  };
  for (let i = 0; i < 100 && !await o.eval("location.href!=='about:blank'&&document.readyState==='complete'"); i++) await pause(50);
  // Un geste : liste de points ; un seul point = appui simple.
  o.geste = async (points, avantFin) => {
    const [x, y] = points[0], fin = points[points.length - 1];
    if (tactile) {
      await c('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      for (const p of points.slice(1)) await c('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: p[0], y: p[1] }] });
      if (avantFin) { await pause(120); await avantFin(); }
      await c('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    } else {
      await c('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      for (const p of points.slice(1)) await c('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p[0], y: p[1], button: 'left', buttons: 1 });
      if (avantFin) { await pause(120); await avantFin(); }
      await c('Input.dispatchMouseEvent', { type: 'mouseReleased', x: fin[0], y: fin[1], button: 'left', clickCount: 1 });
    }
    await pause(tactile ? 40 : 5);
  };
  o.appuyer = async (selecteur, texte) => {
    const p = await o.eval(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(selecteur)})].filter(e=>e.getClientRects().length&&(${JSON.stringify(texte || '')}===''||e.textContent===${JSON.stringify(texte || '')}))[0];
      if(!e)return null;let r=e.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0){e.scrollIntoView({block:'center'});r=e.getBoundingClientRect();}
      // Le point visé doit être dans la partie visible : un cadre qui défile (ou qui coupe) cache ce qui dépasse, et c'est alors lui que l'on toucherait.
      const montre=(x,y,m)=>{for(let a=e.parentElement;a&&a!==document.body&&a!==document.documentElement;a=a.parentElement){const s=getComputedStyle(a),b=a.getBoundingClientRect();
        if(s.overflowX!=='visible'&&(x<b.left+m||x>b.right-m)||s.overflowY!=='visible'&&(y<b.top+m||y>b.bottom-m))return false;}return true;};
      const viser=m=>{const x=r.left+r.width/2,y=r.top+r.height/2,v=document.elementFromPoint(x,y);return v&&montre(x,y,m)&&(e===v||e.contains(v)||v.contains(e))?[x,y]:null;};
      let p=viser(8);if(!p){e.scrollIntoView({block:'center',inline:'center'});r=e.getBoundingClientRect();p=viser(0);} // trop près du bord d'un cadre qui défile en largeur : on l'y fait défiler
      return p;})()`);
    assert(p, 'élément absent ou caché : ' + selecteur + ' ' + (texte || ''));
    await o.geste([p]);
  };
  o.photo = async nom => {
    const { data } = await c('Page.captureScreenshot', { format: 'png' });
    writeFileSync(path.join(captures, nom + '.png'), Buffer.from(data, 'base64'));
  };
  o.touche = async (cle, code) => { // clavier physique
    const texte = cle.length === 1 ? cle : cle === 'Enter' ? '\r' : undefined;
    await c('Input.dispatchKeyEvent', { type: 'keyDown', key: cle, code: code || '', text: texte, windowsVirtualKeyCode: { Enter: 13, Backspace: 8, Tab: 9, Escape: 27 }[cle] || 0 });
    await c('Input.dispatchKeyEvent', { type: 'keyUp', key: cle });
  };
  o.message = () => o.eval("document.querySelector('.message').textContent.replace(/\\s/g,' ')");
  o.fermer = () => cdp('Target.closeTarget', { targetId });
  return o;
}


export async function arreter() {
  try { await Promise.race([cdp('Browser.close'), pause(2000)]); } catch (e) { /* déjà fermé */ }
  if (chrome.exitCode === null) await Promise.race([new Promise(r => { chrome.once('exit', r); chrome.kill(); }), pause(5000)]);
  serveur.closeAllConnections();
  serveur.close();
  await pause(300);
  try { rmSync(profil, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch (e) { console.error('Dossier temporaire non effacé : ' + profil); }
  place.rendre();
}

// Contrôles de mise en page : pas de débordement, cibles d'au moins 44 px.
export async function miseEnPage(o, ou) {
  const r = await o.eval("(()=>({large:document.documentElement.scrollWidth-document.documentElement.clientWidth,haut:document.documentElement.scrollHeight-innerHeight,"
    + "petites:[...document.querySelectorAll('button,a,select,.champ,.cible,.choix label,.prise')].filter(e=>e.getClientRects().length).map(e=>[e.textContent||e.className.baseVal||e.className,e.getBoundingClientRect()]).filter(a=>a[1].width<43.5||a[1].height<43.5).map(a=>a[0])}))()");
  assert(r.large <= 0, ou + ' : débordement horizontal de ' + r.large + ' px');
  assert.deepStrictEqual(r.petites, [], ou + ' : cibles trop petites');
  return r.haut;
}
