/*
 * tests/gestes/4G2s1ex2.mjs — gestes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, points, milieu, tracerDroite, arcVers } from './4G2-outils.mjs';
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  const P = q.P;
  if (q.rang === 1) return milieu(o, geo, P[q.cote[0]], P[q.cote[1]], P.M);
  if (q.rang === 2) { // médiatrice au compas ; le crayon s'accroche aux croisements
    const a = P[q.cote[0]], b = P[q.cote[1]], arcs = exo.etapes(q).slice(0, 2).map(e => e.objets).reduce((l, x) => l.concat(x), []), k = exo.etapes(q)[2].objets[0];
    for (const t of arcs) await arcVers(o, geo, t.centre, geo.polaire(t.centre, t.rayon, t.depart + t.balayage / 2));
    await ranger(o, 'compas');
    await tracerDroite(o, geo, k.a, k.b);
    return points(o, geo.milieu(a, b));
  }
  for (const [c, m] of q.rang === 5 ? [['B', 'M'], ['C', 'N']] : [[q.centre, 'M']]) {
    await tracerDroite(o, geo, P.A, P[c]);
    await arcVers(o, geo, P[c], P[m]);
    await ranger(o, 'compas');
  }
  await points(o, ...q.noms.map(n => P[n]));
}
export async function rater(o, exo, q, { geo }) {
  await effacer(o);
  await points(o, ...q.noms.map(n => geo.polaire(q.P[n], 22, geo.cap(q.P[n], [360, 210]) + 50)));
}
