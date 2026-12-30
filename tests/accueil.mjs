/*
 * tests/accueil.mjs — accueil, adresses refusées, et ouverture de chaque exercice réécrit
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/accueil.mjs [5eme | 6N1 | …] : l'accueil de tous les niveaux, et l'ouverture des exercices choisis (tous par défaut)
import { createRequire } from 'node:module';
import assert from 'node:assert';
import { ouvrir, arreter, miseEnPage, pause, effacerCaptures, BASE } from './chrome.mjs';
const { MEP, choisir, charger } = createRequire(import.meta.url)('./commun.js');
let code = 0;
const attendre = async (o, s) => { for (let i = 0; i < 100 && !await o.eval('!!document.querySelector(' + JSON.stringify(s) + ')'); i++) await pause(50); };
const accueil = async (adresse, format) => { const o = await ouvrir('index.html' + adresse, format, true); await attendre(o, '.liste details'); await pause(100); return o; };
const catalogues = o => o.requetes.filter(u => /catalogue-/.test(u)).map(u => u.split('catalogue-')[1]);
const actuel = o => o.eval("(document.querySelector('.niveaux [aria-current]')||{}).textContent||''");
try {
  const tous = choisir([]).filter(id => !/^demo/.test(id)), niveaux = ['6eme', '5eme', '4eme', '3eme', '2nde'].filter(n => tous.some(id => MEP.niveauDe(id) === n));
  const nom = n => n.replace('eme', 'e');
  effacerCaptures('accueil-');
  for (const f of [[1280, 800, 1.5], [800, 1280, 1.5]]) for (const n of niveaux) {
    const ou = 'accueil ' + n, o = await accueil('?niveau=' + n, f);
    const liens = await o.eval("[...document.querySelectorAll('li a')].map(a=>a.getAttribute('href').split('id=')[1])");
    assert.deepStrictEqual(liens.slice().sort(), tous.filter(id => MEP.niveauDe(id) === n).sort(), ou + ' : relancer outils/catalogue.py');
    assert.deepStrictEqual(catalogues(o), [n + '.js'], ou + ' : un seul catalogue doit être chargé');
    assert.strictEqual(await o.eval("document.querySelector('h1').textContent"), 'Mathenpoche ' + nom(n), ou);
    assert.deepStrictEqual(await o.eval("[...document.querySelectorAll('.niveaux a')].map(a=>a.textContent)"), niveaux.length > 1 ? niveaux.map(nom) : [], ou + ' : choix du niveau');
    assert.strictEqual(await actuel(o), niveaux.length > 1 ? nom(n) : '', ou);
    assert.deepStrictEqual(o.erreurs, [], ou);
    await miseEnPage(o, ou);
    await o.photo('accueil-' + n + '-' + f[0] + 'x' + f[1]);
    await o.fermer();
  }
  // Sans niveau, ou niveau inconnu : le choix du niveau, avec le nombre d'exercices, sans aucun catalogue.
  for (const f of [[1280, 800, 1.5], [800, 1280, 1.5], [360, 640, 2]]) for (const adresse of ['', '?niveau=1ere']) {
    const o = await ouvrir('index.html' + adresse, f, true), ou = 'choix du niveau ' + adresse + ' ' + f;
    await attendre(o, '.pied');
    assert.deepStrictEqual(await o.eval("[...document.querySelectorAll('.cartes-niveaux a')].map(a=>[a.getAttribute('href'),a.querySelector('.nom').textContent,a.querySelector('.nombre').textContent])"),
      niveaux.map(n => ['index.html?niveau=' + n, nom(n), tous.filter(id => MEP.niveauDe(id) === n).length + ' exercices']), ou);
    assert.deepStrictEqual(catalogues(o), [], ou);
    assert.strictEqual(await o.eval("!!document.querySelector('[role=alert]')"), adresse !== '', ou);
    assert.deepStrictEqual(o.erreurs, [], ou);
    await miseEnPage(o, ou);
    if (!adresse) await o.photo('accueil-choix-' + f[0] + 'x' + f[1]);
    await o.fermer();
  }
  // Retour d'un exercice : son niveau, et son chapitre ouvert.
  for (const [adresse, n, ouvert] of niveaux.map(n => { const id = tous.find(i => MEP.niveauDe(i) === n); return ['#' + id, n, id.split('s')[0]]; })) {
    const o = await accueil(adresse, [800, 1280, 1.5]);
    assert.deepStrictEqual(catalogues(o), [n + '.js'], 'adresse index.html' + adresse);
    assert.deepStrictEqual(await o.eval("[...document.querySelectorAll('details[open]')].map(d=>d.id)"), ouvert ? [ouvert] : [], 'chapitre ouvert, ' + adresse);
    await o.fermer();
  }
  if (niveaux.length > 1) { // choisir, puis changer de niveau au doigt
    const o = await ouvrir('index.html', [800, 1280, 1.5], true);
    await attendre(o, '.pied');
    await o.appuyer('.cartes-niveaux a .nom', nom(niveaux[0]));
    for (let i = 0; i < 60 && await o.eval('document.title') !== 'Mathenpoche ' + nom(niveaux[0]); i++) await pause(50);
    await attendre(o, '.liste details');
    await o.appuyer('.niveaux a', nom(niveaux[1]));
    for (let i = 0; i < 60 && await o.eval('document.title') !== 'Mathenpoche ' + nom(niveaux[1]); i++) await pause(50);
    assert.strictEqual(await o.eval('document.title'), 'Mathenpoche ' + nom(niveaux[1]));
    await o.fermer();
  }
  for (const [adresse, attendu] of [['', /ne désigne pas/], ['?id=../moteur', /ne désigne pas/], ['?id=6N1s1ex1.js', /ne désigne pas/], ['?id=7N1s1ex1', /ne désigne pas/], ['?id=6N9s9ex9', /pas encore réécrit/], ['?id=2N99s9ex9', /pas encore réécrit/]]) {
    const o = await ouvrir('exercice.html' + adresse, [800, 1280, 1.5], true);
    await attendre(o, '[role=alert]');
    assert(attendu.test(await o.eval('document.body.textContent')), 'adresse ' + adresse);
    await o.fermer();
  }
  const ids = process.argv.length > 2 ? choisir(process.argv.slice(2)) : tous;
  for (const id of ids) {
    const o = await ouvrir('exercice.html?id=' + id + '&graine=1', [1280, 800, 1.5], true);
    await attendre(o, '.panneau');
    await pause(150);
    assert.strictEqual(await o.eval("(document.querySelector('header h1')||{}).textContent"), MEP.typographie(charger(id).titre), id);
    assert.strictEqual(await o.eval("document.querySelector('header a').getAttribute('href')"), 'index.html#' + id, id);
    assert.deepStrictEqual(o.erreurs, [], id);
    assert.deepStrictEqual(o.requetes.filter(u => !u.startsWith(BASE) && !u.startsWith('data:')), [], id);
    await miseEnPage(o, id);
    await o.fermer();
  }
  console.log('Accueil : OK, ' + niveaux.map(nom).join(', ') + ' ; ' + ids.length + ' exercices ouverts');
} catch (e) { code = 1; console.error(e); }
await arreter();
process.exit(code);
