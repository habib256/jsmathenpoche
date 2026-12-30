/*
 * 3G4s2ex1.js — « Angles dans un cercle (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const depart = function () { return { objets: { O: ['point', 360, 210], A: ['point', 210, 180], c: ['cercle', 'O', 'A'], B: ['symetrique', 'A', 'O'], s: ['segment', 'A', 'B'] }, mobiles: ['A'] }; };
    const degre = function (p) { return Math.round(Math.atan2(C.O[1] - p[1], p[0] - C.O[0]) * 180 / Math.PI); };
    const arc = function (g) { return C.arc({ A: degre(g.point('A')), B: degre(g.point('B')), C: degre(g.point('C')) }, 'ACB'); };
    const mobile = function (m) { // l'arc intercepté est repassé en épais ; les deux mesures sont entières ou en demi-degrés
      return C.cercle({ A: 300, B: 60, C: 150 }, Object.assign(C.segments(['OA', 'OB', 'CA', 'CB']), {
        i: ['angle', 'A', 'C', 'B', { style: '1', rayon: 46, droit: false }],
        s1: ['angle', 'A', 'O', 'B', { style: '2', rayon: 30, droit: false, si: function (g) { return arc(g) <= 180; } }], s2: ['angle', 'A', 'O', 'B', { style: '2', rayon: 30, rentrant: true, si: function (g) { return arc(g) > 180; } }]
      }), { mobiles: [m], conseil: 'Tu peux tirer le point ' + m + '.', accepte: function (g) { return g.distance('A', 'B') > 25 && g.distance('A', 'C') > 25 && g.distance('B', 'C') > 25; },
        mesures: [{ nom: 'Angle au centre AOB', valeur: arc, unite: '°', arrondi: 0 }, { nom: 'Angle inscrit ACB', valeur: function (g) { return arc(g) / 2; }, unite: '°', arrondi: 1 }] });
    };
    return C.exercice({
      id: '3G4s2ex1',
      titre: 'Angles dans un cercle (découverte)',
      tirer: function (numero, alea) { return { numero: numero, m: [alea.entier(95, 175), alea.entier(10, 80), alea.entier(190, 250), alea.entier(95, 125)] }; },
      page: function (q) {
        const n = q.numero, oui = { a: Object.assign(C.liste('oui', [['oui', 'Oui'], ['non', 'Non']]), { boutons: true }) };
        if (n === 1) return {
          figure: { saisie: { type: 'figure-dynamique:outils', outils: ['point', 'nommer'], noms: ['C'], depart: depart() }, solution: MEP.ecrireConstruction({ C: ['sur', 'c', 250] }),
            verifier: function (r) { return MEP.verifierConstruction(depart(), r.figure, function (g) { return !g.existe('C') ? 'absent' : g.egal('OC', 'OA') && g.distance('A', 'C') > 6 && g.distance('B', 'C') > 6 ? true : 'cercle'; }); } },
          texte: ['On considère un cercle de centre O et de diamètre [AB].', 'Place un point C sur ce cercle, puis complète :', '^ACB^ = {a}', '^AOB^ = {b}'], att: { a: C.mesure(90), b: C.mesure(180) }, noms: { a: 'Mesure de l’angle ACB', b: 'Mesure de l’angle AOB' },
          exp: ['Le triangle ABC est inscrit dans le cercle de diamètre [AB], donc il est rectangle en C : ^ACB^ = 90°.', 'O est le milieu du diamètre [AB], donc ^AOB^ est un angle plat : ^AOB^ = 180°.']
        };
        if (n === 2) return { fig: mobile('A'), texte: ['Tire le point A pour lire les mesures des angles ^AOB^ et ^ACB^, puis complète :', 'Si ^AOB^ = ' + q.m[0] + '°, alors ^ACB^ = {a}', 'Si ^AOB^ = {b}, alors ^ACB^ = ' + q.m[1] + '°', 'Si ^AOB^ = ' + q.m[2] + '°, alors ^ACB^ = {c}', 'Si ^AOB^ = {d}, alors ^ACB^ = ' + q.m[3] + '°'],
          att: { a: C.mesure(C.demi(q.m[0])), b: C.mesure(2 * q.m[1]), c: C.mesure(C.demi(q.m[2])), d: C.mesure(2 * q.m[3]) }, exp: 'Sur la figure, la mesure de l’angle inscrit ^ACB^ est toujours la moitié de celle de l’angle au centre ^AOB^, même quand ^AOB^ dépasse 180°.' };
        if (n === 3) return { fig: mobile('A'), texte: ['Observe les mesures, puis complète la conjecture :', 'Si un angle inscrit et un angle au centre interceptent le même {a} de cercle,', 'alors l’angle inscrit semble mesurer la {b} de l’angle au centre.'], att: { a: C.mot('arc'), b: C.motPresque(['moitié'], ['moité', 'moitiée']) },
          exp: 'Si un angle inscrit et un angle au centre interceptent le même arc de cercle, alors l’angle inscrit semble mesurer la moitié de l’angle au centre.' };
        return { fig: mobile(n === 4 ? 'B' : 'C'), texte: ['Conjecture : si un angle inscrit et un angle au centre interceptent le même arc de cercle, alors l’angle inscrit mesure la moitié de l’angle au centre.', 'Tire le point ' + (n === 4 ? 'B' : 'C') + '. La conjecture semble-t-elle toujours vraie ?', '{a}'], att: oui,
          exp: n === 4 ? 'Oui : quelle que soit la position du point B, la mesure de ^ACB^ est la moitié de celle de ^AOB^.' : 'Oui : quelle que soit la position du point C, la mesure de ^ACB^ est la moitié de celle de l’angle au centre qui intercepte le même arc.' };
      },
      remarques: { vide: function (q) { return q.numero > 3 ? 'Tu dois choisir une réponse !' : 'Il faut donner une réponse !'; }, absent: 'Je ne vois pas le point C ! Place-le, puis donne-lui son nom avec l’outil « Nommer ».' },
      messages: { cercle: 'Le point C n’est pas sur le cercle, ou il est en A ou en B !', deforme: 'Le point C n’est sur le cercle qu’à l’œil : touche le cercle pour le placer.' },
      depart: function () { return depart(); },
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1;
        C.vocabulaire(zone);
        C.puces(zone, n === 1 ? ['Pour placer un point sur un cercle, choisis l’outil « Point », puis touche le cercle.', 'Si un triangle est inscrit dans un cercle et a pour côté un diamètre de ce cercle, alors il est rectangle.', 'Un angle plat mesure 180°.'] : ['Tire le point et compare à chaque fois les deux mesures : cherche par quel nombre on passe de l’une à l’autre.', 'Fais plusieurs essais, aussi avec un angle au centre de plus de 180°.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
