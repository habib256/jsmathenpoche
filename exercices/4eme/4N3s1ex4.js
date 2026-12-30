/*
 * 4N3s1ex4.js — « Multiplication par 1…0 ou 0,0…1 »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : puissances de 10 du premier facteur, entier du second, puissances de 10 qui le divisent ou le multiplient.
  const BORNES = [[1, 2, 10, 100, -3, -2], [-2, -1, 10, 100, 0, 1], [3, 4, 10, 100, -3, -1], [-3, -1, 10, 100, -1, 1], [2, 4, 10, 100, -4, -2], [3, 4, 100, 1000, -4, -2], [-4, -3, 100, 1000, -1, 1], [4, 5, 100, 1000, -5, -3], [-5, -3, 100, 1000, -3, -1], [5, 6, 100, 1000, -6, -4]];

  const exo = {
    id: '4N3s1ex4',
    titre: 'Multiplication par 1…0 ou 0,0…1',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const b = BORNES[numero - 1], e = alea.entier(b[0], b[1]), k = alea.entier(b[4], b[5]);
      let v;
      do v = alea.entier(b[2], b[3]); while (v % 10 === 0);
      const n = MEP.saisi(MEP.foisDix(String(v), k)), d = MEP.saisi(MEP.foisDix('1', e)), t = alea.melange([n, d]), r = MEP.saisi(MEP.foisDix(String(v), k + e)), z = Math.abs(e), rangs = z + ' rang' + (z > 1 ? 's' : '');
      return { genre: 'cases', corps: ['Donne l’écriture décimale du produit suivant :', '$' + t.join('×') + ' = {reponse}$'], t: { reponse: r }, plus: ', ', max: 14,
        expl: [e > 0 ? 'Multiplier par ' + d + ', c’est rendre le nombre ' + d + ' fois plus grand : la virgule se déplace de ' + rangs + ' vers la droite.' : 'Multiplier par ' + d + ', c’est diviser par ' + MEP.saisi(MEP.foisDix('1', z)) + ' : la virgule se déplace de ' + rangs + ' vers la gauche.', '$' + t.join('×') + ' = ' + r + '$'] };
    },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.liste(['Multiplier par 10, 100, 1 000… : on déplace la virgule de 1, 2, 3… rangs vers la droite, en ajoutant des zéros si c’est nécessaire. Exemples : 36 × 100 = 3 600 et 0,75 × 10 = 7,5.', 'Multiplier par 0,1 ; 0,01 ; 0,001…, c’est diviser par 10, 100, 1 000… : on déplace la virgule de 1, 2, 3… rangs vers la gauche. Exemples : 36 × 0,1 = 3,6 et 7,5 × 0,01 = 0,075.']), P.p('Dans 0,01, compte tous les zéros, avec celui qui est avant la virgule : il y en a 2, comme dans 100.'));
    }
  };

  // Chaque question suit son genre : voir MEP.puissances4N3.genres.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const g = MEP.puissances4N3.genres[q.genre]; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
