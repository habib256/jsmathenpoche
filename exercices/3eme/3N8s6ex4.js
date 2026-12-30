/*
 * 3N8s6ex4.js — « Image par une fonction (calcul) »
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
    id: '3N8s6ex4',
    titre: 'Image par une fonction (calcul)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['faux', 'e1', 'e2', 'e3', 'e4', 'e5']); },
    // Questions 1 et 2 : calcul à compléter ; ensuite, trois expressions parmi cinq
    preparer: function (alea) { return [1, 2].concat(alea.parmi(3, [3, 4, 5, 6, 7])); },
    tirer: function (numero, alea, partie) {
      const s = S(), type = partie.serie[numero - 1], e = function (a, b) { return alea.entier(a, b); }, g = function (b) { return alea.signe() * e(1, b); }, plus = function (m) { return (m < 0 ? '−' : '+') + Math.abs(m); };
      const champ = function (n, v, t) { return { n: n, g: 'n', v: s.n(v), e: t, f: 'faux', max: 5 }; };
      if (type < 3) {
        const n = g(5), N = s.n(n), a = type === 1 ? alea.signe() * e(2, 4) : e(2, 5), b = type === 1 ? 0 : g(9), F = 'f(' + N + ')', C = function (t) { return n < 0 ? '(' + t + ')' : t; };
        const tete = 'Soit $f$ la fonction définie par $f(x) = ' + (type === 1 ? s.n(a) + 'x²' : 'x²+' + a + 'x' + plus(b)) + '$.', fin = 'Complète le calcul de l’image de ' + N + ' par $f$.', v = type === 1 ? a * n * n : n * n + a * n + b;
        if (type === 1) return { nombres: true, compte: true, bas: [tete, fin, { l: [[F, s.n(a) + '×' + C('{a}') + '²'], ['', s.n(a) + '×{b}'], ['', '{c}']] }], champs: [champ('a', n, 'Nombre à élever au carré'), champ('b', n * n, 'Carré'), champ('c', v, 'Image')],
          corr: [{ l: [[F, s.n(a) + '×' + s.par(n) + '²'], ['', s.n(a) + '×' + n * n], ['', s.n(v)]] }, 'L’image de ' + N + ' par $f$ est ' + s.n(v) + '.'] };
        return { nombres: true, compte: true, bas: [tete, fin, { l: [[F, C('{a}') + '²+' + a + '×' + C('{b}') + plus(b)], ['', '{c}+' + C('{d}') + plus(b)], ['', '{e}']] }], champs: [champ('a', n, 'Nombre à élever au carré'), champ('b', n, 'Nombre à multiplier'), champ('c', n * n, 'Carré'), champ('d', a * n, 'Produit'), champ('e', v, 'Image')],
          corr: [{ l: [[F, s.par(n) + '²+' + a + '×' + s.par(n) + plus(b)], ['', n * n + '+' + s.par(a * n) + plus(b)], ['', s.n(v)]] }, 'L’image de ' + N + ' par $f$ est ' + s.n(v) + '.'] };
      }
      const t = A().jusqua(function () {
        const u = { n: type === 5 || type === 6 ? g(3) : e(-5, 5) };
        if (type === 7) { u.p = [g(9), g(9), g(9), g(9)]; u.v = (u.p[0] * u.n + u.p[1]) * (u.p[2] * u.n + u.p[3]); return u; }
        u.p = type === 3 ? [[g(3), 2], [g(9), 0]] : type === 4 ? [[g(3), 2], [g(5), 1], [g(9), 0]] : [[g(2), 3], [g(5), type === 5 ? 1 : 2], [g(9), 0]];
        u.v = u.p.reduce(function (x, m) { return x + m[0] * Math.pow(u.n, m[1]); }, 0);
        return u;
      }, function (u) { return Math.abs(u.v) <= 100; });
      const n = t.n, N = s.n(n), expo = ['', '', '²', '³'], signe = function (texte, i) { return i && texte[0] !== '−' ? '+' + texte : texte; };
      let f, l;
      if (type === 7) {
        const p = t.p, u = p[0] * n, w = p[2] * n;
        f = '(' + s.l([[p[0], 'x'], [p[1], '']]) + ')(' + s.l([[p[2], 'x'], [p[3], '']]) + ')';
        const fois = function (c) { return Math.abs(c) === 1 ? (c < 0 ? '−' : '') + s.par(n) : s.n(c) + '×' + s.par(n); };
        l = ['(' + fois(p[0]) + plus(p[1]) + ')×(' + fois(p[2]) + plus(p[3]) + ')', '(' + s.n(u) + plus(p[1]) + ')×(' + s.n(w) + plus(p[3]) + ')', s.n(u + p[1]) + '×' + s.par(w + p[3])];
      } else {
        f = t.p.map(function (m, i) { return signe(m[1] ? s.mono(m[0], 'x' + expo[m[1]]) : s.n(m[0]), i); }).join('');
        const ligne = function (puissance) { return t.p.map(function (m, i) { if (!m[1]) return signe(s.n(m[0]), i); const v = puissance ? s.par(Math.pow(n, m[1])) : s.par(n) + expo[m[1]]; return signe(Math.abs(m[0]) === 1 ? (m[0] < 0 ? '−' : '') + v : s.n(m[0]) + '×' + v, i); }).join(''); };
        l = [ligne(false), ligne(true), t.p.map(function (m, i) { return signe(s.n(m[0] * Math.pow(n, m[1])), i); }).join('')].filter(function (x, i, tous) { return tous.indexOf(x) === i; });
      }
      l = l.filter(function (x) { return x !== s.n(t.v); }).concat(s.n(t.v));
      return { nombres: true, bas: ['Soit $f$ la fonction définie par $f(x) = ' + f + '$.', 'Calcule l’image de ' + N + ' par $f$.', '$f(' + N + ') =$ {r}'], champs: [champ('r', t.v, 'Image')],
        corr: [{ l: l.map(function (x, i) { return [i ? '' : 'f(' + N + ')', x]; }) }, 'L’image de ' + N + ' par $f$ est ' + s.n(t.v) + '.'] };
    },
    aide: function (zone) {
      A().aide(zone, ['Pour calculer l’image d’un nombre, on remplace $x$ par ce nombre partout dans l’expression, avec des parenthèses s’il est négatif. On calcule d’abord les puissances, puis les multiplications, puis les additions et les soustractions.', 'Exemple : $g(x) = 2x²−7x+1$. Calculons l’image de −6 :', { l: [['g(−6)', '2×(−6)²−7×(−6)+1'], ['', '2×36+42+1'], ['', '115']] }, 'Attention : le carré d’un nombre négatif est positif, et son cube est négatif. $(−6)² = 36$ et $(−6)³ = −216$.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
