/*
 * 4N1s3ex3.js — « Divisions »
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
    id: '4N1s3ex3',
    titre: 'Divisions',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { const R = MEP.relatifs4N1; return { v: R.permutation(alea, 10), b: R.permutation(alea, 10) }; },
    tirer: function (numero, alea, partie) { const v = alea.signe() * partie.serie.v[numero - 1], b = alea.signe() * partie.serie.b[numero - 1]; return { a: v * b, b: b, v: v }; },
    modele: function (q) { const R = MEP.relatifs4N1; return { titre: 'Calcule.', lignes: [[MEP.nb(q.a).texte() + R.op('÷') + R.par(q.b) + ' = ', R.nombre('reponse', q.v)]] }; },
    verifier: function (q, r) { return MEP.relatifs4N1.verifier(exo.modele(q), r); },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)); },
    explication: function (q) { return MEP.relatifs4N1.expliquer(q.a, '÷', q.b, q.v); },
    aide: function (zone) { MEP.relatifs4N1.aideRegle(zone, '÷', ['−48 ÷ (−12) = 4 : même signe, le quotient est positif.', '60 ÷ (−15) = −4 : 60 est positif, même si son signe + n’est pas écrit. Les signes sont contraires.']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
