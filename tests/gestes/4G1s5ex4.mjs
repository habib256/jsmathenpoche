/*
 * tests/gestes/4G1s5ex4.mjs — triangle et tableau réglés avec les boutons
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
const texte = (o, s) => o.eval("(document.querySelector('" + s + "')||{textContent:''}).textContent.replace(/\\s/g,' ')");
const plusieurs = async (o, debut, n) => { for (let i = 0; i < n; i++) await o.appuyer('.consigne button[aria-label^="' + debut + '"]'); };
let faits = 0;
export async function repondre(o, exo, q, reponse, outils) {
  if (q.t === 1 && !faits++) { // 6 et 10 au départ : on règle 5 et 12, l'hypoténuse mesure exactement 13
    await plusieurs(o, 'Diminuer la longueur ' + q.l[0] + q.l[1], 1);
    await plusieurs(o, 'Augmenter la longueur ' + q.l[0] + q.l[2], 2);
    assert((await texte(o, '.consigne')).includes(q.l[1] + q.l[2] + ' = 13 cm'), 'triangle 5, 12, 13');
    await plusieurs(o, 'Diminuer la longueur ' + q.l[0] + q.l[1], 7);
    assert((await texte(o, '.consigne')).includes(q.l[0] + q.l[1] + ' = 1 cm'), 'une longueur reste d’au moins 1 cm');
    await plusieurs(o, 'Augmenter la longueur ' + q.l[0] + q.l[1], 22);
    await plusieurs(o, 'Augmenter la longueur ' + q.l[0] + q.l[2], 30);
    assert((await texte(o, '.consigne')).includes(q.l[0] + q.l[2] + ' = 40 cm'), 'plus grande longueur');
    await o.photo('4G1s5ex4-triangle-regle');
  }
  const r = typeof reponse === 'string' ? { reponse } : reponse;
  for (const nom of Object.keys(r)) await outils.ecrire(o, nom, r[nom]);
}
export async function controler(o, exo, q, nom) { // question 3 : le tableau garde les essais, trois au plus, et l'essai en cours
  const lignes = () => o.eval("[...document.querySelectorAll('.consigne tr')].map(l=>[...l.querySelectorAll('td')].map(c=>Number(c.textContent)))");
  for (let i = 0; i < 5; i++) {
    await o.appuyer('.consigne button', 'Noter dans le tableau');
    await plusieurs(o, 'Augmenter m', 1);
    if (i % 2) await plusieurs(o, 'Augmenter n', 1);
  }
  const [m, n, a, b, c] = await lignes();
  assert.strictEqual(m.length, 4);
  m.forEach((x, i) => assert(x > n[i] && a[i] ** 2 === b[i] ** 2 + c[i] ** 2 && c[i] === 2 * x * n[i], 'colonne ' + i));
  await plusieurs(o, 'Augmenter n', 9);
  const fin = await lignes();
  assert(fin[0][3] > fin[1][3], 'm reste supérieur à n');
  await o.photo(nom + '-tableau');
}
