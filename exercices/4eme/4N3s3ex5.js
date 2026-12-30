/*
 * 4N3s3ex5.js — « Puissances négatives de 10 (découverte) »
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
    id: '4N3s3ex5',
    titre: 'Puissances négatives de 10 (découverte)',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', faux: 'Faux !' },
    preparer: function (alea) { return { p: alea.parmi(2, [-4, -5, -6]) }; },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, s = partie.serie.p, dix = function (n) { return P.v('10^(' + P.n(n) + ')'); };
      if (numero === 1) return { genre: 'cases', corps: ['Complète avec un nombre entier, puis avec un nombre décimal :', '$10^(−1) = 1/{r1} = {r2}$'], t: { r1: '10', r2: '0,1' }, plus: ', ', max: 5, expl: ['$10^(−1)$ est l’inverse de 10 : $10^(−1) = 1/10 = 0,1$.'] };
      if (numero === 2) { const p = alea.entier(3, 6); return { genre: 'cases', corps: ['Complète avec un exposant, un nombre entier, puis un nombre décimal :', '$10^(−' + p + ') = 1/(10^({r1})) = 1/{r2} = {r3}$'], t: { r1: String(p), r2: dix(p), r3: dix(-p) }, plus: ', ', max: 10, expl: ['$10^(−' + p + ')$ est l’inverse de $10^(' + p + ')$ :', '=10^(−' + p + ') = 1/(10^(' + p + ')) = 1/(' + dix(p) + ') = ' + dix(-p)] }; }
      if (numero === 3) { const p = alea.entier(7, 9); return { genre: 'cases', corps: ['Complète :', '10 puissance −' + p + ' s’écrit sous forme décimale de la façon suivante :', '{r1} zéros (la virgule après le premier), puis le chiffre {r2}.'], t: { r1: String(p), r2: '1' }, plus: ',n', max: 3, expl: ['$10^(−' + p + ') = ' + dix(-p) + '$ : il y a ' + p + ' zéros, en comptant celui qui est avant la virgule, puis le chiffre 1.'] }; }
      if (numero === 4) return { genre: 'cases', corps: ['Soit n un entier naturel supérieur ou égal à 2 :', '$10^(−n)$ = 0,0…1 : écriture dans laquelle il y a {reponse} zéros, en comptant aussi celui qui est avant la virgule.'], t: { reponse: 'n' }, plus: ',n', max: 3, expl: ['$10^(−n)$ s’écrit avec n zéros, en comptant celui qui est avant la virgule. Par exemple, $10^(−2) = 0,01$ : il y a 2 zéros.'] };
      return P.dix(s[0], s[1], P.REGLE_DIX_NEGATIF);
    },
    aide: function (zone) { MEP.puissances4N3.aideDix(zone, 0, 10); }
  };

  // Chaque question suit son genre : voir MEP.puissances4N3.genres.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const g = MEP.puissances4N3.genres[q.genre]; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
