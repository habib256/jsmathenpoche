/*
 * 3N3s7ex1.js — « Diagonale d’un carré, d’un cube »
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
    id: '3N3s7ex1',
    titre: 'Diagonale d’un carré, d’un cube',
    questions: 10,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'solides', 'exercices/communs/3N3s7radicaux'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'valeur_exacte', 'rang', 'tronque']); },
    preparer: function (alea) { return { noms: MEP.radicaux3N3s7.noms(4, alea), sommet: alea.un('BCDEFH'.split('')) }; },
    tirer: function (numero, alea, partie) {
      const R = MEP.radicaux3N3s7, s = partie.serie, q = { numero: numero, noms: s.noms, sommet: s.sommet };
      const n = function () { return alea.entier(2, 10); };
      if (numero === 3 || numero === 4) q.noms = R.noms(4, alea);
      if (numero === 3 || numero === 8) { q.a = n(); do q.b = n(); while (q.b === q.a); }
      if (numero === 3) q.noms2 = R.noms(4, alea);
      if (numero === 4) { q.rang = alea.entier(1, 3); do q.a = 2 * n(); while (!MEP.loinDuMilieu(q.a / 2 + '√2', q.rang)); }
      if (numero > 8) q.a = 2 * n();
      if (numero === 8 || numero === 10) q.diagonale = alea.un(['AG', 'BH', 'CE', 'DF']);
      if (numero === 8 || numero === 9) q.arete = alea.un(['AB', 'BC', 'CD']);
      return q;
    },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, N = q.noms, L = N.join(''), AC = N[0] + N[2], tri = N[0] + N[1] + N[2], n = q.numero, s = q.sommet;
      const cube = function (segments, points) {
        return function (q, zone) { MEP.creerSolideTournant(zone, { solide: ['cube', { cote: 4, noms: 'ABCDEFGH' }], vue: [14, 24], dessin: { segments: segments.map(function (c) { return [c[0], c[1], 'fort']; }) } }); };
      };
      const meme = function (t, l) { return t.length === 3 && l.split('').every(function (c) { return t.indexOf(c) >= 0; }); };
      const FACES = { B: ['BG', 'F'], C: ['AC', 'B'], D: ['DG', 'C'], E: ['EG', 'F'], F: ['FA', 'B'], H: ['AH', 'D'] };
      const d = FACES[s][0], o = FACES[s][1], deux = d[0] + d[1] + '² = ' + d[0] + o + '²+' + o + d[1] + '²', cote = { expr: 'a', lettres: 'a', signes: '√²', max: 4 };
      const question = {
        1: function () {
          return { lignes: [L + ' est un carré de côté $a$, où $a$ désigne un nombre positif. On va exprimer la longueur de la diagonale ' + AC + ' en fonction de $a$.', 'On utilise le théorème de Pythagore dans le triangle {t}, rectangle en {s}.'], lettres: N.slice().sort(),
            x: { t: { nom: true, ecrit: tri, max: 3, etiquette: 'Triangle' }, s: { nom: true, ecrit: N[1], max: 1, etiquette: 'Sommet de l’angle droit' } },
            controle: function (r) { return [N[1], N[3]].some(function (c) { return r.s === c && meme(r.t, N[0] + c + N[2]); }) ? '' : 'faux'; },
            autres: [{ t: N[2] + N[3] + N[0], s: N[3] }], faux: [[{ t: tri, s: N[0] }, 'faux'], [{ t: N[0] + N[1] + N[3], s: N[0] }, 'faux'], [{ t: tri, s: N[3] }, 'faux']],
            explication: [L + ' est un carré : on peut se placer dans le triangle ' + tri + ', rectangle en ' + N[1] + ', ou dans le triangle ' + N[0] + N[3] + N[2] + ', rectangle en ' + N[3] + '.'], figure: R.carre(N, { cote: 'a', trait: true }) };
        },
        2: function () {
          return { lignes: ['Dans le triangle ' + tri + ', rectangle en ' + N[1] + ', d’après le théorème de Pythagore, on a :', '$' + AC + '² = ' + N[0] + N[1] + '²+' + N[1] + N[2] + '²$', 'C’est-à-dire : $' + AC + '² = {x}²+{y}²$', 'donc $' + AC + ' = {k}√({n})$'],
            x: { x: cote, y: cote, k: cote, n: { nombre: '2', max: 3 } }, faux: [[{ x: 'a', y: 'a', k: '2a', n: '2' }, 'faux']],
            explication: ['$' + AC + '² = a²+a² = 2a²$, donc $' + AC + ' = √(2a²) = a√2$, car $a$ est positif.'], figure: R.carre(N, { cote: 'a', trait: true }) };
        },
        3: function () {
          const M = q.noms2, D = R.carre(N, { cote: String(q.a), trait: true }), E = R.carre(M, { diagonale: q.b + '√2' });
          return { lignes: ['a) ' + L + ' est un carré de côté ' + q.a + '. Donne la longueur exacte de sa diagonale : $' + AC + ' = {x}$', 'b) ' + M.join('') + ' est un carré de diagonale $' + M[0] + M[2] + ' = ' + q.b + '√2$. Donne la longueur exacte de son côté : $' + M[0] + M[1] + ' = {y}$'],
            x: { x: { reel: q.a + '√2' }, y: { reel: String(q.b) } }, faux: [[{ x: q.b + '√2', y: String(q.a) }, 'faux']],
            explication: ['La diagonale d’un carré de côté $a$ mesure $a√2$.', 'a) $' + AC + ' = ' + q.a + '√2$', 'b) $' + M[0] + M[1] + '×√2 = ' + q.b + '√2$, donc $' + M[0] + M[1] + ' = ' + q.b + '$'],
            figure: function (q, zone) { D(q, zone); E(q, zone); [].forEach.call(zone.querySelectorAll('svg'), function (v) { v.style.maxHeight = '34vh'; }); } };
        },
        4: function () {
          const v = q.a / 2 + '√2', AB = N[0] + N[1], r = ['', 'dixième', 'centième', 'millième'][q.rang];
          return { lignes: [L + ' est un carré de diagonale $' + AC + ' = ' + q.a + '$. Donne la longueur exacte de son côté ' + AB + ', puis sa valeur arrondie au ' + r + '.', 'Valeur exacte : $' + AB + ' = {x}$', 'Valeur arrondie au ' + r + ' : ' + AB + ' ≈ {y}'],
            x: { x: { reel: v }, y: { arrondi: v, rang: q.rang } }, faux: [[{ x: q.a + '√2', y: MEP.saisi(MEP.arrondiReel(q.a + '√2', q.rang)) }, 'faux'], [{ x: MEP.saisi(MEP.arrondiReel(v, 3)), y: MEP.saisi(MEP.arrondiReel(v, q.rang)) }, 'valeur_exacte'], [{ x: v, y: MEP.saisi(MEP.arrondiReel(v, q.rang + 1)) }, MEP.arrondiReel(v, q.rang + 1).egale(MEP.arrondiReel(v, q.rang)) ? 'juste' : 'rang']]
              .concat(MEP.reel(v).tronque(q.rang).egale(MEP.arrondiReel(v, q.rang)) ? [] : [[{ x: v, y: MEP.saisi(MEP.reel(v).tronque(q.rang)) }, 'tronque']]),
            explication: ['$' + AB + '×√2 = ' + q.a + '$, donc $' + AB + ' = ' + q.a + '/√2 = (' + q.a + '√2)/2 = ' + v + '$', AB + ' ≈ ' + MEP.arrondiReel(v, q.rang).texte(q.rang)], figure: R.carre(N, { diagonale: String(q.a) }) };
        },
        5: function () {
          return { lignes: ['ABCDEFGH est un cube d’arête $a$, où $a$ désigne un nombre positif. On va exprimer la longueur de la diagonale AG en fonction de $a$.', 'On utilise le théorème de Pythagore dans le triangle {t}, rectangle en {s}.'], lettres: 'ABCDEFGH'.split(''),
            x: { t: { nom: true, ecrit: 'ABG', max: 3, etiquette: 'Triangle' }, s: { nom: true, ecrit: 'B', max: 1, etiquette: 'Sommet de l’angle droit' } },
            controle: function (r) { return 'BCDEFH'.indexOf(r.s) >= 0 && meme(r.t, 'AG' + r.s) ? '' : 'faux'; },
            autres: 'CDEFH'.split('').map(function (c) { return { t: 'A' + c + 'G', s: c }; }), faux: [[{ t: 'ABG', s: 'A' }, 'faux'], [{ t: 'ABC', s: 'B' }, 'faux'], [{ t: 'AGG', s: 'G' }, 'faux']],
            explication: ['Le côté [AB] est perpendiculaire à la face BCGF, donc à (BG) : le triangle ABG est rectangle en B. On peut aussi choisir le triangle formé par A, G et un autre sommet du cube : il est rectangle en ce sommet.'], figure: cube(['AG']) };
        },
        6: function () {
          return { lignes: ['ABCDEFGH est un cube d’arête $a$. Pour utiliser le théorème de Pythagore dans le triangle A' + s + 'G, rectangle en ' + s + ', il suffit de calculer d’abord $' + d + '²$.', 'Dans le triangle ' + d[0] + o + d[1] + ', rectangle en ' + o + ' : $' + deux + '$', 'C’est-à-dire : $' + d + '² = {x}²+{y}²$', 'donc $' + d + '² = {z}$'],
            x: { x: cote, y: cote, z: { expr: '2a²', lettres: 'a', signes: '²', max: 6 } }, faux: [[{ x: 'a', y: 'a', z: 'a²' }, 'faux'], [{ x: 'a', y: 'a', z: '2a' }, 'faux'], [{ x: 'a', y: 'a', z: 'a²+a²' }, 'non_simplifie']],
            explication: ['$' + d + '² = a²+a² = 2a²$'], figure: cube(['AG', d]) };
        },
        7: function () {
          return { lignes: ['ABCDEFGH est un cube d’arête $a$. On a vu à la question précédente que $' + d + '² = 2a²$.', 'Dans le triangle A' + s + 'G, rectangle en ' + s + ' : $AG² = A' + s + '²+' + s + 'G²$', 'C’est-à-dire : $AG² = {x}²+2a²$', 'donc $AG = {k}√({n})$'],
            x: { x: cote, k: cote, n: { nombre: '3', max: 3 } }, faux: [[{ x: 'a', k: '2a', n: '3' }, 'faux']],
            explication: ['$AG² = a²+2a² = 3a²$, donc $AG = √(3a²) = a√3$, car $a$ est positif.'], figure: cube(['AG', d]) };
        },
        8: function () {
          return { lignes: ['a) ABCDEFGH est un cube d’arête ' + q.a + '. Donne la longueur exacte de la diagonale : $' + q.diagonale + ' = {x}$', 'b) ABCDEFGH est un cube de diagonale $' + q.b + '√3$. Donne la longueur exacte de l’arête : $' + q.arete + ' = {y}$'],
            x: { x: { reel: q.a + '√3' }, y: { reel: String(q.b) } }, faux: [[{ x: q.a + '√2', y: String(q.b) }, 'faux']],
            explication: ['La diagonale d’un cube d’arête $a$ mesure $a√3$.', 'a) $' + q.diagonale + ' = ' + q.a + '√3$', 'b) $' + q.arete + '×√3 = ' + q.b + '√3$, donc $' + q.arete + ' = ' + q.b + '$'], figure: cube([q.diagonale]) };
        },
        9: function () {
          return { lignes: ['ABCDEFGH est un cube de diagonale $AG = ' + q.a + '√3$.', 'Donne la longueur exacte de l’arête : $' + q.arete + ' = {x}$'], x: { x: { reel: String(q.a) } }, faux: [[{ x: String(3 * q.a) }, 'faux']],
            explication: ['La diagonale d’un cube d’arête $a$ mesure $a√3$. Ici $a√3 = ' + q.a + '√3$, donc $' + q.arete + ' = ' + q.a + '$.'], figure: cube(['AG']) };
        },
        10: function () {
          const c = q.a / 2;
          return { lignes: ['La diagonale d’une face d’un cube mesure ' + q.a + ' cm. Combien mesure la diagonale du cube ?', 'Donne la longueur exacte de la diagonale : $' + q.diagonale + ' = {x}$ cm'], x: { x: { reel: c + '√6', aussi: '√' + 6 * c * c } }, autres: [{ x: '√' + 6 * c * c }], faux: [[{ x: q.a + '√3' }, 'faux']],
            explication: ['Notons $a$ l’arête du cube. La diagonale d’une face mesure $a√2 = ' + q.a + '$, donc $a = ' + q.a + '/√2 = ' + R.rac(c, 2) + '$.', '$' + q.diagonale + ' = a√3 = ' + R.rac(c, 2) + '×√3 = ' + R.rac(c, 6) + '$ (en cm)'], figure: cube([q.diagonale]) };
        }
      };
      return [R.champs(question[n]())];
    },
    aide: function (zone) {
      const R = MEP.radicaux3N3s7;
      R.aide(zone, ['Une diagonale partage un carré en deux triangles rectangles. Dans un cube, une arête est perpendiculaire à toute droite tracée dans la face qu’elle rencontre : on trouve ainsi des triangles rectangles.',
        'Exemple : dans un triangle rectangle dont les côtés de l’angle droit mesurent $x$ et $3x$, l’hypoténuse $h$ vérifie $h² = x²+(3x)² = 10x²$, donc $h = √(10x²) = x√(10)$, car $x$ est positif.',
        'La même égalité sert dans l’autre sens : si $x√(10) = 7√(10)$, alors $x = 7$ ; si $x√(10) = 20$, alors $x = 20/√(10) = (20√(10))/10 = 2√(10)$.',
        'Utilise la touche √ pour écrire une racine carrée.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
