/*
 * 3N7s3ex1.js — « Génération de fonctions »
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
    id: '3N7s3ex1',
    titre: 'Génération de fonctions',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'nombres', 'nombres-reels', 'figures', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs'],
    get remarques() { return C().MAL; },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return alea.parmi(5, ['hauteur', 'trapeze', 'cuve', 'ote', 'rectangle', 'fahrenheit', 'carres', 'pyramide']); },
    tirer: function (numero, alea, partie) { return C().tirer(partie.serie[numero - 1], alea); },
    verifier: function (q, r) { return C().verifier(q, r); },
    solution: function (q) { return C().solution(q); },
    explication: function (q) { return C().expliquer(q); },
    exemples: function (q) { return C().exemples(q); },
    consigne: function (q, champ) { return C().enonce(q, champ); },
    saisie: function () { return C().SAISIE; },
    figure: function (q, zone) { C().figure(q, zone); },
    aide: function (zone) { F().blocs(['Exprime d’abord chaque longueur utile en fonction de $x$. Si $M$ est sur $[RS]$ avec $RS = 9$ et $RM = x$, alors $MS = 9 − x$.', 'Applique ensuite la formule qui convient :', 'Aire d’un triangle : $("base"×"hauteur")/2$. Aire d’un trapèze : $(("grande base"+"petite base")×"hauteur")/2$.', 'Volume d’un pavé droit : $"aire de la base"×"hauteur"$. Volume d’une pyramide : $("aire de la base"×"hauteur")/3$.', 'L’aire d’une surface découpée est une différence d’aires.', 'Exemple : un triangle de base $x$ et de hauteur 12 a pour aire $(x×12)/2 = 6x$. Toute écriture égale est acceptée.']).forEach(function (e) { zone.append(e); }); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
