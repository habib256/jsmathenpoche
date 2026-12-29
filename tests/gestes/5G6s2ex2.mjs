/*
 * tests/gestes/5G6s2ex2.mjs — mesure avec la règle, puis désigne
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const choisir = (o, i) => o.appuyer('[data-champ=reponse] label', 'Solide ' + 'ABC'[i]);

export async function construire(o, exo, q) { // la règle est posée sur la base du solide
  await o.outil('regle');
  const r = exo.etapes(q)[0].instruments.regle;
  await o.amener('regle', [r.x, r.y]);
  await choisir(o, q.sortes.indexOf(-1));
}
export async function rater(o, exo, q) {
  await choisir(o, (q.sortes.indexOf(-1) + 1) % 3);
}
