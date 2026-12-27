/*
 * tests/gestes/6G2s2.mjs — perpendiculaires et parallèles au doigt, avec les instruments
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
const effacer = async o => { while ((await o.etat()).objets.length) await o.appuyer('[data-outil=annuler]'); };
const ranger = async (o, n) => { for (let i = 0; i < 3 && (await o.inst(n) || {}).visible; i++) await o.appuyer('[data-outil=' + n + ']'); };

// Instrument au doigt, puis boutons de réglage s'il manque un peu. quart : à un demi-tour près.
async function poser(o, geo, n, pose) {
  await o.outil(n);
  let e = await o.inst(n);
  if (Math.abs(geo.ecartAngle(e.rotation, pose.rotation)) > 1) {
    await o.amener(n, [300, 230]); // de la place pour la poignée
    e = await o.inst(n);
    for (let i = 0; i < 60; i++) {
      const d = geo.ecartAngle((await o.inst(n)).rotation, pose.rotation);
      if (Math.abs(d) < 0.6) break;
      await o.appuyer('.plan-reglages button', (d > 0 ? '↻' : '↺') + (Math.abs(d) >= 9 ? ' 10°' : ' 1°'));
    }
  }
  for (let i = 0; i < 3; i++) {
    e = await o.inst(n);
    if (geo.distance([e.x, e.y], [pose.x, pose.y]) < 1.5) break;
    if (n !== 'regle') { await o.amener(n, [pose.x, pose.y], [1, -1]); continue; }
    const prise = [90, 140, 200, 260, 320].map(x => geo.versPlan(e, [x, 20])).filter(p => p[0] > 20 && p[0] < 700 && p[1] > 20 && p[1] < 400)[0]; // la règle dépasse de la feuille
    await o.glisser(prise, [prise[0] + pose.x - e.x, prise[1] + pose.y - e.y]);
  }
  e = await o.inst(n);
  for (let i = 0; i < 12 && Math.abs(geo.ecartAngle(e.rotation, pose.rotation)) > 0.6; i++) {
    const d = geo.ecartAngle(e.rotation, pose.rotation);
    await o.appuyer('.plan-reglages button', d > 0 ? '↻ 1°' : '↺ 1°');
    e = await o.inst(n);
  }
  assert(geo.distance([e.x, e.y], [pose.x, pose.y]) < 5 && Math.abs(geo.ecartAngle(e.rotation, pose.rotation)) < 1.1, n + ' mal posé : ' + JSON.stringify(e) + ' au lieu de ' + JSON.stringify(pose));
}
// Trace en suivant un bord, de part et d'autre du milieu.
async function suivre(o, geo, a, cap, l1, l2) { await o.outil('crayon'); await o.glisser(geo.polaire(a, l1, cap), geo.polaire(a, l2, cap)); }

async function tracer(o, exo, d, { geo, MEP }) {
  const g2 = MEP.g2;
  if (d.rel === 'perp') {
    await ranger(o, 'requerre');
    const p = g2.poseEquerre(d);
    await poser(o, geo, 'equerre', p);
    await suivre(o, geo, [p.x, p.y], p.rotation - 90, 15, 150);
    return;
  }
  if (exo.id === '6G2s2ex3') {
    const p = g2.poseDeux(d);
    await poser(o, geo, 'equerre', p.depart);
    await poser(o, geo, 'regle', p.regle);
    await poser(o, geo, 'equerre', p.arrivee);
    await suivre(o, geo, d.P, p.arrivee.rotation - 90, 15, 150);
    return;
  }
  await ranger(o, 'equerre');
  const r = g2.poseRequerre(d);
  await poser(o, geo, 'requerre', r.pose);
  const e = await o.inst('requerre'), but = geo.versInstrument(e, d.P)[0];
  await o.glisser(geo.versPlan(e, [e.glisse + 25, -40]), geo.versPlan(e, [but + 25 + 2, -40]));
  const f = await o.inst('requerre');
  assert(Math.abs(f.glisse - but) < 0.5, 'l’équerre s’arrête contre le point : ' + f.glisse + ' au lieu de ' + but);
  await suivre(o, geo, geo.versPlan(f, [f.glisse, 0]), f.rotation - 90, 20, 160);
}
export async function construire(o, exo, q, outils) {
  await effacer(o);
  for (const d of q.demandes) await tracer(o, exo, d, outils);
}
export async function rater(o, exo, q, { geo }) { // à main levée, de travers
  await effacer(o);
  await o.outil('crayon');
  const libre = [[40, 40], [200, 60]], deux = [[540, 40], [690, 90]];
  await o.glisser(...libre);
  if (q.demandes.length > 1) await o.glisser(...deux);
}
