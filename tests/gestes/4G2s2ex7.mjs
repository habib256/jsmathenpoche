/*
 * tests/gestes/4G2s2ex7.mjs — gestes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, points, milieu, tracerDroite, arcVers } from './4G2-outils.mjs';
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  const P = q.P;
  if (q.grille) return points(o, P.I);
  await toutRanger(o);
  await milieu(o, geo, P.A, P.B, P.I);
  await arcVers(o, geo, P.I, P.J);
  await arcVers(o, geo, P.B, P.J);
  await ranger(o, 'compas');
  await points(o, P.J);
  await tracerDroite(o, geo, P.A, P.J);
  await arcVers(o, geo, P.J, P.C);
  await ranger(o, 'compas');
  await points(o, P.C);
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  if (q.grille) return points(o, geo.polaire(q.P.I, 25, 30));
  await points(o, q.P.I, q.P.J, geo.polaire(q.P.C, 30, geo.cap(q.P.C, q.P.B)));
}
