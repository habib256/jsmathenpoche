/*
 * tests/gestes/4G1s2ex1.mjs — points à l’équerre, cercle, phrases
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, poser, points, ranger } from './6G3-outils.mjs';
import { cercle } from './4G1-outils.mjs';
const I = [360, 210], A = [210, 210];
const mots = async (o, l) => { for (const n of ['m1', 'm2']) await o.eval("(()=>{const e=document.querySelector('[data-champ=" + n + "]');e.value='" + l[n] + "';e.dispatchEvent(new Event('change',{bubbles:true}));})()"); };
export async function construire(o, exo, q, { geo }) {
  if (q.numero === 5) { await mots(o, { m1: 'rectangle', m2: 'rectangle' }); return; }
  await effacer(o);
  if (q.numero === 4) { await cercle(o, geo, I, A); return; }
  await toutRanger(o);
  await poser(o, geo, 'equerre', exo.etapes(q)[0].instruments.equerre);
  await points(o, q.points[q.numero - 1]);
  await ranger(o, 'equerre');
}
export async function rater(o, exo, q, { geo }) {
  if (q.numero === 5) { await mots(o, { m1: 'isocele', m2: 'rectangle' }); return; }
  await effacer(o);
  if (q.numero === 4) { await cercle(o, geo, I, geo.polaire(I, 110, 30)); return; }
  await toutRanger(o);
  await points(o, geo.polaire(I, 80, geo.cap(I, q.points[q.numero - 1])));
}
