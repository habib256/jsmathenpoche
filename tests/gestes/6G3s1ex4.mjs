/*
 * tests/gestes/6G3s1ex4.mjs — toucher les sommets l’un après l’autre
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
export async function repondre(o, exo, q, reponse) {
  await o.appuyer('.figure button', 'Effacer');
  for (const l of reponse) await o.appuyer('[data-point="' + l + '"]');
}
