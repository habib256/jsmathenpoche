/*
 * 2N8s4courbes.js — courbes, signes et variations (2N8, série 4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une courbe est décrite en carreaux : F = { t: genre, … } ; q.kx et q.ky sont les valeurs d'un carreau sur chaque axe.
// Les zéros sont des demi-carreaux (z, en demis) : toutes les réponses sont exactes. Les nombres à virgule de JavaScript ne servent qu'au dessin et au choix des tirages.
//   aff a/10·(x − z/2)   atan 4a/10·arctan(x − z/2)   quad a/100·(x − z1/2)(x − z2/2)   sin a·sin((x − z1/2)(x − z2/2)/25)
//   cub 0,06a·(x − z1/2)(x − z2/2)(x − z3/2)   lig ligne brisée de sommets p   bosse extremums (x1 ; y1) et (x2 ; y2)   som sommet (h ; k), passe par (u ; v)
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = MEP.courbes2N8s4 = {
    f: function (F) {
      const z = (F.z || []).map(function (v) { return v / 2; });
      if (F.t === 'lig') return function (x) {
        const p = F.p;
        let i = 1;
        while (i < p.length - 1 && x > p[i][0]) i++;
        return p[i - 1][1] + (x - p[i - 1][0]) * (p[i][1] - p[i - 1][1]) / (p[i][0] - p[i - 1][0]);
      };
      if (F.t === 'bosse') return function (x) { const t = (x - F.x1) / (F.x2 - F.x1); return F.y1 + (F.y2 - F.y1) * t * t * (3 - 2 * t); };
      if (F.t === 'som') return function (x) { const t = (x - F.h) / (F.u - F.h); return F.k + (F.v - F.k) * t * t; };
      return {
        aff: function (x) { return F.a / 10 * (x - z[0]); },
        atan: function (x) { return 4 * F.a / 10 * Math.atan(x - z[0]); },
        quad: function (x) { return F.a / 100 * (x - z[0]) * (x - z[1]); },
        sin: function (x) { return F.a * Math.sin((x - z[0]) * (x - z[1]) / 25); },
        cub: function (x) { return .06 * F.a * (x - z[0]) * (x - z[1]) * (x - z[2]); }
      }[F.t];
    },
    // Valeur d'une graduation : de 1 (ou 2) à 5, 10, 20, 25 ou 50
    unite: function (alea, base) { const c = alea.entier(0, 8); return c < 2 ? 25 * alea.entier(1, 2) : c < 4 ? 10 * alea.entier(1, 2) : alea.entier(base || 2, 5); },
    unites: function (numero, alea) { // la première question a la même unité 1 sur les axes, les deux suivantes la même unité
      if (numero === 1) return { kx: 1, ky: 1 };
      const kx = E.unite(alea);
      return { kx: kx, ky: numero < 4 ? kx : E.unite(alea) };
    },
    // Courbe à un, deux ou trois zéros ; chaque morceau s'écarte assez de l'axe pour que son signe se voie.
    tirer: function (genre, alea) {
      for (;;) {
        const F = { t: genre }, s = alea.signe();
        if (genre === 'aff' || genre === 'atan') { F.a = s * alea.entier(2, 10); F.z = [alea.signe() * alea.entier(0, 9) || 0]; }
        else if (genre === 'quad' || genre === 'sin') { F.z = [-alea.entier(0, 11) || 0, alea.entier(0, 11)]; F.a = s * (genre === 'quad' ? alea.entier(2, 99) : alea.entier(1, 5)); if (F.z[1] - F.z[0] < 3) continue; }
        else { const b = alea.entier(-11, 0), c = b + alea.entier(2, 13 - b), d = Math.min(c + alea.entier(2, 11 + Math.abs(c)), 11); F.a = s; F.z = [b, c, d]; if (d - c < 2) continue; }
        const f = E.f(F), b = [-6].concat(F.z.map(function (v) { return v / 2; }), 6);
        let bon = Math.abs(f(-6)) < 5.5 && Math.abs(f(6)) < 5.5;
        for (let i = 1; bon && i < b.length; i++) {
          let m = 0;
          for (let k = 0; k <= 20; k++) m = Math.max(m, Math.abs(f(b[i - 1] + (b[i] - b[i - 1]) * k / 20)));
          bon = m >= (i > 1 && i < b.length - 1 ? .5 : .25) && m < 5.8;
        }
        if (bon) return F;
      }
    },
    premier: function (F) { return E.f(F)(-6) > 0 ? '+' : '−'; },
    signes: function (F) { const s = E.premier(F), o = s === '+' ? '−' : '+', l = [s]; F.z.forEach(function (v, i) { l.push(i % 2 ? s : o); }); return l; },
    // num/den carreaux × k -> ce que l'élève écrit : « −12,5 »
    nb: function (num, den) { return MEP.nombreRepere(MEP.quotient(num || 0, den || 1)).replace(/\s/g, ''); },
    zeros: function (q) { return q.F.z.map(function (v) { return E.nb(v * q.kx, 2); }); },
    bornes: function (q) { return [E.nb(-6 * q.kx)].concat(E.zeros(q), E.nb(6 * q.kx)); },
    // Abscisses des extremums de 'cub', arrondies au dixième, exactement ; rang 0 ou 1
    extremum: function (F, rang, k) { const s = F.z[0] + F.z[1] + F.z[2], p = F.z[0] * F.z[1] + F.z[0] * F.z[2] + F.z[1] * F.z[2], d = s * s - 3 * p; return MEP.saisi(MEP.arrondiReel('((' + s + ')' + (rang ? '+' : '−') + '√' + d + ')×' + k + '/6', 1)).replace('-', '−'); },
    lieux: function (F) { // abscisses des extremums, en carreaux, pour le dessin et les tirages
      if (F.t === 'quad') return [(F.z[0] + F.z[1]) / 4];
      if (F.t === 'cub') { const s = F.z[0] + F.z[1] + F.z[2], p = F.z[0] * F.z[1] + F.z[0] * F.z[2] + F.z[1] * F.z[2], d = Math.sqrt(s * s - 3 * p); return [(s - d) / 6, (s + d) / 6]; }
      return [];
    },
    sommets: function (q) { return q.F.t === 'quad' ? [E.nb((q.F.z[0] + q.F.z[1]) * q.kx, 4)] : q.F.t === 'cub' ? [E.extremum(q.F, 0, q.kx), E.extremum(q.F, 1, q.kx)] : []; },
    nombre: function (t) { return Number(String(t).replace('−', '-').replace(',', '.')); },
    dessin: function (q, options) { const f = E.f(q.F), m = q.max || 6; return ['courbe', q.F.t === 'lig' && !options ? q.F.p.map(function (p) { return [p[0] * q.kx, p[1] * q.ky]; }) : function (x) { return q.ky * f(x / q.kx); }, options ? '' : 'C_' + q.f, Object.assign({ de: -m * q.kx, a: m * q.kx }, q.F.t === 'lig' && !options ? { lisse: false } : {}, options || {})]; },
    repere: function (q, objets) {
      return { x: { min: -6 * q.kx, max: 6 * q.kx, pas: q.kx, petit: q.kx / 2, ecrire: [0, q.kx], nom: 'x' }, y: { min: -6 * q.ky, max: 6 * q.ky, pas: q.ky, petit: q.ky / 2, ecrire: [q.ky], nom: 'y' },
        quadrillage: 'fin', norme: false, objets: [E.dessin(q)].concat(objets || []) };
    },
    surAxe: function (q, a, b) { return ['segment', a, 0, b, 0]; },
    presentation: function (q) { const m = q.max || 6; return 'On a représenté une fonction ' + q.f + ' sur l’intervalle [' + E.nb(-m * q.kx) + ' ; ' + E.nb(m * q.kx) + ']. '; },
    // Séries de tableaux de variations (exercices 7, 8 et 9), sur [−5 ; 5] : droite, ligne, palier, parabole, bosse.
    // Renvoie F et, en demi-carreaux, x (entiers) et y (fractions exactes), puis les textes X et Y (arrondis au centième si nécessaire) et sens.
    variations: function (genre, alea, q) {
      const Q = MEP.quotient, s = alea.signe();
      let F, x, y;
      const magnitudes = function (n) { const l = []; while (l.length < n) { const v = alea.entier(1, 11); if (l.every(function (w) { return Math.abs(v - w) >= 2; })) l.push(v); else if (l.length === n - 1 && alea.entier(0, 9) === 0) l.pop(); } return l; };
      const points = function () { F = { t: 'lig', p: x.map(function (v, i) { return [v / 2, y[i] / 2]; }) }; };
      if (genre === 'droite') { do y = [alea.signe() * alea.entier(1, 11), alea.signe() * alea.entier(1, 11)]; while (Math.abs(Math.abs(y[0]) - Math.abs(y[1])) < 3); x = [-10, 10]; points(); }
      if (genre === 'ligne') { // l'extremum est au milieu
        const l = magnitudes(3).map(function (v) { return alea.signe() * v; }).sort(function (a, b) { return s * (a - b); }), m = l.pop(), b = alea.melange(l);
        x = [-10, alea.signe() * alea.entier(1, 4), 10]; y = [b[0], m, b[1]]; points();
      }
      if (genre === 'palier') {
        let v;
        do v = [0, 1, 2].map(function () { return alea.signe() * alea.entier(2, 11); }); while (Math.abs(v[0] - v[1]) < 2 || Math.abs(v[1] - v[2]) < 2 || Math.abs(v[0] - v[2]) < 2);
        const i = (v[1] - v[0]) * (v[2] - v[1]) > 0 ? 2 : alea.entier(1, 3);
        x = [-10, -alea.entier(2, 7), alea.entier(2, 7), 10]; y = i === 1 ? [v[0], v[0], v[1], v[2]] : i === 2 ? [v[0], v[1], v[1], v[2]] : [v[0], v[1], v[2], v[2]]; points();
      }
      if (genre === 'parabole') {
        for (;;) {
          const u = alea.signe(), h = alea.signe() * alea.entier(2, 7), k = s * alea.entier(6, 11), v = -s * alea.entier(1, 11), r = Q(10 + u * h, 10 - u * h); // passe par (5u ; v) ; à l'autre bout, le carré de r
          const w = r.fois(r).fois(v - k).plus(k);
          if (w.compare(11) > 0 || w.compare(-11) < 0) continue;
          F = { t: 'som', h: h / 2, k: k / 2, u: 5 * u, v: v / 2 };
          x = [-10, h, 10]; y = u > 0 ? [w, k, v] : [v, k, w];
          break;
        }
      }
      if (genre === 'bosse') {
        for (;;) {
          const a = -alea.entier(3, 6), b = alea.entier(3, 6), c = s * alea.entier(2, 11), d = -s * alea.entier(2, 11);
          const f = function (v) { const t = Q(v - a, b - a); return t.fois(t).fois(Q(3).moins(t.fois(2))).fois(d - c).plus(c); }, g = f(-10), e = f(10);
          const loin = function (m, n, k) { const z = Q(m).moins(n); return z.compare(k) > 0 || z.compare(-k) < 0; };
          if ([g, e].some(function (v) { return v.compare(11) > 0 || v.compare(-11) < 0; }) || !loin(e, c, 2) || !loin(g, d, 2) || !loin(g, e, 1)) continue;
          F = { t: 'bosse', x1: a / 2, y1: c / 2, x2: b / 2, y2: d / 2 };
          x = [-10, a, b, 10]; y = [g, c, d, e];
          break;
        }
      }
      y = y.map(function (v) { return Q(v); });
      q.max = 5; q.F = F;
      q.X = x.map(function (v) { return E.nb(v * q.kx, 2); });
      q.Y = y.map(function (v) { return MEP.saisi(MEP.arrondiReel(v.fois(q.ky).fois(Q(1, 2)), 2)).replace('-', '−'); });
      q.sens = y.slice(1).map(function (v, i) { return ['descend', 'constante', 'monte'][v.compare(y[i]) + 1]; });
      return q;
    },
    unites7: function (numero, alea) {
      const u = function () { const c = alea.entier(0, 8); return (c < 2 ? 2 : c < 4 ? 5 : 3) * alea.entier(1, 2); };
      if (numero === 1) return { kx: 1, ky: 1 };
      const kx = u();
      return { kx: kx, ky: numero < 4 ? kx : u() };
    },
    MOTS: { monte: 'croissante', descend: 'décroissante', constante: 'constante' },
    phrases: function (q) { return q.sens.map(function (s, i) { return 'La fonction ' + q.f + ' est ' + E.MOTS[s] + ' sur [' + q.X[i] + ' ; ' + q.X[i + 1] + '].'; }).join(' '); },
    // Traits en pointillés vers l'axe des ordonnées, avec la valeur : quand elle ne se lit pas sur le quadrillage
    reperes: function (q, rangs) { return rangs.map(function (i) { return ['pointilles', E.nombre(q.X[i]), E.nombre(q.Y[i]), { valeurs: true }]; }); },
    illisibles: function (q) { return q.Y.map(function (v, i) { return i; }).filter(function (i) { return !(2 * E.nombre(q.Y[i]) % q.ky === 0); }); },
    dessinTableau: function (q) { return MEP.tableauVariations({ x: q.X, nom: q.f + '(x)', images: q.Y, sens: q.sens }); },
    // Dessin réduit, pour que le tableau et la courbe tiennent ensemble dans l'écran ; la proportion est gardée.
    reduire: function (svg, hauteur) { const v = svg.getAttribute('viewBox').split(/[\s,]+/).map(Number); svg.style.maxWidth = Math.round((hauteur || 470) * v[2] / v[3]) + 'px'; svg.style.display = 'block'; svg.style.margin = '0 auto'; },
    p: function (texte) { return MEP.html('p', {}, texte); },
    lireNombre: function (t) { const l = MEP.lireRelatif(t); return l.code ? null : l.valeur; }
  };
  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
