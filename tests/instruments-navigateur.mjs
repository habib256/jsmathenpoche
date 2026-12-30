/*
 * tests/instruments-navigateur.mjs — constructions par gestes réels dans Chrome : node tests/instruments-navigateur.mjs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Lance son propre serveur (127.0.0.1:8793) et son propre Chrome, puis les arrête.
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import assert from 'node:assert';
import { prendrePlace } from './places.mjs';

const js = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const captures = path.join(js, 'captures', 'instruments');
mkdirSync(captures, { recursive: true });
const require = createRequire(import.meta.url), { charger } = require('./commun.js');
const exos = Object.fromEntries([1, 2, 3, 4, 5, 6].map(i => ['6G0s1ex' + i, charger('6G0s1ex' + i)]));
const MEP = globalThis.MEP, geo = MEP.geo;
const BASE = 'http://127.0.0.1:8793/', PAGE = 'instruments-demo.html';
const pause = ms => new Promise(r => setTimeout(r, ms));

await prendrePlace(); // peu de Chrome à la fois sur la machine ; la place est rendue à la sortie
const serveur = spawn('python3', ['-m', 'http.server', '8793', '--bind', '127.0.0.1', '--directory', js], { stdio: 'ignore' });
const profil = mkdtempSync(path.join(tmpdir(), 'mep-essai-' + process.pid + '-'));
const chrome = spawn(process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--disable-component-update',
    '--disable-extensions', '--remote-debugging-pipe', '--user-data-dir=' + profil, 'about:blank'], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
// Même si le test est interrompu (sortie coupée, erreur), rien ne reste en marche.
process.on('exit', () => { serveur.kill(); chrome.kill(); });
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
// Même délai que dans chrome.mjs : sans réponse, l'appel échoue au lieu de bloquer le test.
const DELAI = +process.env.MEP_DELAI_CHROME || 120000;
const cdp = (method, params = {}, sessionId) => new Promise((ok, ko) => {
  const id = ++suite;
  const minuteur = setTimeout(() => { attentes.delete(id); ko(new Error('Chrome ne répond plus : aucune réponse à ' + method + ' en ' + DELAI / 1000 + ' s. Mac trop chargé, sans doute : relancer ce test.')); }, DELAI);
  minuteur.unref();
  attentes.set(id, [ok, ko, minuteur]);
  chrome.stdio[3].write(JSON.stringify({ id: suite, method, params, sessionId }) + '\0');
});

async function ouvrir(adresse, format, tactile, calme) {
  const { targetId } = await cdp('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp('Target.attachToTarget', { targetId, flatten: true });
  const o = { erreurs: [], requetes: [], tactile, nom: format[0] + 'x' + format[1] + (tactile ? '-tactile' : '-souris') };
  const c = (m, p) => cdp(m, p, sessionId);
  ecouteurs.push(m => {
    if (m.sessionId !== sessionId) return;
    if (m.method === 'Runtime.exceptionThrown') o.erreurs.push(m.params.exceptionDetails.exception.description);
    if (m.method === 'Network.requestWillBeSent') o.requetes.push(m.params.request.url);
  });
  await c('Page.enable'); await c('Runtime.enable'); await c('Network.enable');
  await c('Emulation.setDeviceMetricsOverride', { width: format[0], height: format[1], deviceScaleFactor: format[2], mobile: tactile });
  if (tactile) await c('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  if (calme) await c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  // L'exercice rend son plan accessible au test.
  await c('Page.addScriptToEvaluateOnNewDocument', { source: "Object.defineProperty(window,'MEP',{configurable:true,get(){return this._m},set(m){this._m=m;let f;Object.defineProperty(m,'creerPlan',{configurable:true,get(){return f&&((z,o)=>window.plan=f(z,o))},set(v){f=v}});}});" });
  await c('Page.navigate', { url: BASE + adresse });
  o.eval = async e => {
    const r = await c('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(e + ' : ' + JSON.stringify(r.exceptionDetails.exception));
    return r.result.value;
  };
  for (let i = 0; i < 100 && !await o.eval("location.href!=='about:blank'&&document.readyState==='complete'&&!!document.querySelector('.plan')"); i++) await pause(50);
  // Points donnés en pixels d'écran ; un seul point = appui.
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
    const p = await o.eval('(()=>{const s=' + JSON.stringify(selecteur) + ',t=' + JSON.stringify(texte || '') + ";const e=[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length&&(!t||e.textContent===t))[0];if(!e)return null;let r=e.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0){e.scrollIntoView({block:'center'});r=e.getBoundingClientRect();}const x=r.left+r.width/2,y=r.top+r.height/2,v=document.elementFromPoint(x,y);return e===v||e.contains(v)?[x,y]:null;})()");
    assert(p, 'élément absent ou caché : ' + selecteur + ' ' + (texte || ''));
    await o.geste([p]);
  };
  // Repère de la feuille.
  o.repere = async () => {
    await o.eval("(()=>{const r=document.querySelector('.plan-feuille').getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)scrollTo(0,0);})()");
    const m = await o.eval("(()=>{const m=document.querySelector('.plan-feuille').getScreenCTM();return [m.a,m.e,m.f];})()");
    return p => [m[1] + m[0] * p[0], m[2] + m[0] * p[1]];
  };
  // Doigt qui tremble : la trajectoire oscille de 3 unités.
  o.glisser = async (a, b, avantFin) => {
    const e = await o.repere(), points = [];
    for (let i = 0; i <= 14; i++) { const t = i / 14, s = i && i < 14 ? 3 * Math.sin(i * 2.1) : 0; points.push(e([a[0] + t * (b[0] - a[0]) + s, a[1] + t * (b[1] - a[1]) - s])); }
    await o.geste(points, avantFin);
  };
  o.toucher = async p => { const e = await o.repere(); await o.geste([e(p)]); };
  o.etat = () => o.eval('plan.lire()');
  o.inst = async n => (await o.etat()).instruments[n];
  o.outil = async n => { if (!await o.eval("document.querySelector('[data-outil=" + n + "]').classList.contains('actif')")) await o.appuyer('[data-outil=' + n + ']'); };
  o.poignee = (n, action, i) => o.eval("(()=>{const l=[...document.querySelectorAll('.calque-instruments ." + n + " .poignee[data-prise=" + action + "]')].map(p=>{const m=p.getScreenCTM(),s=document.querySelector('.plan-feuille').getScreenCTM();return [(m.e-s.e)/s.a,(m.f-s.f)/s.a];}).filter(p=>p[0]>5&&p[0]<715&&p[1]>5&&p[1]<415);return l[" + (i || 0) + ']||null;})()');
  // Amène l'origine d'un instrument sur un point : prise loin des poignées, arrivée à 5 unités près.
  o.amener = async (n, but, ecart, avantFin) => {
    const e = await o.inst(n), l = { regle: [235, 35], equerre: [70, -15], rapporteur: [0, -40], requerre: [-60, 38], compas: null }[n];
    let prise;
    if (n === 'compas') {
      const h = Math.sqrt(170 * 170 - e.ecart * e.ecart / 4), libres = [1, -1].map(s => geo.versPlan(e, [e.ecart / 5, -s * h * 0.4]));
      const surCompas = await o.repere();
      for (const p of libres) { const q = surCompas(p); if (await o.eval('(()=>{const v=document.elementFromPoint(' + q + ");return !!v&&v.classList.contains('touche-compas')||!!v&&v.classList.contains('branches');})()")) prise = p; }
    } else prise = geo.versPlan(e, l);
    if (!prise) await o.photo('echec');
    assert(prise, 'prise introuvable : ' + JSON.stringify(e));
    const f = ecart || [4, -3];
    await o.glisser(prise, [prise[0] + but[0] + f[0] - e.x, prise[1] + but[1] + f[1] - e.y], avantFin);
  };
  // Tourne un instrument avec sa poignée jusqu'à la rotation voulue, à 1,5° près.
  o.tourner = async (n, rotation) => {
    const e = await o.inst(n), p = await o.poignee(n, 'tourner'), c0 = [e.x, e.y], r = geo.distance(c0, p), a = geo.cap(c0, p), d = geo.ecartAngle(e.rotation, rotation) + 1.4;
    const ecran = await o.repere(), arc = [];
    for (let i = 0; i <= 24; i++) arc.push(ecran(geo.polaire(c0, r, a + d * i / 24)));
    await o.geste(arc);
  };
  o.ecarter = async (but, avantFin) => { // la mine va au but
    const m = geo.mine(await o.inst('compas')), p = await o.poignee('compas', 'ecarter');
    await o.glisser(p, [p[0] + but[0] - m[0] + 3, p[1] + but[1] - m[1] - 3], avantFin);
  };
  o.tracerArc = async (degres, avantFin) => {
    const e = await o.inst('compas'), p = await o.poignee('compas', 'tracer'), c0 = [e.x, e.y], r = geo.distance(c0, p), a = geo.cap(c0, p);
    const ecran = await o.repere(), arc = [];
    for (let i = 0; i <= 24; i++) arc.push(ecran(geo.polaire(c0, r + 5 * Math.sin(i), a + degres * i / 24)));
    await o.geste(arc, avantFin);
  };
  o.photo = async nom => {
    const { data } = await c('Page.captureScreenshot', { format: 'png' });
    writeFileSync(path.join(captures, nom + '-' + o.nom + '.png'), Buffer.from(data, 'base64'));
  };
  o.touche = async (key, shift) => o.eval("document.querySelector('.plan-feuille').dispatchEvent(new KeyboardEvent('keydown',{key:" + JSON.stringify(key) + ',shiftKey:' + !!shift + ',bubbles:true,cancelable:true}))');
  o.message = () => o.eval("document.querySelector('.message').textContent.replace(/\\s/g,' ')");
  o.valider = async attendu => {
    await o.appuyer('.actions button', 'Valider');
    const m = await o.message();
    if (!m.startsWith(attendu)) { await o.photo('echec'); throw new Error(o.nom + ' : « ' + m + ' » au lieu de « ' + attendu + ' » ' + JSON.stringify(await o.etat())); }
  };
  o.miseEnPage = async ou => {
    const r = await o.eval("(()=>({large:document.documentElement.scrollWidth-innerWidth,haut:document.documentElement.scrollHeight-innerHeight,petites:[...document.querySelectorAll('button,a,.calque-instruments .prise')].filter(e=>e.getClientRects().length).map(e=>[e.textContent||'prise',e.getBoundingClientRect()]).filter(a=>a[1].width<43.5||a[1].height<43.5).map(a=>a[0])}))()");
    assert(r.large <= 0, ou + ' : débordement horizontal');
    assert.deepStrictEqual(r.petites, [], ou + ' : cibles trop petites');
    return r.haut;
  };
  o.fermer = async () => {
    assert.deepStrictEqual(o.erreurs, []);
    const utiles = o.requetes.filter(u => !u.endsWith('/favicon.ico'));
    assert(utiles.every(u => u.startsWith(BASE)), 'requête extérieure');
    assert.strictEqual(new Set(utiles).size, utiles.length, 'requête en double');
    assert.strictEqual(await o.eval('localStorage.length+sessionStorage.length+document.cookie.length'), 0);
    await cdp('Target.closeTarget', { targetId });
  };
  return o;
}

const finCorrection = async o => {
  for (let i = 0; i < 200 && await o.eval("document.querySelector('.plan').getAttribute('data-correction')") !== 'finie'; i++) await pause(100);
  assert.strictEqual(await o.eval("document.querySelector('.plan').getAttribute('data-correction')"), 'finie');
};

// Places des noms (points et droites) sur la feuille.
const nomsPlaces = o => o.eval("[...document.querySelectorAll('.calque-donnees .lettre,.calque-traces .lettre,.calque-correction .lettre,.calque-noms .lettre')].map(t=>[t.textContent,t.getAttribute('x'),t.getAttribute('y'),t.getAttribute('class')].join()).sort()");
// Instruments et crayon vus à l'écran.
const vus = o => o.eval("[...document.querySelectorAll('.calque-instruments .instrument,[data-crayon]')].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible').length");

/* ---------- Perpendiculaire à l'équerre ---------- */
async function perpendiculaire(format, tactile) {
  const o = await ouvrir(PAGE + '?s=perpendiculaire', format, tactile);
  const A = [330, 130], da = [120, 330], db = [620, 250], cap = geo.cap(da, db), pied = geo.projete(A, da, db);
  await o.miseEnPage('perpendiculaire');
  // Une droite à main levée, penchée de 6° : refusée.
  await o.outil('crayon');
  await o.glisser(A, geo.polaire(A, 180, cap + 96));
  await o.valider('Il faut utiliser l’équerre');
  await o.appuyer('[data-outil=annuler]');
  assert.strictEqual((await o.etat()).objets.length, 0);
  // Équerre posée loin puis tournée à la poignée.
  await o.outil('equerre');
  await o.amener('equerre', [pied[0] + 80, pied[1] + 40]);
  await o.tourner('equerre', cap);
  await o.amener('equerre', pied);
  let e = await o.inst('equerre');
  assert(geo.distance([e.x, e.y], pied) < 0.01 && Math.abs(geo.ecartAngle(e.rotation, cap)) < 0.01, 'équerre mal aimantée ' + JSON.stringify(e));
  await o.outil('crayon');
  await o.miseEnPage('crayon');
  // Tracé le long du bord : le doigt dévie de plusieurs unités.
  const haut = geo.polaire(pied, 60, cap - 90), bas = geo.polaire(pied, 12, cap - 90);
  await o.glisser([bas[0] + 5, bas[1] + 2], [A[0] + 7, A[1] - 4], () => o.photo('perpendiculaire-1-trace'));
  const objets = (await o.etat()).objets;
  assert.strictEqual(objets.length, 1);
  assert.strictEqual(objets[0].bord, 'equerre', 'le crayon suit l’équerre');
  await o.valider('Bravo');
  await o.photo('perpendiculaire-2-juste');
  // Droite penchée de 4°, tracée équerre visible mais sans la suivre : refusée.
  await o.appuyer('[data-outil=annuler]');
  await o.outil('gomme');
  await o.outil('equerre');
  await o.amener('equerre', [90, 380]);
  await o.outil('crayon');
  await o.glisser(A, geo.polaire(A, 200, cap + 86));
  await o.valider('La droite n’est pas perpendiculaire');
  // Gomme : appui sur le trait.
  await o.outil('gomme');
  const t = (await o.etat()).objets[0];
  await o.toucher(geo.milieu(t.a, t.b));
  assert.strictEqual((await o.etat()).objets.length, 0, 'gomme');
  await o.appuyer('#corriger');
  await finCorrection(o);
  assert.strictEqual(await vus(o), 0, 'instruments rangés à la fin');
  assert((await o.etat()).instruments.equerre.visible, 'lire() garde les poses de la fin');
  await o.photo('perpendiculaire-3-correction');
  await o.fermer();
  assert(haut);
  console.log('OK perpendiculaire', o.nom);
}

