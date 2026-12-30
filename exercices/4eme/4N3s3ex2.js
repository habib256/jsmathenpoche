/*
 * 4N3s3ex2.js — « Puissance de 1 ou −1 (application) »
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
    id: '4N3s3ex2',
    titre: 'Puissance de 1 ou −1 (application)',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Dix cas différents parmi treize.
    preparer: function (alea) { return { cas: alea.parmi(10, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]) }; },
    tirer: function (numero, alea, partie) {
      const c = partie.serie.cas[numero - 1], P = MEP.puissances4N3, n = alea.entier(3, 18), l = function (b, e, texte) {
        const x = b + '^(' + P.n(e) + ')', v = P.v(x);
        return { genre: 'cases', corps: ['Complète :', '$' + x + ' = {reponse}$'], t: { reponse: v }, plus: '−', max: 3, expl: [texte, '$' + x + ' = ' + v + '$'] };
      };
      const parite = function (m, inverse) { return (inverse ? 'C’est l’inverse d’un produit de ' : 'C’est un produit de ') + m + ' facteurs égaux à −1, et ' + m + ' est un nombre ' + (m % 2 ? 'impair :' : 'pair :'); };
      const UN = 'Toute puissance de 1 est égale à 1 :', ZERO = 'Tout nombre différent de 0, à la puissance 0, est égal à 1 :';
      const oppose = function (e) { return 'L’exposant ' + P.n(e) + ' ne porte que sur 1. On cherche l’opposé de $1^(' + P.n(e) + ')$, qui est égal à 1 :'; };
      const grand = alea.entier(50, 99);
      switch (c) {
        case 1: return l('1', n, UN);
        case 2: return l('1', -n, UN);
        case 3: return l('−1', n, oppose(n));
        case 4: return l('−1', -n, oppose(-n));
        case 5: return l('(−1)', grand, parite(grand));
        case 6: return l('(−1)', n, parite(n));
        case 7: return l('(−1)', -n, parite(n, true));
        case 8: return l('−1', 0, oppose(0));
        case 9: return l('(−1)', 0, ZERO);
        case 10: return l('1', 0, ZERO);
        case 11: return l('1', -1, 'L’inverse de 1 est égal à 1 :');
        case 12: return l('−1', -1, 'L’opposé de l’inverse de 1 est égal à −1 :');
        default: return l('(−1)', -1, 'L’inverse de −1 est égal à −1 :');
      }
    },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.liste(['Un produit de facteurs égaux à 1 est égal à 1.', 'Un produit de facteurs égaux à −1 vaut 1 si le nombre de facteurs est pair, −1 s’il est impair. Exemples : $(−1)×(−1) = 1$ et $(−1)×(−1)×(−1) = −1$.', 'Un exposant négatif donne l’inverse : $a^(−n) = 1/(a^(n))$. Un nombre et son inverse ont le même signe.', 'Pour tout nombre a différent de 0, $a^(0) = 1$.', 'Regarde s’il y a des parenthèses : dans $−a^(n)$, l’exposant ne porte pas sur le signe −. C’est l’opposé de $a^(n)$.']));
    }
  };

  // Chaque question suit son genre : voir MEP.puissances4N3.genres.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const g = MEP.puissances4N3.genres[q.genre]; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
