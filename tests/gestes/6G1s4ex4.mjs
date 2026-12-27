/*
 * tests/gestes/6G1s4ex4.mjs — tracer un cercle au compas, au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const effacer = async o => { while ((await o.etat()).objets.length) await o.appuyer('[data-outil=annuler]'); };
const regler = async (o, exo, q, geo, R) => { // la mine à la distance R de la pointe, au doigt puis aux boutons
  await o.outil('compas');
  await o.amener('compas', q.points[0]);
  const e = await o.inst('compas');
  if (q.numero === 1) return o.ecarter(q.points[1]);
  await o.ecarter(geo.polaire([e.x, e.y], R, e.rotation));
};
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await regler(o, exo, q, geo, exo.rayon(q));
  await o.tracerArc(185);
  await o.tracerArc(185);
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  await o.outil('compas');
  await o.amener('compas', q.points[0]);
  const e = await o.inst('compas'), R = exo.rayon(q);
  await o.ecarter(geo.polaire([e.x, e.y], R > 60 ? R - 25 : R + 25, e.rotation));
  await o.tracerArc(90);
}
