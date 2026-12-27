/*
 * tests/constructions/6N5s2ex5.js — mesurer puis calculer une grandeur réelle
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const DEPART = { x: 90, y: 340, rotation: 0 };
module.exports = {
  depart: () => ({ instruments: { regle: Object.assign({ visible: true }, DEPART) } }),
  reponse: (plan, q, { exo }) => ({ texte: plan.gestes ? exo.solution(q) : '', plan }),
  cas: (q, juste, { exo, MEP, avec }) => {
    const bon = MEP.nb(juste.texte), dire = n => ({ texte: MEP.saisi(n), plan: juste.plan }), sans = avec(juste.plan, { regle: DEPART }, []);
    return [[{ texte: juste.texte, plan: sans }, 'juste'], [dire(bon.fois(10)), 'faux'], [dire(bon.fois(2)), 'faux'], [{ texte: '', plan: juste.plan }, 'vide'], [{ texte: '012', plan: juste.plan }, 'zeros'], [{ texte: '12345', plan: juste.plan }, 'ecriture']]
      .concat([1, -1].map(s => [dire(bon.plus(MEP.nb([2000, 500, 20, 50000, 2000000][q.rang]).divise([1000, 1000, 10, 1000000, 1000000][q.rang]).fois(s))), 'voisin']));
  }
};
