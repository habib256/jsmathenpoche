/*
 * tests/gestes/5G2s6ex4.mjs — gestes : centre d’un cercle ou d’un arc
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, points } from './6G3-outils.mjs';
import { centre } from './5G2s5.mjs';
export async function construire(o, exo, q, outils) {
  await effacer(o);
  await toutRanger(o);
  await points(o, ...q.pts);
  await centre(o, q, outils, [2, 0]);
  await points(o, q.o);
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  await points(o, geo.polaire(q.o, 30, geo.cap(q.o, [360, 210])));
}
