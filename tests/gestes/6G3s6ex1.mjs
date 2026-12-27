/*
 * tests/gestes/6G3s6ex1.mjs — losange à la règle et au compas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points, ouvrir, arc } from './6G3-outils.mjs';
export { rater } from './6G3s5.mjs';
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  const { A, B, C, D } = q.P;
  await poser(o, geo, 'regle', { x: A[0], y: A[1], rotation: 0 });
  await points(o, A, B);
  await poser(o, geo, 'regle', { x: B[0], y: B[1], rotation: geo.cap(B, C) });
  await points(o, C);
  await ranger(o, 'regle');
  await ouvrir(o, geo, A, B);
  await arc(o, geo, A, D);
  await arc(o, geo, C, D);
  await ranger(o, 'compas');
  await points(o, D);
}
