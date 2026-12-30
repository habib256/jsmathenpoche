/*
 * 4N1s2ex8.js — « Multiplications à trous »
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
    id: '4N1s2ex8',
    titre: 'Multiplications à trous',
    essais: 1,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { const R = MEP.relatifs4N1; return { a: R.permutation(alea, 11), b: R.permutation(alea, 11) }; },
    // Questions 1 à 5 : le signe d'un facteur ; questions 6 à 10 : un facteur entier. Le facteur cherché est tantôt le second (rang 1), tantôt le premier.
    tirer: function (numero, alea, partie) { return { f: [alea.signe() * partie.serie.a[numero - 1], alea.signe() * partie.serie.b[numero - 1]], rang: [1, 0, 1, 0, 1, 1, 0, 1, 0, 1][numero - 1], signe: numero < 6 }; },
    modele: function (q) {
      const R = MEP.relatifs4N1, f = q.f.map(function (n, i) {
        if (i !== q.rang) return R.avecSigne(n);
        return q.signe ? ['( ', R.signe('reponse', n < 0 ? '−' : '+', 'Signe du facteur'), ' ' + Math.abs(n) + ' )'] : ['( ', R.nombre('reponse', n, 'Facteur manquant'), ' )'];
      });
      return { titre: q.signe ? 'Complète par le signe qui convient.' : 'Complète par le facteur qui manque, avec son signe s’il est négatif.', lignes: [[f[0], R.op('×'), f[1], ' = ' + MEP.sommesRelatifs.signe(q.f[0] * q.f[1]).replace('-', '−')]] };
    },
    verifier: function (q, r) { return MEP.relatifs4N1.verifier(exo.modele(q), r); },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)); },
    explication: function (q) {
      const R = MEP.relatifs4N1, p = q.f[0] * q.f[1], connu = q.f[1 - q.rang], n = q.f[q.rang], t = function (x) { return MEP.nb(x).texte(); };
      return 'Le produit est ' + (p < 0 ? 'négatif, donc les deux facteurs sont de signes contraires' : 'positif, donc les deux facteurs sont de même signe') + '. ' + R.avecSigne(connu) + ' est ' + (connu < 0 ? 'négatif' : 'positif') + ', donc l’autre facteur est ' + (n < 0 ? 'négatif' : 'positif') + '. ' +
        (q.signe ? '' : Math.abs(p) + ' ÷ ' + Math.abs(connu) + ' = ' + Math.abs(n) + '. ') + 'On vérifie : ' + R.avecSigne(q.f[0]) + ' × ' + R.avecSigne(q.f[1]) + ' = ' + t(p) + '.';
    },
    aide: function (zone) {
      MEP.relatifs4N1.aide(zone, ['Signe du facteur manquant :', ['si le produit est positif, les deux facteurs sont de même signe ;', 'si le produit est négatif, les deux facteurs sont de signes contraires.'],
        'Exemple : (−15) × ( … ) = +45. Le produit est positif, donc le facteur manquant est négatif comme −15. 15 × 3 = 45. Le facteur manquant est −3.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
