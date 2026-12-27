/*
 * 6N4s1ex5.js — « Des fractions aux parts »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Nombre de parts du rectangle, plus petit et plus grand nombre de parts à colorier.
  const PARTS = [[6, 1, 5], [8, 1, 6], [9, 1, 5], [10, 2, 8], [12, 2, 10], [14, 2, 12], [15, 2, 12], [16, 2, 14], [18, 2, 8], [20, 2, 8]];

  const exo = {
    id: '6N4s1ex5',
    titre: 'Des fractions aux parts',
    essais: 2,
    modules: ['quadrillage', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: { vide: 'Il faut colorier des parts !' },
    messages: {
      faux: function (q, r) { const n = MEP.lirePoints(r.parts).length; return 'Faux ! Tu as colorié ' + n + (n > 1 ? ' parts' : ' part') + ' sur ' + q.den + '.'; },
      numerateur: function (q) { return 'Faux ! Le rectangle n’est pas partagé en ' + q.bas + ' parts, mais en ' + q.den + '.'; }
    },
    // num parts sur den à colorier ; haut/bas : la fraction affichée, simplifiée à partir de la question 5
    tirer: function (numero, alea) {
      const d = PARTS[numero - 1], num = alea.entier(d[1], d[2]), g = numero < 5 ? 1 : MEP.fractions.pgcd(num, d[0]);
      return { num: num, den: d[0], haut: num / g, bas: d[0] / g };
    },
    verifier: function (q, r) {
      const n = MEP.lirePoints(r.parts).length;
      return !n ? 'vide' : n === q.num ? 'juste' : n === q.haut ? 'numerateur' : 'faux';
    },
    grille: function (q) { return MEP.fractions.GRILLES[q.den]; },
    solution: function (q) {
      const l = [], c = exo.grille(q)[0];
      for (let i = 0; i < q.num; i++) l.push([i % c, Math.floor(i / c)]);
      return { parts: MEP.ecrireCases(l) };
    },
    explication: function (q) {
      const F = MEP.fractions, k = q.den / q.bas, fin = 'il faut colorier ' + q.num + (q.num > 1 ? ' parts, n’importe lesquelles.' : ' part, n’importe laquelle.');
      if (k === 1) return ['Le rectangle est partagé en ' + q.den + ' parts égales. Pour ', F.fr(q.haut, q.bas), ', ' + fin];
      return ['Le rectangle est partagé en ' + q.den + ' parts égales. ', F.fr(q.haut, q.bas), ' = ', F.produits(q.haut, k, q.bas, k), ' = ', F.fr(q.num, q.den), ' : ' + fin];
    },
    consigne: function (q) { return ['Colorie ', MEP.fractions.fr(q.haut, q.bas), ' du rectangle. Toutes les parts sont égales.']; },
    saisie: function (q) {
      const g = exo.grille(q);
      return { type: 'quadrillage', colonnes: g[0], lignes: g[1], champs: { parts: { genre: 'cases', etiquette: 'Parts coloriées' } } };
    },
    figure: function (q, zone, champ) { zone.append(champ('quadrillage')); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p(['Exemple : colorier ', F.fr(3, 8), ' de ce rectangle.']));
      F.rectangle(zone, 6, 4, [0, 1, 2, 3, 4, 5, 6, 7, 8], 'Rectangle partagé en 24 parts égales, 9 sont coloriées', 'schema');
      zone.append(F.liste(['On compte les parts : 4 rangées de 6 parts, donc 24 parts égales.', ['On cherche une fraction égale de dénominateur 24 : 8 × 3 = 24, donc ', F.fr(3, 8), ' = ', F.produits(3, 3, 8, 3), ' = ', F.fr(9, 24), '.'], 'On colorie 9 parts, n’importe lesquelles.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
