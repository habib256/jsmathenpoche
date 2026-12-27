/*
 * tests/gestes/6G6s5ex1.mjs — gestes : trois médiatrices au compas, puis sommets à déplacer
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { effacer, toutRanger } from './6G3-outils.mjs';
import { auCompas, mediatrice } from './6G6-outils.mjs';

const etat = async o => o.eval("(()=>{const r={};document.querySelectorAll('[data-mobile]').forEach(g=>{r[g.getAttribute('data-mobile')]=g.getAttribute('transform').match(/-?[\\d.]+/g).map(Number);});return r;})()");
export async function construire(o, exo, q, { geo, MEP }) {
  if (!q.mobile) {
    await effacer(o);
    await toutRanger(o);
    return auCompas(o, geo, q.a, q.b, MEP.g6.croiser(q, 80));
  }
  const but = exo.mobile(q).but;
  for (let tour = 0; tour < 4; tour++) for (const n of Object.keys(but)) {
    const p = (await etat(o))[n];
    if (geo.distance(p, but[n]) > .8) await o.glisser(p, but[n]);
  }
  const fin = await etat(o);
  for (const n of Object.keys(but)) assert(geo.distance(fin[n], but[n]) < 1.5, n + ' en ' + fin[n] + ' au lieu de ' + but[n]);
  await o.appuyer('.plan-reglages button', '→'); // les flèches : un pas et retour
  await o.appuyer('.plan-reglages button', '←');
}
export async function rater(o, exo, q, outils) {
  if (!q.mobile) return mediatrice.rater(o, exo, q, outils);
  const p = (await etat(o)).A;
  await o.glisser(p, [p[0] + (p[0] > 360 ? -14 : 14), p[1]]);
}
