/*
 * 3N3s9ex2.js — « Racines de racines »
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
    id: '3N3s9ex2',
    titre: 'Racines de racines',
    questions: 10,
    essais: 1,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux'],
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux']); },
    preparer: function (alea) {
      const R = MEP.radicaux3N3s7, libre = R.libre, carre = function (n) { return n > 0 && Math.sqrt(n) % 1 === 0; }, s = {};
      // a = √(A+√D), b = √(A−√D), ab = B
      s.un = R.jusqua(function () { const A = alea.entier(2, 10), B = alea.entier(2, 10); return { A: A, B: B, D: A * A - B * B }; }, function (t) { return t.D > 1 && libre(t.D) && t.B * t.B !== 2 * t.A; });
      // a = √(√A+√B), b = √(√A−√B), ab = r
      s.deux = R.jusqua(function () { const A = alea.entier(2, 20), B = alea.entier(2, 20); return { A: A, B: B, r: Math.sqrt(A - B) }; }, function (t) { return t.A > t.B && libre(t.A) && libre(t.B) && carre(t.A - t.B) && t.r > 1 && t.A * t.A - t.B * t.B !== 2 * t.A; });
      // a = √(A+B√C), b = √(A−B√C), ab = r, a+b = e
      const l = [];
      for (let A = 6; A < 20; A++) for (let B = 4; B < 17; B++) [2, 6].forEach(function (C) {
        const n = A * A - B * B * C, r = Math.sqrt(n);
        if (carre(n) && carre(2 * (A + r)) && n !== 2 * A) l.push({ A: A, B: B, C: C, r: r, e: Math.sqrt(2 * (A + r)) });
      });
      s.trois = alea.un(l);
      return s;
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie;
      return Object.assign({ numero: numero, ordre: alea.melange(['r', 's', 't']) }, numero < 4 ? s.un : numero < 7 ? s.deux : s.trois);
    },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, n = q.numero, A = q.A, B = q.B, groupe = n < 4 ? 0 : n < 7 ? 1 : 2, C = q.C;
      const u = groupe === 1 ? '√' + A : String(A), v = groupe === 0 ? '√' + q.D : groupe === 1 ? '√' + B : B + '√' + C, a = '√(' + u + '+' + v + ')', b = '√(' + u + '−' + v + ')';
      const ab = groupe ? q.r : B, deux = function (p, m) { return '$a² = ' + p + '$ et $b² = ' + m + '$'; }, U = groupe === 1 ? A : A * A, V = groupe === 0 ? q.D : groupe === 1 ? B : B * B * C;
      const o = { ordre: q.ordre, bon: 'r', lignes: ['On considère deux nombres de la forme $a = ' + a + '$ et $b = ' + b + '$.'] }, quoi = n === 10 ? 'fin' : ['carres', 'produit', 'somme'][(n - 1) % 3];
      const vus = 'On a montré que $a² = ' + u + '+' + v + '$, $b² = ' + u + '−' + v + '$ et $ab = ' + ab + '$.';
      if (quoi === 'carres') {
        const x = groupe === 0 ? A + q.D : A + B, y = groupe === 0 ? A - q.D : A - B;
        const p = R.simple(A * B), dp = groupe === 0 ? R.rac(2 * A, q.D) : groupe === 1 ? R.rac(2 * p.a, p.b) : R.rac(2 * A * B, C);
        o.lignes.push('Calcule $a²$ et $b²$ :');
        o.choix = { r: deux(u + '+' + v, u + '−' + v), s: deux(x, R.n(y)), t: deux((U + V) + '+' + dp, (U + V) + '−' + dp) };
        o.explication = ['Pour tout nombre positif $x$, $(√x)² = x$, donc :', deux('(' + a + ')² = ' + u + '+' + v, '(' + b + ')² = ' + u + '−' + v)];
      } else if (quoi === 'produit') {
        o.lignes.push('Calcule $ab$ :');
        o.choix = { r: '$ab = ' + ab + '$', s: '$ab = ' + (groupe === 1 ? R.racine(A * A - B * B) : R.racine(U + V)) + '$', t: '$ab = ' + R.racine(2 * A) + '$' };
        o.explication = ['$ab = ' + a + '×' + b + ' = √((' + u + '+' + v + ')×(' + u + '−' + v + '))$', '$ab = √(' + (groupe === 1 ? '(' + u + ')²' : u + '²') + '−(' + v + ')²) = √(' + U + '−' + V + ') = √(' + (U - V) + ') = ' + ab + '$'];
      } else if (quoi === 'somme') {
        const p = groupe === 1 ? R.somme(2 * ab, 2, A) : String(2 * (A + ab)), dd = groupe === 0 ? '2√' + q.D : R.rac(2 * B, C);
        o.lignes.push(vus, 'Déduis-en la valeur de $(a+b)²$ :');
        o.choix = { r: '$(a+b)² = ' + p + '$', s: '$(a+b)² = ' + 2 * A + '$', t: '$(a+b)² = ' + (groupe === 1 ? '2√' + A : 2 * (A + (groupe ? B : ab)) + '+' + dd) + '$' };
        o.explication = ['$(a+b)² = a²+2ab+b² = ' + u + '+' + v + '+2×' + ab + '+' + u + '−' + v + '$', '$(a+b)² = ' + p + '$'];
      } else {
        o.lignes.push('On a montré que $(a+b)² = ' + q.e * q.e + '$ et on sait que $a+b$ est un nombre positif.', 'Déduis-en la valeur de $a+b$ :');
        o.choix = { r: '$a+b = ' + q.e + '$', s: '$a+b = −' + q.e + '$', t: '$a+b = ' + R.racine(2 * A) + '$' };
        o.explication = ['$a+b$ est le nombre positif dont le carré est ' + q.e * q.e + ' :', '$a+b = √(' + q.e * q.e + ') = ' + q.e + '$'];
      }
      return [R.choix(o)];
    },
    aide: function (zone) {
      const f = function (t) { return MEP.formule(t, null, { bloc: true }); };
      MEP.radicaux3N3s7.aide(zone, ['Si $x$ et $y$ sont des nombres positifs : $(√x)² = x$ et $√x×√y = √(xy)$.', 'Identités remarquables :', f('(a+b)² = a²+2ab+b²'), f('(a−b)(a+b) = a²−b²'),
        'Exemple avec $c = √(7+2√(10))$ et $d = √(7−2√(10))$ :', '$c² = 7+2√(10)$ et $d² = 7−2√(10)$', '$cd = √((7+2√(10))×(7−2√(10))) = √(49−40) = √9 = 3$', '$(c+d)² = c²+2cd+d² = 7+2√(10)+2×3+7−2√(10) = 20$', 'Une racine carrée est toujours un nombre positif, donc $c+d$ est positif : $c+d = √(20) = 2√5$.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