/* ---------- Mesure avec une règle cassée ---------- */
async function casse(format, tactile) {
  const o = await ouvrir(PAGE + '?s=casse', format, tactile), A = [180, 150];
  await o.valider('Il faut utiliser la règle');
  await o.outil('regle');
  await o.miseEnPage('règle cassée');
  const nombres = () => o.eval("[...document.querySelectorAll('.calque-instruments .regle .chiffre')].map(t=>t.textContent).join(' ')");
  assert.strictEqual(await nombres(), '4 5 6 7 8 9 10 11 12 13 14 cm');
  await o.valider('La règle n’est pas le long');
  for (const i of [0, 1]) { // les deux poignées sont sur la règle, même courte
    const e = await o.inst('regle'), p = geo.versInstrument(e, await o.poignee('regle', 'tourner', i));
    assert(p[0] > 0 && p[0] < 300, 'poignée hors de la règle ' + p);
  }
  await o.amener('regle', A);
  await o.tourner('regle', 12);
  const e = await o.inst('regle');
  assert(geo.distance([e.x, e.y], A) < 0.01 && Math.abs(geo.ecartAngle(e.rotation, 12)) < 0.01, 'règle mal aimantée ' + JSON.stringify(e));
  await o.valider('Bravo');
  await o.photo('casse-1-juste');
  await o.appuyer('#corriger');
  await finCorrection(o);
  assert.strictEqual(await nombres(), '4 5 6 7 8 9 10 11 12 13 14 cm');
  assert.strictEqual(await vus(o), 1, 'mesure : la règle reste affichée');
  await o.photo('casse-2-correction');
  await o.fermer();
  console.log('OK règle cassée', o.nom);
}

