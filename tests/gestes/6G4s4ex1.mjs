/*
 * tests/gestes/6G4s4ex1.mjs — le rapporteur se pose sur chacun des trois sommets
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

const lire = "(()=>{const m=document.querySelector('.mobile').getScreenCTM();return {k:m.a,e:[m.e,m.f],r:document.querySelector('.rapporteur').getAttribute('transform').match(/-?[\\d.]+/g).map(Number)};})()";

// L'aimant prend le sommet voisin, et l'angle dessiné a la mesure annoncée. La réponse s'écrit avec les gestes communs.
export async function controler(o, exo, q, nom) {
  const f = exo.feuille(q), m = exo.mesures(q);
  const traits = await o.eval("[...document.querySelectorAll('.mobile .cotes line')].map(l=>['x1','y1','x2','y2'].map(n=>+l.getAttribute(n)))");
  for (let i = 0; i < 3; i++) {
    const s = f.points[i], a = traits[i], b = traits[(i + 2) % 3]; // côtés [s, suivant] et [précédent, s]
    const u = Math.atan2(a[3] - a[1], a[2] - a[0]), v = Math.atan2(b[1] - b[3], b[0] - b[2]);
    assert(Math.abs(Math.acos(Math.cos(u - v)) * 180 / Math.PI - m[i]) < .01, 'angle dessiné ' + i);
    const e = await o.eval(lire), ecran = p => [e.e[0] + e.k * p[0], e.e[1] + e.k * p[1]];
    const t = e.r[2] * Math.PI / 180, c = [e.r[0] + 45 * Math.sin(t), e.r[1] - 45 * Math.cos(t)], d = [s[0] + 5 - e.r[0], s[1] - 5 - e.r[1]];
    await o.geste([0, .3, .7, 1].map(x => ecran([c[0] + x * d[0], c[1] + x * d[1]])));
    const r = (await o.eval(lire)).r;
    assert(Math.hypot(r[0] - s[0], r[1] - s[1]) < .01, 'aimantation au sommet ' + i + ' : ' + r);
  }
  await o.photo(nom + '-rapporteur');
}
