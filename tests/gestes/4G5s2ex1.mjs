/*
 * tests/gestes/4G5s2ex1.mjs — prend une longueur au compas, puis répond
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const choisir = (o, oui) => o.appuyer('[data-champ=reponse] label', oui ? 'Oui' : 'Non');

export async function construire(o, exo, q) {
  await o.outil('compas');
  const c = exo.etapes(q)[0].instruments.compas;
  await o.amener('compas', [c.x, c.y]);
  await choisir(o, !q.dessin);
}
export async function rater(o, exo, q) {
  await choisir(o, q.dessin);
}
