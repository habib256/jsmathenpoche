/*
 * 2G3s1ex2.mjs — « Image d’un point » : gestes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, points, ouvrir, arc } from './6G3-outils.mjs';

export async function construire(o, exo, q, { geo }) {
  const [A, B, C, D] = q.P;
  await effacer(o);
  if (!q.grille) {
    await toutRanger(o);
    await ouvrir(o, geo, A, C);
    await arc(o, geo, B, D);
    await ouvrir(o, geo, A, B);
    await arc(o, geo, C, D);
    await toutRanger(o);
  }
  await points(o, D);
}
export async function rater(o, exo, q) {
  await effacer(o);
  if (!q.grille) await toutRanger(o);
  await points(o, [2 * q.P[2][0] - q.P[3][0], 2 * q.P[2][1] - q.P[3][1]]);
}
