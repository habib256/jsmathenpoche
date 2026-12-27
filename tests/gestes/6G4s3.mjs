/*
 * tests/gestes/6G4s3.mjs — équerre au doigt, puis choix de la nature des angles
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';

const FAUX = { aigu: 'droit', droit: 'obtus', obtus: 'aigu' }, RANG = { aigu: 1, droit: 2, obtus: 3 };
const cocher = (o, nom, v) => o.appuyer('[data-champ="' + nom + '"] label:nth-child(' + RANG[v] + ')');

// L'équerre au doigt : le coin sur le sommet, puis la poignée, puis les boutons s'il manque un degré.
async function poser(o, geo, pose) {
  await o.eval('scrollTo(0,0)');
  let e = await o.inst('equerre');
  if (geo.distance([e.x, e.y], [pose.x, pose.y]) > .01) await o.amener('equerre', [pose.x, pose.y]);
  e = await o.inst('equerre');
  assert(geo.distance([e.x, e.y], [pose.x, pose.y]) < .01, 'coin aimanté au sommet : ' + JSON.stringify(e));
  if (Math.abs(geo.ecartAngle(e.rotation, pose.rotation)) > .1) await o.tourner('equerre', pose.rotation);
  for (let i = 0; i < 12; i++) {
    e = await o.inst('equerre');
    const d = geo.ecartAngle(e.rotation, pose.rotation);
    if (Math.abs(d) < .1) break;
    await o.appuyer('.plan-reglages button', d > 0 ? '↻ 1°' : '↺ 1°');
  }
  assert(geo.poseJuste(e, pose), 'équerre posée : ' + JSON.stringify(e) + ' au lieu de ' + JSON.stringify(pose));
}
// L'angle dessiné a la mesure annoncée.
async function mesurer(o, geo, a) {
  const c = await o.eval("[...document.querySelectorAll('.calque-donnees .segment .trace')].map(t=>t.getAttribute('d').match(/-?[\\d.]+/g).map(Number))");
  const d = c.map(v => geo.cap([v[0], v[1]], [v[2], v[3]]));
  [a.cote, a.cote + a.sens * a.mesure].forEach(x => assert(d.some(y => Math.abs(geo.ecartAngle(x, y)) < .1), 'côté absent : ' + x));
}
async function jouer(o, exo, q, { geo }, juste) {
  const s = exo.solution(q);
  if (exo.id === '6G4s3ex3') {
    await mesurer(o, geo, q);
    await poser(o, geo, exo.etapes(q)[0].instruments.equerre);
    await cocher(o, 'reponse', juste ? s : FAUX[s]);
    return;
  }
  const noms = Object.keys(s);
  for (let i = 0; i < noms.length; i++) {
    if (exo.id === '6G4s3ex4') { if (i % 2) await o.appuyer('.suivante'); else await o.appuyer('[data-figure="' + i + '"]'); }
    await mesurer(o, geo, q.angles[i]);
    if (i % 4 === 0) await poser(o, geo, (exo.id === '6G4s3ex4' ? exo.etapes(q, i) : exo.etapes(q, [noms[i]]))[0].instruments.equerre);
    await cocher(o, noms[i], !juste && i % 3 === 1 ? FAUX[s[noms[i]]] : s[noms[i]]);
  }
}
export const construire = (o, exo, q, outils) => jouer(o, exo, q, outils, true);
export async function rater(o, exo, q, outils) {
  await jouer(o, exo, q, outils, false);
  await o.photo(exo.id + '-pose');
}
