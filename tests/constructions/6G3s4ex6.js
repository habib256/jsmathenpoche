/*
 * tests/constructions/6G3s4ex6.js — cas de test : mesurer la figure, puis choisir un croquis
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  reponse: (plan, q) => ({ texte: plan.gestes ? String(q.croquis.indexOf('juste') + 1) : '', plan }),
  cas: (q, juste, { avec }) => {
    const choisir = n => ({ texte: String(n), plan: juste.plan }), sansInstrument = avec(juste.plan, {}, []);
    sansInstrument.gestes = 0;
    return [[{ texte: juste.texte, plan: sansInstrument }, 'juste'], [{ texte: '', plan: juste.plan }, 'vide']]
      .concat(q.croquis.map((g, i) => [choisir(i + 1), g.replace(/\d/, '')]).filter(c => c[1] !== 'juste'));
  }
};
