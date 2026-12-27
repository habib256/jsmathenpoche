/*
 * tests/gestes/6G3s6.mjs — figures à déplacer, puis constructions qui suivent la correction
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { effacer, toutRanger, ranger, poser, points, segments, droite, pointe, ouvrir, arc } from './6G3-outils.mjs';

const etat = async o => o.eval("(()=>{const r={};document.querySelectorAll('[data-mobile]').forEach(g=>{r[g.getAttribute('data-mobile')]=g.getAttribute('transform').match(/-?[\\d.]+/g).map(Number);});return r;})()");
async function deplacer(o, geo, buts) {
  for (let tour = 0; tour < 4; tour++) for (const n of Object.keys(buts)) {
    const p = (await etat(o))[n];
    if (geo.distance(p, buts[n]) > 0.8) await o.glisser(p, buts[n]);
  }
  const fin = await etat(o);
  for (const n of Object.keys(buts)) assert(geo.distance(fin[n], buts[n]) < 1, n + ' en ' + fin[n] + ' au lieu de ' + buts[n]);
  await o.appuyer('.plan-reglages button', '→'); // les flèches : un pas et retour
  await o.appuyer('.plan-reglages button', '←');
}
const choisir = (o, q, n) => o.appuyer('[data-champ="reponse"] label:nth-child(' + (q.ordre.indexOf(n) + 1) + ')');

export async function construire(o, exo, q, { geo }) {
  if (q.ordre) { await choisir(o, q, exo.solution(q)); return; }
  if (q.mobile) {
    const m = exo.mobile(q), P = m.points(m.but), buts = {};
    m.mobiles.forEach(n => { buts[n] = P[n]; });
    for (const c of Object.keys(m.boutons || {})) await o.appuyer('[data-montrer=' + c + ']');
    await deplacer(o, geo, buts);
    return;
  }
  await effacer(o);
  await toutRanger(o);
  for (const e of exo.etapes(q)) {
    for (const n of ['regle', 'equerre']) if (e.instruments && e.instruments[n]) { await ranger(o, n === 'regle' ? 'equerre' : 'regle'); await poser(o, geo, n, e.instruments[n]); }
    for (const t of e.objets || []) {
      if (t.type === 'droite') await droite(o, geo, t.a, t.b);
      if (t.type !== 'arc') continue;
      await ranger(o, 'regle');
      await ranger(o, 'equerre');
      const vu = await o.inst('compas');
      if (Math.abs(vu.ecart - t.rayon) > 1) await ouvrir(o, geo, t.centre, geo.polaire(t.centre, t.rayon, t.depart + t.balayage / 2));
      if (t.balayage === 360) { await pointe(o, geo, t.centre); await o.tracerArc(365); }
      else if (t.balayage > 60) { await arc(o, geo, t.centre, geo.polaire(t.centre, t.rayon, t.depart)); await o.tracerArc(t.balayage + 16); }
      else await arc(o, geo, t.centre, geo.polaire(t.centre, t.rayon, t.depart + t.balayage / 2));
      await ranger(o, 'compas');
    }
  }
  await toutRanger(o);
  await points(o, ...q.noms.map(n => q.P[n]));
  await segments(o, q.P, 'ABCD');
}
export async function rater(o, exo, q, { geo }) {
  if (q.ordre) { await choisir(o, q, q.ordre.find(n => n !== exo.solution(q))); return; }
  if (q.mobile) { const n = exo.mobile(q).mobiles[0], p = (await etat(o))[n]; await o.glisser(p, geo.polaire(p, 14, geo.cap(p, [360, 210]))); return; }
  await effacer(o);
  const P = Object.assign({}, q.P), n = q.noms[q.noms.length - 1];
  P[n] = geo.polaire(P[n], 24, geo.cap(P.A, P.C) + 25);
  await points(o, ...q.noms.map(x => P[x]));
  await segments(o, P, 'ABCD');
}