/* ---------- Triangle de trois longueurs données ---------- */
async function triangle(format, tactile) {
  const o = await ouvrir(PAGE + '?s=triangle', format, tactile), A = [250, 330], B = [400, 330];
  await o.outil('regle');
  await o.amener('regle', [60, 45]);
  await o.outil('compas');
  for (const [centre, cm, tour] of [[A, 4, -110], [B, 6, -170]]) {
    const r = await o.inst('regle');
    await o.outil('compas');
    await o.amener('compas', [r.x, r.y]);
    let e = await o.inst('compas');
    assert(geo.distance([e.x, e.y], [r.x, r.y]) < 0.01, 'pointe sur le zéro');
    await o.ecarter([r.x + cm * 30, r.y], cm === 4 ? () => o.photo('triangle-1-ecartement') : null);
    e = await o.inst('compas');
    assert(Math.abs(e.ecart - cm * 30) < 3.1, 'écartement ' + e.ecart);
    // Au millimètre près avec les boutons.
    for (let i = 0; i < 4 && Math.abs(e.ecart - cm * 30) > 0.6; i++) { await o.appuyer('.plan-reglages button', e.ecart > cm * 30 ? 'Fermer' : 'Ouvrir'); e = await o.inst('compas'); }
    await o.amener('compas', centre);
    e = await o.inst('compas');
    assert(geo.distance([e.x, e.y], centre) < 0.01, 'pointe sur le sommet');
    await o.tracerArc(tour, cm === 6 ? () => o.photo('triangle-2-arc') : null);
  }
  const arcs = (await o.etat()).objets;
  assert.strictEqual(arcs.length, 2);
  assert(geo.estArc(arcs[0], A, 120) && geo.estArc(arcs[1], B, 180), JSON.stringify(arcs));
  const C = geo.intersections(arcs[0], arcs[1])[0];
  assert(C, 'les arcs se coupent');
  await o.appuyer('[data-outil=compas]'); // rangé
  await o.outil('crayon');
  // Un point posé à côté, à 6 mm : refusé.
  await o.toucher([C[0] - 18, C[1] + 14]);
  await o.valider('La longueur');
  await o.appuyer('[data-outil=annuler]');
  await o.glisser([C[0] + 25, C[1] + 25], [C[0] + 5, C[1] - 4], () => o.photo('triangle-3-loupe'));
  await o.valider('Bravo');
  await o.appuyer('.plan-reglages button', 'Segment');
  await o.glisser([A[0] + 3, A[1] - 4], [C[0] - 5, C[1] + 2]);
  await o.toucher([B[0] + 4, B[1] + 3]); // départ puis arrivée, en deux appuis
  await o.toucher([C[0] + 4, C[1] + 5]);
  const s = (await o.etat()).objets.filter(x => x.type === 'segment');
  await o.photo('triangle-4-juste');
  assert(s.length === 2 && geo.estSegment(s[0], A, C) && geo.estSegment(s[1], B, C), 'côtés du triangle ' + JSON.stringify([s, C]));
  await o.appuyer('#corriger');
  await finCorrection(o);
  assert.strictEqual(await vus(o), 0, 'construction : instruments rangés à la fin');
  await o.photo('triangle-5-correction');
  const places = await nomsPlaces(o);
  assert(places.length >= 3, 'noms affichés à la fin de la correction');
  await o.appuyer('.plan-reglages button', 'Revoir la correction');
  assert.strictEqual(await o.eval("document.querySelector('.plan').getAttribute('data-correction')"), 'encours');
  assert(await vus(o) > 0, 'instruments de retour pour revoir la correction');
  await finCorrection(o);
  assert.strictEqual(await vus(o), 0, 'rangés après avoir revu la correction');
  await o.appuyer('.plan-reglages button', 'Revoir la correction');
  await o.appuyer('.plan-reglages button', 'Aller à la fin');
  await finCorrection(o);
  assert.strictEqual(await vus(o), 0, 'rangés par « Aller à la fin »');
  assert.deepStrictEqual(await nomsPlaces(o), places, 'mêmes places pour les noms quand on revoit la correction');
  await o.fermer();
  console.log('OK triangle', o.nom);
}

