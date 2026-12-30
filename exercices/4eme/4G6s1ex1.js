/*
 * 4G6s1ex1.js — « Si … Alors … »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PROPRIETES = [
    ['Si un nombre est divisible par 9,', 'alors il est divisible par 3.'],
    ['Si un nombre se termine par 0 ou par 5,', 'alors il est divisible par 5.'],
    ['Si un nombre entier est impair,', 'alors son carré est impair.'],
    ['Si on ajoute deux nombres opposés,', 'alors leur somme est égale à 0.'],
    ['Si deux droites sont parallèles à une même troisième,', 'alors ces deux droites sont parallèles.'],
    ['Si un point appartient à la médiatrice d’un segment,', 'alors ce point est équidistant des extrémités de ce segment.'],
    ['Si un point est équidistant des extrémités d’un segment,', 'alors ce point appartient à la médiatrice de ce segment.'],
    ['Si un quadrilatère est un parallélogramme,', 'alors ses diagonales ont le même milieu.'],
    ['Si les diagonales d’un quadrilatère ont le même milieu,', 'alors ce quadrilatère est un parallélogramme.'],
    ['Si deux nombres relatifs sont de signes contraires,', 'alors leur produit est négatif.']
  ];
  const exo = {
    id: '4G6s1ex1',
    titre: 'Si … Alors …',
    questions: 5,
    remarques: { vide: function (q) { return 'Tu n’as pas répondu ! Tu dois choisir la ' + (q && q.but === 'conclusion' ? 'conclusion' : 'condition') + ' !'; } },
    messages: { condition: 'Faux, c’est la condition !', conclusion: 'Faux, c’est la conclusion !' },
    // La médiatrice vient toujours en premier ; la condition est demandée deux ou trois fois sur cinq.
    preparer: function (alea) {
      const autres = alea.parmi(4, [0, 1, 2, 3, 4, 6, 7, 8, 9]), n = alea.entier(2, 3), buts = alea.melange([0, 1, 2, 3, 4].map(function (i) { return i < n ? 'condition' : 'conclusion'; }));
      return [5].concat(autres).map(function (p, i) { return { p: p, but: buts[i] }; });
    },
    tirer: function (numero, alea, partie) { return Object.assign({}, partie.serie[numero - 1]); },
    verifier: function (q, r) { return !r ? 'vide' : r === q.but ? 'juste' : r; },
    solution: function (q) { return q.but; },
    explication: function (q) {
      const p = PROPRIETES[q.p], h = MEP.html;
      return [h('p', {}, [h('strong', {}, 'La condition : '), p[0] + ' ']), h('p', {}, [h('strong', {}, 'La conclusion : '), p[1]])];
    },
    consigne: function (q) { return q.but === 'condition' ? 'Dans la propriété suivante, choisis la condition pour l’utiliser.' : 'Dans la propriété suivante, choisis ce qu’elle permet de montrer (la conclusion).'; },
    saisie: function (q) { return { type: 'choix', choix: [['condition', PROPRIETES[q.p][0]], ['conclusion', PROPRIETES[q.p][1]]] }; },
    modules: ['choix'],
    aide: function (zone) {
      const h = MEP.html, ligne = function (a, b) { return h('p', {}, ['Si ', h('u', {}, a), ', alors ', h('strong', {}, b), '.']); };
      zone.append(h('p', {}, ['Une propriété a deux parties : ', h('u', {}, 'la condition'), ', qu’il faut vérifier pour l’utiliser, et ', h('strong', {}, 'la conclusion'), ', qu’elle permet de montrer.']),
        h('p', {}, 'Exemples (condition soulignée, conclusion en gras) :'),
        ligne('deux droites sont parallèles et une troisième droite est perpendiculaire à l’une', 'elle est perpendiculaire à l’autre'),
        ligne('deux angles sont opposés par le sommet', 'ils ont la même mesure'), ligne('deux nombres sont impairs', 'leur somme est paire'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
