/*
 * tests/gestes/6G6-outils.mjs — médiatrices et bissectrices au doigt, avec les instruments
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points, pointe, ouvrir, arc } from './6G3-outils.mjs';

const mode = async (o, m) => { await o.outil('crayon'); if (await o.eval('!!document.querySelector("[data-mode]")')) await o.appuyer('[data-mode=' + m + ']'); };
async function relier(o, a, b) { await mode(o, 'droite'); await o.toucher(a); await o.toucher(b); } // la mine s'accroche aux croisements

// Médiatrice de [ab] avec le compas : quatre petits arcs, puis la droite.
export async function auCompas(o, geo, a, b, K) {
  await ouvrir(o, geo, a, K[0]);
  for (const c of [a, b]) for (const k of K) await arc(o, geo, c, k);
  await ranger(o, 'compas');
  await relier(o, K[0], K[1]);
}
export const mediatrice = {
  async construire(o, exo, q, { geo, MEP }) {
    await effacer(o);
    await toutRanger(o);
    if (exo.compas) return auCompas(o, geo, q.a, q.b, MEP.g6.croiser(q, 95));
    const m = geo.milieu(q.a, q.b), e = MEP.g6.poseEquerre(q);
    await poser(o, geo, 'regle', { x: q.a[0], y: q.a[1], rotation: geo.cap(q.a, q.b) });
    await points(o, m);
    await ranger(o, 'regle');
    await poser(o, geo, 'equerre', e);
    await mode(o, 'droite');
    await o.glisser(geo.polaire(m, 15, e.rotation - 90), geo.polaire(m, 100, e.rotation - 90));
  },
  async rater(o, exo, q, { geo }) { // à main levée, à côté du milieu et de travers
    await effacer(o);
    await toutRanger(o);
    const m = geo.polaire(geo.milieu(q.a, q.b), 25, geo.cap(q.a, q.b)), c = geo.cap(q.a, q.b) + 78;
    await mode(o, 'droite');
    await o.glisser(geo.polaire(m, -60, c), geo.polaire(m, 60, c));
  }
};
export const bissectrice = {
  async construire(o, exo, q, { geo, MEP }) {
    await effacer(o);
    await toutRanger(o);
    if (q.moyen === 'oeil') { await mode(o, 'droite'); await o.glisser(q.s, geo.polaire(q.s, 180, q.cap)); return; }
    if (q.moyen === 'rapporteur' || q.moyen === 'choix') {
      await poser(o, geo, 'rapporteur', { x: q.s[0], y: q.s[1], rotation: q.cap + q.demi });
      const p = geo.polaire(q.s, 200, q.cap);
      await points(o, p);
      await relier(o, q.s, p);
      return;
    }
    const P = MEP.g6.pointsBissectrice(q);
    await ouvrir(o, geo, q.s, P.I);
    for (const p of [P.I, P.J]) await arc(o, geo, q.s, p);
    await pointe(o, geo, P.I);
    await ouvrir(o, geo, P.I, P.K);
    for (const p of [P.I, P.J]) await arc(o, geo, p, P.K);
    await ranger(o, 'compas');
    await relier(o, q.s, P.K);
  },
  async rater(o, exo, q, { geo }) {
    await effacer(o);
    await toutRanger(o);
    await mode(o, 'droite');
    await o.glisser(q.s, geo.polaire(q.s, 150, q.cap + 10));
  }
};
