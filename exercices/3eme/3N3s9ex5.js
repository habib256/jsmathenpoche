/*
 * 3N3s9ex5.js — « Simplifier avec des lettres »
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
    id: '3N3s9ex5',
    titre: 'Simplifier avec des lettres',
    questions: 10,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux']); },
    preparer: function (alea) {
      const R = MEP.radicaux3N3s7, l = [];
      for (let n = 8; n <= 100; n++) { const s = R.simple(n); if (s.a > 1 && s.b > 1) l.push(n); }
      const A = alea.parmi(4, l), b = alea.parmi(4, [2, 3, 4, 5, 6, 7, 8, 9, 10]);
      return { A: A, b: b, neuf: alea.un(l.filter(function (n) { return R.simple(n).b < 11; })), B: alea.entier(2, 10),
        // √(Aa)+B√(Ca)−D√(Ea) : les trois radicaux se réduisent
        dix: alea.un([[75, 9, 12, 5, 27], [50, 10, 18, 2, 8], [72, 2, 18, 5, 8], [72, 7, 18, 10, 8], [72, 7, 18, 5, 8], [80, 6, 45, 6, 20], [50, 4, 8, 10, 18], [48, 6, 12, 7, 27], [72, 2, 8, 5, 18], [96, 6, 54, 3, 24], [72, 4, 18, 3, 8], [48, 9, 27, 8, 12],
          [50, 6, 18, 5, 8], [75, 5, 27, 9, 12], [80, 10, 45, 7, 20], [48, 4, 12, 3, 27], [72, 7, 18, 2, 8], [96, 6, 24, 9, 54], [80, 6, 20, 2, 45], [98, 10, 8, 5, 18], [48, 4, 27, 6, 12], [98, 9, 8, 2, 18], [98, 2, 8, 5, 18]].filter(function (t) {
          const s = t.map(function (n) { return R.simple(n).a; });
          return s[0] + t[1] * s[2] - t[3] * s[4] !== 0;
        })) };
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie, q = { numero: numero };
      // nombre sous la racine, exposants de a et de b
      const t = [[s.A[0], 2, 0], [s.b[0] * s.b[0], 0, 2], [s.A[1], 3, 0], [s.b[1] * s.b[1], 0, 3], [s.b[2] * s.b[2], 2, 3], [s.A[2], 3, 2], [s.A[3], 1, 2], [s.b[3] * s.b[3], 2, 1]][numero - 1];
      if (t) { q.n = t[0]; q.a = t[1]; q.b = t[2]; }
      if (numero === 9) { q.n = s.neuf; q.k = s.B; }
      if (numero === 10) q.t = s.dix;
      return q;
    },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, n = q.numero, p = function (l, e) { return !e ? '' : l + (e === 1 ? '' : e === 2 ? '²' : '³'); }, rac = function (t) { return !t ? '' : t.length === 1 ? '√' + t : '√(' + t + ')'; };
      const k = function (c, l) { return (Math.abs(c) === 1 && l ? '' : Math.abs(c)) + l; };
      let L, bon, lignes, faux;
      if (n < 9) {
        const s = R.simple(q.n), dehors = p('a', Math.floor(q.a / 2)) + p('b', Math.floor(q.b / 2)), dedans = (s.b === 1 ? '' : String(s.b)) + p('a', q.a % 2) + p('b', q.b % 2);
        const carres = [String(s.a * s.a)].concat(q.a > 1 ? ['a²'] : [], q.b > 1 ? ['b²'] : []);
        L = rac(q.n + p('a', q.a) + p('b', q.b)); bon = s.a + dehors + rac(dedans);
        lignes = ['$L = √(' + carres.join('×') + (dedans ? '×' + dedans : '') + ')$', '$L = ' + bon + '$'];
        faux = [[{ L: L }, 'non_simplifie'], [{ L: s.a + dehors + (dedans ? '' : dehors) }, 'faux'], [{ L: '√(' + q.n + ')' + p('a', q.a) + p('b', q.b) }, 'faux']];
      } else if (n === 9) {
        const s = R.simple(q.n), C = s.b;
        L = '√(' + q.n + 'ab)×' + q.k + '√(' + C + 'ab³)'; bon = s.a * C * q.k + 'ab²';
        lignes = ['$√(' + q.n + 'ab) = ' + s.a + '√(' + C + 'ab)$ et $√(' + C + 'ab³) = b√(' + C + 'ab)$', '$L = ' + s.a + '√(' + C + 'ab)×' + q.k + '×b√(' + C + 'ab) = ' + s.a * q.k + 'b×(√(' + C + 'ab))² = ' + s.a * q.k + 'b×' + C + 'ab$', '$L = ' + bon + '$'];
        faux = [[{ L: s.a * q.k + 'ab²' }, 'faux'], [{ L: s.a * q.k + 'b√(' + C * C + 'a²b²)' }, 'non_simplifie']];
      } else {
        const t = q.t, s = [0, 2, 4].map(function (i) { return R.simple(t[i]); }), r = '√(' + s[0].b + 'a)', x = s[0].a, y = t[1] * s[1].a, z = t[3] * s[2].a, c = x + y - z;
        L = '√(' + t[0] + 'a)+' + t[1] + '√(' + t[2] + 'a)−' + t[3] + '√(' + t[4] + 'a)'; bon = (c < 0 ? '−' : '') + k(c, r);
        lignes = ['$L = ' + x + r + '+' + t[1] + '×' + s[1].a + r + '−' + t[3] + '×' + s[2].a + r + '$', '$L = ' + x + r + '+' + y + r + '−' + z + r + '$', '$L = ' + bon + '$'];
        faux = [[{ L: x + r + '+' + y + r + '−' + z + r }, 'non_simplifie'], [{ L: x + y + z + r }, 'faux']];
      }
      const nombres = n === 1 || n === 3 || n === 10 ? '$a$ désigne un nombre positif.' : n === 2 || n === 4 ? '$b$ désigne un nombre positif.' : '$a$ et $b$ désignent des nombres positifs.';
      return [R.champs({ lignes: [nombres + ' On pose :', '$L = ' + L + '$', 'Simplifie $L$ le plus possible. (Mets des parenthèses après √ quand il y a plusieurs facteurs sous la racine.)', '$L = {L}$'], x: { L: { expr: bon, lettres: 'ab', signes: '√()²³', max: 16 } }, explication: lignes,
        remarques: { parentheses_racine: 'Mets des parenthèses pour que la lettre soit bien sous la racine !' },
        // 7a√2a se lit 7a×√2×a : l'oubli des parenthèses ne coûte rien
        controle: function (r, c) {
          const t = r.L.replace(/√(\d*[ab]+)/g, '√($1)');
          return c.L === 'faux' && t !== r.L && MEP.comparerExpressions(t, bon, { forme: 'reduite' }).code === 'juste' ? 'parentheses_racine' : '';
        },
        faux: faux.concat(/√\(\d+[ab]+\)$/.test(bon) ? [[{ L: bon.replace(/√\((.*)\)$/, '√$1') }, 'parentheses_racine']] : []) })];
    },
    aide: function (zone) {
      const R = MEP.radicaux3N3s7;
      R.aide(zone, ['Si $x$ et $y$ sont des nombres positifs : $√(xy) = √x×√y$ et $√(x²) = x$.', 'On cherche sous la racine des facteurs qui sont des carrés. Un cube contient un carré : $x³ = x²×x$.',
        'Exemple : $√(44x³y²) = √(4×x²×y²×11x) = 2xy√(11x)$.', 'On peut réduire une somme quand les radicaux sont les mêmes : $√(44x)+3√(11x) = 2√(11x)+3√(11x) = 5√(11x)$.', 'Pour un produit : $√(11x)×√(11x) = 11x$.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
