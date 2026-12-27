/*
 * 6G1s2ex4.js — « Retrouver une droite, demi-droite ou un segment (bis) »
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
    const g1 = MEP.g1;
    return g1.repasserLigne({
      id: '6G1s2ex4',
      titre: 'Retrouver une droite, demi-droite ou un segment (bis)',
      tirer: function (numero, alea) {
        const n = alea.entier(numero < 4 ? 1 : 2, 10), p = alea.parmi(n, 'ABCDEFGHIJMNR'.split('')), d = alea.parmi(2, 'tuvwxyz'.split('')), libre = 550 - 40 * (n - 1), x = [];
        for (let k = 0; k < n; k++) x.push(alea.entier(0, libre)); // points à 40 unités au moins l'un de l'autre
        const l = { noms: [d[0]].concat(p, d[1]), p: [45].concat(x.sort(function (a, b) { return a - b; }).map(function (v, k) { return 85 + v + 40 * k; }), 675).map(function (v) { return [v, 200]; }) };
        // Q4 et Q7 : segment en toutes lettres ; Q5 et Q6 : « la partie suivante » ; Q8 à Q10 : demi-droite ou droite en toutes lettres.
        const forme = numero < 4 ? 'signes' : numero === 5 || numero === 6 ? 'partie' : 'mots', points = function (e) { return p.indexOf(e[1]) >= 0 && p.indexOf(e[2]) >= 0; };
        const nature = numero === 4 || numero === 7 ? 'segment' : alea.un(['droite', 'demi-droite'].concat(numero < 8 && n > 1 ? 'segment' : []));
        const parties = [];
        for (let i = 0; i <= n; i++) for (let j = i + 1; j <= n + 1; j++) if (g1.nature(l, i, j) === nature && (forme !== 'mots' || g1.ecritures(l, i, j).some(points))) parties.push([i, j]);
        const ij = alea.un(parties);
        return { lignes: [l], ligne: 0, i: ij[0], j: ij[1], ecriture: alea.un(g1.ecritures(l, ij[0], ij[1]).filter(function (e) { return forme !== 'mots' || points(e); })), forme: forme };
      }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G1', '6G1plan'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G1.js, exercices/communs/6G1plan.js