/* ---------- Médiatrice au compas ---------- */
async function mediatrice(format, tactile) {
  const o = await ouvrir(PAGE + '?s=mediatrice', format, tactile), A = [270, 235], B = [430, 200], cap = geo.cap(A, B);
  await o.outil('compas');
  await o.amener('compas', A);
  await o.ecarter(geo.polaire(A, 110, cap - 65));
  const ecart = (await o.inst('compas')).ecart;
  assert(ecart > 95 && ecart < 125, 'écartement ' + ecart);
  await o.tracerArc(130);
  await o.amener('compas', B);
  assert.strictEqual((await o.inst('compas')).ecart, ecart, 'l’écartement est conservé');
  for (let i = 0; i < 5; i++) await o.appuyer('.plan-reglages button', '↻ 10°'); // sans tracer, sans toucher à l'écartement
  assert.strictEqual((await o.etat()).objets.length, 1);
  await o.tracerArc(130, () => o.photo('mediatrice-1-arcs'));
  const arcs = (await o.etat()).objets, I = geo.intersections(arcs[0], arcs[1]);
  assert.strictEqual(I.length, 2, JSON.stringify(arcs));
  await o.appuyer('[data-outil=compas]');
  await o.outil('crayon');
  // Droite qui passe par le milieu mais penchée : refusée (l'original l'acceptait).
  const M = geo.milieu(A, B);
  await o.glisser(geo.polaire(M, 60, cap + 78), geo.polaire(M, -60, cap + 78));
  await o.valider('Ce n’est pas la médiatrice');
  await o.appuyer('[data-outil=annuler]');
  await o.glisser([I[0][0] + 5, I[0][1] + 4], [I[1][0] - 4, I[1][1] + 5]);
  await o.valider('Bravo');
  await o.photo('mediatrice-2-juste');
  await o.fermer();
  console.log('OK médiatrice', o.nom);
}

