/*
 * 3N7s1ex5.js — « Exprimer en fonction de x »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const seg = function (q, i, j) { return q.n[i] + q.n[j]; };
  const nom = function (q) { return [0, 1, 2, 3].map(function (i) { return q.n[i]; }).join(''); };
  // Propositions : les deux premières sont justes pour les rectangles, la première pour les segments
  const perimetre = function (s, m) { return [2 * s + ' ' + m + ' 2x', '(' + s + ' ' + m + ' x) × 2']; };
  const aire = function (p, m, a, l) { return [p + ' ' + m + ' ' + a + 'x', a + '(' + l + ' ' + m + ' x)']; };
  const propositions = function (q) {
    const a = q.a, b = q.b, t = q.type;
    if (t === 1) return [a + ' + x', a + ' − x', 'x − ' + a];
    if (t === 2) return ['x − ' + a, a + ' − x', a + ' + x'];
    if (t === 3) return [a + ' − x', a + ' + x', 'x − ' + a];
    if (t < 8) { const m = t < 6 ? '+' : '−', p = perimetre(a + b, m), s = aire(a * b, m, b, a); return (t % 2 ? s.concat(p) : p.concat(s)).concat(a + 'x + ' + b); }
    const p = [2 * a + ' + 4x', '(' + a + ' + 2x) × 2'], s = ['x(x + ' + a + ')', 'x² + ' + a + 'x'];
    return t === 8 ? p.concat(s, '2 × ' + (a + 1) + 'x') : s.concat(p, a + 'x²');
  };
  const CLES = ['c1', 'c2', 'c3', 'c4', 'c5'];

  const exo = {
    id: '3N7s1ex5',
    titre: 'Exprimer en fonction de x',
    questions: 10,
    // Choix unique : un seul essai ; plusieurs cases à cocher : deux essais.
    temps: function () { return [question]; },
    modules: ['deroulement', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    remarques: { vide: function (q) { return q.type < 4 ? 'Il faut cocher une case !' : 'Il faut cocher plusieurs cases !'; }, incomplet: 'Ta réponse est incomplète !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return alea.melange([1, 2, 3]).concat(alea.melange([4, 5, 6, 7, 8, 9, alea.entier(4, 9)])); },
    tirer: function (numero, alea, partie) {
      const type = partie.serie[numero - 1], n = alea.parmi(6, 'ABCDEFGH'.split('')), q = { type: type, n: n };
      if (type < 4) { const u = alea.entier(5, 9), v = alea.entier(3, 6); q.long = u; q.autre = v; q.a = [u, v, u + v][type - 1]; q.ordre = alea.melange([0, 1, 2]); return q; }
      const ae = alea.entier(8, 12), eb = alea.entier(3, 6);
      q.b = F().jusqua(function () { return alea.entier(5, 9); }, function (d) { return type > 7 || d !== ae && d !== ae + eb; });
      q.a = type < 6 ? ae : type < 8 ? ae + eb : eb;
      q.ordre = alea.melange([0, 1, 2, 3, 4]);
      return q;
    },
    justes: function (q) { return CLES.filter(function (c, i) { return q.ordre[i] < (q.type < 4 ? 1 : 2); }); },
    grandeur: function (q) { return q.type === 1 ? seg(q, 0, 2) : q.type === 2 ? seg(q, 0, 1) : q.type === 3 ? seg(q, 1, 2) : q.type % 2 ? 'Aire' : 'Périmètre'; },
    figure: function (q, zone) {
      const s = MEP.svg('svg', { viewBox: '0 0 720 420', width: '100%', role: 'img', 'aria-label': 'Figure à main levée' });
      const G = function (b, a) { return MEP.svg(b, a, s); };
      const trait = function (x, y, X, Y, plus) { G('path', Object.assign({ d: 'M' + x + ' ' + y + 'L' + X + ' ' + Y, fill: 'none', stroke: '#1c2733', 'stroke-width': 3, 'stroke-linecap': 'round' }, plus)); };
      const ecrire = function (x, y, t, plus) { G('text', Object.assign({ x: x, y: y, 'text-anchor': 'middle', 'font-size': 26, 'font-family': 'inherit', fill: '#1c2733' }, plus)).textContent = t; };
      const N = { 'font-weight': 'bold' }, X = { 'font-style': 'italic', fill: '#6b3500', 'font-weight': 'bold' }, V = { fill: '#6b3500', 'font-weight': 'bold' };
      const cote = function (x, y, X2, Y2, v, tx, ty) { // cote fléchée
        const u = Math.hypot(X2 - x, Y2 - y), i = (X2 - x) / u, j = (Y2 - y) / u, p = { stroke: '#8a4b00', 'stroke-width': 2 };
        trait(x, y, X2, Y2, p);
        [[x, y, 1], [X2, Y2, -1]].forEach(function (e) { [1, -1].forEach(function (k) { trait(e[0], e[1], e[0] + e[2] * 11 * i + k * 6 * j, e[1] + e[2] * 11 * j - k * 6 * i, p); }); });
        ecrire(tx, ty, v, v === 'x' ? X : V);
      };
      const t = q.type, a = String(q.a);
      if (t < 4) {
        const b = t === 1 ? 430 : 400;
        trait(90, 210, 630, 210);
        [[90, 0], [b, 1], [630, 2]].forEach(function (p) { trait(p[0], 199, p[0], 221); ecrire(p[0], 185, q.n[p[1]], N); });
        const v = { 1: [a, 'x', ''], 2: ['', a, 'x'], 3: ['x', '', a] }[t];
        if (v[0]) cote(94, 245, b - 4, 245, v[0], (90 + b) / 2, 276);
        if (v[1]) cote(b + 4, 245, 626, 245, v[1], (b + 630) / 2, 276);
        if (v[2]) cote(94, 310, 626, 310, v[2], 360, 341);
      } else {
        const e = t > 7 ? 370 : 450, g = 120, d = 620, h = 100, b = 350;
        G('rect', { x: g, y: h, width: d - g, height: b - h, fill: '#f3f7fb', stroke: '#1c2733', 'stroke-width': 3 });
        if (t === 6 || t === 7) G('rect', { x: g, y: h, width: e - g, height: b - h, fill: '#dce9f5', stroke: '#1c2733', 'stroke-width': 3 });
        trait(e, h, e, b);
        [[g - 20, h - 8, 0], [d + 20, h - 8, 1], [d + 20, b + 26, 2], [g - 20, b + 26, 3], [e, h - 12, 4], [e, b + 32, 5]].forEach(function (p) { ecrire(p[0], p[1], q.n[p[2]], N); });
        cote(e + 5, h + 26, d - 5, h + 26, t > 7 ? a : 'x', (e + d) / 2, h + 56);
        if (t < 6 || t > 7) cote(g + 5, h + 26, e - 5, h + 26, t > 7 ? 'x' : a, (g + e) / 2, h + 56);
        else cote(g + 5, h - 50, d - 5, h - 50, a, (g + d) / 2, h - 60);
        cote(g - 40, h + 5, g - 40, b - 5, t > 7 ? 'x' : String(q.b), g - 62, (h + b) / 2 + 9);
      }
      zone.append(s, MEP.html('p', {}, 'La figure ne respecte pas les dimensions.'));
    },
    aide: function (zone) {
      F().blocs(['Si le point $T$ appartient au segment $[RS]$, alors $RS = RT + TS$. Donc $RT = RS − TS$.', 'Exemple : si $RT = 2$ cm et $TS = x$ cm, alors $RS = 2 + x$.',
        'Pour un rectangle de longueur $L$ et de largeur $l$ : périmètre = $(L + l) × 2$ et aire = $L × l$.', 'Commence par exprimer la longueur et la largeur en fonction de $x$. Pense ensuite à la distributivité : la même expression peut s’écrire sous une forme factorisée ou développée. Exemple : $3(4 + x) = 12 + 3x$.']).forEach(function (e) { zone.append(e); });
    }
  };

  const question = {
    essais: function (q) { return q.type < 4 ? 1 : 2; },
    verifier: function (q, r) {
      if (q.type < 4) return !r ? 'vide' : r === exo.justes(q)[0] ? 'juste' : 'faux';
      const j = exo.justes(q), bonnes = r.filter(function (c) { return j.indexOf(c) >= 0; }).length;
      return !r.length ? 'vide' : bonnes < r.length ? 'faux' : bonnes === 2 ? 'juste' : 'incomplet';
    },
    solution: function (q) { const j = exo.justes(q); return q.type < 4 ? j[0] : j; },
    exemples: function (q) { const j = exo.justes(q), f = CLES.slice(0, q.ordre.length).filter(function (c) { return j.indexOf(c) < 0; }); return q.type < 4 ? [] : [[[f[0]], 'faux'], [[j[0]], 'incomplet'], [[j[1]], 'incomplet'], [f.slice(0, 2), 'faux'], [[j[0], f[1]], 'faux']]; },
    explication: function (q) {
      const a = q.a, b = q.b, t = q.type, G = F(), s = function (i, j) { return seg(q, i, j); };
      if (t < 4) {
        const AB = s(0, 1), BC = s(1, 2), AC = s(0, 2), base = 'Le point $' + q.n[1] + '$ appartient au segment $[' + AC + ']$, donc $' + AC + ' = ' + AB + ' + ' + BC + '$. ';
        return G.blocs([base + (t === 1 ? 'Ainsi $' + AC + ' = ' + a + ' + x$.' : t === 2 ? 'Ainsi $' + AB + ' = ' + AC + ' − ' + BC + ' = x − ' + a + '$.' : 'Ainsi $' + BC + ' = ' + AC + ' − ' + AB + ' = ' + a + ' − x$.')]);
      }
      const L = t < 6 ? a + ' + x' : t < 8 ? a + ' − x' : 'x + ' + a, l = t < 8 ? b : 'x', p = propositions(q);
      const cote = t < 8 && t > 5 ? s(0, 4) + ' = ' + s(0, 1) + ' − ' + s(4, 1) : s(0, 1) + ' = ' + s(0, 4) + ' + ' + s(4, 1);
      return G.blocs(['La longueur du rectangle est $' + cote + ' = ' + L + '$ et sa largeur est $' + s(0, 3) + ' = ' + l + '$.',
        t % 2 ? 'Son aire est $' + (t < 8 ? p[1] + ' = ' + p[0] : p[0] + ' = ' + p[1]) + '$ (en cm²).' : 'Son périmètre est $' + p[1] + ' = ' + p[0] + '$ (en cm).']);
    },
    consigne: function (q) {
      const t = q.type, a = q.a, s = function (i, j) { return seg(q, i, j); };
      if (t < 4) {
        return F().blocs(['$' + q.n[1] + '$ est un point du segment $[' + s(0, 2) + ']$ tel que $' + s(t === 2 ? 1 : 0, t === 1 ? 1 : 2) + ' = ' + a + '$ cm et $' + s(t === 1 ? 1 : 0, t === 3 ? 1 : 2) + ' = x$ cm, où $x$ est un nombre ' + (t === 1 ? 'positif' : t === 2 ? 'supérieur à ' + a : 'compris entre 0 et ' + a) + '.', 'On souhaite exprimer $' + exo.grandeur(q) + '$ en fonction de $x$.', 'Sélectionne la bonne réponse :']);
      }
      const mesures = t < 6 ? '$' + s(0, 4) + ' = ' + a + '$ cm, $' + s(0, 3) + ' = ' + q.b + '$ cm et $' + s(4, 1) + ' = x$ cm' : t < 8 ? '$' + s(0, 1) + ' = ' + a + '$ cm, $' + s(0, 3) + ' = ' + q.b + '$ cm et $' + s(4, 1) + ' = x$ cm' : '$' + s(4, 1) + ' = ' + a + '$ cm et $' + s(0, 4) + ' = ' + s(0, 3) + ' = x$ cm';
      return F().blocs(['$' + nom(q) + '$ est un rectangle. $' + q.n[4] + '$ et $' + q.n[5] + '$ sont des points de $[' + s(0, 1) + ']$ et de $[' + s(3, 2) + ']$ tels que $' + s(0, 4) + ' = ' + s(3, 5) + '$.',
        mesures + ', où $x$ est un nombre ' + (t === 6 || t === 7 ? 'compris entre 0 et ' + a : 'positif') + '.',
        'On souhaite exprimer ' + (t % 2 ? 'l’aire (en cm²)' : 'le périmètre (en cm)') + ' du rectangle $' + (t === 6 || t === 7 ? q.n[0] + q.n[4] + q.n[5] + q.n[3] : nom(q)) + '$ en fonction de $x$.', 'Sélectionne les bonnes réponses :']);
    },
    saisie: function (q) {
      const p = propositions(q), g = exo.grandeur(q);
      return { type: q.type < 4 ? 'choix' : 'cases', choix: q.ordre.map(function (k, i) { return [CLES[i], F().riche(q.type < 4 ? '$' + g + ' = ' + p[k] + '$' : g + ' = $' + p[k] + '$')]; }) };
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
