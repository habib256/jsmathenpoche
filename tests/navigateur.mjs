/*
 * tests/navigateur.mjs — parties complètes dans Chrome sans fenêtre : node tests/navigateur.mjs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Lance son propre serveur (127.0.0.1:8792) et son propre Chrome, puis les arrête.
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import assert from 'node:assert';

const js = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const captures = path.join(js, 'captures');
mkdirSync(captures, { recursive: true });
const require = createRequire(import.meta.url);
const MEP = require('../moteur.js');
require('../figures.js');
require('../rapporteur.js');
const exos = { '6G4s1ex4': require('../6G4s1ex4.js'), '6G4s2ex5': require('../6G4s2ex5.js'), '6G4s3ex1': require('../6G4s3ex1.js') };
const BASE = 'http://127.0.0.1:8792/';
const pause = ms => new Promise(r => setTimeout(r, ms));

const serveur = spawn('python3', ['-m', 'http.server', '8792', '--bind', '127.0.0.1', '--directory', js], { stdio: 'ignore' });
const profil = mkdtempSync(path.join(tmpdir(), 'mep-essai-'));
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
    if (m.id) { const a = attentes.get(m.id); attentes.delete(m.id); m.error ? a[1](new Error(JSON.stringify(m.error))) : a[0](m.result); }
    else ecouteurs.forEach(f => f(m));
  }
});
const cdp = (method, params = {}, sessionId) => new Promise((ok, ko) => {
  attentes.set(++suite, [ok, ko]);
  chrome.stdio[3].write(JSON.stringify({ id: suite, method, params, sessionId }) + '\0');
});

async function ouvrir(page, format, tactile) {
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
  await c('Page.addScriptToEvaluateOnNewDocument', { source: "window.scores=[];document.addEventListener('mathenpoche:score',e=>scores.push(e.detail));" });
  await c('Page.navigate', { url: BASE + page });
  o.eval = async e => {
    const r = await c('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(e + ' : ' + JSON.stringify(r.exceptionDetails.exception));
    return r.result.value;
  };
  for (let i = 0; i < 100 && !await o.eval("location.href!=='about:blank'&&document.readyState==='complete'"); i++) await pause(50);
  // Un geste : liste de points ; un seul point = appui simple.
  o.geste = async points => {
    const [x, y] = points[0], fin = points[points.length - 1];
    if (tactile) {
      await c('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      for (const p of points.slice(1)) await c('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: p[0], y: p[1] }] });
      await c('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    } else {
      await c('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      for (const p of points.slice(1)) await c('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p[0], y: p[1], button: 'left', buttons: 1 });
      await c('Input.dispatchMouseEvent', { type: 'mouseReleased', x: fin[0], y: fin[1], button: 'left', clickCount: 1 });
    }
    await pause(tactile ? 40 : 5);
  };
  o.appuyer = async (selecteur, texte) => {
    const p = await o.eval(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(selecteur)})].filter(e=>e.getClientRects().length&&(${JSON.stringify(texte || '')}===''||e.textContent===${JSON.stringify(texte || '')}))[0];
      if(!e)return null;let r=e.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0){e.scrollIntoView({block:'center'});r=e.getBoundingClientRect();}
      const x=r.left+r.width/2,y=r.top+r.height/2,v=document.elementFromPoint(x,y);return e===v||e.contains(v)||v.contains(e)?[x,y]:null;})()`);
    assert(p, 'élément absent ou caché : ' + selecteur + ' ' + (texte || ''));
    await o.geste([p]);
  };
  o.photo = async nom => {
    if (!tactile && !/figure|basse/.test(nom)) return; // même image à la souris
    const { data } = await c('Page.captureScreenshot', { format: 'png' });
    writeFileSync(path.join(captures, nom + '.png'), Buffer.from(data, 'base64'));
  };
  o.message = () => o.eval("document.querySelector('.message').textContent.replace(/\\s/g,' ')");
  o.fermer = () => cdp('Target.closeTarget', { targetId });
  return o;
}

// Contrôles de mise en page : pas de débordement, cibles d'au moins 44 px.
async function miseEnPage(o, ou) {
  const r = await o.eval(`(()=>({large:document.documentElement.scrollWidth-innerWidth,haut:document.documentElement.scrollHeight-innerHeight,
    petites:[...document.querySelectorAll('button,a,.choix label,.prise')].filter(e=>e.getClientRects().length).map(e=>[e.textContent||'prise',e.getBoundingClientRect()]).filter(a=>a[1].width<43.5||a[1].height<43.5).map(a=>a[0])}))()`);
  assert(r.large <= 0, ou + ' : débordement horizontal');
  assert.deepStrictEqual(r.petites, [], ou + ' : cibles trop petites');
  return r.haut;
}

const centre = "(()=>{const s=document.querySelector('.mobile'),m=s.getScreenCTM();return [m.a,m.e,m.f];})()";
const etat = "document.querySelector('.rapporteur').getAttribute('transform').match(/-?[\\d.]+/g).map(Number)";
// Lecture de la mesure sur le dessin lui-même : nombres imprimés et côtés tracés, positions à l'écran.
const lecture = `(()=>{
  const m=document.querySelector('.rapporteur').getScreenCTM(),c=[m.e,m.f];
  const dir=(x,y)=>Math.atan2(y-c[1],x-c[0])*180/Math.PI,ecart=(a,b)=>((a-b+540)%360+360)%360-180;
  const cotes=[...document.querySelectorAll('.mobile .cotes line')].slice(0,2).map(l=>{const q=l.getScreenCTM(),x=+l.getAttribute('x2'),y=+l.getAttribute('y2');return dir(q.a*x+q.e,q.d*y+q.f);});
  const lire=(classe,d)=>{const n=[...document.querySelectorAll('.mobile .rapporteur .'+classe)].map(t=>{const q=t.getScreenCTM();return [ecart(dir(q.e,q.f),d),+t.textContent];}).sort((a,b)=>Math.abs(a[0])-Math.abs(b[0]));
    return Math.abs(n[0][0])<.01?n[0][1]:n[0][1]+(n[1][1]-n[0][1])*n[0][0]/(n[0][0]-n[1][0]);};
  for(const k of ['exterieure','interieure']){const v=cotes.map(d=>lire(k,d));if(Math.abs(v[0])<.05)return v[1];if(Math.abs(v[1])<.05)return v[0];}
  return null;})()`;

async function placer(o, q, exo) {
  // 1. au doigt, jusqu'à 6 unités du sommet : l'aimant doit finir ; 2. poignée ; 3. boutons.
  await o.eval('scrollTo(0,0)');
  const [k, ex, ey] = await o.eval(centre), ecran = p => [ex + k * p[0], ey + k * p[1]];
  let [x, y, r] = await o.eval(etat);
  const but = [q.sommet[0] + 6, q.sommet[1] - 6], prise = [x + 60, y - 20];
  const trajet = [0, .3, .7, 1].map(t => ecran([prise[0] + t * (but[0] - x), prise[1] + t * (but[1] - y)]));
  await o.geste(trajet);
  [x, y, r] = await o.eval(etat);
  assert.deepStrictEqual([x, y], q.sommet, 'aimantation');
  const vise = MEP.normaliser(exo.rotationJuste(q)), presque = vise + 3;
  const arc = [];
  const tour = ((presque + 540) % 360) - 180;
  for (let i = 0; i <= 12; i++) arc.push(ecran(MEP.polaire(x, y, 100, ((tour > 0) === (y < 165) ? -25 : -155) + tour * i / 12)));
  await o.geste(arc);
  [x, y, r] = await o.eval(etat);
  assert(Math.abs(((r - presque + 540) % 360) - 180) <= 2, 'rotation à la poignée : ' + r + ' au lieu de ' + presque);
  for (let i = 0; i < 8 && r !== vise; i++) {
    await o.appuyer('.outils button', ((vise - r + 540) % 360) - 180 > 0 ? '↻ 1°' : '↺ 1°');
    [x, y, r] = await o.eval(etat);
  }
  assert.strictEqual(r, vise, 'rotation par boutons');
  const lu = await o.eval(lecture);
  assert(lu !== null && Math.abs(lu - q.mesure) < .02, 'lecture ' + lu + ' au lieu de ' + q.mesure);
  if (!o.tactile) await o.eval('scrollTo(0,0)');
}

async function partie(id, format, tactile, graine) {
  const exo = exos[id], alea = MEP.creerAlea(graine), nom = id + '-' + format[0] + 'x' + format[1] + (tactile ? '-tactile' : '-souris');
  const o = await ouvrir(id + '.html?graine=' + graine, format, tactile);
  const saisir = async t => {
    if (exo.saisie.type === 'choix') return o.appuyer('.choix label', t);
    await o.appuyer('.pave button', 'Tout effacer');
    for (const c of t) await o.appuyer('.pave button', c);
  };
  const valider = () => o.appuyer('.actions button', 'Valider');
  const attendre = async (debut) => { const m = await o.message(); assert(m.startsWith(debut), nom + ' : « ' + m + ' » au lieu de « ' + debut + ' »'); };
  let score = 0, defilement = 0;
  for (let n = 1; n <= 10; n++) {
    const q = exo.tirer(n, alea), juste = exo.solution(q);
    assert.strictEqual(await o.eval("document.querySelector('.numero').textContent"), 'Question ' + n + ' sur 10');
    defilement = Math.max(defilement, await miseEnPage(o, nom));
    if (n === 1) { await valider(); await attendre('Il faut donner une réponse'); }
    if (id === '6G4s2ex5') {
      if (n === 1) await o.photo(nom + '-1-depart');
      if (n === 2) { await saisir(juste); await valider(); await attendre(exo.messages.place); }
      await placer(o, q, exo);
      if (n === 3) {
        await saisir(String(q.mesure)); await valider(); await attendre(exo.messages.unite);
        await o.photo(nom + '-2-erreur');
        await saisir(180 - q.mesure + '°');
      } else {
        if (n === 4) { await saisir('°' + q.mesure); await valider(); await attendre(exo.messages.ecriture); }
        if (n === 5 && q.mesure !== 90) { await saisir(180 - q.mesure + '°'); await valider(); await attendre(exo.messages.ligne); }
        await saisir(juste);
      }
      if (n === 7) { // loupe amenée au doigt sur la graduation du second côté
        await o.appuyer('.outils button', 'Loupe');
        await o.eval('scrollTo(0,0)');
        const [k, ex, ey] = await o.eval(centre), b = MEP.polaire(q.sommet[0], q.sommet[1], 185, q.cote + q.sens * q.mesure);
        await o.geste([[230, 236], [(230 + b[0]) / 2, (236 + b[1] + 71) / 2], [b[0], b[1] + 71]].map(p => [ex + k * p[0], ey + k * p[1]]));
        const c = await o.eval("[+document.querySelector('.bord').getAttribute('cx'),+document.querySelector('.bord').getAttribute('cy')]");
        assert(Math.hypot(c[0] - b[0], c[1] - b[1]) < 1, 'loupe mal suivie : ' + c + ' / ' + b);
        await o.photo(nom + '-4-loupe');
        await o.appuyer('.outils button', 'Loupe');
      }
    } else if (id === '6G4s1ex4') {
      if (n === 2) { await saisir(juste.slice(0, 2)); await valider(); await attendre('Notation incorrecte'); await o.photo(nom + '-2-erreur'); }
      if (n === 3) { await saisir(juste[1] + juste[0] + juste[2]); await valider(); await attendre('Faux ! Encore'); }
      await saisir(n === 3 ? juste[0] + juste[2] + juste[1] : n % 2 ? q.noms[q.noms.length - 1] : juste);
      if (graine < 3) await o.photo(nom + '-figure' + n + (q.choix ? 'b' : 'a'));
    } else await saisir(n === 3 ? (juste === 'aigu' ? 'obtus' : 'aigu') : juste);
    await valider();
    if (n === 3) {
      assert((await o.message()).includes('Regarde bien la correction'), await o.message());
      if (id === '6G4s1ex4') assert.strictEqual(await o.eval("document.querySelectorAll('.message .chapeau').length"), q.noms.length);
      if (id === '6G4s2ex5') assert(Math.abs(await o.eval(lecture) - q.mesure) < .02);
      await o.photo(nom + '-3-correction');
      await o.appuyer('.actions button', 'Aide');
      await miseEnPage(o, nom + ' aide');
      await o.photo(nom + '-5-aide');
      await o.appuyer('.boite button', 'Fermer l’aide');
    } else { score++; assert(/^(Bravo|Bien)/.test(await o.message()), nom + ' question ' + n + ' : ' + await o.message()); }
    assert.strictEqual(await o.eval("document.querySelector('.score').textContent"), score + ' sur ' + n);
    await o.appuyer('.actions button', n === 10 ? 'Voir mon score' : 'Suite');
  }
  await o.photo(nom + '-6-fin');
  const fin = await o.eval("document.querySelector('.consigne').textContent.replace(/\\s/g,' ')"), scores = await o.eval('scores');
  assert(fin.includes('Score : 9 sur 10') && fin.includes('étourderie'), fin);
  assert(scores[scores.length - 1].termine && scores[scores.length - 1].score === 9);
  assert.strictEqual(scores.filter(s => s.questionClose).length, 10);
  assert.strictEqual(await o.eval('localStorage.length+sessionStorage.length+document.cookie.length'), 0);
  await o.appuyer('.actions button', 'Recommencer');
  assert.strictEqual(await o.eval("document.querySelector('.numero').textContent+document.querySelector('.score').textContent"), 'Question 1 sur 100 sur 0');
  assert.deepStrictEqual(o.erreurs, []);
  const utiles = o.requetes.filter(u => !u.endsWith('/favicon.ico'));
  assert(utiles.every(u => u.startsWith(BASE)), 'requête extérieure');
  assert.strictEqual(new Set(utiles).size, utiles.length, 'requête en double');
  console.log('OK', nom, '- requêtes :', utiles.length, '- défilement vertical maximal :', defilement + ' px');
  await o.fermer();
}

// Clavier seul : réponse, validation et suite avec Entrée, rapporteur avec les flèches.
async function clavier() {
  const exo = exos['6G4s2ex5'], q = exo.tirer(1, MEP.creerAlea(5));
  const o = await ouvrir('6G4s2ex5.html?graine=5', [1280, 800, 1], false);
  const touche = k => o.eval(`(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',{key:${JSON.stringify(k)},bubbles:true,cancelable:true}))`);
  await o.eval("document.querySelector('.rapporteur').focus()");
  for (let i = 0; i < 9; i++) await touche('ArrowRight');
  for (let i = 0; i < 5; i++) await touche('ArrowDown');
  assert.deepStrictEqual((await o.eval(etat)).slice(0, 2), q.sommet);
  await touche('+'); await touche('PageDown'); await touche('-'); await touche('PageUp');
  assert.strictEqual((await o.eval(etat))[2], 0);
  for (const c of 'x' + q.mesure + '°') await touche(c);
  await touche('Enter');
  assert.strictEqual(await o.message(), 'Bravo !');
  assert.strictEqual(await o.eval('document.activeElement.textContent'), 'Suite');
  console.log('OK clavier');
  await o.fermer();
}

let code = 0;
try {
  await pause(700);
  const accueil = await ouvrir('index.html', [360, 640, 2], true);
  assert.strictEqual(await accueil.eval("document.querySelectorAll('.liste li a').length"), 3);
  await miseEnPage(accueil, 'accueil');
  await accueil.photo('index-360x640');
  await accueil.fermer();
  await clavier();
  // Tablette en paysage avec les barres du navigateur : tout doit tenir sans défiler.
  const basse = await ouvrir('6G4s2ex5.html?graine=3', [1280, 650, 1.5], false);
  assert.strictEqual(await miseEnPage(basse, 'fenêtre basse'), 0);
  await basse.photo('6G4s2ex5-1280x650-basse');
  await basse.fermer();
  let graine = 1;
  for (const format of [[1280, 800, 1.5], [800, 1280, 1.5], [360, 640, 2]]) {
    for (const tactile of [true, false]) {
      for (const id of Object.keys(exos)) await partie(id, format, tactile, graine);
      graine++;
    }
  }
  console.log('Toutes les parties sont passées.');
} catch (e) { console.error('ÉCHEC', e); code = 1; }
serveur.kill();
chrome.kill();
await pause(500);
rmSync(profil, { recursive: true, force: true });
process.exit(code);
