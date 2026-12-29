/*
 * tests/gestes/5G2s5.mjs — gestes : droites remarquables et cercle circonscrit
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { effacer, toutRanger, ranger, poser, points, pointe, ouvrir } from './6G3-outils.mjs';
import { auCompas, bissectrice } from './6G6-outils.mjs';
export const relier = async (o, a, b) => { await o.outil('crayon'); if (await o.eval('!!document.querySelector("[data-mode]")')) await o.appuyer('[data-mode=droite]'); await o.toucher(a); await o.toucher(b); };
const tracer = async (o, exo, q, outils, [nature, i], plusieurs) => {
  const { geo, MEP } = outils, T = MEP.t5, e = T.elements(q, i);
  if (nature === 'mediatrice') await auCompas(o, geo, e.a, e.b, MEP.g6.croiser(e, T.hauteurArcs(e.a, e.b, q.pts)));
  if (nature === 'bissectrice' && !plusieurs) await bissectrice.construire(o, exo, T.bissectrice(q, i), outils);
  if (nature === 'bissectrice' && plusieurs) {
    const [etape] = exo.etapes(q).slice(i), p = etape.objets[0].p;
    await poser(o, geo, 'rapporteur', etape.instruments.rapporteur);
    await points(o, p);
    await ranger(o, 'rapporteur');
    await relier(o, e.s, p);
  }
  if (nature === 'hauteur') {
    const pose = T.poseHauteur(e), h = [pose.x, pose.y];
    await poser(o, geo, 'equerre', pose);
    await relier(o, geo.polaire(h, 35, geo.cap(h, e.s)), e.s);
    await ranger(o, 'equerre');
  }
  if (nature === 'mediane') {
    const m = geo.milieu(e.a, e.b);
    await poser(o, geo, 'regle', MEP.g3.regle(e.a, e.b));
    await points(o, m);
    await ranger(o, 'regle');
    await relier(o, e.s, m);
  }
};
export async function construire(o, exo, q, outils) {
  const { geo } = outils;
  await effacer(o);
  await toutRanger(o);
  if (q.demandes) { for (const d of q.demandes) await tracer(o, exo, q, outils, d, q.demandes.length > 1); return; }
  await centre(o, q, outils, [0, 2].filter(i => q.traces.indexOf(i) < 0));
  await pointe(o, geo, q.o);
  await ouvrir(o, geo, q.o, q.pts[0]);
  await o.tracerArc(190);
  await o.tracerArc(190);
}
export async function centre(o, q, { geo, MEP }, rangs) {
  const T = MEP.t5;
  for (const i of rangs) { const e = T.elements(q, i); await auCompas(o, geo, e.a, e.b, MEP.g6.croiser(e, T.hauteurArcs(e.a, e.b, q.pts, q.o))); }
}
export async function rater(o, exo, q, outils) {
  await effacer(o);
  await toutRanger(o);
  if (q.demandes) { for (const x of [0, 40, 80].slice(0, q.demandes.length)) await relier(o, [610 + x, 60], [625 + x, 370]); return; }
  await pointe(o, outils.geo, [360, 210]);
  await o.tracerArc(120);
}
