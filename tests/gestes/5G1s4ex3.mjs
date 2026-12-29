/*
 * tests/gestes/5G1s4ex3.mjs — une droite en deux appuis, puis le point
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, points } from './6G3-outils.mjs';
export async function construire(o, exo, q) {
  await effacer(o);
  await toutRanger(o);
  await o.outil('crayon');
  await o.appuyer('[data-mode=droite]');
  await o.toucher(q.A);
  await o.toucher(q.O);
  await points(o, q.S);
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  await points(o, geo.polaire(q.S, 30, geo.cap(q.O, q.S)));
}
