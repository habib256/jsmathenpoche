/*
 * tests/gestes/6G1s4ex6.mjs — chercher un point du cercle au compas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
export async function construire(o, exo, q, { ecrire }) {
  await o.amener('compas', q.points[0]);
  await o.ecarter(q.points[1]);
  await ecrire(o, 'reponse', q.noms[2]);
}
export async function rater(o, exo, q, { ecrire }) { await ecrire(o, 'reponse', q.noms[4]); }
