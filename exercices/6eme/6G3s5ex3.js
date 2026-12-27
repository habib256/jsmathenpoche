/*
 * 6G3s5ex3.js — « Constructions de triangles quelconques (ter) »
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
    return G.placerTout({
      id: '6G3s5ex3',
      titre: 'Constructions de triangles quelconques (ter)',
      tirer: function (numero, alea) {
        const t = G.tirerTriangle(alea, 20, 69, function () { return 0; }, 310), n = alea.lettres(3), P = {}, l = {};
        n.forEach(function (x, i) { P[x] = t['ABC'[i]]; });
        ['AB', 'AC', 'BC'].forEach(function (s) { l[s.replace(/[ABC]/g, function (c) { return n['ABC'.indexOf(c)]; })] = t.l[s]; });
        return { noms: n, P: P, l: l };
      },
      etapes: function (q) { const n = q.noms; return [G.etapeSegment(q.P, n[0], n[1])].concat(G.etapesTriangle(q.P, n[0], n[1], n[2])); },
      explication: function (q) { return 'On trace un côté, puis on trouve le troisième sommet au croisement de deux arcs de cercle.'; },
      consigne: function (q) { return ['Place les trois sommets du triangle ' + q.noms.join('') + ' tel que ' + G.liste(Object.keys(q.l).map(function (s) { return s + ' = ' + G.cm(q.l[s], 1); })) + '.', MEP.html('p', {}, G.ordre(q.noms))]; },
      aide: function (zone) { G.aideTriangle(zone, 'Trace d’abord un côté à la règle : marque E en face du 0 et F en face du 6.'); }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js
