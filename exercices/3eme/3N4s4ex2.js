/*
 * 3N4s4ex2.js — « Systèmes et fractions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s4ex2',
    titre: 'Systèmes et fractions',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer', 'nul', 'entier', 'non_simplifie', 'moins_un', 'denominateur']); },
    get messages() { return S().messages(['multiplicateur', 'coefficient', 'solution', 'donnee']); },
    tirer: function (numero, alea) {
      const s = S(), l = s.lettres(alea), x = l[0], y = l[1], e = function (a, b) { return alea.entier(a, b); }, G = s.pgcd, f = function (a) { return '(' + a[0] + ')/(' + a[1] + ')'; };
      const reduit = function (a, b) { const g = G(a, b); return [a / g, b / g]; }, N = function (n, v, quoi, code) { return { n: n, g: 'n', v: s.n(v), e: quoi, f: code, max: 5 }; };
      const textes = { multiplicateur: 'Ce n’est pas le plus petit nombre qui convient !', coefficient: 'Un nombre du système à coefficients entiers est faux !', solution: 'La solution est fausse !', donnee: 'Le système ne traduit pas le problème !' };
      if (numero < 4) {
        // t : les six fractions du système, puis les deux solutions.
        const t = s.jusqua(function () {
          if (numero === 1) {
            const p = [e(2, 10), e(2, 10), e(2, 10), e(2, 10)], r = [e(2, 10), e(2, 10), e(2, 10), e(2, 10)], d = p[0] * r[1] - r[0] * p[1];
            const X = (p[2] * r[1] - r[2] * p[1]) * (d < 0 ? -1 : 1), Y = (p[0] * r[2] - r[0] * p[2]) * (d < 0 ? -1 : 1);
            return { p: p, r: r, d: d, X: X, Y: Y };
          }
          const X = reduit(e(2, 9), e(2, 9)), Y = reduit(e(2, 9), e(2, 9)), E = [0, 1].map(function () { return [e(2, 10), e(2, 10), e(2, 10), e(2, 10)]; });
          return { X: X, Y: Y, E: E, F: E.map(function (v) { return [reduit(v[0] * X[1], v[2]), reduit(v[1] * Y[1], v[3]), reduit(v[0] * X[0] * v[3] + v[1] * Y[0] * v[2], v[3] * v[2])]; }) };
        }, function (u) {
          if (numero === 1) {
            const p = u.p, r = u.r, d = Math.abs(u.d), irr = function (v) { return G(v[0], v[3]) === 1 && G(v[1], v[3]) === 1 && G(v[2], v[3]) === 1; }, trois = function (v) { return v[0] !== v[1] && v[0] !== v[2] && v[1] !== v[2]; };
            return d && p[3] !== r[3] && irr(p) && irr(r) && trois(p) && trois(r) && p[0] !== r[0] && u.X > 0 && u.Y > 0 && u.X % d && u.Y % d && u.X !== u.Y;
          }
          const a = u.E[0], b = u.E[1], F = u.F;
          return u.X[1] > 1 && u.Y[1] > 1 && u.X.join() !== u.Y.join() && a[0] !== a[1] && b[0] !== b[1] && a[2] !== b[2] && a[3] !== b[3] && F.every(function (v) { return v.every(function (w) { return w[1] > 1 && w[0] < 49 && w[1] < 49; }) && v[0][1] !== v[1][1] && v[0][1] !== v[2][1] && v[1][1] !== v[2][1]; }) && F[0][0][0] * F[0][1][1] * F[1][1][0] * F[1][0][1] !== F[1][0][0] * F[1][1][1] * F[0][1][0] * F[0][0][1];
        });
        const F = numero === 1 ? [t.p, t.r].map(function (v) { return [0, 1, 2].map(function (i) { return [v[i], v[3]]; }); }) : t.F, X = numero === 1 ? reduit(t.X, Math.abs(t.d)) : t.X, Y = numero === 1 ? reduit(t.Y, Math.abs(t.d)) : t.Y;
        const m = F.map(function (v) { return v.reduce(function (a, w) { return s.ppcm(a, w[1]); }, 1); }), K = F.map(function (v, i) { return v.map(function (w) { return w[0] * m[i] / w[1]; }); });
        const eq = F.map(function (v) { return f(v[0]) + x + '+' + f(v[1]) + y + ' = ' + f(v[2]); }), entiers = K.map(function (k) { return s.eq(k[0], x, k[1], y, k[2]); }), rang = ['première', 'seconde'], champs = [], bas = ['On veut résoudre ce système :', { s: eq }, 'Pour chaque équation, écris le plus petit nombre entier par lequel on peut multiplier les deux membres pour obtenir des coefficients entiers, puis l’équation obtenue.'];
        [0, 1].forEach(function (i) {
          const j = i + 1;
          bas.push('Pour la ' + rang[i] + ' équation, on multiplie par {m' + j + '} :', '{a' + j + '} $' + x + '$ + {b' + j + '} $' + y + '$ = {c' + j + '}');
          champs.push(N('m' + j, m[i], 'Multiplicateur de la ' + rang[i] + ' équation', 'multiplicateur'), N('a' + j, K[i][0], 'Nombre devant ' + x + ', ' + rang[i] + ' équation', 'coefficient'), N('b' + j, K[i][1], 'Nombre devant ' + y + ', ' + rang[i] + ' équation', 'coefficient'), N('c' + j, K[i][2], 'Membre de droite, ' + rang[i] + ' équation', 'coefficient'));
        });
        bas.push('Résous ce système au brouillon. Écris chaque nombre sous la forme d’une fraction simplifiée :', '$' + x + ' = ({xn})/({xd})$', '$' + y + ' = ({yn})/({yd})$');
        champs.push({ n: ['xn', 'xd'], g: 'p', v: X, simple: true, e: ['Numérateur de ' + x, 'Dénominateur de ' + x], f: 'solution', max: 5 }, { n: ['yn', 'yd'], g: 'p', v: Y, simple: true, e: ['Numérateur de ' + y, 'Dénominateur de ' + y], f: 'solution', max: 5 });
        // Résolution en nombres entiers : on élimine y, puis x.
        const D = K[0][0] * K[1][1] - K[1][0] * K[0][1], prod = function (p, q) { return p + '×' + q; };
        return { lettres: l, nombres: true, textes: textes, bas: bas, champs: champs, corr: ['On multiplie la première équation par ' + m[0] + ' et la seconde par ' + m[1] + ' :', { s: entiers },
          'On élimine $' + y + '$ : on multiplie la première équation par ' + K[1][1] + ', la seconde par ' + K[0][1] + ', et on soustrait membre à membre.', { l: [[null, '(' + prod(K[0][0], K[1][1]) + '−' + prod(K[1][0], K[0][1]) + ')' + x + ' = ' + prod(K[0][2], K[1][1]) + '−' + prod(K[1][2], K[0][1])], [null, s.mono(D, x) + ' = ' + s.n(K[0][2] * K[1][1] - K[1][2] * K[0][1])], [null, x + ' = ' + f(X)]] },
          'On élimine $' + x + '$ : on multiplie la première équation par ' + K[1][0] + ', la seconde par ' + K[0][0] + ', et on soustrait membre à membre.', { l: [[null, '(' + prod(K[0][1], K[1][0]) + '−' + prod(K[1][1], K[0][0]) + ')' + y + ' = ' + prod(K[0][2], K[1][0]) + '−' + prod(K[1][2], K[0][0])], [null, s.mono(-D, y) + ' = ' + s.n(K[0][2] * K[1][0] - K[1][2] * K[0][0])], [null, y + ' = ' + f(Y)]] }] };
      }
      const sable = numero === 5, t = s.jusqua(function () {
        const a = e(1, 4), b = e(1, 5), c = e(1, 4), d = e(1, 5), u = e(2, 6), p = e(5, 15), q = e(5, 15);
        return sable ? { a: a, b: b, c: c, d: d, x: p * b, y: q * d, f: a * p + c * q, diff: p !== q } : { a: a, b: b, c: c, d: d, x: u * b * c, y: u * a * d, f: 0, diff: true };
      }, function (v) { return v.diff && G(v.a, v.b) === 1 && G(v.c, v.d) === 1 && v.a < v.b && v.c < v.d && v.a !== v.c && v.b !== v.d && v.a !== v.d && v.b !== v.c && v.x !== v.y && v.x + v.y < 100; });
      const total = t.x + t.y, A = f([t.a, t.b]), B = f([t.c, t.d]), k = s.ppcm(t.b, t.d), op = sable ? '+' : '−', deux = A + x + op + B + y + ' = ' + t.f, entiere = s.eq(t.a * k / t.b, x, (sable ? 1 : -1) * t.c * k / t.d, y, t.f * k);
      const F = function (n, v, quoi) { return { n: n, g: 'p', v: v, e: ['Numérateur devant ' + quoi, 'Dénominateur devant ' + quoi], f: 'donnee', max: 3 }; };
      const champs = [N('e', total, 'Première équation, membre de droite', 'donnee'), F(['an', 'ad'], [t.a, t.b], x), F(['cn', 'cd'], [t.c, t.d], y)];
      if (sable) champs.push(N('f', t.f, 'Seconde équation, membre de droite', 'donnee'));
      return { lettres: l, nombres: true, textes: textes, champs: champs.concat([N('x', t.x, 'Valeur de ' + x, 'solution'), N('y', t.y, 'Valeur de ' + y, 'solution')]),
        bas: (sable ? ['Un tas de sable de ' + total + ' kg est partagé en deux tas. On réunit $' + A + '$ du premier tas et $' + B + '$ du second tas : cela représente une masse de ' + t.f + ' kg. Calcule la masse des deux tas.', 'On note $' + x + '$ la masse du premier tas et $' + y + '$ la masse du second, en kilogrammes. Complète le système :']
          : ['La somme de deux nombres est égale à ' + total + '. En prenant $' + A + '$ du premier nombre, on obtient le même résultat qu’en prenant $' + B + '$ du second. Calcule ces deux nombres.', 'On note $' + x + '$ le premier nombre et $' + y + '$ le second. Complète le système :'])
          .concat(['$' + x + '+' + y + ' =$ {e}', '$({an})/({ad})' + x + op + '({cn})/({cd})' + y + ' = ' + (sable ? '{f}' : '0') + '$', 'Résous ce système au brouillon :', '$' + x + ' =$ {x}' + (sable ? ' kg' : ''), '$' + y + ' =$ {y}' + (sable ? ' kg' : '')]),
        corr: ['Le problème se traduit par le système :', { s: [x + '+' + y + ' = ' + total, deux] }, 'On multiplie les deux membres de la seconde équation par ' + k + ' :', { l: [[null, entiere]] }, { e: [[x + '+' + y + ' = ' + total, entiere], { methode: 'substitution' }] }] };
    },
    aide: function (zone) {
      S().aide(zone, ['Pour supprimer les fractions, on multiplie les deux membres de chaque équation par un multiple commun de tous ses dénominateurs, le plus petit possible.', 'Exemple :', { l: [[null, '(1)/(6)m+(3)/(4)n = (5)/(12)'], [null, '2m+9n = 5', 'on multiplie par 12']] },
        'On résout ensuite le système à coefficients entiers. Exemple :', { s: ['7m+2n = 11', '3m−5n = −7'] }, { e: [['7m+2n = 11', '3m−5n = −7'], { elimine: 'n' }] }]);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
