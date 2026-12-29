/*
 * tests/gestes/5G3s2ex2.mjs — sommets déplacés au doigt, listes et nombres
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
const etat = async o => o.eval("(()=>{const r={};document.querySelectorAll('[data-mobile]').forEach(g=>{r[g.getAttribute('data-mobile')]=g.getAttribute('transform').match(/-?[\\d.]+/g).map(Number);});return r;})()");
async function deplacer(o, geo, buts) {
  const noms = Object.keys(buts), loin = async () => { const v = await etat(o); return noms.filter(n => geo.distance(v[n], buts[n]) > 0.7); };
  for (let tour = 0; tour < 6; tour++) for (const n of tour % 2 ? (await loin()).reverse() : await loin()) { const p = (await etat(o))[n]; await o.glisser(p, buts[n]); }
  assert.deepStrictEqual(await loin(), [], 'sommets mal placés : ' + JSON.stringify(await etat(o)) + ' au lieu de ' + JSON.stringify(buts));
}
async function remplir(o, q, champs, ecrire) {
  for (const n of Object.keys(champs)) {
    if (q.attendus) await ecrire(o, n, champs[n]);
    else await o.eval('(()=>{const e=document.querySelector(' + JSON.stringify('[data-champ="' + n + '"]') + ');e.value=' + JSON.stringify(champs[n]) + ';e.dispatchEvent(new Event("change",{bubbles:true}));})()');
  }
}
export async function construire(o, exo, q, { geo, MEP, ecrire }) {
  const s = exo.solution(q);
  if (Object.keys(s).length) { await remplir(o, q, s, ecrire); return; }
  const m = MEP.g5o.mobile(q), P = m.points(q.but), buts = {};
  m.mobiles.forEach(n => { buts[n] = P[n]; });
  await deplacer(o, geo, buts);
}
export async function rater(o, exo, q, { geo, ecrire }) {
  const s = exo.solution(q), noms = Object.keys(s);
  if (noms.length) {
    const f = q.attendus ? '777' : exo.LISTES[q.listes[noms[0]]].filter(c => c[0] !== s[noms[0]])[q.attendu.d ? 2 : 0][0];
    await remplir(o, q, Object.assign({}, s, { [noms[0]]: f }), ecrire);
    return;
  }
  const p = (await etat(o)).A;
  await o.glisser(p, geo.polaire(p, 40, geo.cap(p, [360, 210])));
}
