/*
 * 5G3s3ex8.js — « Caractérisation des carrés »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const definir = function () {
    const V = MEP.g5v;
    return V.exercice({
      id: '5G3s3ex8',
      titre: 'Caractérisation des carrés',
      preparer: function (alea) {
        const faire = function (debut, vrai) { return function (infos) { return { debut: debut, infos: infos, nature: 'carré', vrai: vrai }; }; };
        return alea.melange([].concat(
          alea.parmi(2, V.paires(V.RECTANGLE, V.LOSANGE)).map(faire('parallélogramme', true)),
          alea.parmi(4, V.paires(V.paires(V.PARALLELOGRAMME, V.LOSANGE), V.RECTANGLE)).map(faire('quadrilatère', true)),
          alea.parmi(1, V.paires(V.RECTANGLE, V.LOSANGE)).map(faire('quadrilatère', false)),
          alea.parmi(3, V.paires(V.paires(['unParallele', 'unEgal', 'unAngle'], V.LOSANGE), V.RECTANGLE)).map(faire('quadrilatère', false))));
      },
      aide: function (zone) {
        const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 460, 180], 'Un carré codé et un cerf-volant codé', 'schema');
        MEP.g3.dessiner(svg, { points: { E: [40, 30], F: [160, 30], G: [160, 150], H: [40, 150] }, polygones: ['EFGH'], marques: { EF: 1, FG: 1, GH: 1, HE: 1 }, droits: ['HEF', 'EFG', 'FGH', 'GHE'] });
        MEP.g3.dessiner(svg, { points: { R: [250, 90], S: [310, 30], T: [430, 90], U: [310, 150] }, polygones: ['RSTU'], marques: { RS: 1, UR: 1, ST: 2, TU: 2 } });
        zone.append(h('p', {}, 'Un carré est à la fois un rectangle et un losange. Vérifie donc trois choses, dans cet ordre.'),
          h('ol', {}, ['Est-on sûr que c’est un parallélogramme ?', 'Ce parallélogramme est-il un rectangle ? Il faut un angle droit, ou des diagonales de même longueur.', 'Ce parallélogramme est-il un losange ? Il faut deux côtés consécutifs de même longueur, ou des diagonales perpendiculaires.'].map(function (t) { return h('li', {}, t); })),
          h('p', {}, 'S’il manque le parallélogramme, la phrase est fausse. Exemple : RSTU a deux côtés consécutifs de même longueur, mais ce n’est pas un parallélogramme.'));
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '5G3s3vraifaux'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/5G3s3vraifaux.js
