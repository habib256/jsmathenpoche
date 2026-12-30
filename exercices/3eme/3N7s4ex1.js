/*
 * 3N7s4ex1.js — « Exprimer en fonction de x »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const C = function () { return MEP.calculs3N7; };
  const exo = {
    id: '3N7s4ex1',
    titre: 'Exprimer en fonction de x',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'nombres', 'nombres-reels', 'figures', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs'],
    get remarques() { return C().MAL; },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return alea.melange(['inscrit', 'parallele', 'interieur', 'accoles', 'baignade']); },
    tirer: function (numero, alea, partie) { return C().tirer(partie.serie[numero - 1], alea); },
    verifier: function (q, r) { return C().verifier(q, r); },
    solution: function (q) { return C().solution(q); },
    explication: function (q) { return C().expliquer(q); },
    exemples: function (q) { return C().exemples(q); },
    consigne: function (q, champ) { return C().enonce(q, champ); },
    saisie: function () { return C().SAISIE; },
    figure: function (q, zone) { C().figure(q, zone); },
    aide: function (zone) { F().blocs(['Exprime d’abord chaque longueur utile en fonction de $x$. Si $R$ est sur $[ST]$ avec $ST = 9$ et $SR = x$, alors $RT = 9 − x$.', 'Avec deux droites parallèles, le théorème de Thalès permet d’exprimer une autre longueur en fonction de $x$.', 'L’aire cherchée est parfois une somme ou une différence d’aires : décompose la figure en carrés, rectangles et triangles.', 'Exemple : on enlève un carré de côté $x$ à un rectangle de dimensions 9 et $x$. L’aire restante est $9x − x²$.', 'Toute écriture égale est acceptée, développée ou non.']).forEach(function (e) { zone.append(e); }); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