/* ---------- Les six exercices de prise en main ---------- */
async function exercice(id, format, tactile, graine) {
  const exo = exos[id], n = ['crayon', 'regle', 'equerre', 'rapporteur', 'requerre', 'compas'][id.slice(-1) - 1], alea = MEP.creerAlea(graine);
  const o = await ouvrir('exercice.html?id=' + id + '&graine=' + graine, format, tactile);
  await o.miseEnPage(id);
  const suite = async () => { assert(/^(Bravo|Bien)/.test(await o.message()), id + ' : ' + await o.message()); await o.appuyer('.actions button', (await o.eval("document.querySelector('.numero').textContent")).startsWith('Question 5') ? 'Voir mon score' : 'Suite'); };
  exo.tirer(1, alea);
  await o.valider('Il faut donner une réponse');
  await o.outil(n);
  await o.valider('Bravo'); await suite();
  exo.tirer(2, alea);
  await o.appuyer('[data-outil=' + n + ']');
  await o.valider('Bravo'); await suite();
  for (const k of [3, 4]) {
    const q = exo.tirer(k, alea), but = q.pose ? [q.pose.x, q.pose.y] : q.A;
    await o.outil(n);
    if (k === 4 || n === 'crayon') await o.photo(id + '-0-depart' + k);
    if (n === 'crayon') {
      const e = await o.inst('crayon');
      if (k === 3) await o.valider('Ce n’est pas au bon endroit');
      const s = await o.eval("(()=>{const m=document.querySelector('.crayon').getAttribute('transform').match(/scale\\(([-\\d]+) ([-\\d]+)/);return [+m[1],+m[2]];})()");
      const prise = [e.x + 50 * s[0], e.y - 50 * s[1]];
      await o.glisser(prise, [prise[0] + but[0] - e.x + 4, prise[1] + but[1] - e.y - 5]);
    } else {
      await o.amener(n, but, null, k === 3 ? () => o.photo(id + '-1-empreinte') : null);
      if (k === 4) {
        await o.valider('L’endroit est bon');
        if (n === 'compas') { await o.appuyer('.plan-reglages button', '↻ 10°'); const e = await o.inst(n); for (let i = Math.round(geo.ecartAngle(e.rotation, q.pose.rotation)); i > 0; i--) await o.appuyer('.plan-reglages button', '↻ 1°'); }
        else await o.tourner(n, q.pose.rotation);
      }
      await o.miseEnPage(id + ' instrument');
    }
    await o.valider(k === 3 && n !== 'crayon' ? 'Bravo' : 'B'); await suite();
  }
  const q = exo.tirer(5, alea);
  await o.outil(n);
  if (n === 'crayon') await o.glisser([q.A[0] + 4, q.A[1] + 4], [q.B[0] - 5, q.B[1] + 3]);
  if (n === 'regle') { await o.amener(n, q.A); await o.tourner(n, geo.cap(q.A, q.B)); }
  if (n === 'equerre') { await o.amener(n, q.S); await o.tourner(n, q.cap); }
  if (n === 'rapporteur') { await o.amener(n, q.S); await o.tourner(n, q.cap); }
  if (n === 'requerre') {
    const avant = await o.inst(n), a = geo.versPlan(avant, [avant.glisse + 25, -40]);
    await o.glisser(a, geo.versPlan(avant, [-q.rayon + 25 + 2, -40]));
    const apres = await o.inst(n);
    assert(apres.x === avant.x && apres.y === avant.y && apres.rotation === avant.rotation, 'la règle ne bouge pas');
  }
  if (n === 'compas') {
    await o.amener(n, q.O);
    await o.ecarter(geo.polaire(q.O, 90, -90)); // d'abord dans une autre direction
    await o.ecarter(q.A);
    await o.tracerArc(-50); 
  }
  await o.valider('Bravo');
  await o.photo(id + '-2-juste');
  await suite();
  const fin = await o.eval("document.querySelector('.consigne').textContent.replace(/\\s/g,' ')");
  assert(fin.includes('Score : 5 sur 5'), fin);
  await o.fermer();
  console.log('OK', id, o.nom);
}

