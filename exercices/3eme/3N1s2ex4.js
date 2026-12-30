/*
 * 3N1s2ex4.js — « Algorithme d’Euclide »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '3N1s2ex4',
    titre: 'Algorithme d’Euclide',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 2,
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Trois couples de nombres, à 5, 4 et 6 divisions : questions 1 à 6, 7 et 8, 9 et 10.
    preparer: function (alea) {
      const A = MEP.arithmetique3N1;
      return [5, 4, 6].map(function (k) {
        let n, m;
        do { n = alea.entier(100, 999); m = alea.entier(100, 999); } while (n <= m || A.euclide(n, m).length !== k || A.pgcd(n, m) <= 10);
        return [n, m];
      });
    },
    tirer: function (numero, alea, partie) {
      const c = partie.serie[numero < 7 ? 0 : numero < 9 ? 1 : 2];
      return { numero: numero, n: c[0], m: c[1], genre: numero < 6 ? 'une' : numero === 7 || numero === 9 ? 'toutes' : 'pgcd' };
    },
    COLONNES: [['a', 'dividende'], ['b', 'diviseur'], ['q', 'quotient'], ['r', 'reste']],
    attendu: function (q) {
      const A = MEP.arithmetique3N1, l = A.euclide(q.n, q.m), o = {};
      if (q.genre === 'pgcd') return { g: [A.pgcd(q.n, q.m), 'PGCD'] };
      l.forEach(function (x, i) {
        if (q.genre === 'toutes' || i === q.numero - 1) exo.COLONNES.forEach(function (c, j) { if (q.genre === 'toutes' || j > 1) o[c[0] + i] = [x[j], 'Division ' + (i + 1) + ', ' + c[1], { max: 3 }]; });
      });
      return o;
    },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1, att = exo.attendu(q), l = A.euclide(q.n, q.m), G = 'PGCD(' + q.n + ' ; ' + q.m + ')';
      const tableau = A.tableauEuclide((q.genre === 'une' ? l.slice(0, q.numero) : l).map(function (x, i) { return x.map(function (v, j) { const n = exo.COLONNES[j][0] + i; return att[n] ? A.petit(champ, n, 60) : v; }); }));
      if (q.genre === 'pgcd') return [A.p('On a appliqué l’algorithme d’Euclide aux nombres ' + q.n + ' et ' + q.m + ' :'), tableau, A.p('On en conclut que ' + G + ' = {g}', champ)];
      return [A.p('On souhaite calculer le PGCD de ' + q.n + ' et de ' + q.m + ' à l’aide de l’algorithme d’Euclide.'), A.p(q.genre === 'toutes' ? 'Complète le tableau des divisions euclidiennes successives :' : 'Effectue la division euclidienne ' + (q.numero > 1 ? 'suivante ' : '') + 'de ' + l[q.numero - 1][0] + ' par ' + l[q.numero - 1][1] + ' et complète la dernière ligne du tableau :'), tableau];
    },
    saisie: function (q) { return MEP.arithmetique3N1.saisie(exo.attendu(q)); },
    verifier: function (q, r) { return MEP.arithmetique3N1.juger(r, exo.attendu(q)).code; },
    fautes: function (q, r) { return MEP.arithmetique3N1.juger(r, exo.attendu(q)).fautes; },
    solution: function (q) { return MEP.arithmetique3N1.solution(exo.attendu(q)); },
    exemples: function (q) { return MEP.arithmetique3N1.exemples(exo.attendu(q)); },
    explication: function (q) {
      const A = MEP.arithmetique3N1, l = A.euclide(q.n, q.m), x = l[q.numero - 1];
      if (q.genre === 'une') return A.ps([A.egalite(x) + ' et ' + x[3] + ' < ' + x[1] + '.']);
      if (q.genre === 'pgcd') return A.ps(['Le PGCD est le dernier reste différent de 0 : PGCD(' + q.n + ' ; ' + q.m + ') = ' + A.pgcd(q.n, q.m) + '.']);
      return [A.p('À chaque ligne, le dividende est le diviseur de la ligne précédente et le diviseur est le reste de la ligne précédente :'), A.ul(l.map(A.egalite))];
    },
    aide: function (zone) { MEP.arithmetique3N1.aideEuclide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
