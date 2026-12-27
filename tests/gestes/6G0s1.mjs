/*
 * tests/gestes/6G0s1.mjs — prise en main des six instruments, au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const nom = exo => ['crayon', 'regle', 'equerre', 'rapporteur', 'requerre', 'compas'][exo.id.slice(-1) - 1];
const montrer = async (o, n) => { if (!(await o.inst(n)).visible) await o.outil(n); };
const ranger = async (o, n) => { for (let i = 0; i < 3 && (await o.inst(n)).visible; i++) await o.appuyer('[data-outil=' + n + ']'); };

export async function construire(o, exo, q, { geo }) {
  const n = nom(exo);
  if (q.etape === 2) return ranger(o, n);
  await montrer(o, n);
  if (q.etape === 1) return;
  const but = q.pose ? [q.pose.x, q.pose.y] : q.etape === 5 ? q.S || q.O || q.A : q.A;
  if (n === 'crayon') {
    if (q.etape === 5) return o.glisser([q.A[0] + 4, q.A[1] + 4], [q.B[0] - 5, q.B[1] + 3]);
    const e = await o.inst('crayon');
    const s = await o.eval("(()=>{const m=document.querySelector('.crayon').getAttribute('transform').match(/scale\\(([-\\d]+) ([-\\d]+)/);return [+m[1],+m[2]];})()");
    const prise = [e.x + 50 * s[0], e.y - 50 * s[1]];
    return o.glisser(prise, [prise[0] + but[0] - e.x + 4, prise[1] + but[1] - e.y - 5]);
  }
  if (n === 'requerre' && q.etape === 5) { // seule l'équerre coulisse
    const e = await o.inst(n), a = geo.versPlan(e, [e.glisse + 25, -40]);
    return o.glisser(a, geo.versPlan(e, [-q.rayon + 25 + 2, -40]));
  }
  await o.amener(n, but);
  if (n === 'compas') {
    if (q.etape === 5) { await o.ecarter(q.A); return o.tracerArc(-50); }
    for (let i = 0; i < 70; i++) { // boutons de 10° et de 1°
      const d = geo.ecartAngle((await o.inst(n)).rotation, q.pose.rotation);
      if (Math.abs(d) < 0.5) return;
      await o.appuyer('.plan-reglages button', (d > 0 ? '↻' : '↺') + (Math.abs(d) >= 9.5 ? ' 10°' : ' 1°'));
    }
  } else await o.tourner(n, q.pose ? q.pose.rotation : q.cap === undefined ? geo.cap(q.A, q.B) : q.cap);
}

// Une réponse fausse : instrument montré puis rangé, resté affiché, ou laissé où il est.
export async function rater(o, exo, q) {
  const n = nom(exo);
  if (q.etape === 1) { await montrer(o, n); await ranger(o, n); }
  else if (q.etape === 2) { await ranger(o, n); await montrer(o, n); }
  else await montrer(o, n);
}
