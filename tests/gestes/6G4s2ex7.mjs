/*
 * tests/gestes/6G4s2ex7.mjs — construire un angle : rapporteur, puis point rouge
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

const repere = "(()=>{const m=document.querySelector('.mobile').getScreenCTM();return [m.a,m.e,m.f];})()";
const lire = "(()=>{const n=s=>document.querySelector(s).getAttribute('transform').match(/-?[\\d.]+/g).map(Number);return {point:n('.point-rouge'),rapporteur:n('.rapporteur')};})()";

export async function repondre(o, exo, q, r, { MEP }) {
  await o.eval('scrollTo(0,0)');
  const [k, ex, ey] = await o.eval(repere), ecran = p => [ex + k * p[0], ey + k * p[1]];
  const [cx, cy] = q.sommet, ecart = (a, b) => ((b - a + 540) % 360 + 360) % 360 - 180;
  let e = await o.eval(lire);
  if (r.position[0] === cx && r.position[1] === cy && (e.rapporteur[0] !== cx || e.rapporteur[1] !== cy)) {
    const a = [e.rapporteur[0] + 10, e.rapporteur[1] - 40], d = [cx + 6 - e.rapporteur[0], cy - 6 - e.rapporteur[1]];
    await o.geste([0, .3, .7, 1].map(t => ecran([a[0] + t * d[0], a[1] + t * d[1]])));
    e = await o.eval(lire);
    assert.deepStrictEqual(e.rapporteur.slice(0, 2), q.sommet, 'aimantation');
  }
  // Le point au doigt, à deux degrés près, puis avec les boutons.
  const cap = () => MEP.direction(q.sommet, e.point), depart = cap(), tour = ecart(depart, r.point) + 2, arc = [];
  for (let i = 0; i <= 16; i++) arc.push(ecran(MEP.polaire(cx, cy, 200, depart + tour * i / 16)));
  await o.geste(arc);
  e = await o.eval(lire);
  assert(Math.abs(ecart(cap(), r.point)) <= 3, 'point au doigt : ' + cap() + ' au lieu de ' + r.point);
  for (let i = 0; i < 12 && Math.abs(ecart(cap(), r.point)) > .1; i++) {
    const d = ecart(cap(), r.point), pas = (Math.abs(d) > .9 ? 1 : .5) * Math.sign(d);
    await o.appuyer('[data-point="' + pas + '"]');
    e = await o.eval(lire);
  }
  assert(Math.abs(ecart(cap(), r.point)) < .1, 'point aux boutons');
  // L'angle dessiné a bien la mesure annoncée.
  const m = await o.eval("[...document.querySelectorAll('.mobile .cotes line')].map(l=>Math.atan2(l.getAttribute('y2')-l.getAttribute('y1'),l.getAttribute('x2')-l.getAttribute('x1'))*180/Math.PI)");
  assert(Math.abs(Math.abs(ecart(m[0], m[1])) - Math.abs(ecart(q.cote, r.point))) < .05, 'angle dessiné');
}
