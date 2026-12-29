/*
 * 5G6s1ex6.js — « Prismes droits et longueurs égales »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Deux dessins de prismes par base. Rangs des sommets : une base, puis l'autre dans le même ordre.
  const PRISMES = {
    triangle: { nature: 'Ce solide est un prisme droit à base triangulaire. Les trois côtés de sa base ont des longueurs différentes, et ses arêtes latérales ont encore une autre longueur.', dessins: [{ base: [[0, 0], [4.6, 0], [1.2, 3.4]], h: 5.5, a: 28 }, { base: [[0, 0], [5.6, 0], [4.4, 4]], h: 3.2, debout: true, a: 40 }],
      classes: [['01', '34'], ['12', '45'], ['02', '35'], ['03', '14', '25']] },
    losange: { nature: 'Les bases de ce prisme droit sont des losanges. Ses arêtes latérales sont plus longues que les côtés des losanges.', dessins: [{ base: [[0, 0], [3, 0], [4.2, 2.75], [1.2, 2.75]], h: 9, a: 17 }, { base: [[1.7, 0], [3.4, 2.4], [1.7, 4.8], [0, 2.4]], h: 9, a: 25 }],
      classes: [['01', '12', '23', '03', '45', '56', '67', '47'], ['04', '15', '26', '37']] },
    trapeze: { nature: 'Les bases de ce prisme droit sont des trapèzes isocèles. Leurs côtés obliques, leurs côtés parallèles et les arêtes latérales ont des longueurs différentes.', dessins: [{ base: [[0, 0], [6.4, 0], [5, 2.4], [1.4, 2.4]], h: 9.6, a: 42 }, { base: [[0, 2.4], [6.4, 2.4], [5, 0], [1.4, 0]], h: 9.6, a: 42 }],
      classes: [['12', '03', '56', '47'], ['23', '67'], ['01', '45'], ['04', '15', '26', '37']] },
    // Vue moins inclinée : à 45°, une grande diagonale se confondrait avec une fuyante.
    cube: { nature: 'Ce solide est un cube.', dessins: [{ pave: [4, 4, 4], a: 25, k: .55 }], classes: [['01', '45', '67', '23', '03', '47', '56', '12', '26', '15', '04', '37'], ['06', '17', '24', '35']], extra: ['06', '17', '24', '35'] },
    pave: { nature: 'Ce solide est un pavé droit. Sa longueur, sa largeur et sa hauteur sont différentes.', dessins: [{ pave: [7, 4, 5] }], classes: [['07', '34', '16', '25'], ['05', '14', '36', '27']], extra: ['07', '34', '16', '25', '05', '14', '36', '27'] }
  };
  const FIGURES = ['triangle', 'losange', 'trapeze', 'cube', 'pave'];
  const rangs = function (s) { return s.split('').map(Number); };

  const exo = {
    id: '5G6s1ex6',
    titre: 'Prismes droits et longueurs égales',
    questions: 5,
    essais: 2,
    modules: ['figures', 'choix', 'exercices/communs/6G7solides'],
    remarques: { vide: 'Il faut sélectionner des segments !' },
    messages: {
      incomplet: 'C’est bien mais ta réponse est incomplète !',
      trop: 'Tu as sélectionné trop de segments !',
      partiel: function (q, r) { const n = MEP.solides.compter(r, exo.solution(q)).bonnes; return n === 1 ? 'Un segment est juste !' : MEP.solides.nombre(n) + ' segments sont justes !'; },
      faux: 'Faux !'
    },
    tirer: function (numero, alea) {
      const f = FIGURES[numero - 1], p = PRISMES[f], c = alea.entier(0, p.classes.length - 1), d = alea.entier(65, numero === 1 ? 80 : 82);
      const n = numero === 1 ? 6 : 8, lettres = [];
      for (let i = 0; i < n; i++) lettres.push(String.fromCharCode(d + i));
      return { figure: f, dessin: alea.entier(0, p.dessins.length - 1), classe: c, lettres: lettres, donne: alea.un(p.classes[c]) };
    },
    solide: function (q) {
      const d = PRISMES[q.figure].dessins[q.dessin], S = MEP.solides;
      return d.pave ? S.pave(d.pave[0], d.pave[1], d.pave[2]) : S.prisme(d.base, d.h, d.debout);
    },
    segments: function (q) { return MEP.solides.aretes(exo.solide(q)).map(function (s) { return s.slice().sort().join(''); }).concat(PRISMES[q.figure].extra || []); },
    nom: function (q, s) { return MEP.solides.nomArete(q.lettres[s[0]], q.lettres[s[1]]); },
    noms: function (q, liste) { return liste.filter(function (s) { return s !== q.donne; }).map(function (s) { return exo.nom(q, s); }).sort(); },
    solution: function (q) { return exo.noms(q, PRISMES[q.figure].classes[q.classe]); },
    verifier: function (q, r) {
      if (!r.length) return 'vide';
      const bon = exo.solution(q), c = MEP.solides.compter(r, bon);
      if (!c.fausses) return c.manque ? 'incomplet' : 'juste';
      return r.length > bon.length ? 'trop' : c.bonnes ? 'partiel' : 'faux';
    },
    explication: function (q) {
      const c = q.classe, base = 'Les deux bases d’un prisme droit sont superposables', faces = 'Les faces latérales d’un prisme droit sont des rectangles : les arêtes latérales ont toutes la même longueur.';
      const quoi = q.figure === 'triangle' ? (c < 3 ? base + ' : à chaque côté d’une base correspond un côté de même longueur sur l’autre base.' : faces)
        : q.figure === 'losange' ? (c ? faces : base + ' et les quatre côtés d’un losange ont la même longueur : huit arêtes ont donc la même longueur.')
          : q.figure === 'trapeze' ? (c === 3 ? faces : c ? base + ' : à chaque côté parallèle d’une base correspond un côté de même longueur sur l’autre base.' : base + ' et les deux côtés obliques d’un trapèze isocèle ont la même longueur.')
            : q.figure === 'cube' ? (c ? 'Ces segments joignent deux sommets opposés du cube, en passant par l’intérieur : ils ont tous la même longueur.' : 'Les faces d’un cube sont des carrés superposables : ses douze arêtes ont la même longueur.')
              : 'Ces segments sont les diagonales de deux faces opposées. Ces faces sont deux rectangles superposables, et les deux diagonales d’un rectangle ont la même longueur.';
      const l = exo.solution(q);
      return quoi + (l.length > 1 ? ' Segments' : ' Segment') + ' de même longueur que ' + exo.nom(q, q.donne) + ' : ' + l.join(', ') + '.';
    },
    exemples: function (q) {
      const bon = exo.solution(q), faux = exo.noms(q, exo.segments(q)).filter(function (n) { return bon.indexOf(n) < 0; }), cas = [[[faux[0]], 'faux'], [bon.concat(faux[0]), 'trop'], [[], 'vide']];
      return bon.length > 1 ? cas.concat([[bon.slice(1), 'incomplet'], [bon.slice(1).concat(faux[0]), 'partiel']]) : cas;
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, PRISMES[q.figure].nature),
        h('p', {}, ['Désigne tous les autres segments ayant, dans la réalité, la même longueur que le segment ', h('strong', {}, exo.nom(q, q.donne)), '.']),
        h('p', { 'class': 'mode' }, 'Touche les segments sur la figure, ou coche leurs noms.'), champ('reponse')];
    },
    saisie: function (q) { return MEP.solides.listeCases(exo.noms(q, exo.segments(q)), 3); },
    figure: function (q, zone, champ) {
      const S = MEP.solides, f = PRISMES[q.figure], d = f.dessins[q.dessin], solide = exo.solide(q), segments = {};
      const svg = S.feuille(zone, 560, 420, 'Solide ' + q.lettres.join('') + ' en perspective cavalière');
      const points = S.dessiner(svg, solide, S.cadrer(solide, [45, 40, 470, 340], { a: d.a || 45, k: d.k || .5 }), { lettres: q.lettres, segments: (f.extra || []).map(rangs), arete: rangs(q.donne) });
      exo.segments(q).forEach(function (s) { if (s !== q.donne) segments[exo.nom(q, s)] = rangs(s).map(function (i) { return points[i]; }); });
      const choix = S.choisir(svg, segments, champ('reponse'), { code: f.extra ? .4 : .5 });
      return { corriger: function () { choix.corriger(exo.solution(q)); }, bloquer: choix.bloquer };
    },
    aide: function (zone) {
      const S = MEP.solides, solide = S.prisme([[0, 0], [5, 0], [5, 2.4], [2.4, 4], [0, 2.4]], 5), svg = S.feuille(zone, 380, 210, 'Prisme droit à base pentagonale', 'schema');
      S.dessiner(svg, solide, S.cadrer(solide, [60, 15, 260, 180], { a: 18 }));
      S.puces(zone, ['Sur une perspective, les longueurs sont déformées : ne te fie pas à la règle. Pense au vrai solide.',
        'Les faces latérales d’un prisme droit sont des rectangles. Dans un rectangle, les côtés opposés ont la même longueur.',
        'Les deux bases sont superposables : chaque côté de l’une se retrouve sur l’autre. Regarde aussi si la base a des côtés égaux (losange, trapèze isocèle, carré).',
        'Passe d’une face à la face voisine, sans oublier les arêtes cachées, en pointillés.',
        'Un segment qui traverse une face, ou l’intérieur du solide, n’est pas une arête : cherche ceux qui sont placés de la même façon.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
