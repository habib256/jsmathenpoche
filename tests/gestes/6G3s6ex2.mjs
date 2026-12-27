/*
 * tests/gestes/6G3s6ex2.mjs — quatrième sommet, à l’équerre ou au compas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points, droite, ouvrir, arc } from './6G3-outils.mjs';
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  const [P, S, R, X] = q.nom.split('').map(n => q.P[n]);
  if (exo.id === '6G3s6ex2') {
    for (const [i, s] of [[0, P], [1, R]]) { await poser(o, geo, 'equerre', exo.etapes(q)[i].instruments.equerre); await droite(o, geo, s, X); }
    await ranger(o, 'equerre');
  } else {
    await ouvrir(o, geo, S, R);
    await arc(o, geo, P, X);
    await ouvrir(o, geo, S, P);
    await arc(o, geo, R, X);
    await ranger(o, 'compas');
  }
  await points(o, X);
}
export async function rater(o, exo, q, { geo }) { await effacer(o); await points(o, geo.polaire(q.P[q.nom[3]], 12, 120)); }
