/*
 * 3G3s6ex2.js — « En fonction de … »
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
    id: '3G3s6ex2',
    titre: 'En fonction de …',
    questions: 10,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'expressions', 'exercices/communs/3G3s4sections'],
    // Cinq figures sur sept ; pour chacune, une valeur puis l'expression en fonction de x. a : coefficient, d : degré, b : constante.
    FIGURES: {
      1: { max: [1, 10], a: 10, b: 60 }, 2: { max: [1, 5], a: 4, b: 120 }, 3: { max: [1, 4], a: -14, b: 210 }, 4: { max: [1, 7], a: -4, b: 32 }, 5: { max: [2, 12], a: 12, b: 0 }, 6: { max: [2, 12], a: 4, b: 0, carre: true }, 7: { max: [2, 9], a: -20, b: 240 }
    },
    TEXTES: {
      1: ['Ce solide est formé d’un cylindre de hauteur 2 cm et d’un cône de même base. L’aire de cette base est 30 cm². La hauteur du cône est x.', 'Volume du solide'],
      2: ['Ce solide est formé de deux pavés droits : l’un de dimensions 5 cm, 6 cm et 4 cm, l’autre de dimensions 2 cm, 2 cm et x.', 'Volume du solide'],
      3: ['Dans le pavé droit ABCDEFGH, on creuse la pyramide OABCD, de hauteur [OL]. AB = 7 cm, AD = 6 cm, AE = 5 cm et OL = x.', 'Volume du solide restant'],
      4: ['ABCDEF est un prisme droit. DEF est un triangle rectangle en D ; DE = 4 cm et DF = 6 cm. AD = 8 cm. M est sur [AD] et AM = x.', 'Volume de la pyramide MDEF'],
      5: ['SABCD est une pyramide régulière de base le carré ABCD. AB = 6 cm et sa hauteur est SH = x.', 'Volume de la pyramide'],
      6: ['Ce solide est formé d’un pavé droit ABCDEFGH et de la pyramide régulière SEFGH, de hauteur 6 cm. ABCD est un carré. AE = 2 cm et AB = x.', 'Volume du solide'],
      7: ['Ce solide est formé d’un pavé droit ABCDEFGH et de la pyramide SEFGH. EF = 10 cm, HE = 6 cm et BF = x. La hauteur totale SI du solide est 12 cm.', 'Volume de la pyramide SEFGH']
    },
    RAISONS: {
      1: ['"Cylindre" : 30×2 = 60', '"Cône" : (30×{x})/3 = {10x}'], 2: ['5×6×4 = 120', '2×2×{x} = {4x}'], 3: ['"Pavé" : 7×6×5 = 210', '"Pyramide" : (7×6×{x})/3 = {14x}'],
      4: ['MD = 8−{x}', 'V = 1/3×(4×6)/2×(8−{x}) = 4×(8−{x})'], 5: ['V = (6²×{x})/3 = 12×{x}'], 6: ['"Pavé" : {x}²×2', '"Pyramide" : ({x}²×6)/3 = 2×{x}²'], 7: ['"Hauteur de la pyramide" : 12−{x}', 'V = (10×6×(12−{x}))/3 = 20×(12−{x})']
    },
    preparer: function (alea) { return alea.parmi(5, [1, 2, 3, 4, 5, 6, 7]).map(function (f) { return { f: f, x: alea.entier(exo.FIGURES[f].max[0], exo.FIGURES[f].max[1]) }; }); },
    tirer: function (numero, alea, partie) { const s = partie.serie[Math.floor((numero - 1) / 2)]; return { valeur: numero % 2 === 1, f: s.f, x: s.x }; },
    calcul: function (q) { const F = exo.FIGURES[q.f]; return F.a * q.x * (F.carre ? q.x : 1) + F.b; },
    expression: function (q) { const F = exo.FIGURES[q.f], m = Math.abs(F.a) + 'x' + (F.carre ? '²' : ''); return !F.b ? m : F.a < 0 ? F.b + '−' + m : m + '+' + F.b; },
    temps: function (q) {
      const S = MEP.sections3G3, p = S.p, t = exo.TEXTES[q.f], F = exo.FIGURES[q.f], e = exo.expression(q), v = String(exo.calcul(q));
      const raisons = exo.RAISONS[q.f].map(function (r) { const m = r.match(/^"([^"]*)" : (.*)$/), c = (m ? m[2] : r).replace(/\{(\d+)x\}/g, function (_, k) { return q.valeur ? String(k * q.x) : k + 'x'; }).replace(/\{x\}/g, q.valeur ? String(q.x) : 'x'); return m ? [m[1] + ' : ', S.f(c)] : S.f(c); });
      const f = q.valeur ? { champs: { v: S.nb(v, { etiquette: t[1] }) }, consigne: function (champ) { return [p(t[0]), p(t[1] + ', pour x = ' + q.x + ' cm :'), p([S.serre([champ('v'), ' cm³'])])]; }, explication: raisons.concat([t[1] + ' : ' + v + ' cm³.']) }
        : { lettres: ['x'], champs: { e: S.expr(e, { etiquette: t[1] + ' en fonction de x' }) }, consigne: function (champ) { return [p(t[0]), p('Exprime en fonction de x, en cm³, le volume demandé. Réduis l’expression.'), p([t[1] + ' : ', champ('e')])]; }, explication: raisons.concat([[t[1] + ' : ', S.f(e), ' (en cm³).']]) };
      if (!q.valeur && F.b) f.autresJustes = [{ e: F.a < 0 ? '−' + -F.a + 'x+' + F.b : F.b + '+' + F.a + 'x' }];
      f.figure = function (zone) { exo.dessiner(q, zone); };
      return [S.temps(f)];
    },
    // _w : point invisible qui garde de la place pour une cote écrite à côté du solide.
    // Aux dimensions exactes quand x est donné ; sinon, x est une longueur quelconque.
    dessiner: function (q, zone) {
      const x = q.valeur ? q.x : { 1: 5, 2: 3, 3: 3.4, 4: 3, 5: 8, 6: 5, 7: 5 }[q.f], svg = MEP.sections3G3.svg(zone, exo.TEXTES[q.f][1], 460, 420), A = function (l) { return MEP.solide('assemblage', { parties: l }); }, D = function (s, o) { MEP.dessinerSolide(svg, s, o); };
      if (q.f === 1) D(A([{ genre: 'cylindre', rayon: 3, hauteur: 2 }, { genre: 'cone', rayon: 3, hauteur: x }]), { vue: [0, 10], noms: false, points: { _O: [0, 0, 2], _S: [0, 0, 2 + x], _a: [3.6, 0, 0], _b: [3.6, 0, 2], _A: [3, 0, 2], _w: [5, 0, 0] }, cadrer: ['_w'], segments: [['_O', '_S'], ['_O', '_A']], droits: [['_S', '_O', '_A']], cotes: [['_O', '_S', 'x'], ['_a', '_b', '2 cm', 'fin', 'droite']] });
      if (q.f === 2) D(A([{ genre: 'pave', longueur: 5, largeur: 6, hauteur: 4 }, { genre: 'pave', longueur: 2, largeur: 2, hauteur: x, place: [0, 0, 4] }]), { vue: [30, 20], noms: false, points: { _A: [0, 0, 0], _B: [5, 0, 0], _C: [5, 6, 0], _G: [5, 6, 4], _E: [0, 0, 4], _F: [0, 0, 4 + x], _K: [2, 0, 4 + x], _L: [2, 2, 4 + x] }, cotes: [['_A', '_B', '5 cm'], ['_B', '_C', '6 cm'], ['_C', '_G', '4 cm'], ['_E', '_F', 'x', 'fin', 'gauche'], ['_F', '_K', '2 cm', 'fin', 'bas'], ['_K', '_L', '2 cm', 'fin', 'droite']] });
      if (q.f === 3) D(MEP.solide('pave', { longueur: 7, largeur: 6, hauteur: 5, noms: 'ABCDEFGH' }), { vue: [28, 20], points: { O: [3.5, 3, x], L: [3.5, 3, 0], _w: [-1.9, 0, 2] }, cadrer: ['_w'], polygones: [{ points: ['A', 'B', 'O'], style: 'choisi' }, { points: ['C', 'D', 'O'], style: 'choisi' }], segments: [['O', 'A'], ['O', 'B'], ['O', 'C'], ['O', 'D'], ['O', 'L']], cotes: [['A', 'B', '7 cm'], ['A', 'E', '5 cm', 'fin', 'gauche'], ['O', 'L', 'x']] });
      if (q.f === 4) D(MEP.solide('prisme', { base: [[0, 0], [4, 0], [0, 6]], hauteur: 8, noms: 'DEFABC' }), { vue: [30, 20], points: { M: [0, 0, 8 - x] }, segments: [['M', 'E'], ['M', 'F']], polygones: [{ points: ['M', 'D', 'E'], style: 'choisi' }], droits: [['E', 'D', 'F']], cotes: [['D', 'E', '4 cm'], ['A', 'M', 'x', 'fin', 'gauche']] });
      if (q.f === 5) D(MEP.solide('pyramide', { cotes: 4, cote: 6, hauteur: x, noms: 'ABCDS' }), { vue: [28, 18], points: { H: 'base' }, segments: [['S', 'H'], ['H', 'A']], droits: [['S', 'H', 'A']], cotes: [['A', 'B', '6 cm'], ['S', 'H', 'x']] });
      if (q.f > 5) {
        const L = q.f === 6 ? x : 10, l = q.f === 6 ? x : 6, h = q.f === 6 ? 2 : x, H = q.f === 6 ? 8 : 12, pts = { S: [L / 2, l / 2, H], O: [L / 2, l / 2, h], I: [L / 2, l / 2, 0], _w: [-.3 * L, 0, h] };
        delete pts[q.f === 6 ? 'I' : 'O'];
        [[0, 0], [L, 0], [L, l], [0, l]].forEach(function (c, i) { pts['ABCD'[i]] = [c[0], c[1], 0]; pts['EFGH'[i]] = [c[0], c[1], h]; });
        D(A([{ genre: 'pave', longueur: L, largeur: l, hauteur: h }, { genre: 'pyramide', base: [[0, 0], [L, 0], [L, l], [0, l]], sommet: [L / 2, l / 2, H - h] }]), { vue: [28, 18], points: pts, cadrer: q.f === 6 ? ['_w'] : [], segments: [['S', q.f === 6 ? 'O' : 'I']], cotes: q.f === 6 ? [['A', 'B', 'x'], ['A', 'E', '2 cm', 'fin', 'gauche'], ['S', 'O', '6 cm']] : [['A', 'B', '10 cm'], ['B', 'F', 'x', 'fin', 'droite']] });
      }
    },
    aide: function (zone) {
      const S = MEP.sections3G3;
      S.aide(zone, ['Volume d’un pavé droit : longueur × largeur × hauteur. Cylindre ou prisme droit : aire de la base × hauteur. Cône ou pyramide : aire de la base × hauteur ÷ 3.', 'Repère d’abord les longueurs qui dépendent de x. Si M est sur un segment [AB] de longueur 9 cm et si AM = x, alors MB = 9 − x.',
        ['Exemple : un cube d’arête 3 cm est surmonté d’une pyramide de même base et de hauteur x. ', S.f('V = 3³+(3²×x)/3 = 27+3x'), '. Pour x = 5 cm, V = 27 + 15 = 42 cm³.'], 'Pour réduire une expression, développe les parenthèses, puis regroupe les termes en x et les nombres.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
