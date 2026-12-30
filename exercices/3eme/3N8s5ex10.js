/*
 * 3N8s5ex10.js — « Déterminer l’expression (formule) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N8s5ex10',
    titre: 'Déterminer l’expression (formule)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return Object.assign(A().remarques(), { calculs: 'Il faut écrire les calculs permettant de trouver a et b !', calcul_b: 'Écris le calcul de b à partir de a et des coordonnées d’un point (ou d’un nombre et de son image) !' }); },
    get messages() { return A().messages(['e1', 'e2', 'e3', 'e4', 'e5']); },
    tirer: function (numero, alea) {
      const s = S(), n = s.n, e = function (a, b) { return alea.entier(a, b); }, g = function (a, b) { return alea.signe() * e(a, b); };
      const t = A().jusqua(function () {
        if (numero < 4) {
          const y = numero === 1 ? e : g, x = numero < 3 ? e : g, u = { xA: x(1, 9), yA: y(1, 9), xB: x(1, 9), yB: y(1, 9) };
          return Object.assign(u, { n: u.yB - u.yA, d: u.xB - u.xA });
        }
        const u = { n: numero === 4 ? e(1, 6) : g(1, 6), d: e(2, 7) }, b = g(1, 9);
        u.xA = u.d * g(1, 3); u.xB = u.xA + (numero === 4 ? 1 : alea.signe()) * u.d;
        u.yA = u.n * u.xA / u.d + b; u.yB = u.n * u.xB / u.d + b;
        return u;
      }, function (u) { return numero < 4 ? u.n && u.d && u.n % u.d === 0 && (numero === 3 || u.n > 0 && u.d > 0) : s.pgcd(u.n, u.d) === 1 && u.xB !== 0; });
      const points = numero % 2 === 0, entier = numero < 4, a = entier ? n(t.n / t.d) : n(t.n) + '/' + t.d, b = t.yA - t.n * t.xA / t.d, P = function (x, y) { return '(' + n(x) + '\xa0;\xa0' + n(y) + ')'; }, dy = n(t.yB) + '−' + s.par(t.yA), dx = n(t.xB) + '−' + s.par(t.xA);
      const c = function (nom, etiquette, max) { return { n: nom, g: 'x', e: etiquette, max: max }; };
      return Object.assign(t, { entier: entier, a: a, b: n(b), dy: dy, dx: dx, nombres: true, sans: ['²'],
        bas: ['$f$ est une fonction affine définie par $f(x) = ax+b$ ' + (points ? 'dont la représentation graphique est la droite (AB), avec A' + P(t.xA, t.yA) + ' et B' + P(t.xB, t.yB) + '.' : 'telle que $f(' + n(t.xA) + ') = ' + n(t.yA) + '$ et $f(' + n(t.xB) + ') = ' + n(t.yB) + '$.'), 'Écris les calculs qui donnent $a$ et $b$.',
          '$a = {n1}/{d1} = {n2}/{d2}' + (entier ? ' = {a}' : '') + '$', entier ? '$b = {c} = {b}$' : '$b = {y}−{nb}/{db}×({x}) = {b}$'],
        champs: [c('n1', 'a, premier numérateur : calcul', 11), c('d1', 'a, premier dénominateur : calcul', 11), c('n2', 'a, second numérateur', 4), c('d2', 'a, second dénominateur', 4)].concat(entier ? [c('a', 'Valeur de a', 4), c('c', 'Calcul de b', 14)] : [c('y', 'Ordonnée ou image connue', 4), c('nb', 'Coefficient a, numérateur', 4), c('db', 'Coefficient a, dénominateur', 4), c('x', 'Abscisse du même point', 4)], c('b', 'Valeur de b', 4)),
        corr: [{ l: [['a', '(' + dy + ')/(' + dx + ')'], ['', '(' + n(t.yB - t.yA) + ')/(' + n(t.xB - t.xA) + ')']].concat(entier || t.xB < t.xA ? [['', a]] : []) },
          'On sait que $f(' + n(t.xA) + ') = ' + n(t.yA) + '$, donc $' + a + '×' + s.par(t.xA) + '+b = ' + n(t.yA) + '$ :', { l: [['b', n(t.yA) + '−' + (entier ? s.par(a) : t.n < 0 ? '(' + a + ')' : a) + '×' + s.par(t.xA)], ['', n(b)]] }, 'Donc $f(x) = ' + s.l([[a, 'x'], [b, '']]) + '$.'] });
    },
    analyser: function (q, r) {
      const s = S(), noms = q.champs.map(function (c) { return c.n; }), v = function (n) { return (r[n] || '').trim(); }, pleins = noms.filter(v);
      if (pleins.length < noms.length) return { code: pleins.length ? 'incomplet' : 'calculs', fautes: [] };
      const signes = noms.filter(function (n) { return /[+−×][+−×]/.test(v(n)); });
      if (signes.length) return { code: 'parentheses', fautes: signes };
      const seuls = noms.filter(function (n) { return n !== 'n1' && n !== 'd1' && n !== 'c'; }), mal = noms.filter(function (n) { return MEP.lireFormule(v(n)).code || !/\d/.test(v(n)); });
      if (mal.length) return { code: 'ecriture', fautes: mal };
      const nombre = seuls.map(function (n) { const c = s.nombre(v(n), '0'); return [c === 'juste' || c === 'faux' ? '' : c, n]; }).filter(function (c) { return c[0]; })[0];
      if (nombre) return { code: nombre[0], fautes: [nombre[1]] };
      const zero = ['d1', 'd2', 'db'].filter(function (n) { return r[n] !== undefined && noms.indexOf(n) >= 0 && s.egales(v(n), '0'); });
      if (zero.length) return { code: 'nul', fautes: zero };
      const vaut = function (n, m) { return s.egales(v(n), s.n(m)); }, rapport = function (h, b) { return s.egales('(' + v(h) + ')×' + s.par(q.d), s.par(q.n) + '×(' + v(b) + ')'); }, fautes = [];
      const DY = q.yB - q.yA, DX = q.xB - q.xA;
      if (!(vaut('n1', DY) && vaut('d1', DX) || vaut('n1', -DY) && vaut('d1', -DX))) fautes.push(['n1', 'd1']);
      if (!rapport('n2', 'd2')) fautes.push(['n2', 'd2']);
      if (q.entier) {
        if (!s.egales(v('a'), q.a)) fautes.push(['a']);
        if (!s.egales(v('c'), q.b)) fautes.push(['c']);
        else if (!/.[+−×]/.test(v('c')) || !(v('c').match(/\d+/g) || []).some(function (m) { return Number(m) === Math.abs(q.yA) || Number(m) === Math.abs(q.yB); })) return { code: 'calcul_b', fautes: ['c'] };
      } else if (!rapport('nb', 'db') || !(vaut('y', q.yA) && vaut('x', q.xA) || vaut('y', q.yB) && vaut('x', q.xB))) fautes.push(['y', 'nb', 'db', 'x']);
      if (!s.egales(v('b'), q.b)) fautes.push(['b']);
      return { code: fautes.length ? 'e' + fautes.length : 'juste', fautes: [].concat.apply([], fautes) };
    },
    verifier: function (q, r) { return exo.analyser(q, r).code; },
    fautes: function (q, r) { return exo.analyser(q, r).fautes; },
    ecrire: function (q, inverse, B) {
      const s = S(), n = s.n, y = B ? q.yB : q.yA, x = B ? q.xB : q.xA, k = inverse ? -1 : 1, o = { n1: inverse ? n(q.yA) + '−' + s.par(q.yB) : q.dy, d1: inverse ? n(q.xA) + '−' + s.par(q.xB) : q.dx, n2: n(k * (q.yB - q.yA)), d2: n(k * (q.xB - q.xA)), b: q.b };
      return Object.assign(o, q.entier ? { a: q.a, c: n(y) + '−' + s.par(q.a) + '×' + s.par(x) } : { y: n(y), nb: n(q.n), db: n(q.d), x: n(x) });
    },
    solution: function (q) { return exo.ecrire(q); },
    autresJustes: function (q) {
      const s = S(), l = [exo.ecrire(q, true, true), exo.ecrire(q, false, true)], produit = q.n * q.xA / q.d;
      l.push(Object.assign(exo.ecrire(q), { n1: s.n(q.yB - q.yA), d1: s.n(q.xB - q.xA), n2: s.n(q.n), d2: s.n(q.d) }));
      if (q.entier) l.push(Object.assign(exo.ecrire(q), { c: s.n(q.yA) + (produit > 0 ? '−' + produit : '+' + -produit) }));
      return l;
    },
    exemples: function (q) {
      const s = exo.solution(q), noms = Object.keys(s), avec = function (l, v) { const o = Object.assign({}, s); l.forEach(function (n) { o[n] = v; }); return o; }, rien = avec(noms, '');
      const l = [[rien, 'calculs'], [avec(['b'], ''), 'incomplet'], [avec(['n1'], '5−−2'), 'parentheses'], [avec(['n1'], '5−'), 'ecriture'], [avec(['b'], '07'), 'zeros'], [avec(['b'], '7−2'), 'calculer'], [avec(['d2'], '0'), 'nul'],
        [avec(['b'], '97'), 'e1'], [avec(['b', 'n2'], '97'), 'e2'], [avec(['b', 'n2', 'n1'], '97'), 'e3'], [avec(['b', 'n2', 'n1', q.entier ? 'c' : 'x'], '97'), 'e4']];
      return q.entier ? l.concat([[avec(['b', 'n2', 'n1', 'c', 'a'], '97'), 'e5'], [avec(['c'], q.b), 'calcul_b']]) : l;
    },
    aide: function (zone) {
      A().aide(zone, ['Pour une fonction affine définie par $g(x) = ax+b$, on calcule $a$ en divisant la différence des images (ou des ordonnées) par la différence des nombres (ou des abscisses), dans le même ordre.', 'Exemple : $g(10) = 25$ et $g(−2) = 1$.', { l: [['a', '(25−1)/(10−(−2))'], ['', '24/12'], ['', '2']] }, 'Ensuite, $g(10) = 25$ donne $2×10+b = 25$ :', { l: [['b', '25−2×10'], ['', '5']] }, 'Donc $g(x) = 2x+5$. Quand on soustrait un nombre négatif, on l’écrit entre parenthèses.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
