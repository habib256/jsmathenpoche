/*
 * tests/accueil.mjs — accueil, adresses refusées, et ouverture de chaque exercice réécrit : node tests/accueil.mjs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { createRequire } from 'node:module';
import assert from 'node:assert';
import { ouvrir, arreter, miseEnPage, pause, BASE } from './chrome.mjs';
const { choisir, charger } = createRequire(import.meta.url)('./commun.js');
let code = 0;
try {
  const ids = choisir([]).filter(id => !/^demo/.test(id));
  for (const f of [[1280, 800, 1.5], [800, 1280, 1.5]]) {
    const o = await ouvrir('index.html', f, true);
    await pause(200);
    const liens = await o.eval("[...document.querySelectorAll('li a')].map(a=>a.getAttribute('href').split('id=')[1])");
    assert.deepStrictEqual(liens.slice().sort(), ids.slice().sort(), 'liens de l\'accueil : relancer outils/catalogue.py');
    await miseEnPage(o, 'accueil');
    await o.photo('accueil-' + f[0] + 'x' + f[1]);
    await o.fermer();
  }
  for (const [adresse, attendu] of [['', /ne désigne pas/], ['?id=../moteur', /ne désigne pas/], ['?id=6N1s1ex1.js', /ne désigne pas/], ['?id=6N9s9ex9', /pas encore réécrit/]]) {
    const o = await ouvrir('exercice.html' + adresse, [800, 1280, 1.5], true);
    await pause(250);
    assert(attendu.test(await o.eval('document.body.textContent')), 'adresse ' + adresse);
    await o.fermer();
  }
  for (const id of ids) {
    const o = await ouvrir('exercice.html?id=' + id + '&graine=1', [1280, 800, 1.5], true);
    for (let i = 0; i < 60 && !await o.eval("!!document.querySelector('.panneau')"); i++) await pause(50);
    await pause(150);
    assert.strictEqual(await o.eval("(document.querySelector('header h1')||{}).textContent"), charger(id).titre.replace(/ ([!?:;»])/g, String.fromCharCode(160) + '$1').replace(/« /g, '«' + String.fromCharCode(160)), id);
    assert.deepStrictEqual(o.erreurs, [], id);
    assert.deepStrictEqual(o.requetes.filter(u => !u.startsWith(BASE) && !u.startsWith('data:')), [], id);
    await miseEnPage(o, id);
    await o.fermer();
  }
  console.log('Accueil : OK, ' + ids.length + ' exercices ouverts');
} catch (e) { code = 1; console.error(e); }
await arreter();
process.exit(code);
