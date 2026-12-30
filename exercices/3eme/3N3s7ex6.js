/*
 * 3N3s7ex6.js — « Identités remarquables en géométrie »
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
    id: '3N3s7ex6',
    titre: 'Identités remarquables en géométrie',
    questions: 10,
    essais: 1,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux']); },
    preparer: function (alea) {
      const R = MEP.radicaux3N3s7, s = {}, m = function () { return alea.entier(2, 10); };
      s.carre = R.jusqua(function () { return { a: 2 * alea.entier(1, 9) + 1, b: alea.entier(1, 9) }; }, function (t) { return R.libre(t.a); });
      s.triangle = R.jusqua(function () { return { a: m(), b: m() }; }, function (t) { const h = R.simple(2 * t.a * t.a + 2 * t.b); return t.a * t.a > t.b && (t.a * t.a - t.b) % 2 === 0 && h.a > 1 && h.b > 1 && R.libre(t.b); });
      s.rectangle = R.jusqua(function () { return { a: alea.entier(2, 50), b: m() }; }, function (t) { const h = R.simple(2 * (t.a + t.b * t.b)); return t.a > t.b * t.b && h.a > 1 && h.b > 1 && R.libre(t.a); });
      s.autre = R.jusqua(function () { return { a: alea.entier(2, 50), b: m(), c: m() }; }, function (t) {
        const c = t.b * t.b * t.c, aire = t.a * t.a - c, h = R.simple(2 * (t.a * t.a + c));
        return aire > 0 && h.a > 1 && h.b === 1 && R.libre(t.c) && [aire, aire / 2].indexOf(4 * t.a) < 0 && aire !== 2 * t.a;
      });
      ['carre', 'triangle', 'rectangle', 'autre'].forEach(function (k) { s[k].noms = R.noms(4, alea); });
      return s;
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero, ordre: alea.melange(['r', 's', 't']) }, partie.serie[numero < 3 ? 'carre' : numero < 6 ? 'triangle' : numero < 8 ? 'rectangle' : 'autre']); },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, N = q.noms, L = N.join(''), T = N.slice(0, 3).join(''), AB = N[0] + N[1], BC = N[1] + N[2], AC = N[0] + N[2], a = q.a, b = q.b, n = q.numero, A = a * a, B = b * b;
      const demi = function (x) { return x % 2 ? Math.floor(x / 2) + ',5' : String(x / 2); };
      const o = { ordre: q.ordre, bon: 'r' };
      if (n < 3) {
        const c = '√' + a + '+' + b, aire = R.somme(a + B, 2 * b, a, true), p = '4√' + a + '+' + 4 * b;
        o.lignes = [L + ' est un carré de côté $' + c + '$, ' + (n === 1 ? 'calcule son aire.' : 'calcule son périmètre.'), n === 1 ? 'Aire de ' + L + ' :' : 'Périmètre de ' + L + ' :'];
        o.choix = n === 1 ? { r: aire, s: p, t: String(a + B) } : { r: p, s: aire, t: String(a + B) };
        o.explication = n === 1 ? ['Aire : $(' + c + ')² = (√' + a + ')²+2×√' + a + '×' + b + '+' + b + '² = ' + a + '+' + 2 * b + '√' + a + '+' + B + ' = ' + aire + '$'] : ['Périmètre : $4×(' + c + ') = ' + p + '$'];
        o.figure = R.carre(N, { cote: c, fond: n === 1 });
      } else if (n < 6) {
        const x = a + '−√' + b, y = a + '+√' + b, h2 = 2 * A + 2 * b, h = R.simple(h2), hyp = R.rac(h.a, h.b), f = R.simple(2 * A), p = 2 * a + '+' + hyp, r = Math.sqrt(b), X = a - r, Y = a + r, k = 220 / Y, l = Math.max(X * k, 75);
        o.lignes = [T + ' est un triangle rectangle en ' + N[1] + ' tel que $' + AB + ' = ' + x + '$ et $' + BC + ' = ' + y + '$' + (n > 3 ? '. On a montré que $' + AC + ' = ' + hyp + '$' : '') + '. ' + (n === 3 ? 'Calcule la longueur de l’hypoténuse [' + AC + '].' : n === 4 ? 'Calcule l’aire du triangle ' + T + '.' : 'Calcule le périmètre du triangle ' + T + '.'), n === 3 ? AC + ' :' : n === 4 ? 'Aire :' : 'Périmètre :'];
        o.choix = n === 3 ? { r: hyp, s: String(h2), t: R.rac(f.a, f.b) } : n === 4 ? { r: demi(A - b), s: String(A - b), t: p } : { r: p, s: String(A - b), t: demi(A - b) };
        o.explication = n === 3 ? ['D’après le théorème de Pythagore, $' + AC + '² = (' + x + ')²+(' + y + ')²$', '$' + AC + '² = ' + A + '−' + 2 * a + '√' + b + '+' + b + '+' + A + '+' + 2 * a + '√' + b + '+' + b + ' = ' + h2 + '$', 'donc $' + AC + ' = √(' + h2 + ') = √(' + h.a * h.a + '×' + h.b + ') = ' + hyp + '$']
          : n === 4 ? ['Aire : $((' + x + ')×(' + y + '))/2 = (' + a + '²−(√' + b + ')²)/2 = (' + A + '−' + b + ')/2 = ' + demi(A - b) + '$'] : ['Périmètre : $' + x + '+' + y + '+' + hyp + ' = ' + p + '$'];
        o.figure = R.dessin({ titre: 'Triangle ' + T + ' rectangle en ' + N[1], P: { A: [0, l], B: [0, 0], C: [220, 0] }, noms: { A: N[0], B: N[1], C: N[2] }, contours: ['ABC'], fonds: n === 4 ? ['ABC'] : [], droits: ['ABC'], centre: [75, l / 3], cotes: [['A', 'B', x], ['B', 'C', y]].concat(n > 3 ? [['A', 'C', hyp]] : []), note: X * k < 75 ? 'Figure non à l’échelle' : '' });
      } else {
        const c = q.c, r8 = n < 8 ? '√' + a : String(a), s8 = n < 8 ? String(b) : R.rac(b, c), x = r8 + '−' + s8, y = r8 + '+' + s8, U = n < 8 ? a : A, V = n < 8 ? B : B * c, h2 = 2 * (U + V), h = R.simple(h2), hyp = R.rac(h.a, h.b), f = R.simple(2 * U), p = n < 8 ? '4√' + a : String(4 * a), d2 = n < 8 ? 2 * b + '√' + a : R.rac(2 * a * b, c);
        const vu = n < 8 ? Math.sqrt(a) : a, vv = n < 8 ? b : b * Math.sqrt(c);
        o.lignes = [L + ' est un rectangle tel que $' + AB + ' = ' + x + '$ et $' + BC + ' = ' + y + '$. ' + (n === 7 || n === 9 ? 'Calcule la longueur de la diagonale [' + AC + '].' : n === 10 ? 'Calcule son périmètre.' : 'Calcule l’aire du rectangle ' + L + '.'), n === 7 || n === 9 ? AC + ' :' : n === 10 ? 'Périmètre :' : 'Aire :'];
        o.choix = { 6: { r: String(U - V), s: demi(U - V), t: p }, 7: { r: hyp, s: R.rac(f.a, f.b), t: h2 + '+' + 4 * b + '√' + a }, 8: { r: String(U - V), s: demi(U - V), t: p }, 9: { r: hyp, s: R.rac(f.a, f.b), t: String(h2) }, 10: { r: p, s: String(2 * a), t: String(U - V) } }[n];
        o.explication = n === 7 || n === 9 ? ['Le triangle ' + T + ' est rectangle en ' + N[1] + ', donc $' + AC + '² = (' + x + ')²+(' + y + ')²$', '$' + AC + '² = ' + U + '−' + d2 + '+' + V + '+' + U + '+' + d2 + '+' + V + ' = ' + h2 + '$', 'donc $' + AC + ' = √(' + h2 + ') = ' + hyp + '$']
          : n === 10 ? ['Périmètre : $2×(' + x + '+' + y + ') = 2×' + 2 * a + ' = ' + p + '$'] : ['Aire : $(' + x + ')×(' + y + ') = ' + (n < 8 ? '(√' + a + ')²−' + b + '²' : a + '²−(' + s8 + ')²') + ' = ' + U + '−' + V + ' = ' + (U - V) + '$'];
        o.figure = R.rectangle(N, { l: x, h: y, L: vu - vv, H: vu + vv, trait: n === 7 || n === 9, fond: n === 6 || n === 8 });
      }
      Object.keys(o.choix).forEach(function (k) { o.choix[k] = '$' + o.choix[k] + '$'; });
      return [R.choix(o)];
    },
    aide: function (zone) {
      const R = MEP.radicaux3N3s7;
      R.aide(zone, ['On utilise les identités remarquables :', MEP.formule('(a+b)² = a²+2ab+b²', null, { bloc: true }), MEP.formule('(a−b)² = a²−2ab+b²', null, { bloc: true }), MEP.formule('(a−b)(a+b) = a²−b²', null, { bloc: true }),
        'Exemples : $(1+√3)² = 1²+2×1×√3+(√3)² = 1+2√3+3 = 4+2√3$ ; $(1−√3)² = 4−2√3$ ; $(2−√3)(2+√3) = 4−3 = 1$.',
        'Pour une longueur dans un triangle rectangle, on calcule d’abord son carré avec le théorème de Pythagore ; les doubles produits peuvent se simplifier entre eux.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
