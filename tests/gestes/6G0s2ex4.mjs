/*
 * tests/gestes/6G0s2ex4.mjs — calculatrice utilisée, puis fermée avant de valider
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

// Question 3 : le vrai calcul à la calculatrice, puis une validation refusée tant qu'elle est ouverte.
export async function controler(o, exo, q, nom) {
  const attendu = exo.solution(q).resultat;
  await o.appuyer('.barre-outils button', 'Calculatrice');
  for (const c of exo.calcul(q).replace(/\s/g, '')) await o.appuyer('.outil .touche', c);
  await o.appuyer('.outil .touche', '=');
  assert.strictEqual((await o.eval("document.querySelector('.resultat').textContent")).replace(/[^\d,]/g, ''), attendu.replace(/\s/g, ''));
  await o.appuyer('.reponse .pave .touche', 'Tout effacer');
  for (const c of attendu) await o.appuyer('.reponse .pave .touche', c === ' ' ? 'espace' : c);
  await o.appuyer('.actions button', 'Valider');
  assert((await o.message()).includes('Ferme la calculatrice'), nom + ' : ' + await o.message());
  await o.photo(nom + '-9-ouverte');
  await o.appuyer('.outil button', 'Fermer');
}
