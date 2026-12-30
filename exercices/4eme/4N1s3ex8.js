/*
 * 4N1s3ex8.js — « Quotients à trous »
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
    id: '4N1s3ex8',
    titre: 'Quotients à trous',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Quotient a ÷ b = v ; questions impaires : b manque ; questions paires : a manque.
    preparer: function (alea) { return { v: alea.parmi(9, [1, 2, 3, 4, 5, 6, 7, 8, 9]), b: alea.parmi(9, [1, 2, 3, 4, 5, 6, 7, 8, 9]) }; },
    tirer: function (numero, alea, partie) {
      const s = partie.serie, v = alea.signe() * s.v[numero === 9 ? 2 : numero === 10 ? 0 : numero - 1], b = alea.signe() * s.b[numero === 9 ? 0 : numero === 10 ? 2 : numero - 1];
      return { a: v * b, b: b, v: v, haut: numero % 2 === 0, forme: numero < 5 ? 'ligne' : numero < 9 ? 'fraction' : 'x' };
    },
    modele: function (q) {
      const R = MEP.relatifs4N1, S = MEP.sommesRelatifs, n = q.haut ? q.a : q.b, champ = R.nombre('reponse', n, 'Nombre manquant'), t = function (x) { return q.forme === 'fraction' ? MEP.nb(x).texte() : S.signe(x).replace('-', '−'); }, v = t(q.v); // questions 5 à 8 : sans signe +, comme l'original
      if (q.forme === 'ligne') { const trou = ['( ', champ, ' )']; return { titre: 'Complète.', lignes: [[q.haut ? trou : R.avecSigne(q.a), R.op('÷'), q.haut ? R.avecSigne(q.b) : trou, ' = ' + v]] }; }
      const x = q.forme === 'x' ? MEP.html('i', {}, 'x') : champ, f = q.haut ? { haut: x, bas: t(q.b) } : { haut: t(q.a), bas: x };
      if (q.forme === 'fraction') return { titre: 'Complète.', lignes: [[f, ' = ' + v]] };
      return { titre: ['Trouve la valeur de ', MEP.html('i', {}, 'x'), '.'], lignes: [[f, ' = ' + v], [[MEP.html('i', {}, 'x'), ' = ', champ]]] };
    },
    verifier: function (q, r) { return MEP.relatifs4N1.verifier(exo.modele(q), r); },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)); },
    explication: function (q) {
      const R = MEP.relatifs4N1, t = function (n) { return MEP.nb(n).texte(); };
      return q.haut ? 'Le nombre divisé par ' + t(q.b) + ' donne ' + t(q.v) + ' : c’est le produit ' + t(q.v) + ' × ' + R.par(q.b) + ' = ' + t(q.a) + '.'
        : 'Diviser ' + t(q.a) + ' par le nombre cherché donne ' + t(q.v) + ' : ce nombre est ' + t(q.a) + ' ÷ ' + R.par(q.v) + ' = ' + t(q.b) + '. On vérifie : ' + t(q.a) + ' ÷ ' + R.par(q.b) + ' = ' + t(q.v) + '.';
    },
    aide: function (zone) {
      const f = MEP.fraction, x = function () { return MEP.html('i', {}, 'x'); }, li = function (l) { return MEP.html('span', {}, l); };
      MEP.relatifs4N1.aide(zone, ['Il manque le nombre que l’on divise : on multiplie le quotient par le diviseur.', [li(['… ÷ (−12) = 5 : le nombre manquant est 5 × (−12) = −60.']), li([f(x(), '−12'), ' = −3 : ', x(), ' = −3 × (−12) = 36.'])],
        'Il manque le diviseur : on divise le premier nombre par le quotient.', [li(['(+44) ÷ … = −11 : le nombre manquant est 44 ÷ (−11) = −4.']), li([f('−24', x()), ' = −12 : ', x(), ' = −24 ÷ (−12) = 2.'])]]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
