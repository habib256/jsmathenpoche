/*
 * tests/demos/demo78.js — repère : unités, graduations et champs posés sur les axes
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
    id: 'demo78',
    titre: 'Repère : compléter les graduations',
    questions: 3,
    essais: 2,
    modules: ['repere', 'champs'],
    remarques: { vide: 'Il faut écrire les réponses !', abscisse: 'Il manque l’abscisse !', ordonnee: 'Il manque l’ordonnée !', ecriture: 'Un nombre est mal écrit !' },
    messages: { inverse: 'Tu as échangé l’abscisse et l’ordonnée !', signe: 'Attention aux signes !', unite: 'Regarde ce que vaut une graduation !', faux: 'Faux !' },
    tirer: function (numero, alea) { return { ux: [2, 10, '0.5'][numero - 1], uy: [5, '0.1', 100][numero - 1], i: -alea.entier(2, 4), j: alea.entier(2, 3), nom: alea.lettres(1)[0] }; },
    solution: function (q) { return { x: MEP.nombreRepere(MEP.lireRepere(q.ux).fois(q.i)), y: MEP.nombreRepere(MEP.lireRepere(q.uy).fois(q.j)) }; },
    verifier: function (q, r) {
      const m = function (u, n) { return MEP.lireRepere(u).fois(n); };
      return MEP.fautesCoordonnees([r.x, r.y], [m(q.ux, q.i), m(q.uy, q.j)], { unites: [q.ux, q.uy] });
    },
    exemples: function (q) {
      const n = MEP.nombreRepere, x = MEP.lireRepere(q.ux).fois(q.i), y = MEP.lireRepere(q.uy).fois(q.j);
      return [[{ x: n(x), y: '' }, 'ordonnee'], [{ x: '', y: n(y) }, 'abscisse'], [{ x: '−', y: n(y) }, 'ecriture'], [{ x: n(y), y: n(x) }, 'inverse'], [{ x: n(x.fois(-1)), y: n(y) }, 'signe'], [{ x: n(q.i), y: n(q.j) }, 'unite']];
    },
    explication: function (q) { return 'Une graduation vaut ' + MEP.nombreRepere(q.ux) + ' sur l’axe des abscisses et ' + MEP.nombreRepere(q.uy) + ' sur l’axe des ordonnées.'; },
    consigne: function (q) { return 'Lis les coordonnées du point ' + q.nom + '.'; },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', '−'), max: 5, champs: { x: { etiquette: 'Abscisse' }, y: { etiquette: 'Ordonnée' } } },
    figure: function (q, zone, champ) {
      const m = function (u, n) { return MEP.lireRepere(u).fois(n); };
      const d = MEP.dessinerRepere(zone, { x: { min: m(q.ux, -5), max: m(q.ux, 5), pas: q.ux, ecrire: [0, q.ux] }, y: { min: m(q.uy, -4), max: m(q.uy, 4), pas: q.uy, ecrire: [0, q.uy] }, objets: [['point', m(q.ux, q.i), m(q.uy, q.j), q.nom], ['pointilles', m(q.ux, q.i), m(q.uy, q.j)]] });
      const a = d.ecran(m(q.ux, q.i), 0), b = d.ecran(0, m(q.uy, q.j));
      MEP.surFigure(d.svg, champ('x'), a[0], a[1] + 34);
      MEP.surFigure(d.svg, champ('y'), b[0] + 78, b[1]);
      return { corriger: function () { d.ajouter([['point', m(q.ux, q.i), m(q.uy, q.j)]], 'correction'); } };
    },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -20, max: 20, pas: 5, ecrire: 5 }, y: { min: -3, max: 3 }, objets: [['point', -15, 2, 'M'], ['pointilles', -15, 2, { valeurs: true }]] });
      zone.append(MEP.html('p', {}, 'Ici, une graduation vaut 5 sur l’axe des abscisses et 1 sur l’axe des ordonnées. M est à 3 graduations à gauche de 0 et 2 au-dessus : M (−15 ; 2).'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
