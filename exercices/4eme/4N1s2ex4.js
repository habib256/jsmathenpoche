/*
 * 4N1s2ex4.js — « Multiplications »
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
    id: '4N1s2ex4',
    titre: 'Multiplications',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Une des questions 4 à 9 a un facteur nul.
    preparer: function (alea) { const R = MEP.relatifs4N1; return { a: R.permutation(alea, 10), b: R.permutation(alea, 10), nul: alea.entier(4, 9) }; },
    tirer: function (numero, alea, partie) { const s = partie.serie; return { a: numero === s.nul ? 0 : alea.signe() * s.a[numero - 1], b: alea.signe() * s.b[numero - 1] }; },
    modele: function (q) { const R = MEP.relatifs4N1; return { titre: 'Calcule.', lignes: [[MEP.nb(q.a).texte() + R.op('×') + R.avecSigne(q.b) + ' = ', R.nombre('reponse', q.a * q.b)]] }; },
    verifier: function (q, r) { return MEP.relatifs4N1.verifier(exo.modele(q), r); },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)); },
    explication: function (q) { return MEP.relatifs4N1.expliquer(q.a, '×', q.b, q.a * q.b); },
    aide: function (zone) { MEP.relatifs4N1.aideRegle(zone, '×', ['−12 × (−3) = 36 : même signe, le produit est positif.', '20 × (−4) = −80 : 20 est positif, même si son signe + n’est pas écrit. Les signes sont contraires.']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
