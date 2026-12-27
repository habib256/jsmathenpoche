/*
 * 6G3s5ex1.js — « Constructions de triangles quelconques »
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
    return G.placerSommet({
      id: '6G3s5ex1',
      titre: 'Constructions de triangles quelconques',
      tirer: function (numero, alea) { return G.tirerTriangle(alea, 40, 99, function () { return 0; }, 355); },
      consigne: function (q) {
        const texte = MEP.html('p', {}, 'À l’aide des instruments, place le point C pour reproduire en vraie grandeur le triangle ABC dont voici le croquis, fait à main levée.');
        const boite = MEP.html('div', { style: 'max-width:360px;margin:auto' }), svg = G.feuille(boite, [0, 0, 320, 165], 'Croquis du triangle ABC : AB = ' + G.cm(q.l.AB, 1) + ', AC = ' + G.cm(q.l.AC, 1) + ', BC = ' + G.cm(q.l.BC, 1), 'schema');
        G.dessiner(svg, { croquis: true, points: { A: [75, 125], B: [255, 118], C: [150, 32] }, polygones: ['ABC'], mesures: { AB: G.cm(q.l.AB, 1), AC: G.cm(q.l.AC, 1), BC: G.cm(q.l.BC, 1) } });
        return [texte, boite];
      }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js
