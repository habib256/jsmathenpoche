/*
 * 5G6s2ex5.js — « Perspectives »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Bases dessinées sur le quadrillage, dans le sens des aiguilles d'une montre ; d : décalage de l'autre base.
  const BASES = {
    triangle: [
      { base: [[0, 2], [3, 0], [5, 2]], d: [[0, 4], [0, 5], [4, -4], [3, -4]] },
      { base: [[0, 0], [5, 0], [2, 2]], d: [[0, 4], [0, 3]] }
    ],
    quadrilatere: [
      { base: [[0, 0], [4, 0], [4, 2], [0, 2]], d: [[4, -4], [5, -3]] },
      { base: [[0, 1], [2, 0], [6, 1], [4, 2]], d: [[0, 4], [0, 3]] },
      { base: [[0, 1], [5, 0], [4, 2], [2, 2]], d: [[0, 4], [0, 3]] },
      { base: [[0, 2], [1, 0], [4, 0], [6, 2]], d: [[4, -4], [3, -4]] },
      { base: [[0, 3], [1, 1], [4, 0], [6, 3]], d: [[0, 4], [0, 5]] }
    ],
    hexagone: [
      { base: [[0, 0], [3, 0], [3, 2], [6, 2], [6, 4], [0, 4]], d: [[4, -4], [4, -3]] },
      { base: [[0, 2], [1, 1], [3, 1], [4, 0], [7, 0], [5, 2]], d: [[0, 4], [0, 3]] }
    ],
    pentagone: [
      { base: [[0, 1], [4, 0], [6, 1], [5, 2], [1, 2]], d: [[0, 4], [0, 5]] },
      { base: [[0, 1], [5, 0], [8, 2], [4, 4], [0, 2]], d: [[4, -4], [3, -4]] }
    ]
  };

  const exo = {
    id: '5G6s2ex5',
    titre: 'Perspectives',
    questions: 5,
    essais: 2,
    note: 'dernier', // comme l'original : une base mal placée est corrigée, puis un seul essai ; le point reste possible
    modules: ['solides', 'nombres', 'exercices/communs/5G6perspectives'],
    preparer: function (alea) { const l = alea.parmi(2, [0, 1, 2, 3, 4]); return [['triangle', alea.entier(0, 1)], ['quadrilatere', l[0]], ['quadrilatere', l[1]], ['hexagone', alea.entier(0, 1)], ['pentagone', alea.entier(0, 1)]]; },
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1], f = BASES[s[0]][s[1]], d = alea.un(f.d), n = f.base.length;
      return { nom: s[0], base: f.base, d: d, arete: alea.entier(0, n - 1) };
    },
    // Tous les traits, placés dans le quadrillage, et la taille de celui-ci.
    dessin: function (q) {
      const P = MEP.perspectives5, tous = q.base.concat(q.base.map(function (p) { return [p[0] + q.d[0], p[1] + q.d[1]]; }));
      const min = function (c) { return Math.min.apply(null, tous.map(function (p) { return p[c]; })); }, max = function (c) { return Math.max.apply(null, tous.map(function (p) { return p[c]; })); };
      const t = P.traitsPrisme(q.base.map(function (p) { return [p[0] - min(0) + 1, p[1] - min(1) + 1]; }), q.d);
      t.taille = [max(0) - min(0) + 2, max(1) - min(1) + 2];
      t.donnee = t.aretes[q.arete];
      t.autres = t.aretes.filter(function (a, i) { return i !== q.arete; });
      return t;
    },
    pour: function (q, rang) { // ce qui est déjà tracé et ce qu'il faut tracer, à chaque étape
      const t = exo.dessin(q);
      return rang ? { donnes: t.devant.concat([t.donnee], t.derriere), bon: t.autres, taille: t.taille } : { donnes: t.devant.concat([t.donnee]), bon: t.derriere, taille: t.taille };
    },
    bases: { triangle: 'un triangle', quadrilatere: 'un quadrilatère', hexagone: 'un hexagone', pentagone: 'un pentagone' },
    // Le prisme à représenter, en petit, sans ses arêtes cachées.
    modele: function (q, zone) {
      const t = exo.dessin(q), k = Math.min(300 / t.taille[0], 118 / t.taille[1]), x0 = (720 - k * t.taille[0]) / 2, svg = MEP.svg('svg', { viewBox: '0 0 720 140', 'class': 'schema', role: 'img', 'aria-label': 'Modèle : le prisme à représenter, sans ses arêtes cachées' });
      const e = function (p) { return (x0 + k * p[0]).toFixed(1) + ' ' + (22 + k * p[1]).toFixed(1); };
      zone.append(svg);
      MEP.svg('text', { 'class': 'lettre', x: 90, y: 70, dy: '.35em' }, svg, 'Modèle');
      t.devant.concat(t.derriere, t.aretes).forEach(function (l) { if (l[0] === 'p') MEP.svg('path', { d: 'M' + e(l[1]) + 'L' + e(l[2]), style: 'fill:none;stroke:#1c2733;stroke-width:2.4;stroke-linecap:round' }, svg); });
    },
    temps: function (q) {
      const etape = function (rang, plus) {
        const P = MEP.perspectives5, nom = rang ? 'aretes' : 'base', p = exo.pour(q, rang), bon = MEP.ecrireTraits(p.bon), messages = { style: P.messages.style };
        p.bon.forEach(function (t, i) { messages['e' + (i + 1)] = P.messages['e' + (i + 1)]; });
        return Object.assign({
          messages: messages, remarques: P.remarques,
          saisie: P.saisie(nom, MEP.ecrireTraits(p.donnes), bon, p.taille), ajouter: true,
          figure: function (question, zone, champ) { if (!rang) exo.modele(q, zone); zone.append(champ(nom)); },
          verifier: function (question, r) { return P.verifier(r[nom], bon); },
          solution: function () { const r = {}; r[nom] = bon; return r; },
          exemples: function () { return P.exemples(bon, nom); }
        }, plus);
      };
      const h = MEP.html, n = q.base.length, note = function () { return h('p', { 'class': 'mode' }, 'Touche les deux extrémités d’un trait. Choisis d’abord « plein » ou « pointillé ».'); };
      return [
        etape(0, {
          titre: 'La deuxième base', essais: 1,
          consigne: function () { return [h('p', {}, 'On veut représenter ce prisme droit en perspective cavalière. Sa base est ' + exo.bases[q.nom] + '. Une base et une arête latérale sont déjà tracées.'), h('p', {}, 'Trace l’autre base : ' + n + ' traits.'), note()]; },
          explication: 'Les deux bases sont superposables : on reproduit la première à l’autre bout de l’arête déjà tracée, avec des côtés parallèles et de même longueur. Les côtés cachés sont en pointillé.'
        }),
        etape(1, {
          titre: 'Les arêtes latérales', essais: function (question, reponses, etat) { return etat && etat.echecs ? 1 : 2; },
          consigne: function () { return [h('p', {}, 'Sur le nouveau dessin, achève la représentation du prisme : trace les ' + (n - 1) + ' arêtes latérales qui manquent.'), note()]; },
          explication: 'Les arêtes latérales sont parallèles et de même longueur : chacune joint un sommet d’une base au sommet correspondant de l’autre. Celles qui sont cachées sont en pointillé.'
        })
      ];
    },
    aide: function (zone) {
      MEP.perspectives5.aide(zone, ['prisme', { base: [[0, 0], [5, 0], [4, 3], [1, 3]], hauteur: 4, axe: 'y' }], ['Les deux bases d’un prisme droit sont superposables. Ici, elles sont dessinées avec des côtés parallèles et de même longueur : compte les carreaux.', 'Les arêtes latérales sont toutes parallèles et de même longueur. Chacune joint un sommet d’une base au sommet correspondant de l’autre.', 'Les arêtes que l’on voit sont en trait plein. Les arêtes cachées, derrière le solide, sont en pointillé.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
