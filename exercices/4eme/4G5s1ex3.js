/*
 * 4G5s1ex3.js — « Vocabulaire (prisme, pyramide) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const VUE = [25, 22];
  const seg = function (sorte, liste) { return liste.map(function (n) { return { id: n, sorte: sorte, segment: n.split('') }; }); };
  const cycle = function (b) { return b.split('').map(function (x, i) { return x + b[(i + 1) % b.length]; }); };
  // Pyramide de sommet S : pied de la hauteur, autres segments tracés.
  const pyramide = function (base, sommet, options) {
    const o = options || {}, noms = 'ABCDE'.slice(0, base.length), tetra = base.length === 3, c = cycle(noms), arete = o.pied === 'A';
    const e = [{ id: noms, sorte: 'base', face: noms.split(''), devant: true }].concat(c.map(function (x) { return { id: 'S' + x, sorte: tetra ? 'base' : 'face', face: ['S', x[0], x[1]] }; }));
    return { solide: ['pyramide', Object.assign({ base: base, sommet: sommet, noms: noms + 'S' }, o.dims)], vue: o.vue || VUE, points: o.points || {}, tetra: tetra, arete: arete,
      segments: (arete ? [] : ['S' + o.pied]).concat(o.dansBase || [], o.dansFace || []).map(function (n) { return n.split('').concat('fin'); }), droits: o.droits,
      elements: e.concat(seg('hauteur', ['S' + o.pied]), seg('arete', c.concat(noms.split('').map(function (x) { return 'S' + x; })).filter(function (n) { return n !== 'S' + o.pied; })), seg('dansbase', o.dansBase || []), seg('dansface', o.dansFace || [])) };
  };
  const prisme = function (base, hauteur, axe, vue) {
    const n = base.length, a = 'ABCDE'.slice(0, n), b = 'ABCDEFGHIJ'.slice(n, 2 * n), c = cycle(a), d = cycle(b), h = a.split('').map(function (x, i) { return x + b[i]; });
    return { prisme: true, solide: ['prisme', Object.assign({ base: base, hauteur: hauteur, noms: a + b }, axe ? { axe: axe } : {})], vue: vue, points: {}, segments: [], droits: [a[1] + a[0] + b[0], b[n - 1] + b[0] + a[0], a[0] + a[1] + b[1]],
      elements: [a, b].map(function (f) { return { id: f, sorte: 'base', face: f.split(''), devant: true }; }).concat(c.map(function (x, i) { return { id: x + d[i][1] + d[i][0], sorte: 'face', face: [x[0], x[1], d[i][1], d[i][0]] }; }), seg('hauteur', h), seg('arete', c.concat(d))) };
  };
  const TRIANGLE = [[0, 0], [5, 0], [1.6, 3.8]], TRAPEZE = [[0, 0], [5, 0], [3.4, 3], [.6, 3]], PENTAGONE = [[0, 0], [3.4, -.6], [5, 1.8], [3, 3.8], [-.4, 2.6]];
  const SOLIDES = {
    pyramide: [
      function () { return pyramide([[0, 0], [5, 0], [5, 4], [0, 4]], [2.5, 2, 4.6], { pied: 'O', points: { O: ['milieu', 'A', 'C'] }, dansBase: ['AC', 'BD'], droits: [['S', 'O', 'A']] }); },
      function () { return pyramide([[0, 0], [4.6, .4], [5, 3.6], [-.4, 3.2]], [2.325, 1.674, 5.4], { vue: [-35, 30], dims: { axe: 'x' }, pied: 'O', points: { O: ['intersection', 'A', 'C', 'B', 'D'] }, dansBase: ['AC', 'BD'], droits: [['S', 'O', 'A']] }); },
      function () { return pyramide([[0, 0], [5.4, 0], [4.6, 3.8], [.2, 4]], [2.3, 1.9, 4.8], { vue: [-20, 24], pied: 'H', points: { H: ['milieu', 'A', 'C'], M: ['milieu', 'A', 'B'] }, dansBase: ['AC'], dansFace: ['SM'], droits: [['S', 'H', 'C']] }); },
      function () { return pyramide([[0, 0], [5, 0], [2.4, 4.4]], [2.466666667, 1.466666667, 4.8], { vue: [35, 34], pied: 'G', points: { M: ['milieu', 'B', 'C'], N: ['milieu', 'A', 'C'], G: ['intersection', 'A', 'M', 'B', 'N'] }, dansBase: ['AM', 'BN'], droits: [['S', 'G', 'A']] }); },
      function () { return pyramide([[0, 0], [4.4, 0], [4.4, 4], [0, 4]], [0, 0, 4.4], { vue: [15, 20], pied: 'A', dansBase: ['BD'], droits: ['SAB', 'SAD'] }); }
    ],
    prisme: [
      function (t) { return t ? prisme(TRIANGLE, 6, 'y', [50, 22]) : prisme(TRIANGLE, 4.6, '', [18, 28]); },
      function (t) { return t ? prisme(TRAPEZE, 6, 'x', [55, 30]) : prisme(TRAPEZE, 4.4, '', [10, 24]); },
      function (t) { return t ? prisme(PENTAGONE, 6, 'y', [50, 26]) : prisme(PENTAGONE, 4.6, '', [-15, 20]); }
    ]
  };

  const exo = {
    id: '4G5s1ex3',
    titre: 'Vocabulaire (prisme, pyramide)',
    questions: 5,
    essais: 2,
    modules: ['figures', 'solides', 'zones', 'exercices/communs/4G5s1elements'],
    remarques: { vide: function (q) { return 'Il faut sélectionner ' + (q ? exo.demande(q) : 'un élément') + ' !'; } },
    messages: {
      arete: 'Tu avais sélectionné une arête.', face: 'Tu avais sélectionné une face.', base: function (q) { return 'Tu avais sélectionné ' + (exo.description(q).prisme ? 'une base.' : 'la base.'); },
      hauteur: function (q) { return 'Tu avais sélectionné ' + (q.genre === 'prisme' ? 'une hauteur.' : 'la hauteur.'); }, dansbase: 'Le segment sélectionné est inclus dans la base.', dansface: 'Le segment sélectionné est inclus dans une face.'
    },
    preparer: function (alea) { return alea.melange(alea.parmi(3, [0, 1, 2, 3, 4]).map(function (n) { return ['pyramide', n]; }).concat(alea.parmi(2, [0, 1, 2]).map(function (n) { return ['prisme', n]; }))); },
    tirer: function (numero, alea, partie) { const s = partie.serie[numero - 1]; return { genre: s[0], type: s[1], tour: s[0] === 'prisme' ? alea.entier(0, 1) : 0, demande: alea.un(['hauteur', 'base']) }; },
    description: function (q) { return SOLIDES[q.genre][q.type](q.tour); },
    duSolide: function (q) { return q.genre === 'prisme' ? ' de ce prisme droit.' : ' de cette pyramide.'; },
    demande: function (q) { const une = q.genre === 'prisme' || (q.demande === 'base' && exo.description(q).tetra); return (une ? 'une ' : 'la ') + q.demande; },
    verifier: function (q, r) { return MEP.elements4G5.verifier(exo.description(q), q.demande, r); },
    solution: function (q) { return MEP.elements4G5.solution(exo.description(q), q.demande); },
    autresJustes: function (q) { return MEP.elements4G5.autresJustes(exo.description(q), q.demande); },
    exemples: function (q) { return MEP.elements4G5.exemples(exo.description(q), q.demande); },
    explication: function (q) { 
      const d = exo.description(q), b = d.elements[0].id, n = MEP.elements4G5.bons(d, q.demande);
      if (q.demande === 'base') return d.prisme ? 'Les deux bases de ce prisme sont les faces superposables et parallèles : ' + n.join(' et ') + '.' : d.tetra ? 'Cette pyramide est un tétraèdre : chacune de ses faces est aussi une base.' : 'La base de cette pyramide est ' + b + ' : c’est la seule face qui n’a pas S pour sommet.';
      if (d.prisme) return 'Dans un prisme droit, chaque arête latérale est perpendiculaire aux bases : c’est une hauteur. Ici : ' + n.map(function (x) { return '[' + x + ']'; }).join(', ') + '.';
      return 'La hauteur de cette pyramide est [' + n[0] + '] : elle part du sommet S et est perpendiculaire à la base.' + (d.arete ? ' Ici, c’est aussi une arête.' : '');
     },
    consigne: function (q) { return ['Touche ', MEP.html('strong', {}, exo.demande(q)), exo.duSolide(q)]; },
    large: true,
    saisie: function (q) { return MEP.elements4G5.saisie(exo.description(q)); },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    aide: function (zone) {
      const h = MEP.html, dessin = function (titre, d) { MEP.elements4G5.dessiner(MEP.svg('svg', { viewBox: '0 0 720 420', 'class': 'schema', role: 'img', 'aria-label': titre }, zone), d); }, liste = function (l) { zone.append(h('ul', {}, l.map(function (t) { return h('li', {}, t); }))); };
      dessin('Pyramide de sommet S et de hauteur [SH]', pyramide([[0, 0], [3, 0], [4.4, 2.2], [2.6, 4], [-.6, 2.6]], [1.8, 1.8, 4.6], { pied: 'H', points: { H: ['milieu', 'A', '_I'], _I: ['milieu', 'C', 'D'] }, droits: [['S', 'H', 'A']] }));
      liste(['La base d’une pyramide est la face opposée à son sommet. Une pyramide à base triangulaire est un tétraèdre : n’importe quelle face peut servir de base.', 'La hauteur d’une pyramide est le segment qui part du sommet et qui est perpendiculaire à la base. C’est parfois une arête.', 'Exemple : cette pyramide de sommet S a pour base ABCDE et pour hauteur [SH].', 'Les deux bases d’un prisme sont ses deux faces superposables et parallèles. Le prisme peut être couché.', 'Une hauteur d’un prisme droit est un segment perpendiculaire aux deux bases, qui va de l’une à l’autre.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
