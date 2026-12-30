/*
 * 4N3s6ex8.js — « Donner l’écriture scientifique »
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
    id: '4N3s6ex8',
    titre: 'Donner l’écriture scientifique',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    essais: 2,
    get remarques() { return Object.assign({}, MEP.ecritures4N3.REMARQUES, { vide: 'Il faut compléter les deux cases !' }); },
    messages: { pas_scientifique: 'Ce n’est pas l’écriture scientifique !', e1: 'Une erreur !', e2: 'Deux erreurs !' },
    // Questions 1 à 5 : un nombre décimal ; questions 6 à 10 : une écriture a × 10ⁿ.
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, P = MEP.puissances4N3;
      const l = [[2, 5, 'u', 0], [2, 6, 'd', -1], [-4, -2, 'd', -1], [-5, -3, 'T', -2], [-5, -3, 'd', -1, -1], [4, 8, 'u', 0], [6, 9, 'n', -1], [-4, -1, 'T', -2], [-7, -4, 'T', -2], [-4, -1, 'n', -1, -1]][numero - 1];
      const m = (l[2] === 'n' ? alea.entier(1, 9) * 10 + alea.entier(1, 9) : E.chiffres(l[2], alea)) * (l[4] || 1), p = alea.entier(l[0], l[1]), s = numero < 6 ? 0 : p + alea.signe() * alea.entier(1, numero === 10 ? 2 : 3);
      const f = E.v(m, l[3]), a = E.v(m, l[3] + p - s), c = numero < 6 ? a : E.ecrire(a, s), k = p - s, sens = k > 0 ? 'gauche' : 'droite', r = Math.abs(k);
      const place = ['On place la virgule après le premier chiffre différent de 0 : elle se déplace de ' + r + ' rang' + (r > 1 ? 's' : '') + ' vers la ' + sens + '. ', '$' + a + ' = ' + E.ecrire(f, k) + '$'];
      return { corps: ['Donne l’écriture scientifique :', '$' + c + ' = {m}×10^({e})$'], t: { m: f, e: P.n(p) }, sci: ['m', 'e'],
        expl: numero < 6 ? place : place.concat('=' + c + ' = ' + f + '×' + E.dix(k) + '×' + E.dix(s) + ' = ' + E.ecrire(f, p)) };
    },
    aide: function (zone) { MEP.ecritures4N3.aideTrouver(zone); }
  };

  // Calcul à compléter : voir MEP.ecritures4N3.grille.
  ['verifier', 'fautes', 'solution', 'exemples', 'autresJustes', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.ecritures4N3.grille; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
