/*
 * tests/demos/demo137.js — représentant de la somme de deux vecteurs, sur quadrillage puis sur feuille blanche
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const M = function (n) { return String(n).replace('-', '−'); };
  const exo = {
    id: 'demo137',
    titre: 'Tracer la somme de deux vecteurs',
    questions: 6,
    essais: 2,
    modules: ['transformations'],
    remarques: { vide: 'Il faut tracer une flèche !', nul: 'Ta flèche n’a pas de longueur !' },
    messages: { faux: 'Faux !', sens: 'Ta flèche est dans le mauvais sens !', origine: 'La flèche est juste, mais elle doit partir de A !' },
    tirer: function (numero, alea) {
      let u, v;
      do { u = [alea.entier(1, 4), alea.entier(-3, 3)]; v = [alea.entier(-3, 3), alea.entier(-3, 3)]; } while (u[0] * v[1] === u[1] * v[0] || u[0] + v[0] === 0 || Math.abs(u[1] + v[1]) > 4);
      return { u: u, v: v, A: [8, 5], blanc: numero % 3 === 0 };
    },
    consigne: function () { return ['Trace, à partir de A, le représentant du vecteur ', MEP.formule('vec(u)+vec(v)'), '.']; },
    saisie: { type: 'transformations:vecteur', quadrillage: function (q) { return { colonnes: 16, lignes: 10, papier: q.blanc ? 'blanc' : 'carreaux' }; }, copies: true, somme: true, points: function (q) { return [{ p: q.A, nom: 'A', cote: [-16, 14] }]; },
      vecteurs: function (q) { return [{ nom: 'u', de: [1, 4], vers: [1 + q.u[0], 4 + q.u[1]] }, { nom: 'v', de: [4, 6], vers: [4 + q.v[0], 6 + q.v[1]] }]; } },
    figure: function (q, zone, champ) { zone.append(champ('vecteur')); },
    but: function (q) { return [q.u[0] + q.v[0], q.u[1] + q.v[1]]; },
    verifier: function (q, r) { return MEP.comparerVecteurTrace(r, { vecteur: exo.but(q), origine: q.A }, { tolerance: q.blanc ? 0.25 : 0.001 }); },
    solution: function (q) { const s = exo.but(q); return { vecteur: q.A.join(';') + ' ' + (q.A[0] + s[0]) + ';' + (q.A[1] + s[1]) }; },
    explication: function () { return 'On trace le premier vecteur à partir de A, puis le second au bout du premier.'; },
    exemples: function (q) { const s = exo.but(q); return [[{ vecteur: '7;5 ' + (7 + s[0]) + ';' + (5 + s[1]) }, 'origine'], [{ vecteur: '8;5 ' + (8 - s[0]) + ';' + (5 - s[1]) }, 'sens']]; },
    aide: function (zone) { const s = MEP.svg('svg', { viewBox: '0 0 400 170' }); MEP.flecheVecteur(s, [40, 130], [170, 50], { nom: 'a', couleur: '#8a3700' }); MEP.flecheVecteur(s, [170, 50], [330, 110], { nom: 'b', couleur: '#5b2a86' }); MEP.flecheVecteur(s, [40, 130], [330, 110], { couleur: '#0b4f9e' }); zone.append(s, MEP.html('p', {}, 'On met les deux flèches bout à bout. La somme va du début de la première à la fin de la seconde.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
