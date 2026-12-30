/*
 * 3G3s5ex1.js — « Assemblages : aire, volume »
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
    id: '3G3s5ex1',
    titre: 'Assemblages : aire, volume',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'calculatrice-scientifique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '^', '√'] },
    // Longueurs en dixièmes de centimètre (questions 1 à 3) ou en centimètres (citernes).
    tirer: function (numero, alea) {
      const q = { numero: numero };
      do {
        if (numero === 1) { q.c = alea.entier(80, 150); q.h = 3 * alea.entier(34, 50); }
        if (numero === 2) { q.r = 3 * alea.entier(9, 16); q.h = alea.entier(q.r, 2 * q.r); }
        if (numero === 3) { q.p = alea.entier(10, 14); q.l = 10 * alea.entier(12, 16); }
        if (numero > 3) { q.r = 3 * alea.entier(10, 20); q.l = alea.entier(Math.max(100, 2 * q.r + 1), 200); }
      } while (numero > 1 && !MEP.loinDuMilieu(exo.calcul(q), numero === 5 ? 2 : 3));
      return q;
    },
    calcul: function (q) { return exo.parties(q).join('+'); },
    parties: function (q) {
      const x = function (n) { return MEP.sections3G3.dix(n); }, m = function (n) { return MEP.sections3G3.dix(n, 2); };
      if (q.numero === 1) return [x(q.c) + '³', '(' + x(q.c) + '²×' + x(q.h) + ')/3'];
      if (q.numero === 2) return ['(π×' + x(q.r) + '²×' + x(q.h) + ')/3', '(2×π×' + x(q.r) + '³)/3'];
      if (q.numero === 3) return ['(π×0,3²×' + x(q.p) + ')/3', 'π×0,3²×' + x(q.l), '(2×π×0,3³)/3'];
      return q.numero === 4 ? ['π×' + m(q.r) + '²×' + m(q.l), '(4×π×' + m(q.r) + '³)/3'] : ['2×π×' + m(q.r) + '×' + m(q.l), '4×π×' + m(q.r) + '²'];
    },
    temps: function (q) {
      const S = MEP.sections3G3, p = S.p, n = q.numero, cm = function (v) { return v === undefined ? '' : S.lire(S.dix(v)) + ' cm'; }, m = function (v) { return S.lire(S.dix(v, 2)) + ' m'; }, aire = n === 5;
      const texte = [, 'Ce solide est formé d’un cube d’arête ' + cm(q.c) + ' et d’une pyramide régulière de même base et de hauteur ' + cm(q.h) + '.',
        'Ce culbuto est formé d’une demi-boule de rayon ' + cm(q.r) + ' et d’un cône de révolution de même rayon et de hauteur ' + cm(q.h) + '.',
        'Ce crayon est formé d’un cône de hauteur ' + cm(q.p) + ', d’un cylindre de longueur ' + cm(q.l) + ' et d’une gomme en forme de demi-boule. Leur rayon est de 0,3 cm. La figure n’est pas à l’échelle.',
        'Cette citerne est formée d’un cylindre et de deux demi-boules de même diamètre.', 'Cette citerne est formée d’un cylindre et de deux demi-sphères de même diamètre.'][n];
      const noms = [, ['du cube', 'de la pyramide'], ['du cône', 'de la demi-boule'], ['du cône', 'du cylindre', 'de la demi-boule'], ['du cylindre', 'des deux demi-boules'], ['du cylindre (sans les bases)', 'des deux demi-sphères']][n];
      const quoi = aire ? 'Aire' : 'Volume', unite = n < 4 ? 'cm³' : aire ? 'm²' : 'm³', calc = exo.calcul(q), rang = aire ? 2 : 3;
      return [S.temps({
        champs: { res: S.nb(calc, { rang: n === 1 ? undefined : rang, max: 9, etiquette: quoi }) },
        consigne: function (champ) { return [p(texte)].concat(n > 3 ? [p('Elle a un diamètre de ' + m(2 * q.r) + ' et une longueur totale de ' + m(q.l + 2 * q.r) + '.')] : [], [p(n === 1 ? 'Calcule la valeur exacte de son volume.' : 'Calcule son ' + (aire ? 'aire totale' : 'volume') + ', ' + (aire ? 'arrondie au centième.' : 'arrondi au millième.')), p([quoi + (n === 1 ? ' = ' : ' ≈ '), S.serre([champ('res'), ' ' + unite])])]); },
        explication: (n > 3 ? ['Rayon : ' + m(2 * q.r) + ' ÷ 2 = ' + m(q.r) + '. Longueur du cylindre : ' + m(q.l + 2 * q.r) + ' − 2 × ' + m(q.r) + ' = ' + m(q.l) + '.', 'Les deux demi-' + (aire ? 'sphères' : 'boules') + ' forment une ' + (aire ? 'sphère.' : 'boule.')] : [])
          .concat(exo.parties(q).map(function (c, i) { return S.f('"' + quoi + ' ' + noms[i] + '" = ' + c); }), [n === 1 ? 'Volume total : ' + S.lire(S.exact(calc)) + ' cm³.' : quoi + ' total' + (aire ? 'e' : '') + ' ≈ ' + S.montrer(calc, rang) + ' ' + unite + '. On n’arrondit qu’à la fin.']),
        figure: function (zone) { exo.dessiner(q, zone, n > 3 ? [m(2 * q.r), m(q.l + 2 * q.r)] : [cm(n === 1 ? q.c : n === 2 ? q.r : 3), cm(n < 3 ? q.h : q.p), n === 3 && cm(q.l)]); }
      })];
    },
    dessiner: function (q, zone, t) {
      const S = MEP.sections3G3, n = q.numero, A = function (l, plus) { return MEP.solide('assemblage', Object.assign({ parties: l }, plus)); };
      if (n === 1) {
        const c = q.c / 10, h = q.h / 10;
        MEP.dessinerSolide(S.svg(zone, 'Cube surmonté d’une pyramide', 420, 440), A([{ genre: 'cube', cote: c }, { genre: 'pyramide', cotes: 4, cote: c, hauteur: h, place: [c / 2, c / 2, c] }]), { noms: false, points: { _S: [c / 2, c / 2, c + h], _H: [c / 2, c / 2, c], _A: [0, 0, 0], _B: [c, 0, 0], _M: [c, c / 2, c] }, segments: [['_S', '_H'], ['_H', '_M']], droits: [['_S', '_H', '_M']], cotes: [['_A', '_B', t[0]], ['_S', '_H', t[1], 'fin', 'gauche']] });
      } else if (n === 2) {
        const r = q.r / 10, h = q.h / 10;
        MEP.dessinerSolide(S.svg(zone, 'Culbuto : une demi-boule surmontée d’un cône', 420, 440), A([{ genre: 'demi-boule', rayon: r, renverse: true }, { genre: 'cone', rayon: r, hauteur: h }]), { noms: false, points: { _O: [0, 0, r], _A: [r, 0, r], _S: [0, 0, r + h] }, segments: [['_O', '_A'], ['_O', '_S']], droits: [['_S', '_O', '_A']], cotes: [['_O', '_A', t[0], 'fin', 'bas'], ['_O', '_S', t[1]]] });
      } else {
        // Solides couchés : z est la hauteur, x la longueur.
        const crayon = n === 3, r = crayon ? 1 : q.r, l = crayon ? 8 : q.l, p = crayon ? 2.6 : q.r, y = -1.35 * r, pts = { _a: [0, 0, y], _b: [r, 0, y], _c: [r + l, 0, y], _d: [r + l + p, 0, y], _e: [r, 0, 0], _f: [r, 0, r], _g: [r + l / 2, 0, r], _h: [r + l / 2, 0, -r] };
        MEP.dessinerSolide(S.svg(zone, crayon ? 'Crayon couché : une demi-boule, un cylindre et un cône' : 'Citerne couchée : un cylindre entre deux demi-boules', 640, 300), A([{ genre: 'demi-boule', rayon: r, renverse: true }, { genre: 'cylindre', rayon: r, hauteur: l }, crayon ? { genre: 'cone', rayon: r, hauteur: p } : { genre: 'demi-boule', rayon: r }], { axe: 'x' }),
          { vue: [18, 0], noms: false, points: pts, cadrer: ['_a', '_d'], marge: 44, cotes: crayon ? [['_b', '_c', t[2], 'fin', 'bas'], ['_c', '_d', t[1], 'fin', 'bas'], ['_e', '_f', t[0]]] : [['_a', '_d', t[1], 'fin', 'bas'], ['_g', '_h', t[0]]] });
      }
    },
    aide: function (zone) {
      const S = MEP.sections3G3;
      S.aide(zone, ['Décompose le solide en solides simples, puis ajoute les volumes (ou les aires des surfaces visibles).', ['Cube d’arête a : ', S.f('V = a³'), '. Pyramide ou cône : aire de la base × hauteur ÷ 3. Cylindre de rayon r et de hauteur h : ', S.f('V = π×r²×h'), '.'], ['Boule de rayon r : ', S.f('V = (4×π×r³)/3'), '. Une demi-boule a un volume deux fois plus petit.'],
        ['Sphère de rayon r : ', S.f('A = 4×π×r²'), '. Surface courbe d’un cylindre : ', S.f('A = 2×π×r×h'), '.'], ['Exemple : un cylindre de rayon 2 cm et de hauteur 5 cm, surmonté d’une demi-boule de même rayon. ', S.f('V = π×2²×5+(2×π×2³)/3'), ', soit environ 79,587 cm³.'], 'Attention : un rayon est la moitié d’un diamètre. N’arrondis qu’à la fin.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
