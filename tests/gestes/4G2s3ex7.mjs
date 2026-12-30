/*
 * tests/gestes/4G2s3ex7.mjs — gestes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, points, tracerDroite, arcVers, parallele, milieu } from './4G2-outils.mjs';
export async function construire(o, exo, q, { geo, MEP }) {
  await effacer(o);
  const P = q.P;
  if (q.grille) return points(o, P.M);
  await toutRanger(o);
  const sur = i => [P.A[0] + (P.C[0] - P.A[0]) * i / q.d, P.A[1] + (P.C[1] - P.A[1]) * i / q.d];
  if (q.rang < 8) return milieu(o, geo, P.A, P.B, P.M); // autre méthode possible : la longueur AM calculée, puis mesurée à la règle graduée
  if (q.rang > 8) await tracerDroite(o, geo, P.A, P.C, 'demi-droite');
  for (let i = 0; i < q.d; i++) await arcVers(o, geo, sur(i), sur(i + 1));
  await ranger(o, 'compas');
  await tracerDroite(o, geo, P.C, P.B);
  await points(o, P.N); // l'équerre s'arrête contre un point marqué
  await parallele(o, geo, MEP, P.N, P.C, P.B);
  await points(o, P.M);
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  const s = q.k / q.d > 0.5 ? -1 : 1, W = q.V === 'A' ? 'B' : 'A';
  await points(o, geo.polaire(q.P.M, 15 * s, geo.cap(q.P[q.V], q.P[W])));
}
