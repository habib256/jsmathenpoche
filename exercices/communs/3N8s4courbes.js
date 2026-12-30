/*
 * 3N8s4courbes.js — courbes à placer et à lire sur un quadrillage (3N8, série 6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une fonction est décrite en carreaux : { t: genre, c, a: [num, den], h, k, m } ; q.px et q.py sont les valeurs d'un carreau sur chaque axe.
//   carre a(x+h)²+k   cube c(x³/8−x²+mx)+k   affine ax+k   fixe k   racine c√(x+h)   abs c|x|/m   cos c·cos(πx/m)
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const A = function () { return MEP.affines3N8s4; };
  const XMIN = -7, XMAX = 9, YMAX = 7;

  const C = MEP.courbes3N8s4 = {
    // Image exacte [num, den], ou null si elle n'est pas rationnelle (ou n'existe pas)
    image: function (F, n) {
      const a = F.a || [1, 1];
      if (F.t === 'carre') return [a[0] * (n + F.h) * (n + F.h) + F.k * a[1], a[1]];
      if (F.t === 'cube') return [F.c * (n * n * n - 8 * n * n + 8 * F.m * n) + 8 * F.k, 8];
      if (F.t === 'affine') return [a[0] * n + F.k * a[1], a[1]];
      if (F.t === 'fixe') return [F.k, 1];
      if (F.t === 'abs') return [F.c * Math.abs(n), F.m];
      if (F.t === 'racine') { const r = [0, 1, 4, 9, 16].indexOf(n + F.h); return r < 0 ? null : [F.c * r, 1]; }
      const p = 6 * Math.abs(n); // cosinus : angle de n×π/m, en sixièmes de π
      if (p % F.m) return null;
      const u = { 0: 2, 2: 1, 3: 0, 4: -1, 6: -2, 8: -1, 9: 0, 10: 1 }[p / F.m % 12];
      return u === undefined ? null : [F.c * u, 2];
    },
    entiere: function (F, n) { const i = C.image(F, n); return i && i[0] % i[1] === 0 && Math.abs(i[0] / i[1]) <= YMAX ? i[0] / i[1] + 0 : null; },
    debut: function (F) { return F.t === 'racine' ? Math.max(XMIN, -F.h) : XMIN; },
    // Nombres entiers de carreaux dont l'image est un nombre entier de carreaux visible
    noeuds: function (F) { const l = []; for (let n = C.debut(F); n <= XMAX; n++) if (C.entiere(F, n) !== null) l.push(n); return l; },
    // Seulement pour le dessin
    dessin: function (q) {
      const F = q.F, a = F.a ? F.a[0] / F.a[1] : 1;
      const f = { carre: function (x) { return a * (x + F.h) * (x + F.h) + F.k; }, cube: function (x) { return F.c * (x * x * x / 8 - x * x + F.m * x) + F.k; }, affine: function (x) { return a * x + F.k; }, fixe: function () { return F.k; },
        abs: function (x) { return F.c * Math.abs(x) / F.m; }, racine: function (x) { return F.c * Math.sqrt(Math.max(0, x + F.h)); }, cos: function (x) { return F.c * Math.cos(Math.PI * x / F.m); } }[F.t];
      return ['courbe', function (x) { return q.py * f(x / q.px); }, 'C_f', { de: C.debut(F) * q.px, a: XMAX * q.px }];
    },
    repere: function (q, objets) { return { x: { min: XMIN * q.px, max: XMAX * q.px, pas: q.px, nom: 'x' }, y: { min: -YMAX * q.py, max: YMAX * q.py, pas: q.py, nom: 'y' }, norme: false, objets: objets || [] }; },
    unites: function (alea, x, y) { return { px: x ? alea.un([2, 5, 10]) : 1, py: y ? alea.un([2, 5, 10]) : 1 }; },
    unitesLecture: function (numero, alea) { return C.unites(alea, numero === 6 || numero > 7, numero > 6); },
    x: function (q, n) { return S().n(n * q.px); },
    y: function (q, n) { return S().n(n * q.py); },
    definie: function (q) { return 'Voici la courbe représentative d’une fonction $f$, définie pour $x$ compris entre ' + C.x(q, C.debut(q.F)) + ' et ' + C.x(q, XMAX) + '.' + (q.px > 1 || q.py > 1 ? ' Attention aux unités graphiques !' : ''); },

    /* ---------- Tirages d'origine des exercices de lecture ---------- */
    tirer: function (type, alea) {
      const e = function (a, b) { return alea.entier(a, b); }, s = alea.signe();
      if (type === 1) return { t: 'carre', a: alea.un([[1, 1], [1, 2], [1, 4]]).map(function (v, i) { return i ? v : s * v; }), h: 0, k: 0 };
      if (type === 2 || type === 3) { const g = type === 2 ? 1 : -1; return { t: 'carre', a: alea.un([[g, 1], [g, 2], [g, 4]]), h: e(-4, 4), k: -g * e(2, 7) }; }
      if (type === 4 || type === 5) { const c = type === 4 ? 1 : -1, m = e(0, 2); return { t: 'cube', c: c, m: m, k: m === 2 ? e(-5, 5) : c * (m ? e(-2, 5) : e(2, 6)) }; }
      if (type === 6) return { t: 'fixe', k: s * e(1, 6) };
      if (type === 7) return { t: 'racine', c: e(1, 3), h: 0 };
      if (type === 8) return { t: 'racine', c: -e(1, 3), h: e(0, 6) };
      if (type === 9) return { t: 'abs', c: s, m: e(1, 3) };
      return { t: 'cos', c: s * e(4, 7), m: e(3, 7) };
    },
    // Nombre de solutions de f(x) = k pour une courbe « cube » ; null si k est trop près d'un extremum. Extremums en centièmes de carreau.
    nombre: function (F, k) {
      const v = 100 * F.c * (k - F.k), ext = { 0: [0, -948], 1: [27, -442], 2: [119, 0] }[F.m];
      if (Math.abs(v - ext[0]) < 30 || Math.abs(v - ext[1]) < 30) return null;
      return v < ext[0] && v > ext[1] ? 3 : 1;
    },
    // Point mobile sur la courbe, non noté
    lecture: function (q, zone, corriger) {
      const l = MEP.creerLecture(zone, { repere: C.repere(q, [C.dessin(q)]), mode: 'point', finesse: q.px });
      return { corriger: function () { l.corriger(corriger); }, bloquer: l.bloquer };
    }
  };

  if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : global);
