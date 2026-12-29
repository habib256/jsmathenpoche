/*
 * tests/paquets/equations-navigateur.mjs — clavier, copies, aimants, animation, petit écran : node tests/paquets/equations-navigateur.mjs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Captures : captures/equations-*.png
import assert from 'node:assert';
import { ouvrir, arreter, miseEnPage, pause, effacerCaptures, BASE } from '../chrome.mjs';
const commencer = async (n, f, attendu, graine) => {
  const o = await ouvrir('tests/demo.html?id=demo' + n + '&graine=' + (graine || 5), f, true);
  for (let i = 0; i < 200 && !await o.eval('!!document.querySelector(' + JSON.stringify(attendu) + ')'); i++) await pause(30);
  o.lire = c => o.eval('document.querySelector(\'[data-champ="' + c + '"]\').getAttribute("data-valeur")');
  o.lieu = (...a) => o.eval('document.querySelector(".surface").position(' + a.map(x => JSON.stringify(x)).join() + ')');
  o.tenir = (...a) => o.eval('document.querySelector(".surface").prise(' + a.map(x => JSON.stringify(x)).join() + ')');
  return o;
};
const finir = async o => { assert.deepStrictEqual(o.erreurs, []); assert.deepStrictEqual(o.requetes.filter(u => !u.startsWith(BASE) && !u.startsWith('data:')), []); await o.fermer(); };
effacerCaptures('equations-');
for (const f of [[1280, 800, 1.5], [800, 1280, 1.5]]) {
  const nom = f[0] + 'x' + f[1];
  // Axe : tout au clavier et aux boutons, une borne enlevée, « Aucune solution »
  let o = await commencer(133, f, '.eq-axe-saisie');
  await o.appuyer('.commandes .touche', 'Ajouter une borne');
  await o.appuyer('.commandes .touche', '►');
  await o.eval("document.querySelector('[data-borne]').focus()");
  await o.touche(' ');
  assert.strictEqual(await o.lire('axe'), '?', 'crochet sans partie coloriée');
  await o.eval("document.querySelector('[data-partie=\"1\"]').focus()");
  await o.touche(' ');
  assert.strictEqual(await o.lire('axe'), '[1;+∞[');
  await o.geste([await o.lieu(3)]);
  assert.strictEqual(await o.lire('axe'), '[1;+∞[', 'une borne au milieu d’une partie coloriée ne la coupe pas');
  await o.geste([await o.lieu(5)]); // déjà deux bornes : la plus proche se déplace
  await o.geste([await o.tenir('partie', 2)]);
  await o.geste([await o.tenir('borne', 1)]);
  await o.geste([await o.tenir('borne', 1)]);
  assert.strictEqual(await o.lire('axe'), '[1;5]');
  await o.geste([await o.lieu(5), await o.lieu(3), await o.lieu(2)]);
  assert.strictEqual(await o.lire('axe'), '[1;2]', 'borne tirée');
  await o.eval("document.querySelector('.eq-axe-saisie').classList.add('faute')"); // marque d'un essai manqué : elle part quand l'élève corrige
  await o.geste([await o.tenir('borne', 1)]);
  await o.geste([await o.tenir('borne', 1)]);
  assert(await o.eval("!document.querySelector('.eq-axe-saisie').classList.contains('faute')"), 'marque restée');
  await o.photo('equations-' + nom + '-axe');
  await o.appuyer('.commandes .touche', 'Enlever la borne');
  assert.strictEqual(await o.lire('axe'), '[1;+∞[');
  await o.appuyer('.commandes .touche', 'Aucune solution');
  assert.strictEqual(await o.lire('axe'), '∅');
  await finir(o);
  // Vecteurs : une copie posée en A, l'autre à son bout
  o = await commencer(137, f, '.surface');
  const q = await o.eval('partie.question');
  await o.appuyer('[aria-label="Ajouter une copie du vecteur u"]');
  const m = [2 + q.u[0] / 2, 5 + q.u[1] / 2];
  await o.geste([await o.lieu(...m), await o.lieu(4, 4), await o.lieu(8 + q.u[0] / 2, 5 + q.u[1] / 2)]);
  assert(await o.eval("document.querySelectorAll('.tr-copie').length===1"));
  assert.strictEqual(await o.lire('vecteur'), '', 'une copie n’est pas une réponse');
  await o.geste([await o.lieu(8, 5), await o.lieu(9, 3), await o.lieu(8 + q.u[0], 5 + q.u[1])]);
  assert.strictEqual(await o.lire('vecteur'), '8;5 ' + (8 + q.u[0]) + ';' + (5 + q.u[1]), 'flèche tracée sur la copie');
  await o.photo('equations-' + nom + '-copie');
  await finir(o);
  // Segments : bouts accrochés
  o = await commencer(138, f, '.surface');
  await miseEnPage(o, 'segments ' + nom);
  await o.geste([await o.tenir('b', 2), await o.lieu(300, 200), await o.lieu(330, 300)]);
  const [x, y] = await o.tenir('a', 1), b0 = await o.tenir('b', 0), b2 = await o.tenir('b', 2);
  await o.geste([b2, [b2[0] - 30, b2[1] - 30], [b2[0] + x - b0[0] + 6, b2[1] + y - b0[1] + 6]]);
  const c0 = await o.tenir('b', 0), autre = await o.tenir('b', 1);
  assert(Math.hypot(c0[0] - x, c0[1] - y) < 1.5 || Math.hypot(autre[0] - x, autre[1] - y) < 1.5, 'bout accroché : ' + [c0, autre, x, y]);
  await o.photo('equations-' + nom + '-segments');
  await finir(o);
  // Dessins seuls : deux parties coloriées, rotation fléchée, mouvement d'une figure
  o = await commencer(136, f, '.figure');
  await o.eval("(()=>{MEP.styler(['equations']);const z=document.querySelector('.figure');window.essai=null;MEP.vider(z);const r=MEP.svg('svg',{viewBox:'0 0 720 420'});z.append(r);MEP.dessinerRotation(r,[200,300],[320,300],120,'direct',{cotes:true});MEP.dessinerRotation(r,[520,120],[600,120],90,'indirect',{cotes:true});window.essai=MEP.animerTransformation(r,[['polygone',[[400,300],[460,380],[400,380]]]],['axiale',[480,250],[480,400]],{duree:300});window.essai.lancer(()=>{window.fini=true;});})()");
  for (let i = 0; i < 100 && !await o.eval('!!window.fini'); i++) await pause(30);
  const d = await o.eval("document.querySelector('.tr-calque path').getAttribute('d')");
  assert.strictEqual(d, 'M560.00 300.00L500.00 380.00L560.00 380.00Z', 'fin du pliage');
  await o.photo('equations-' + nom + '-dessins');
  await finir(o);
}
{ // la dernière ligne, écrite sans être ajoutée, reste affichée quand le temps est fini
  const o = await commencer(131, [800, 1280, 1.5], '.eq-pas');
  const s = await o.eval("MEP.solutionPas(partie.question.e).split(' ; ').pop().split(' ')");
  for (const [n, v] of [['pas-gauche', s[0]], ['pas-droite', s[2]]]) { await o.appuyer('[data-champ="' + n + '"]'); for (const c of v) await o.touche(c === '−' ? '-' : c); }
  for (let i = 0; i < 5 && await o.eval("document.querySelector('.eq-sens').textContent") !== s[1]; i++) await o.appuyer('.eq-sens');
  await o.appuyer('.actions button', 'Valider');
  assert.strictEqual(await o.eval("document.querySelectorAll('.eq-pas .eq-historique .eq-ligne').length"), 2, 'dernière ligne disparue');
  await o.photo('equations-ligne-gardee');
  await finir(o);
}
for (const n of [130, 133, 135, 137, 139]) { // téléphone : rien ne déborde en largeur
  const o = await commencer(n, [360, 640, 2], '.surface,.eq-pas,.eq-pesee');
  assert(await o.eval('document.documentElement.scrollWidth<=innerWidth'), 'demo' + n + ' déborde à 360 px');
  await o.photo('equations-360-demo' + n);
  await finir(o);
}
console.log('equations et transformations, navigateur : OK');
await arreter();
