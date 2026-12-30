/*
 * tests/gestes/4G1s1ex4.mjs — cercle circonscrit au compas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger } from './6G3-outils.mjs';
import { mediatrice, cercle } from './4G1-outils.mjs';
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  const s = q.l.filter((n, i) => i !== q.droit).map(n => q.P[n]);
  await mediatrice(o, geo, s[0], s[1]);
  if (s.length > 2) await mediatrice(o, geo, s[0], s[2]);
  await cercle(o, geo, q.O, s[0]);
}
export async function rater(o, exo, q, { geo }) { // au jugé : un centre à côté
  await effacer(o);
  await toutRanger(o);
  const c = geo.polaire(q.O, 25, 60);
  await cercle(o, geo, c, geo.polaire(c, 100, 200));
}
