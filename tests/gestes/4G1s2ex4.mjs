/*
 * tests/gestes/4G1s2ex4.mjs — triangle rectangle à la règle et au compas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points, ouvrir, arc } from './6G3-outils.mjs';
import { mediatrice, trait } from './4G1-outils.mjs';
const base = async (o, geo, a, b) => { await poser(o, geo, 'regle', { x: a[0], y: a[1], rotation: 0 }); await points(o, a, b); await trait(o, a, b); await ranger(o, 'regle'); };
export async function construire(o, exo, q, { geo }) {
  const P = exo.sommets(q);
  await effacer(o);
  await toutRanger(o);
  await base(o, geo, P.A, P.B);
  const r = await o.etat(), A = geo.pointNomme(r.objets, 'A').p, B = geo.pointNomme(r.objets, 'B').p, M = geo.milieu(A, B);
  await mediatrice(o, geo, A, B);
  await ouvrir(o, geo, M, A);
  await arc(o, geo, M, P.C);
  await ranger(o, 'compas');
  await points(o, P.C);
  const C = geo.pointNomme((await o.etat()).objets, 'C').p;
  await trait(o, A, C);
  await trait(o, B, C);
}
export async function rater(o, exo, q, { geo }) { // au jugé
  const P = exo.sommets(q), C = geo.polaire(P.C, 30, 90);
  await effacer(o);
  await toutRanger(o);
  await points(o, P.A, P.B, C);
  await trait(o, P.A, P.B);
  await trait(o, P.A, C);
  await trait(o, P.B, C);
}
