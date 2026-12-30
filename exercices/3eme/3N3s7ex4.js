/*
 * 3N3s7ex4.js — « Calculs autour de rectangles »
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
    id: '3N3s7ex4',
    titre: 'Calculs autour de rectangles',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux']); },
    preparer: function (alea) {
      const R = MEP.radicaux3N3s7, n = function () { return alea.entier(2, 7); }, m = function () { return alea.entier(2, 10); };
      const s = R.jusqua(function () { return { a: n(), b: m(), c: n(), d: m(), e: m() }; }, function (t) {
        return t.a * t.b * t.c * t.d * t.e < 500 && R.libre(t.b) && t.a !== t.c && t.a * t.d < t.e * t.c && !R.libre(t.b * (t.a * t.a * t.d * t.d + t.c * t.c * t.e * t.e));
      });
      s.noms = R.noms(4, alea);
      return s;
    },
    tirer: function (numero, alea, partie) {
      const R = MEP.radicaux3N3s7;
      if (numero < 4) return Object.assign({ numero: numero }, partie.serie);
      const n = function () { return alea.entier(2, 7); }, m = function () { return alea.entier(2, 10); };
      const q = R.jusqua(function () { return { a: n(), b: m(), c: n(), d: m() }; }, function (t) { return R.libre(t.b) && (numero === 4 ? t.c * t.c > t.b * t.d * t.d : t.a * t.a * t.b > t.c * t.c); });
      return Object.assign(q, { numero: numero, noms: R.noms(4, alea), ordre: alea.melange(['r', 's', 't']) });
    },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, N = q.noms, L = N.join(''), AC = N[0] + N[2], a = q.a, b = q.b, c = q.c, d = q.d;
      if (q.numero < 4) {
        const A = a * a * b, C = c * c * b, l = d + '√(' + A + ')', h = q.e + '√(' + C + ')', ad = a * d, ec = c * q.e, carre = b * (ad * ad + ec * ec), s = R.simple(carre), dims = L + ' est un rectangle de dimensions $' + l + '$ et $' + h + '$, ';
        const simples = '$' + l + ' = ' + R.rac(ad, b) + '$ et $' + h + ' = ' + R.rac(ec, b) + '$';
        const o = {
          1: { lignes: [dims + 'calcule son aire.', 'Aire de ' + L + ' = {x}'], x: { x: { reel: String(ad * ec * b) } }, faux: [[{ x: R.rac(2 * (ad + ec), b) }, 'faux']], explication: [simples + '.', 'Aire : $' + R.rac(ad, b) + '×' + R.rac(ec, b) + ' = ' + ad * ec + '×' + b + ' = ' + ad * ec * b + '$'] },
          2: { lignes: [dims + 'calcule son périmètre (le résultat attendu doit être réduit).', 'Périmètre de ' + L + ' = {x}'], x: { x: { reel: R.rac(2 * (ad + ec), b) } }, faux: [[{ x: R.rac(ad + ec, b) }, 'faux'], [{ x: R.rac(2 * ad, b) + '+' + R.rac(2 * ec, b) }, 'non_simplifie']], explication: [simples + '.', 'Périmètre : $2×(' + R.rac(ad, b) + '+' + R.rac(ec, b) + ') = 2×' + R.rac(ad + ec, b) + ' = ' + R.rac(2 * (ad + ec), b) + '$'] },
          3: { lignes: [dims + 'calcule la longueur de sa diagonale [' + AC + '].', 'Longueur de la diagonale : $' + AC + ' = {x}$'], x: { x: { reel: R.rac(s.a, s.b) } }, faux: [[{ x: R.rac(ad + ec, b) }, 'faux']],
            explication: ['Le triangle ' + N[0] + N[1] + N[2] + ' est rectangle en ' + N[1] + ', donc d’après le théorème de Pythagore :', '$' + AC + '² = (' + l + ')²+(' + h + ')² = ' + ad * ad * b + '+' + ec * ec * b + ' = ' + carre + '$', 'donc $' + AC + ' = √(' + carre + ') = ' + (s.b === 1 ? s.a : '√(' + s.a * s.a + '×' + s.b + ') = ' + R.rac(s.a, s.b)) + '$'] }
        }[q.numero];
        o.figure = R.rectangle(N, { l: h, h: l, L: ec, H: ad, trait: q.numero === 3, fond: q.numero === 1 });
        return [R.champs(o)];
      }
      const x = R.rac(a, b), y = q.numero === 4 ? R.somme(c, -d, b) : R.rac(d, b), X = q.numero === 4 ? x : R.somme(-c, a, b, true), r = Math.sqrt(b);
      const vx = q.numero === 4 ? a * r : a * r - c, vy = q.numero === 4 ? c - d * r : d * r;
      const o = q.numero === 4
        ? { lignes: [L + ' est un rectangle de dimensions $' + X + '$ et $' + y + '$, calcule son aire.', 'Aire de ' + L + ' :'], choix: { r: R.somme(-a * b * d, a * c, b, true), s: R.rac(a + c - d, b), t: R.somme(c, a - d, b, a > d) },
          explication: ['Aire : $' + X + '×(' + y + ') = ' + X + '×' + c + '−' + X + '×' + R.rac(d, b) + ' = ' + R.rac(a * c, b) + '−' + a * d + '×' + b + ' = ' + R.somme(-a * b * d, a * c, b, true) + '$'] }
        : { lignes: [L + ' est un rectangle de dimensions $' + X + '$ et $' + y + '$, calcule son périmètre (le résultat attendu doit être réduit).', 'Périmètre de ' + L + ' :'], choix: { r: R.somme(-2 * c, 2 * (a + d), b, true), s: a * b * d + '−' + R.rac(c * d, b), t: R.somme(-c, a + d, b, true) },
          explication: ['Périmètre : $2×(' + X + '+' + y + ') = 2×(' + R.somme(-c, a + d, b, true) + ') = ' + R.somme(-2 * c, 2 * (a + d), b, true) + '$'] };
      Object.keys(o.choix).forEach(function (k) { o.choix[k] = '$' + o.choix[k] + '$'; });
      o.ordre = q.ordre; o.bon = 'r';
      o.figure = R.rectangle(N, { l: X, h: y, L: vx, H: vy, fond: q.numero === 4 });
      return [R.choix(o)];
    },
    aide: function (zone) {
      const R = MEP.radicaux3N3s7;
      R.aide(zone, ['Pour un rectangle de dimensions $L$ et $l$ : aire $L×l$ ; périmètre $2×(L+l)$ ; la diagonale $d$ vérifie $d² = L²+l²$ (théorème de Pythagore).',
        'Commence par simplifier les racines : $4√(12) = 4√(4×3) = 4×2√3 = 8√3$. On peut alors réduire : $8√3+5√3 = 13√3$, et multiplier : $8√3×5√3 = 40×3 = 120$.',
        'Pour multiplier par une somme, on distribue : $√3×(4+√3) = 4√3+3$.', 'Une somme comme $4√3+3$ ne se réduit pas.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
