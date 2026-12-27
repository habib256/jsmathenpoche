/*
 * tests/gestes/6G1-plan.mjs — repasser, mesurer et comparer au doigt
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import { poserRegle } from './6G1-outils.mjs';

const effacer = async o => { while ((await o.etat()).objets.length) await o.appuyer('[data-outil=annuler]'); };
export const repasser = {
  construire: async (o, exo, q) => {
    await effacer(o);
    await o.outil('crayon');
    const [a, b] = exo.but(q);
    if (q.i % 2) { await o.toucher(b); await o.toucher(a); } else await o.glisser(a, b);
  },
  rater: async (o, exo, q, { MEP }) => {
    await effacer(o);
    await o.outil('crayon');
    const [a, b] = exo.but(q);
    await o.glisser(a, MEP.g1.sur(a, b, 0.4));
  }
};
export const mesurer = {
  construire: async (o, exo, q, { geo, ecrire }) => { await poserRegle(o, geo, { x: q.A[0], y: q.A[1], rotation: q.cap }); await ecrire(o, 'reponse', exo.solution(q)); },
  rater: async (o, exo, q, { MEP, geo, ecrire }) => { await poserRegle(o, geo, { x: q.A[0], y: q.A[1], rotation: q.cap }); await ecrire(o, 'reponse', q.debut ? MEP.saisi(MEP.decimal(q.mm + 10 * q.debut, 1)) : String(q.mm)); }
};
const comparer = async (o, exo, q, r) => { // vraie comparaison : écartement AB, puis pointe en C
  await o.amener('compas', q.A);
  await o.ecarter(q.B);
  await o.amener('compas', q.C);
  await o.appuyer('.choix label', r === 'AB' ? 'AB > CD' : 'CD > AB');
};
export const comparaison = { construire: (o, exo, q) => comparer(o, exo, q, exo.solution(q)), rater: (o, exo, q) => comparer(o, exo, q, exo.solution(q) === 'AB' ? 'CD' : 'AB') };