// Trois erreurs de suite : la correction animée se joue, puis on peut continuer.
async function corrections() {
  for (const id of Object.keys(exos)) {
    const o = await ouvrir('exercice.html?id=' + id + '&graine=4', [1280, 800, 1.5], true), n = await o.eval("document.querySelector('[data-outil]').dataset.outil");
    for (let k = 1; k <= 5; k++) {
      if (k !== 2) await o.outil(n);
      if (k === 1) await o.appuyer('[data-outil=' + n + ']');
      if (k === 2) { await o.appuyer('[data-outil=' + n + ']'); await o.appuyer('[data-outil=' + n + ']'); }
      for (let i = 0; i < 3; i++) await o.appuyer('.actions button', 'Valider');
      assert((await o.message()).includes('Regarde bien la correction'), id + ' ' + k + ' : ' + await o.message());
      await finCorrection(o);
      if (k === 5) await o.photo(id + '-3-correction');
      await o.appuyer('.actions button', k === 5 ? 'Voir mon score' : 'Suite');
    }
    await o.fermer();
  }
  console.log('OK corrections des six exercices');
}

/* ---------- Tous les instruments ensemble, clavier, loupe, geste interrompu ---------- */
async function libre(format, tactile) {
  const o = await ouvrir(PAGE, format, tactile);
  for (const n of ['regle', 'equerre', 'rapporteur', 'requerre', 'compas']) { await o.outil(n); await o.miseEnPage('libre ' + n); await o.photo('libre-' + n); await o.appuyer('[data-outil=' + n + ']'); }
  // Clavier seul : un segment de 6 cm.
  await o.outil('crayon');
  await o.appuyer('.plan-reglages button', 'Segment');
  const d = await o.inst('crayon');
  for (let i = 0; i < 6; i++) await o.touche('ArrowUp', true);
  await o.touche(' ');
  for (let i = 0; i < 18; i++) await o.touche('ArrowRight', true);
  await o.touche(' ');
  let s = (await o.etat()).objets;
  assert(s.length === 1 && geo.longueurJuste(s[0].a, s[0].b, 180, 0.01) && geo.distance(s[0].a, [d.x, d.y - 60]) < 0.01, JSON.stringify(s));
  await o.outil('compas');
  for (let i = 0; i < 3; i++) await o.touche('ArrowRight', true);
  await o.touche('o', true);
  await o.touche(' ');
  for (let i = 0; i < 9; i++) await o.touche('PageDown');
  s = (await o.etat()).objets;
  assert(s.length === 2 && s[1].balayage === 90 && s[1].rayon === 70, 'arc au clavier : ' + JSON.stringify(s[1]));
  // Trait libre, puis point au degré près sur le rapporteur.
  await o.outil('crayon');
  await o.appuyer('.plan-reglages button', 'Trait libre');
  await o.glisser([100, 60], [300, 90]);
  assert.strictEqual((await o.etat()).objets[2].type, 'libre');
  await o.outil('rapporteur');
  await o.outil('crayon');
  await o.appuyer('.plan-reglages button', 'Point');
  const r = await o.inst('rapporteur'), v = geo.polaire([r.x, r.y], 203, -50.3);
  await o.glisser([v[0] - 40, v[1] - 20], v);
  const P = (await o.etat()).objets[3];
  assert(geo.distance(P.p, geo.polaire([r.x, r.y], 200, -50)) < 0.01 && P.nom === 'A', 'point à 50° : ' + JSON.stringify(P));
  if (tactile) { // geste interrompu par le système : rien n'est tracé
    const e = await o.repere(), n = (await o.etat()).objets.length;
    await o.eval("(()=>{const s=document.querySelector('.plan-feuille'),p=" + JSON.stringify(e([500, 90])) + ";const f=(t,x)=>s.dispatchEvent(new PointerEvent(t,{pointerId:9,pointerType:'touch',clientX:p[0]+x,clientY:p[1],bubbles:true,cancelable:true}));s.setPointerCapture=()=>{};f('pointerdown',0);f('pointermove',40);f('pointercancel',40);delete s.setPointerCapture;})()");
    assert.strictEqual((await o.etat()).objets.length, n);
  }
  await o.appuyer('[data-outil=loupe]');
  await o.photo('libre-ensemble');
  await o.outil('gomme');
  await o.appuyer('.plan-reglages button', 'Tout effacer');
  assert.strictEqual((await o.etat()).objets.length, 0);
  await o.appuyer('[data-outil=annuler]');
  assert.strictEqual((await o.etat()).objets.length, 4);
  await o.fermer();
  console.log('OK feuille libre', o.nom);
}

