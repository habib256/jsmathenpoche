/*
 * tests/gestes/6G3s5.mjs — triangles au compas, à la règle et à l’équerre
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points, droite, troisieme } from './6G3-outils.mjs';
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  if (!q.noms) { await troisieme(o, geo, q.A, q.B, q.C); return; }
  const [a, b, c] = q.noms.map(n => q.P[n]), regle = (s, p) => poser(o, geo, 'regle', { x: s[0], y: s[1], rotation: geo.cap(s, p) });
  if (!q.droit) { await regle(a, b); await points(o, a, b); await troisieme(o, geo, a, b, c); return; }
  await points(o, a);
  await poser(o, geo, 'equerre', exo.etapes(q)[1].instruments.equerre);
  await droite(o, geo, a, b);
  await ranger(o, 'equerre');
  for (const p of [b, c]) { await regle(a, p); await points(o, p); }
}
export async function rater(o, exo, q, { geo }) { // au jugé
  await effacer(o);
  if (!q.noms) { await points(o, geo.polaire(q.C, 28, -90)); return; }
  await points(o, ...q.noms.map((n, i) => i === 1 ? geo.polaire(q.P[n], 25, 0) : q.P[n]));
}
