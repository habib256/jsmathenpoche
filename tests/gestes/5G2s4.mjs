/*
 * tests/gestes/5G2s4.mjs — triangles au rapporteur, à la règle, à l’équerre et au compas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points, troisieme } from './6G3-outils.mjs';
import * as trois from './6G3s5.mjs';
const demiDroite = async (o, a, b) => { await o.outil('crayon'); await o.appuyer('[data-mode=demi-droite]'); await o.toucher(a); await o.toucher(b); };
export async function construire(o, exo, q, outils) {
  const { geo } = outils;
  if (!q.conditions) { await trois.construire(o, exo, q, outils); return; }
  await effacer(o);
  await toutRanger(o);
  const { A, B, C } = q.P, m = q.methode;
  if (m === 'arcs') { await troisieme(o, geo, A, B, C); return; }
  const angle = async s => {
    await poser(o, geo, 'rapporteur', { x: s[0], y: s[1], rotation: q.cap });
    await demiDroite(o, s, geo.polaire(s, 200, geo.cap(s, C)));
    await ranger(o, 'rapporteur');
  };
  if (m === 'deux') { await angle(A); await angle(B); await points(o, C); return; }
  const s = m === 'A' ? A : B;
  if (q.a === 90) {
    await poser(o, geo, 'equerre', exo.etapes(q)[0].instruments.equerre);
    await demiDroite(o, s, geo.polaire(s, 120, geo.cap(s, C)));
    await ranger(o, 'equerre');
  } else await angle(s);
  await poser(o, geo, 'regle', { x: s[0], y: s[1], rotation: geo.cap(s, C) });
  await points(o, C);
}
export async function rater(o, exo, q, outils) {
  if (!q.conditions) { await trois.rater(o, exo, q, outils); return; }
  await effacer(o);
  await toutRanger(o);
  await points(o, outils.geo.polaire(q.P.C, 32, 90));
}
