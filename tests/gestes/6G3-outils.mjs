/*
 * tests/gestes/6G3-outils.mjs — gestes communs aux constructions de 6G3
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
export const effacer = async o => { while ((await o.etat()).objets.length) await o.appuyer('[data-outil=annuler]'); };
export const ranger = async (o, n) => { for (let i = 0; i < 3 && (await o.inst(n) || {}).visible; i++) await o.appuyer('[data-outil=' + n + ']'); };
export const toutRanger = async o => { for (const n of Object.keys((await o.etat()).instruments)) if (n !== 'crayon') await ranger(o, n); };
const mode = async (o, m) => { await o.outil('crayon'); if (await o.eval('!!document.querySelector("[data-mode]")')) await o.appuyer('[data-mode=' + m + ']'); };

// Instrument au doigt, puis boutons de réglage s'il manque un peu. quart : à un demi-tour près.
export async function poser(o, geo, n, pose) {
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
export async function points(o, ...liste) { await mode(o, 'point'); for (const p of liste) await o.toucher([p[0] + 1, p[1] - 1]); }
export async function segments(o, P, nom) { // un côté au glissé, le suivant en deux appuis
  await mode(o, 'segment');
  for (let i = 0; i < nom.length; i++) {
    const a = P[nom[i]], b = P[nom[(i + 1) % nom.length]];
    if (i % 2) { await o.toucher(a); await o.toucher(b); } else await o.glisser(a, b);
  }
}
export async function droite(o, geo, s, p) { await mode(o, 'droite'); await o.glisser(geo.polaire(s, 15, geo.cap(s, p)), geo.polaire(s, 100, geo.cap(s, p))); }
// Compas : écartement pris de a vers b, pointe amenée en c, arc tracé jusqu'à passer p.
export async function pointe(o, geo, c) {
  await o.outil('compas');
  for (let i = 0; i < 3; i++) { const e = await o.inst('compas'); if (geo.distance([e.x, e.y], c) < 0.5) return; await o.amener('compas', c, [1, -1]); }
  const e = await o.inst('compas');
  assert(geo.distance([e.x, e.y], c) < 2, 'pointe du compas : ' + JSON.stringify(e) + ' au lieu de ' + c);
}
export async function ouvrir(o, geo, a, b) {
  await pointe(o, geo, a);
  if (Math.abs((await o.inst('compas')).ecart - geo.distance(a, b)) < 4) await o.ecarter(geo.polaire(a, geo.distance(a, b) + 30, geo.cap(a, b))); // sans repère, moins de 3 unités ne changent pas l’écartement
  await o.ecarter([b[0] - 3, b[1] + 3]); // le geste ajoute 3 unités : sur la règle, un millimètre de trop
  const e = await o.inst('compas');
  assert(Math.abs(e.ecart - geo.distance(a, b)) < 1.6, 'écartement ' + e.ecart + ' au lieu de ' + geo.distance(a, b));
}
export async function arc(o, geo, c, p) {
  await pointe(o, geo, c);
  const d = geo.ecartAngle((await o.inst('compas')).rotation, geo.cap(c, p));
  await o.tracerArc(d + (d > 0 ? 12 : -12));
}
export async function troisieme(o, geo, A, B, C) { // [AB] tracé ; écartements lus sur la règle posée le long de [AB]
  await poser(o, geo, 'regle', { x: A[0], y: A[1], rotation: geo.cap(A, B) });
  for (const c of [A, B]) {
    await ouvrir(o, geo, A, geo.polaire(A, geo.distance(c, C), geo.cap(A, B)));
    await arc(o, geo, c, C);
  }
  await ranger(o, 'compas');
  await ranger(o, 'regle');
  await points(o, C);
}
