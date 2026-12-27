/*
 * 6G3s6ex2.js — « Constructions de rectangles »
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
    const G = MEP.g3;
    return G.quatrieme({
      id: '6G3s6ex2',
      titre: 'Constructions de rectangles',
      nature: 'rectangle',
      outilsPlan: ['crayon', 'gomme', 'regle', 'equerre'],
      modesPlan: ['point', 'segment', 'droite'],
      tirer: function (numero, alea) { return G.tirerRectangle(alea, numero, function () { return alea.entier(20, 109); }, function () { return alea.entier(15, 59); }); },
      etapes: function (q) {
        const n = q.nom, P = q.P, droite = function (s) { return { texte: 'Avec l’équerre, on trace la perpendiculaire à [' + n[1] + n[s] + '] passant par ' + n[s] + '.', instruments: { equerre: G.equerre(P[n[s]], P[n[1]], P[n[3]]) }, objets: [G.droite(P[n[s]], P[n[3]], 'equerre')] }; };
        return [droite(0), droite(2), { texte: 'Les deux droites se coupent en ' + n[3] + '.', objets: [G.point(P[n[3]], n[3])] }];
      },
      explication: function (q) { return 'Un rectangle a quatre angles droits : on trace un angle droit en ' + q.nom[0] + ' et un autre en ' + q.nom[2] + '.'; },
      aide: function (zone) {
        G.dessiner(G.feuille(zone, [0, 0, 360, 185], 'Rectangle EFGH : angles droits en E, F et G', 'schema'), { points: { E: [90, 40], F: [90, 150], G: [270, 150], H: [270, 40] }, segments: ['EF', 'FG'], tirets: ['GH', 'HE'], droits: ['EFG', 'FEH', 'FGH'], centre: [180, 95] });
        G.liseAide(zone, 'Exemple : E, F et G sont donnés, avec un angle droit en F. On cherche H pour que EFGH soit un rectangle.', ['Un rectangle a quatre angles droits.', 'Avec l’équerre, trace la perpendiculaire à [FE] passant par E.', 'Trace aussi la perpendiculaire à [FG] passant par G.', 'H est au croisement des deux droites.'], 'Dans la feuille : pose le coin de l’équerre sur le point, un côté le long du segment, puis choisis le crayon et le mode « Droite ».');
      }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js
