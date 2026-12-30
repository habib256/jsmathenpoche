/*
 * 3N3s7equations.js — substitutions et équations x² = a (3N3, série 8)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOINS = '−';
  const R = function () { return MEP.radicaux3N3s7; };
  // 1x² s'écrit x², +−3 s'écrit −3
  const terme = function (k, l) { return !k ? '' : (k < 0 ? MOINS : '+') + (Math.abs(k) === 1 && l ? '' : Math.abs(k)) + l; };
  const poly = function (a, b, c, d, l) { return (terme(a, 'x²') + terme(b, 'x') + terme(c, '')).replace(/^\+/, '') || '0'; };

  const E = MEP.equations3N3s7 = {
    poly: poly,
    // Calculer L = ax²+bx+c pour x = u+v√m
    substituer: function (q) {
      const r = R(), a = q.a, b = q.b, c = q.c, u = q.u, v = q.v, m = q.m, x = r.somme(u, v, m), L = poly(a, b, c);
      const c0 = u * u + v * v * m, c1 = 2 * u * v, C = a * c0 + b * u + c, K = a * c1 + b * v, bon = r.somme(C, K, m), et = /^\d+$/.test(x) || !u && v === 1 ? x : '(' + x + ')';
      const k = function (n) { return Math.abs(n) === 1 ? (n < 0 ? MOINS : '') : r.n(n) + '×'; };
      const remplace = (k(a) + '(' + x + ')²' + (b ? (b < 0 ? MOINS : '+') + Math.abs(b) + '×' + et : '') + terme(c, ''));
      const carre = u ? r.somme(c0, c1, m) : String(c0), ax2 = u ? r.somme(a * c0, a * c1, m) : r.n(a * c0), bx = b ? r.somme(b * u, b * v, m) : '';
      const plus = function (t) { return !t ? '' : t[0] === MOINS ? t : '+' + t; };
      const lignes = [];
      if (u) lignes.push('$x² = (' + x + ')² = ' + (u < 0 ? '(' + r.n(u) + ')²' : u + '²') + (u * v < 0 ? MOINS : '+') + '2×' + Math.abs(u) + '×' + r.rac(Math.abs(v), m) + '+(' + r.rac(Math.abs(v), m) + ')² = ' + carre + '$');
      else lignes.push('$x² = (' + x + ')² = ' + (Math.abs(v) === 1 ? '' : Math.abs(v) + '²×' + m + ' = ') + c0 + '$');
      lignes.push('$L = ' + (a === 1 && u ? carre : u ? k(a) + '(' + carre + ')' : (a === 1 ? '' : k(a)) + c0) + (b ? (b < 0 ? MOINS : '+') + Math.abs(b) + '×' + (u || v < 0 ? '(' + x + ')' : x) : '') + terme(c, '') + '$');
      const developpe = ax2 + plus(bx) + terme(c, '');
      if (developpe !== bon && lignes[lignes.length - 1] !== '$L = ' + developpe + '$') lignes.push('$L = ' + developpe + '$');
      lignes.push('$L = ' + bon + '$');
      const faux = [[{ L: r.somme(C, -K, m) }, 'faux']];
      return r.champs({ lignes: ['Pour tout nombre $x$, on pose :', '$L = ' + L + '$', 'Calcule $L$ pour $x = ' + x + '$ (donne la valeur exacte, réduite au maximum).', '$L = {L}$'],
        x: { L: { reel: bon, ecrit: bon, max: 14 } }, autres: K && C ? [{ L: r.somme(C, K, m, true) }] : [], faux: K ? faux.concat([[{ L: MEP.saisi(MEP.arrondiReel(bon, 1)) }, 'valeur_exacte']]) : [[{ L: String(C + 1) }, 'faux']], explication: ['On remplace $x$ par $' + x + '$ : $L = ' + remplace + '$'].concat(lignes) });
    },
    // Combien de solutions, puis lesquelles. o : { enonce: […], bilan: […], valeurs: ['3√2', '−3√2'], ordre, mots, virgule }
    resoudre: function (o) {
      const r = R(), v = o.valeurs, n = v.length, mots = o.mots || { question: 'Combien cette équation a-t-elle de solutions ?', choix: ['aucune solution', 'une seule solution', 'deux solutions'], fin: 'Donne la valeur exacte' + (n > 1 ? ' des deux solutions.' : ' de cette solution.') };
      const temps = [r.choix({ lignes: o.enonce.concat(mots.question), choix: mots.choix, ordre: o.ordre, bon: String(n), explication: !n ? o.bilan : [o.mots ? mots.choix[n] : 'Cette équation a ' + mots.choix[n] + '.'], toujours: !n, echec: 'clore' })];
      if (!n) return temps;
      const champ = function (e) { return { reel: e, ecrit: e, virgule: o.virgule, max: 8, etiquette: 'Solution' }; };
      const juste = function (c) { return c === 'juste'; }, presque = function (c) { return c === 'juste' || c === 'non_simplifie'; };
      const bas = function (t) { return t[0] === MOINS ? t.slice(1) : t; };
      temps.push(n === 1 ? r.champs({ essais: 1, lignes: [mots.fin, '$x = {x}$'], x: { x: champ(v[0]) }, faux: [[{ x: '1' }, 'faux']], explication: o.bilan })
        : r.champs({ essais: 1, lignes: [mots.fin, '$x = {x}$ ou $x = {y}$'], x: { x: champ(v[0]), y: champ(v[1]) },
          // les deux solutions se donnent dans n'importe quel ordre
          controle: function (s) {
            const c = [r.comparer(s.x, v[1]), r.comparer(s.y, v[0])];
            return c.every(juste) ? 'ok' : c.every(presque) ? 'non_simplifie' : '';
          },
          fautes: function (s) {
            const reste = v.slice();
            return ['x', 'y'].filter(function (k) { for (let i = 0; i < reste.length; i++) if (presque(r.comparer(s[k], reste[i]))) { reste.splice(i, 1); return false; } return true; });
          },
          autres: [{ x: v[1], y: v[0] }],
          faux: [[{ x: v[0], y: v[0] }, 'faux'], [{ x: MEP.saisi(MEP.arrondiReel(v[0], 2)), y: MEP.saisi(MEP.arrondiReel(v[1], 2)) }, v[0].indexOf('√') < 0 ? 'juste' : 'faux'], [{ x: bas(v[0]) + '+1', y: v[1] }, 'faux']], explication: o.bilan }));
      return temps;
    },
    // x² = N, N entier ou écriture décimale dont d est la racine
    carre: function (N, d) {
      const r = R();
      if (N === '0' || N === 0) return { valeurs: ['0'], bilan: ['$x² = 0$ a une seule solution : $x = 0$.'] };
      if (N[0] === MOINS || N < 0) return { valeurs: [], bilan: ['Un carré n’est jamais négatif : $x² = ' + (typeof N === 'number' ? r.n(N) : N) + '$ n’a aucune solution.'] };
      const s = d || (function () { const t = r.simple(N); return r.rac(t.a, t.b); })(), brut = '√(' + N + ')';
      return { valeurs: [s, MOINS + s], bilan: ['Le nombre ' + N + ' est strictement positif : l’équation a deux solutions.',
        '$x² = ' + N + '$ équivaut à $x = ' + brut + '$ ou $x = ' + MOINS + brut + '$' + (s === '√' + N ? '.' : ', c’est-à-dire $x = ' + s + '$ ou $x = ' + MOINS + s + '$.')] };
    }
  };
})(typeof window !== 'undefined' ? window : global);
