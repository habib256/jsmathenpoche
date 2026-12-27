/*
 * 6G3s2ex3.js — « Retrouver les points et les segments »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Un quadrilatère convexe ABCD (sommets rangés en tournant). donne : ce qu'on connaît ; juste : réponses acceptées ; nom : nom employé.
  const QUESTIONS = [
    { donne: 'A', mots: 'sommets opposés', juste: ['C'], nom: 'ABCD' },
    { donne: 'D', mots: 'sommets opposés', juste: ['B'], nom: 'BCDA' },
    { donne: 'B', mots: 'sommets consécutifs', juste: ['A', 'C'], nom: 'CDAB' },
    { donne: 'C', mots: 'sommets consécutifs', juste: ['B', 'D'], nom: 'DABC' },
    { donne: 'AD', mots: 'côtés opposés', juste: ['BC'], nom: 'ABCD' },
    { donne: 'AB', mots: 'côtés opposés', juste: ['DC'], nom: 'ADCB' },
    { donne: 'BC', mots: 'côtés consécutifs', juste: ['CD', 'AB'], nom: 'DCBA' },
    { donne: 'CD', mots: 'côtés consécutifs', juste: ['CB', 'DA'], nom: 'CBAD' },
    { donne: 'BC', mots: 'côtés consécutifs', juste: ['CD', 'AB'], nom: 'BADC' },
    { mots: 'diagonale', juste: ['AC', 'BD'], nom: 'ABCD' }
  ];

  const exo = {
    id: '6G3s2ex3',
    titre: 'Retrouver les points et les segments',
    essais: 2,
    modules: ['figures', 'champs', 'exercices/communs/6G3figures'],
    get remarques() { return MEP.g3.remarquesNom; },
    messages: { genre: 'On te demande un sommet : c’est un point, pas un segment !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const l = MEP.g3.lettres(alea, 4, 4), t = QUESTIONS[numero - 1];
      const nommer = function (s) { return s.split('').map(function (n) { return l['ABCD'.indexOf(n)]; }).join(''); };
      let p;
      do { p = [[alea.entier(60, 340), alea.entier(50, 140)], [alea.entier(60, 340), alea.entier(240, 310)], [alea.entier(400, 660), alea.entier(240, 310)], [alea.entier(400, 660), alea.entier(50, 140)]]; }
      while (!MEP.g3.convexe(p) || !MEP.g3.lisible(p, 0.7, -0.8));
      return { lettres: l, points: p, donne: t.donne ? nommer(t.donne) : '', mots: t.mots, justes: t.juste.map(nommer), nom: nommer(t.nom) };
    },
    verifier: function (q, r) { return MEP.g3.jugerNom(q.justes, r); },
    solution: function (q) { return MEP.g3.ecrireNom(q.justes[0]); },
    autresJustes: function (q) { return MEP.g3.autresNoms(q.justes); },
    explication: function (q) {
      const deux = q.justes.length > 1 ? 'Deux réponses sont justes : ' + q.justes.map(MEP.g3.ecrireNom).join(' et ') + '. ' : '';
      return deux + { 'sommets opposés': 'Deux sommets opposés ne sont pas sur un même côté.', 'sommets consécutifs': 'Deux sommets consécutifs sont les extrémités d’un même côté.', 'côtés opposés': 'Deux côtés opposés n’ont pas de sommet commun.',
        'côtés consécutifs': 'Deux côtés consécutifs ont un sommet commun.', diagonale: 'Une diagonale relie deux sommets opposés.' }[q.mots];
    },
    consigne: function (q) {
      return '{reponse} ' + (q.donne ? 'et ' + MEP.g3.ecrireNom(q.donne) + ' sont deux ' + q.mots : 'est une diagonale') + ' du quadrilatère ' + q.nom + '.';
    },
    saisie: { type: 'champs', touches: function (q) { return MEP.g3.touchesNom(q.lettres); }, max: 4, majuscules: true },
    exemples: function (q) {
      if (q.donne.length === 1) return [[q.donne, 'faux'], ['[' + q.lettres[0] + q.lettres[1] + ']', 'genre'], ['(' + q.justes[0] + ')', 'ecriture']];
      return [[q.donne ? '[' + q.lettres[0] + q.lettres[2] + ']' : '[' + q.lettres[0] + q.lettres[1] + ']', 'faux'], [q.justes[0], 'ecriture'], ['[' + q.lettres[0] + q.lettres[0] + ']', 'double']];
    },
    figure: function (q, zone) {
      const points = {}, l = q.lettres;
      l.forEach(function (n, i) { points[n] = q.points[i]; });
      MEP.g3.dessiner(MEP.g3.feuille(zone, [20, 15, 680, 330], 'Quadrilatère ' + l.join('') + ' et ses diagonales'), { points: points, polygones: [l.join('')], segments: [l[0] + l[2], l[1] + l[3]] });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 360, 170], 'Quadrilatère RUPT et ses diagonales', 'schema');
      MEP.g3.dessiner(svg, { points: { R: [60, 130], U: [90, 35], P: [250, 30], T: [310, 135] }, polygones: ['RUPT'], segments: ['RP', 'UT'] });
      zone.append(h('p', {}, 'Deux sommets consécutifs sont les extrémités d’un même côté : R et U. Deux sommets opposés ne le sont pas : R et P.'),
        h('p', {}, 'Deux côtés consécutifs ont un sommet commun : [RU] et [UP]. Deux côtés opposés n’en ont pas : [RU] et [PT].'),
        h('p', {}, 'Une diagonale relie deux sommets opposés : [RP] ou [UT].'),
        h('p', {}, 'Un sommet s’écrit avec une lettre, un côté ou une diagonale avec deux lettres entre crochets.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
