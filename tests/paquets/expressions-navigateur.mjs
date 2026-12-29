/*
 * tests/paquets/expressions-navigateur.mjs — saisie au clavier physique : node tests/paquets/expressions-navigateur.mjs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { ouvrir, arreter, pause } from '../chrome.mjs';
const lireCas = [
  ['demo41', '(X+3)*2-[4]', '(x+3)×2−[4]'], // majuscule, * et tiret du clavier
  ['demo43', '5:2/3', '5÷2÷3'],
  ['demo44', 'A=b/2-3', 'a=b/2−3'],
  ['demo45', '-3<x', '−3<x'],
  ['demo48', '(x+1)/2', '(x+1)/2']
];
let code = 0;
try {
  for (const [id, frappe, lu] of lireCas) {
    const o = await ouvrir('tests/demo.html?id=' + id + '&graine=1', [800, 1280, 1], false);
    await pause(400);
    await o.appuyer('[data-champ="reponse"]');
    for (const s of frappe) await o.touche(s);
    assert.strictEqual(await o.eval('document.querySelector("[data-champ]").getAttribute("data-valeur")'), lu, id);
    assert.deepStrictEqual(o.erreurs, [], id);
    await o.fermer();
    console.log(id + ' : ' + frappe + ' → ' + lu);
  }
  console.log('Clavier : OK');
} catch (e) { console.error(e); code = 1; }
await arreter();
process.exit(code);
