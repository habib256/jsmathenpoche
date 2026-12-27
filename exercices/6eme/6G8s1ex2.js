/*
 * 6G8s1ex2.js — « Unités d’aire (2) »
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
    id: '6G8s1ex2',
    titre: 'Unités d’aire (2)',
    essais: 2,
    modules: ['champs', 'nombres', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', unite: 'Regarde bien l’unité d’aire !' },
    // De 10 à 2n + 9 petits carreaux ; il en faut 2 (dans la largeur, puis dans la hauteur), puis 4 pour une unité.
    tirer: function (numero, alea) {
      const mode = numero < 3 ? 'x' : numero < 6 ? 'y' : 'xy';
      return { mode: mode, cases: MEP.aires.polyomino(alea, 10 + alea.entier(0, 2 * numero - 1), mode === 'y' ? 11 : 20, mode === 'x' ? 8 : 12) };
    },
    aire: function (q) { return MEP.nb(q.cases.length).divise(MEP.aires.fraction(q.mode).par); },
    pieges: function (q) { return [[q.cases.length, 'unite']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.aire(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.aire(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.aire(q), exo.pieges(q)); },
    explication: function (q) {
      const n = q.cases.length, k = MEP.aires.fraction(q.mode).par;
      return 'Il faut ' + k + ' petits carreaux pour faire 1 u.a. La figure en compte ' + n + ' : ' + n + ' ÷ ' + k + ' = ' + exo.aire(q).texte() + '. L’aire est ' + exo.aire(q).texte() + ' u.a.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Dénombre les unités d’aire (u.a.) qui composent la figure coloriée, afin de déterminer son aire.'), p(['Aire : ', champ('reponse'), ' u.a.'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Aire en unités d’aire' },
    figure: function (q, zone) {
      const A = MEP.aires, d = A.quadriller(zone, Object.assign({ cases: q.cases, titre: 'Figure sur quadrillage et unité d’aire' }, A.fraction(q.mode)));
      return { corriger: function () { A.numeroter(d, q.cases); } };
    },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:420px' }), cases = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]];
      zone.append(A.p('L’unité d’aire est plus grande qu’un petit carreau. Cherche d’abord combien de petits carreaux il faut pour la recouvrir.'), d);
      A.numeroter(A.quadriller(d, { colonnes: 7, lignes: 4, gauche: 0, cases: cases, titre: 'Figure de 5 petits carreaux' }), cases);
      zone.append(A.liste(['Exemple : la figure compte 5 petits carreaux.', 'S’il en faut 2 pour une unité d’aire : 5 ÷ 2 = 2,5. L’aire est 2,5 u.a.', 'S’il en faut 4 pour une unité d’aire : 5 ÷ 4 = 1,25. L’aire est 1,25 u.a.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
