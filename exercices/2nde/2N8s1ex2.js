/*
 * 2N8s1ex2.js — « Quantité en fonction d’une autre » : reprend 3N7s1ex2, avec les onze situations et l’équation de la courbe
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const exo = racine.MEP.reprendre({
    id: '2N8s1ex2',
    titre: 'Quantité en fonction d’une autre',
    copie_de: '3N7s1ex2',
    questions: 10,
    toujoursExpliquer: true,
    // Trois des quatre fonctions affines, et les sept autres situations
    preparer: function (alea) { return alea.melange(alea.parmi(3, [6, 9, 10, 12]).concat([2, 3, 4, 5, 7, 8, 11])); },
    explication: function (q) {
      const F = racine.MEP.fonctions3N7, courbes = { 2: 'x³/6', 3: '(4πx³)/3', 4: '√(x − 1)', 5: '(10x)/(10 + x)', 6: '√(3)/2×x', 7: '30 − x²', 8: '√(x² + 16/x²)', 9: '5x', 10: '4 − 3/5×x', 11: '12×sin(x)', 12: '12 − 3x' };
      return F.blocs([F.situation(q).conclusion, 'La courbe représentative de la fonction a pour équation :', racine.MEP.formule('y = ' + courbes[q.s], null, { bloc: true })]);
    }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
