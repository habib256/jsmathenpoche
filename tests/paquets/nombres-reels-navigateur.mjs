/*
 * tests/paquets/nombres-reels-navigateur.mjs — exposant à boutons, au doigt et au clavier : node tests/paquets/nombres-reels-navigateur.mjs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { ouvrir, arreter, pause, miseEnPage } from '../chrome.mjs';
let code = 0;
try {
  for (const format of [[1280, 800, 1.5], [800, 1280, 1.5]]) {
    const o = await ouvrir('tests/demo.html?id=demo53&graine=5', format, true);
    for (let i = 0; i < 100 && !await o.eval("!!document.querySelector('.exposant-boutons .formule')"); i++) await pause(30);
    await pause(150);
    const plus = () => o.appuyer('.exposant-boutons .touche', 'exposant + 1, facteur ÷ 10'), moins = () => o.appuyer('.exposant-boutons .touche', 'exposant − 1, facteur × 10');
    const etat = () => o.eval("(e=>[e.querySelector('.formule').textContent.replace(/\\s/g,''),e.querySelectorAll('.touche')[0].disabled,e.querySelectorAll('.touche')[1].disabled])(document.querySelector('.exposant-boutons'))");
    const depart = await etat();
    await plus();
    assert((await etat())[0].endsWith('4,5×104'), JSON.stringify(await etat()));
    await o.photo('nombres-reels-exposant-' + format[0] + 'x' + format[1]);
    for (let i = 0; i < 3; i++) await plus();
    assert.deepStrictEqual((await etat()).slice(1), [false, true], 'borne haute'); // exposant 7
    assert((await etat())[0].endsWith('0,0045×107'), JSON.stringify(await etat()));
    for (let i = 0; i < 7; i++) await moins();
    assert.deepStrictEqual((await etat()).slice(1), [true, false], 'borne basse');
    assert((await etat())[0].endsWith('45000×100'), JSON.stringify(await etat()));
    await o.eval("document.querySelectorAll('.exposant-boutons .touche')[1].focus()");
    for (let i = 0; i < 3; i++) await o.touche(' ', 'Space');
    assert.deepStrictEqual(await etat(), depart, 'clavier, retour au départ');
    assert.strictEqual(await o.eval("document.querySelector('[data-champ=mantisse]').getAttribute('data-valeur')"), '', 'le champ n’a rien reçu');
    await miseEnPage(o, 'exposant à boutons');
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();
  }
  console.log('Exposant à boutons : OK');
} catch (e) { code = 1; console.error(e); }
await arreter();
process.exitCode = code;
