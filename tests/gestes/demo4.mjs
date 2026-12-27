/*
 * tests/gestes/demo4.mjs — droite perpendiculaire à l'équerre, puis réponse écrite
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const effacer = async o => { while ((await o.etat()).objets.length) await o.appuyer('[data-outil=annuler]'); };

export async function construire(o, exo, q, { geo, ecrire }) {
  await effacer(o);
  await o.outil('equerre');
  await o.amener('equerre', [q.pied[0] + 60, q.pied[1] + 40]);
  await o.tourner('equerre', q.cap);
  await o.amener('equerre', q.pied);
  await o.outil('crayon');
  await o.glisser(geo.polaire(q.pied, 15, q.cap - 90), exo.A(q)); // le crayon suit l'équerre
  await ecrire(o, 'reponse', '90');
}
export async function rater(o, exo, q, { geo, ecrire }) { // à main levée, sans l'équerre
  await effacer(o);
  await o.outil('crayon');
  await o.glisser(exo.A(q), geo.polaire(exo.A(q), 100, q.cap + 90));
  await ecrire(o, 'reponse', '90');
}
