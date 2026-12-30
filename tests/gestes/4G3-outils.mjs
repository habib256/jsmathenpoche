/*
 * tests/gestes/4G3-outils.mjs — gestes communs au chapitre 4G3 : tracer la cible, déplacer, écrire
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
import { effacer, toutRanger, ranger, pointe, ouvrir, points } from './6G3-outils.mjs';

const mode = async (o, m) => { await o.outil('crayon'); if (await o.eval('!!document.querySelector("[data-mode=' + m + ']")')) await o.appuyer('[data-mode=' + m + ']'); };
const dedans = (p, m) => p[0] > m && p[0] < 720 - m && p[1] > m && p[1] < 420 - m;
// Deux points de la droite (ab), dans la feuille et assez éloignés ; une demi-droite part de a.
function bouts(geo, d, type) {
  const c = geo.cap(d[0], d[1]), sur = k => geo.polaire(d[0], k, c);
  let b = null;
  for (let k = 170; k >= 60; k -= 10) if (dedans(sur(k), 30)) { b = sur(k); break; }
  if (b || type === 'demi-droite') return [d[0], b || sur(60)];
  for (let k = -170; k <= -60; k += 10) if (dedans(sur(k), 30)) return [sur(k), d[0]];
  return [sur(-60), sur(60)];
}
async function droites(o, geo, l, type) {
  await mode(o, type || 'droite');
  for (const d of l) { const b = bouts(geo, d, type); await o.glisser(b[0], b[1]); }
}
async function cercle(o, geo, c) {
  await pointe(o, geo, c.c);
  const but = [0, 30, -30, 180, 150, 210, 90, 270].map(a => geo.polaire(c.c, c.r, a)).find(p => dedans(p, 14));
  await ouvrir(o, geo, c.c, but);
  await o.tracerArc(365);
  if (await o.eval("!!document.querySelector('[data-outil=compas]')")) await ranger(o, 'compas');
}
const places = async o => o.eval("(()=>{const r={};document.querySelectorAll('[data-mobile]').forEach(g=>{r[g.getAttribute('data-mobile')]=g.getAttribute('transform').match(/-?[\\d.]+/g).map(Number);});return r;})()");
export async function deplacer(o, geo, buts, ecart) {
  for (let tour = 0; tour < 4; tour++) for (const n of Object.keys(buts)) {
    const p = (await places(o))[n];
    if (geo.distance(p, buts[n]) > 0.8) await o.glisser(p, buts[n]);
  }
  const fin = await places(o);
  for (const n of Object.keys(buts)) assert(geo.distance(fin[n], buts[n]) < (ecart || 1.5), n + ' en ' + fin[n] + ' au lieu de ' + buts[n]);
}
// Réponse écrite : champs, listes et boutons.
export async function repondre(o, s, { ecrire }) {
  const r = typeof s === 'string' ? { reponse: s } : s;
  for (const nom of Object.keys(r)) {
    const e = '[data-champ="' + nom + '"]', genre = await o.eval('(()=>{const e=document.querySelector(' + JSON.stringify(e) + ');return e.tagName==="SELECT"?"liste":e.classList.contains("choix")?"choix":"champ";})()');
    if (genre === 'liste') await o.eval('(()=>{const e=document.querySelector(' + JSON.stringify(e) + ');e.value=' + JSON.stringify(r[nom]) + ';e.dispatchEvent(new Event("change",{bubbles:true}));})()');
    else if (genre === 'choix') {
      const v = await o.eval('[...document.querySelectorAll(' + JSON.stringify(e + ' input') + ')].map(x=>x.value)');
      await o.appuyer(e + ' label:nth-child(' + (v.indexOf(r[nom]) + 1) + ')');
    } else await ecrire(o, nom, r[nom]);
  }
}
export async function construire(o, exo, q, outils) {
  const { geo } = outils, m = exo.mobile(q), c = exo.cible(q), s = exo.solution(q);
  if (m && !m.libre) {
    const P = m.points(m.but), buts = {};
    m.mobiles.forEach(n => { buts[n] = P[n]; });
    await deplacer(o, geo, buts);
  }
  if (c) {
    await effacer(o);
    await toutRanger(o);
    if (c.cercles) await cercle(o, geo, c.cercles[0]);
    else await droites(o, geo, c.droites.slice(0, c.n || 1), c.type);
  }
  if (exo.point(q)) { await effacer(o); await toutRanger(o); await points(o, exo.point(q)); }
  if (s) await repondre(o, s, outils);
}
export async function rater(o, exo, q, outils) {
  const { geo } = outils, m = exo.mobile(q), c = exo.cible(q), s = exo.solution(q);
  const f = exo.leurre(q);
  if (f) { await effacer(o); await toutRanger(o); await droites(o, geo, f.droites); await repondre(o, f.texte, outils); return; }
  if (c) {
    await effacer(o);
    await toutRanger(o);
    if (c.cercles) {
      const k = c.cercles[0], but = [0, 90, 180, 270].map(a => geo.polaire(k.c, 18, a)).find(p => c.cercles.every(x => geo.distance(p, x.c) > 8) && dedans(p, k.r + 6)) || geo.polaire(k.c, 18, geo.cap(k.c, [360, 210]));
      await cercle(o, geo, { c: but, r: k.r });
    } else await droites(o, geo, c.droites.slice(0, c.n || 1).map(d => [d[0], geo.polaire(d[0], 150, geo.cap(d[0], d[1]) + 14)]), c.type);
    if (s) await repondre(o, s, outils);
    return;
  }
  if (exo.point(q)) { await effacer(o); await toutRanger(o); await points(o, geo.polaire(exo.point(q), 35, 200)); return; }
  if (exo.ecrits(q).length) {
    if (m && !m.libre) await construire(o, exo, q, outils);
    await repondre(o, exo.ecrits(q).find(e => !(exo.remarques || {})[e[1]])[0], outils);
    return;
  }
  const P = m.points(m.rate || m.but), buts = {};
  if (m.rate) { m.mobiles.forEach(n => { buts[n] = P[n]; }); await deplacer(o, geo, buts, 3); return; }
  const n = m.mobiles[0], p = (await places(o))[n];
  await o.glisser(p, geo.polaire(p, 14, geo.cap(p, [360, 210])));
}