// Tablette en paysage avec les barres du navigateur : la feuille et ses boutons tiennent sans défiler.
async function fenetreBasse() {
  const o = await ouvrir('exercice.html?id=6G0s1ex6&graine=1', [1280, 650, 1.5], true);
  await o.outil('compas');
  assert(await o.miseEnPage('fenêtre basse') <= 0, 'défilement en fenêtre basse');
  await o.photo('fenetre-basse');
  await o.fermer();
  // Mouvement réduit demandé par l'appareil : la correction s'affiche d'un coup, avec tous ses textes.
  const c = await ouvrir(PAGE + '?s=triangle', [1280, 800, 1.5], true, true);
  await c.appuyer('#corriger');
  await pause(100);
  assert.strictEqual(await c.eval("document.querySelector('.plan').getAttribute('data-correction')"), 'finie');
  assert((await c.eval("document.querySelector('.plan-conseil').textContent")).includes('intersection'));
  await c.fermer();
  console.log('OK fenêtre basse et mouvement réduit');
}

let code = 0;
try {
  await pause(700);
  const seul = process.argv[2];
  for (const format of [[1280, 800, 1.5], [800, 1280, 1.5]]) {
    for (const tactile of [true, false]) {
      if (!seul || seul === 'libre') await libre(format, tactile);
      if (!seul || seul === 'constructions') { await perpendiculaire(format, tactile); await casse(format, tactile); await triangle(format, tactile); await mediatrice(format, tactile); }
      if (!seul || seul === 'exercices') for (const id of Object.keys(exos)) await exercice(id, format, tactile, tactile ? 1 : 2);
    }
  }
  if (!seul || seul === 'corrections') { await fenetreBasse(); await corrections(); }
  console.log('Tout est passé.');
} catch (e) { console.error('ÉCHEC', e); code = 1; }
serveur.kill();
chrome.kill();
await pause(500);
rmSync(profil, { recursive: true, force: true });
process.exit(code);
