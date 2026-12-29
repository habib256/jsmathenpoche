/*
 * tests/demos/demo84.js — tableaux de signes et de variations à lire, en choix
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: 'demo84',
    titre: 'Choisir le bon tableau',
    questions: 5,
    modules: ['fonctions-et-donnees', 'choix'],
    remarques: { vide: 'Il faut choisir un tableau !' },
    messages: { faux: 'Ce n’est pas le bon tableau !' },
    tirer: function (numero, alea) { return { z: alea.entier(-4, 4), a: alea.signe(), genre: numero % 2 ? 'signes' : 'variations', ordre: alea.melange(['bon', 'inverse', 'seul']) }; },
    verifier: function (q, r) { return !r ? 'vide' : r === 'bon' ? 'juste' : 'faux'; },
    solution: function () { return 'bon'; },
    explication: function (q) { return 'La fonction est ' + (q.a > 0 ? 'croissante' : 'décroissante') + ' et s’annule pour x = ' + MEP.saisi(q.z).replace('-', '−') + '.'; },
    tableau: function (q, c) {
      const z = String(q.z), s = q.a > 0 ? ['−', '+'] : ['+', '−'], sens = (q.a > 0) === (c === 'bon') ? 'monte' : 'descend';
      if (q.genre === 'variations') return MEP.tableauVariations(c === 'seul' ? { x: ['−∞', z, '+∞'], images: ['', '0', ''], sens: ['monte', 'descend'] } : { x: ['−∞', '+∞'], sens: [sens] });
      return MEP.tableauSignes(c === 'seul' ? { x: ['−∞', '+∞'], lignes: [{ nom: 'f(x)', signes: [s[0]] }] } : { x: ['−∞', z, '+∞'], lignes: [{ nom: 'f(x)', signes: c === 'bon' ? s : s.slice().reverse() }] });
    },
    consigne: function (q) { return 'f est une fonction affine ' + (q.a > 0 ? 'croissante' : 'décroissante') + ' qui s’annule pour x = ' + String(q.z).replace('-', '−') + '. Quel est son tableau de ' + q.genre + ' ?'; },
    saisie: function (q) { return { type: 'choix', choix: q.ordre.map(function (c) { return [c, exo.tableau(q, c)]; }) }; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Une fonction affine croissante est négative, puis positive.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
