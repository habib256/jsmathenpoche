/*
 * tests/gestes/4G1s5ex3.mjs — racines carrées à l’équerre et au compas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, ouvrir, arc } from './6G3-outils.mjs';
import { trait } from './4G1-outils.mjs';
const O = [430, 300], P1 = [520, 300];
export async function construire(o, exo, q, { geo }) {
  await effacer(o);
  await toutRanger(o);
  const e = exo.etapes(q), fin = e[e.length - 1].objets[0].b;
  if (q.n > 1) {
    const s = e[2].objets[0].a;
    await ouvrir(o, geo, P1, O);
    await arc(o, geo, s, fin);
    await ranger(o, 'compas');
    await poser(o, geo, 'equerre', e[0].instruments.equerre);
    await trait(o, s, fin);
    await ranger(o, 'equerre');
  }
  await trait(o, O, fin);
}
export async function rater(o) {
  await effacer(o);
  await toutRanger(o);
  await trait(o, [80, 380], [130, 380]);
}
