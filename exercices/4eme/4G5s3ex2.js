/*
 * 4G5s3ex2.js — « Aire latérale d’une pyramide »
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
    id: '4G5s3ex2',
    titre: 'Aire latérale d’une pyramide',
    questions: 5,
    essais: 2,
    modules: ['solides', 'nombres', 'nombres-reels', 'champs', 'exercices/communs/4G5s3pyramides'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['cos', 'sin', 'tan', 'acos', 'asin', 'atan', '^', 'inverse', '×10^'] },
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', autre: 'Faux ! C’est l’aire totale : la base ne compte pas dans l’aire latérale.' },
    preparer: function (alea) { return alea.parmi(5, [0, 1, 2, 3, 4, 5, 7]); }, // les sept pyramides de l'exercice d'origine
    tirer: function (numero, alea, partie) { return { cas: partie.serie[numero - 1], c: MEP.pyramides4G5.arete(alea), type: 'laterale' }; },
    autre: function (q) { return MEP.pyramides4G5.aire(Object.assign({}, q, { type: 'totale' })); },
    verifier: function (q, r) {
      const c = MEP.pyramides4G5.juger(r, MEP.pyramides4G5.aire(q));
      return c === 'faux' && MEP.pyramides4G5.juger(r, exo.autre(q)) === 'juste' ? 'autre' : c;
    },
    solution: function (q) { return MEP.saisi(MEP.pyramides4G5.aire(q)); },
    exemples: function (q) { return [[MEP.saisi(exo.autre(q)), 'autre']]; },
    explication: function (q) { return MEP.pyramides4G5.correction(q); },
    consigne: function (q, champ) { return MEP.pyramides4G5.enoncer(q, champ); },
    saisie: { type: 'champs', touches: '1234567890,'.split(''), max: 8, champs: { reponse: { etiquette: 'Aire latérale en cm²' } } },
    figure: function (q, zone) { MEP.pyramides4G5.figure(q, zone); },
    aide: function (zone) { MEP.pyramides4G5.aide(zone, 'laterale'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
