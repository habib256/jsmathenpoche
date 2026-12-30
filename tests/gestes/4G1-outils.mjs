/*
 * tests/gestes/4G1-outils.mjs — gestes communs aux constructions de 4G1
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { pointe, ouvrir, arc, ranger } from './6G3-outils.mjs';
const mode = async (o, m) => { await o.outil('crayon'); if (await o.eval('!!document.querySelector("[data-mode]")')) await o.appuyer('[data-mode=' + m + ']'); };
export async function trait(o, a, b, m) { await mode(o, m || 'segment'); await o.glisser(a, b); }
// Médiatrice de [ab] : quatre arcs de même rayon, puis la droite par les deux croisements.
export async function mediatrice(o, geo, a, b) {
  const d = geo.distance(a, b);
  await ouvrir(o, geo, a, geo.polaire(a, 0.65 * d, geo.cap(a, b) - 50));
  const r = (await o.inst('compas')).ecart, h = Math.sqrt(r * r - d * d / 4), m = geo.milieu(a, b), c = geo.cap(a, b), I = [geo.polaire(m, h, c - 90), geo.polaire(m, h, c + 90)];
  for (const s of [a, b]) for (const i of I) await arc(o, geo, s, i);
  await ranger(o, 'compas');
  await trait(o, I[0], I[1], 'droite');
}
export async function cercle(o, geo, c, p) {
  await ouvrir(o, geo, c, p);
  await pointe(o, geo, c);
  await o.tracerArc(185);
  await o.tracerArc(185);
}
