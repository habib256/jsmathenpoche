/*
 * tests/gestes/6N5s2ex5.mjs — poser la règle sur la longueur à mesurer, puis écrire la réponse
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
export async function construire(o, exo, q, { geo, ecrire }) {
  await o.outil('regle');
  if (!(await o.etat()).instruments.regle.visible) await o.outil('regle');
  await o.amener('regle', q.a);
  await o.tourner('regle', geo.cap(q.a, q.b));
  await ecrire(o, 'reponse', exo.solution(q));
}
export async function rater(o, exo, q, { MEP, ecrire }) {
  await ecrire(o, 'reponse', MEP.saisi(MEP.nb(exo.solution(q)).fois(10)));
}
