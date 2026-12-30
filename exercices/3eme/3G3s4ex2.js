/*
 * 3G3s4ex2.js — « Cube, pavé (bis) »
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
    id: '3G3s4ex2',
    titre: 'Cube, pavé (bis)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'exercices/communs/3G3s4sections'],
    remarques: { vide: 'Tu dois tracer un quadrilatère !', incomplet: 'Il manque des points : tu dois tracer un quadrilatère !', plan: 'Ces quatre points ne sont pas dans un même plan ! Change au moins un point.' },
    messages: { faux: 'Faux !', croise: 'Faux ! Attention à l’ordre des points.' },
    // Coordonnées (0, 1 ou 2) des sommets et des milieux des arêtes.
    SOMMETS: { A: [0, 0, 0], B: [2, 0, 0], C: [2, 2, 0], D: [0, 2, 0], E: [0, 0, 2], F: [2, 0, 2], G: [2, 2, 2], H: [0, 2, 2] },
    MILIEUX: { I: 'AB', J: 'BC', K: 'CD', L: 'DA', M: 'AE', N: 'BF', O: 'CG', P: 'DH', Q: 'EF', R: 'FG', S: 'GH', T: 'HE' },
    // Milieux, et sommets par leurs coordonnées pour qu'on puisse aussi les toucher.
    reperes: function (q) { const s = exo.solide(q), t = MEP.solide(s[0], s[1]), p = {}; t.noms.forEach(function (n, i) { p[n] = t.sommets[i]; }); Object.keys(exo.MILIEUX).forEach(function (n) { p[n] = ['milieu', exo.MILIEUX[n][0], exo.MILIEUX[n][1]]; }); return p; },
    place: function (n) { const m = exo.MILIEUX[n]; return m ? exo.SOMMETS[m[0]].map(function (x, i) { return (x + exo.SOMMETS[m[1]][i]) / 2; }) : exo.SOMMETS[n]; },
    nomEn: function (c) { return 'ABCDEFGHIJKLMNOPQRST'.split('').filter(function (n) { return exo.place(n).join() === c.join(); })[0]; },
    // Toutes les sections par un plan qui passe par le point et qui est parallèle à la direction (0, 1, 2), sans être parallèle à une face.
    sections: function (point, axe) {
      const p = exo.place(point), i = (axe + 1) % 3, j = (axe + 2) % 3, l = [];
      for (let u = 0; u < 3; u++) for (let v = 0; v < 3; v++) {
        if ((u === 1 && v === 1) || u === p[i] || v === p[j]) continue;
        const c = function (a, x, y) { const k = []; k[axe] = a; k[i] = x; k[j] = y; return exo.nomEn(k); };
        l.push([c(0, p[i], p[j]), c(2, p[i], p[j]), c(2, u, v), c(0, u, v)].join(''));
      }
      return l;
    },
    FACES: [['ABCD', 'EFGH', 'MNOP'], ['ABFE', 'CDHG', 'LJRT'], ['BCGF', 'ADHE', 'IKSQ']],
    ARETES: [['AB', 0, ['LJ', 'TR', 'MN', 'CD']], ['FG', 1, ['NO', 'IK', 'AD', 'MP']], ['CG', 2, ['JR', 'KS', 'DH', 'IQ']]],
    preparer: function (alea) {
      const f = alea.parmi(2, exo.FACES);
      return alea.melange([[true, f[0]], [false, f[1]], [true, 0], [true, 1], [false, 2]]);
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1];
      if (typeof s[1] !== 'number') return { cube: s[0], face: alea.un(s[1].slice(0, 2)), point: alea.un(s[1][2].split('')), sections: [s[1][2]] };
      const a = exo.ARETES[s[1]], point = alea.un(alea.un(a[2]).split(''));
      return { cube: s[0], arete: a[0], point: point, sections: exo.sections(point, a[1]) };
    },
    solide: function (q) { return q.cube ? ['cube', { cote: 6 }] : ['pave', { longueur: 7, largeur: 6, hauteur: 8 }]; },
    verifier: function (q, r) { const s = exo.solide(q); return MEP.verifierSection(MEP.solide(s[0], s[1]), r.solide, q.sections, exo.reperes(q)); },
    solution: function (q) { return { solide: q.sections[0].split('').join(' ') }; },
    autresJustes: function (q) { return [].concat.apply([], q.sections.map(function (s) { return MEP.nomsPolygone(s).map(function (l) { return { solide: l.join(' ') }; }); })); },
    exemples: function (q) {
      const l = q.sections[0].split(''), r = function (t) { return { solide: t.split('').join(' ') }; };
      return [[r(l[0] + l[2] + l[1] + l[3]), 'croise'], [r(l.slice(0, 3).join('')), 'incomplet'], [r('ABCG'), 'plan'], [r(q.sections.indexOf('ABGH') < 0 && !(q.arete === 'AB' && 'ABGH'.indexOf(q.point) >= 0) ? 'ABGH' : 'ADGF'), 'faux']];
    },
    explication: function (q) {
      const S = MEP.sections3G3, s = q.sections;
      return S.lignes(q.face ? ['Le plan est parallèle à la face ' + q.face + ' : il coupe les arêtes en leur milieu. La section est ' + s[0] + ', de mêmes dimensions que la face ' + q.face + '.']
        : ['Le plan contient ' + q.point + ' et il est parallèle à [' + q.arete + '] : la section a deux côtés parallèles à cette arête. L’un d’eux passe par ' + q.point + ' : c’est [' + s[0].slice(0, 2) + '].', 'Réponses possibles : ' + s.join(', ') + '.']);
    },
    consigne: function (q) {
      const S = MEP.sections3G3;
      return [S.p('On a coupé le ' + (q.cube ? 'cube' : 'pavé droit') + ' ABCDEFGH par un plan qui contient le point ' + q.point + ' et qui est parallèle à ' + (q.face ? 'la face ' + q.face + '.' : 'l’arête [' + q.arete + '], mais qui n’est parallèle à aucune face.')),
        S.p('Trace un quadrilatère qui peut être cette section : touche ses quatre sommets, dans l’ordre.'), S.p('Les points I, J, K, L, M, N, O, P, Q, R, S et T sont les milieux des arêtes. Tu peux faire tourner le solide.')];
    },
    saisie: function (q) { return { type: 'solides:tourner', solide: exo.solide(q), points: exo.reperes(q), choisir: 'points', ordre: true, nombre: 4, vue: q.cube ? [38, 30] : [34, 17], largeur: 640 }; },
    figure: function (q, zone, champ) { zone.append(champ('solide')); },
    aide: function (zone) {
      const S = MEP.sections3G3, pts = { U: ['sur', 'A', 'B', .3], V: ['sur', 'D', 'C', .3], W: ['sur', 'H', 'G', .3], X: ['sur', 'E', 'F', .3], Y: ['sur', 'D', 'H', .4], Z: ['sur', 'A', 'E', .4] };
      [[['U', 'V', 'W', 'X'], 'UVWX est la section par un plan qui contient U et qui est parallèle à la face ADHE. Elle a la même forme et les mêmes dimensions que cette face.'], [['X', 'W', 'Y', 'Z'], 'XWYZ est la section par un plan qui contient X et qui est parallèle à l’arête [AD], mais à aucune face. Les côtés [XW] et [ZY] sont parallèles à cette arête.']].forEach(function (x) {
        const svg = MEP.svg('svg', { viewBox: '0 0 400 280', 'class': 'figure', role: 'img', 'aria-label': 'Cube et sa section ' + x[0].join('') }), p = {};
        x[0].forEach(function (n) { p[n] = pts[n]; });
        zone.append(svg, S.p(x[1]));
        MEP.dessinerSolide(svg, MEP.solide('cube', { cote: 4, noms: 'ABCDEFGH' }), { points: p, section: { plan: { points: x[0].slice(0, 3) } } });
      });
      zone.append(S.p('Suis le tour du quadrilatère : deux sommets touchés l’un après l’autre doivent être sur une même face du solide.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
