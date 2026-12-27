/*
 * tests/gestes/6G7s2ex2.mjs — mesure avec la règle, puis désigne
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const choisir = (o, i) => o.appuyer('[data-champ=reponse] label', 'Pavé ' + 'ABC'[i]);

export async function construire(o, exo, q) { // la règle est posée sur le bord de la face avant du pavé
  await o.outil('regle');
  await o.amener('regle', exo.place(q, q.types.indexOf(q.type)));
  await choisir(o, q.types.indexOf(q.type));
}
export async function rater(o, exo, q) {
  await choisir(o, q.types.findIndex(t => t !== q.type));
}
