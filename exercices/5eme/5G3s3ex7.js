/*
 * 5G3s3ex7.js — « Caractérisation des rectangles ou des losanges »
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
      id: '5G3s3ex7',
      titre: 'Caractérisation des rectangles ou des losanges',
      preparer: function (alea) {
        const faire = function (nature, vrai) { return function (infos) { return { debut: 'quadrilatère', infos: infos, nature: nature, vrai: vrai }; }; };
        const inutiles = V.paires(['paralleles', 'deuxPE', 'anglesOpposes'], ['milieu']); // deux fois la même chose : parallélogramme
        return alea.melange([].concat(
          alea.parmi(3, V.paires(V.PARALLELOGRAMME, V.RECTANGLE)).map(faire('rectangle', true)),
          alea.parmi(2, V.paires(['unParallele', 'unEgal', 'perpendiculaires'], V.RECTANGLE).concat(inutiles)).map(faire('rectangle', false)),
          alea.parmi(3, V.paires(V.PARALLELOGRAMME, V.LOSANGE)).map(faire('losange', true)),
          alea.parmi(2, V.paires(['unParallele', 'unEgal', 'unAngle'], V.LOSANGE).concat(inutiles)).map(faire('losange', false))));
      },
      aide: function (zone) {
        const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 460, 160], 'Un parallélogramme quelconque et un trapèze isocèle', 'schema');
        MEP.g3.dessiner(svg, { points: { E: [70, 30], F: [210, 30], G: [170, 125], H: [30, 125] }, polygones: ['EFGH'] });
        MEP.g3.dessiner(svg, { points: { R: [300, 30], S: [380, 30], T: [430, 125], U: [250, 125] }, polygones: ['RSTU'], marques: { ST: 1, UR: 1 } });
        zone.append(h('p', {}, 'Avance en deux temps. D’abord, la première information suffit-elle pour dire que c’est un parallélogramme ? Ensuite, l’autre information suffit-elle pour dire que ce parallélogramme est un rectangle, ou un losange ?'),
          h('p', {}, 'Un parallélogramme est un rectangle s’il a un angle droit, ou si ses diagonales ont la même longueur. C’est un losange s’il a deux côtés consécutifs de même longueur, ou si ses diagonales sont perpendiculaires.'),
          h('p', {}, 'Si tu as un doute, cherche un contre-exemple : essaie de dessiner une figure qui a les deux propriétés sans être un rectangle ou un losange. Exemple : RSTU a deux côtés opposés de même longueur, et ce n’est pas un parallélogramme.'));
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '5G3s3vraifaux'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/5G3s3vraifaux.js
