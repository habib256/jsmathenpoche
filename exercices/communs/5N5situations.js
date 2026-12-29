/*
 * 5N5situations.js — situations de proportionnalité à lire ou à tracer dans un repère (5N5s1ex5 et 5N5s1ex6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres » et « 6N5problemes ». Repère de 10 carreaux sur 8.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // cas : [pas en abscisse, pas en ordonnée, points à lire (rangs des graduations), objet de la phrase]
  MEP.situations = [
    { x: 'Masse (kg)', y: 'Prix (€)', ux: 'kg', uy: '€', intro: function (o) { return 'Le graphique donne le prix ' + o + ' en fonction de la masse.'; }, versY: function (v) { return 'Quel est le prix de ' + v + ' kg ?'; }, versX: function (v) { return 'Quelle masse peut-on acheter avec ' + v + ' € ?'; },
      cas: [[1, 5, [[1, 2], [2, 4], [3, 6], [4, 8]], 'du fromage'], [2, 4, [[2, 3], [4, 6]], 'des pommes'], [2, 3, [[4, 3], [8, 6]], 'des pommes de terre'], [3, 2, [[2, 1], [4, 2], [6, 3], [8, 4], [10, 5]], 'du terreau'], [4, 2, [[3, 1], [6, 2], [9, 3]], 'du ciment'], [5, 1, [[4, 1], [8, 2]], 'du sable']] },
    { x: 'Volume (L)', y: 'Prix (€)', ux: 'L', uy: '€', intro: function () { return 'Le graphique donne le prix d’un carburant en fonction du volume acheté.'; }, versY: function (v) { return 'Quel est le prix de ' + v + ' L ?'; }, versX: function (v) { return 'Quel volume peut-on acheter avec ' + v + ' € ?'; },
      cas: [[10, 15, [[1, 1], [2, 2], [3, 3], [4, 4]]], [10, 6, [[1, 3], [2, 6]]], [10, 8, [[1, 2], [2, 4], [3, 6], [4, 8]]], [5, 3, [[1, 3], [2, 6]]], [20, 17, [[1, 2], [2, 4], [3, 6], [4, 8]]], [4, 7, [[1, 1], [2, 2], [3, 3], [4, 4]]]] },
    { x: 'Nombre d’objets', y: 'Masse (kg)', ux: 'objets', uy: 'kg', intro: function () { return 'Le graphique donne la masse totale d’objets identiques en fonction de leur nombre.'; }, versY: function (v) { return 'Quelle est la masse de ' + v + ' objets ?'; }, versX: function (v) { return 'Combien d’objets ont une masse totale de ' + v + ' kg ?'; },
      cas: [[25, 4, [[1, 2], [2, 4], [3, 6], [4, 8]]], [5, 12, [[2, 3], [4, 6]]], [50, 25, [[4, 3], [8, 6]]], [20, 30, [[2, 1], [4, 2], [6, 3], [8, 4], [10, 5]]], [40, 75, [[3, 1], [6, 2], [9, 3]]], [8, 15, [[4, 1], [8, 2]]]] },
    { x: 'Nombre d’objets', y: 'Volume (cm³)', ux: 'objets', uy: 'cm³', intro: function () { return 'Le graphique donne le volume total d’objets identiques en fonction de leur nombre.'; }, versY: function (v) { return 'Quel est le volume de ' + v + ' objets ?'; }, versX: function (v) { return 'Combien d’objets ont un volume total de ' + v + ' cm³ ?'; },
      cas: [[4, 25, [[1, 2], [2, 4], [3, 6], [4, 8]]], [12, 5, [[2, 3], [4, 6]]], [25, 100, [[4, 3], [8, 6]]], [30, 20, [[2, 1], [4, 2], [6, 3], [8, 4], [10, 5]]], [75, 40, [[3, 1], [6, 2], [9, 3]]], [15, 8, [[4, 1], [8, 2]]]] },
    { x: 'Durée (min)', y: 'Distance (km)', ux: 'min', uy: 'km', intro: function (o) { return 'Le graphique donne la distance parcourue par ' + o + ' à vitesse constante, en fonction de la durée.'; }, versY: function (v) { return 'Quelle distance est parcourue en ' + v + ' min ?'; }, versX: function (v) { return 'Combien de temps faut-il pour parcourir ' + v + ' km ?'; },
      cas: [[7, 5, [[1, 2], [2, 4], [3, 6], [4, 8]], 'une voiture'], [5, 6, [[2, 3], [4, 6]], 'une voiture'], [6, 9, [[4, 3], [8, 6]], 'une voiture'], [8, 5, [[2, 1], [4, 2], [6, 3], [8, 4], [10, 5]], 'un cycliste'], [7, 8, [[3, 1], [6, 2], [9, 3]], 'un cycliste'], [9, 6, [[4, 1], [8, 2]], 'une coureuse']] }
  ];

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
