/*
 * tests/gestes/6G1-outils.mjs — placer un repère au doigt sur les figures du chapitre 6G1
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

const position = "document.querySelector('.repere').getAttribute('data-position')";
const lire = async o => { const p = await o.eval(position); return p ? p.split(' ').map(Number) : null; };

let tour = 0;
// Une fois sur deux un simple appui, une fois sur deux un glissé ; les flèches finissent s'il manque un peu.
export async function placer(o, r, options) {
  const but = [r.x, r.y], reglage = options || {};
  await o.eval('scrollTo(0,0)');
  const m = await o.eval("(()=>{const m=document.querySelector('svg.mobile').getScreenCTM();return [m.a,m.e,m.f];})()");
  const e = p => [m[1] + m[0] * p[0], m[2] + m[0] * p[1]];
  const avant = await lire(o);
  if (reglage.glisser || tour++ % 2) {
    const a = avant || [but[0] > 360 ? but[0] - 60 : but[0] + 60, but[1]];
    await o.geste([e(a), e([(a[0] + but[0]) / 2, (a[1] + but[1]) / 2 + 4]), e(but)]);
  } else await o.geste([e(but)]);
  let p = await lire(o);
  assert(p && Math.hypot(p[0] - but[0], p[1] - but[1]) < 3, 'repère en ' + p + ' au lieu de ' + but);
  if (reglage.exact) return;
  for (let i = 0; i < 4 && Math.abs(but[0] - p[0]) > .6; i++) { await o.appuyer('.outils button', but[0] > p[0] ? '→' : '←'); p = await lire(o); }
  for (let i = 0; i < 4 && Math.abs(but[1] - p[1]) > .6; i++) { await o.appuyer('.outils button', but[1] > p[1] ? '↓' : '↑'); p = await lire(o); }
}
// La loupe apparaît sous le doigt : photo prise pendant le geste.
export async function photoLoupe(o, r, nom) {
  const m = await o.eval("(()=>{const m=document.querySelector('svg.mobile').getScreenCTM();return [m.a,m.e,m.f];})()");
  const e = p => [m[1] + m[0] * p[0], m[2] + m[0] * p[1]], b = [r.x, r.y];
  await o.geste([e([b[0] - 40, b[1]]), e([b[0] - 20, b[1] + 8]), e(b)], () => o.photo(nom + '-loupe'));
}

// Pose la règle (x, y, rotation) au doigt : on la prend là où elle est visible, on l'approche, on la tourne, on finit.
export async function poserRegle(o, geo, pose) {
  const glisser = async but => {
    const e = await o.inst('regle'), ecran = await o.repere();
    for (const l of [[235, 35], [170, 40], [300, 40], [90, 40], [420, 40], [40, 40], [20, 25]]) {
      const p = geo.versPlan(e, l), a = [p[0] + but[0] - e.x, p[1] + but[1] - e.y];
      if ([p, a].some(v => v[0] < 8 || v[0] > 712 || v[1] < 8 || v[1] > 412)) continue;
      const libre = await o.eval('(()=>{const v=document.elementFromPoint(' + ecran(p) + ");return !!v&&!!v.closest('.regle')&&!v.closest('.poignee');})()");
      if (libre) { await o.glisser(p, a); return true; }
    }
    return false;
  };
  const but = [pose.x, pose.y], milieu = geo.polaire(but, 150, pose.rotation);
  for (let i = 0; i < 6; i++) {
    const e = await o.inst('regle'), tour = Math.abs(geo.ecartAngle(e.rotation, pose.rotation));
    if (geo.distance([e.x, e.y], but) < 2 && tour < 1) return;
    if (tour >= 1) {
      if (geo.distance([e.x, e.y], but) > 30) await glisser(but) || await glisser([(e.x + milieu[0]) / 2, (e.y + milieu[1]) / 2]);
      const p = await o.poignee('regle', 'tourner');
      if (p) await o.tourner('regle', pose.rotation);
      const r = await o.inst('regle'), d = geo.ecartAngle(r.rotation, pose.rotation);
      for (let k = 0; k < Math.min(4, Math.round(Math.abs(d))); k++) await o.appuyer('.plan-reglages button', d > 0 ? '↻ 1°' : '↺ 1°');
    }
    await glisser(but);
  }
  const e = await o.inst('regle');
  assert(geo.distance([e.x, e.y], but) < 4 && Math.abs(geo.ecartAngle(e.rotation, pose.rotation)) < 2, 'règle mal posée par le test : ' + JSON.stringify(e) + ' au lieu de ' + JSON.stringify(pose));
}
