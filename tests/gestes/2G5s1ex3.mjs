/*
 * tests/gestes/2G5s1ex3.mjs — rapporteur, puis demi-droite
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser } from './6G3-outils.mjs';
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  await poser(o, geo, 'rapporteur', exo.pose(q));
  await o.outil('crayon');
  await o.glisser(q.O, geo.polaire(q.O, 110, exo.but(q)));
  await ranger(o, 'rapporteur');
}
export async function rater(o, exo, q, { geo }) { // au jugé
  await effacer(o);
  await toutRanger(o);
  await o.outil('crayon');
  await o.glisser(q.O, geo.polaire(q.O, 110, exo.but(q) + 12));
}
