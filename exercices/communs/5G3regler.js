/*
 * exercices/communs/5G3regler.js — figures à régler et propriétés à compléter avec des mots
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  // 30 unités = 1 cm. Les longueurs sont tirées en dixièmes de centimètre, les angles en degrés entiers.
  const R = MEP.regler5 = {};
  const rad = Math.PI / 180;
  R.vers = function (p, r, cap) { return [p[0] + r * Math.cos(cap * rad), p[1] + r * Math.sin(cap * rad)]; }; // cap : degrés, dans le sens des aiguilles d'une montre
  R.machine = function (dixiemes) { return dixiemes % 10 ? Math.floor(dixiemes / 10) + '.' + dixiemes % 10 : String(dixiemes / 10); };
  R.dans = function (P, marge) { return Object.keys(P).every(function (n) { const p = P[n]; return p[0] === p[0] && p[0] >= marge && p[0] <= 720 - marge && p[1] >= marge && p[1] <= 420 - marge; }); };
  // Troisième sommet : à ra de a et à rb de b, du côté cote de (ab) ; null si le triangle est impossible ou trop plat.
  R.troisieme = function (a, b, ra, rb, cote) {
    const d = MEP.g3.distance(a, b), x = (ra * ra + d * d - rb * rb) / (2 * d), h2 = ra * ra - x * x;
    if (h2 < 45 * 45) return null;
    const h = Math.sqrt(h2) * cote, u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
    return [a[0] + u[0] * x - u[1] * h, a[1] + u[1] * x + u[0] * h];
  };
  // Description des points pour figure-dynamique.
  R.points = function (P) { const o = {}; Object.keys(P).forEach(function (n) { o[n] = ['point', P[n][0], P[n][1]]; }); return o; };
  // On peut aller de v à but en changeant une grandeur après l'autre, sans position refusée.
  R.chemin = function (v, but, pas, accepte) {
    const w = Object.assign({}, v);
    if (!accepte(w)) return false;
    return Object.keys(but).every(function (n) {
      while (Math.abs(w[n] - but[n]) > pas / 2) { w[n] = Math.round((w[n] + (but[n] > w[n] ? pas : -pas)) * 10) / 10; if (!accepte(w)) return false; }
      return true;
    });
  };

  /* ---------- Mots à écrire ---------- */

  // Liste de mots à ouvrir, comme dans l'original.
  R.liste = function (mots) {
    const h = MEP.html;
    return h('details', {}, [h('summary', { style: 'min-height:44px;line-height:44px;cursor:pointer' }, 'Une liste de mots est à ta disposition.'), h('p', {}, mots.join(', ') + '.')]);
  };
  const nu = function (s) { return s.toLowerCase().replace(/[éèêë]/g, 'e').replace(/[ôö]/g, 'o').replace(/[àâ]/g, 'a').replace(/ç/g, 'c'); };
  const ecart = function (a, b) { // nombre de lettres à ajouter, ôter ou changer
    let l = [];
    for (let j = 0; j <= b.length; j += 1) l.push(j);
    for (let i = 1; i <= a.length; i += 1) {
      const m = [i];
      for (let j = 1; j <= b.length; j += 1) m.push(Math.min(l[j] + 1, m[j - 1] + 1, l[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)));
      l = m;
    }
    return l[b.length];
  };
  // '' (rien), juste, orthographe (le bon mot, mal écrit ou mal accordé) ou faux. mots : écritures acceptées ; pieges : autres mots, jamais pris pour une faute d'orthographe.
  R.mot = function (r, mots, pieges) {
    const c = MEP.comparerMot(r, mots);
    if (c === 'vide') return '';
    if (c === 'juste') return c;
    if (c === 'accent') return 'orthographe';
    const s = nu(r);
    if ((pieges || []).some(function (p) { return nu(p) === s; })) return 'faux';
    return mots.some(function (m) { return m.length > 4 && ecart(s, nu(m)) <= (m.length > 9 ? 2 : 1); }) ? 'orthographe' : 'faux';
  };
  // attendus : { champ: [écritures acceptées] }.
  R.jugerMots = function (r, attendus, pieges) {
    const n = Object.keys(attendus), l = n.map(function (k) { return R.mot(r[k], attendus[k], pieges); }), vides = l.filter(function (c) { return !c; }).length;
    if (vides) return vides === n.length ? 'vide' : 'incomplet';
    return l.indexOf('faux') >= 0 ? 'faux' : l.indexOf('orthographe') >= 0 ? 'orthographe' : 'juste';
  };
  R.fautes = function (r, attendus, pieges) { return Object.keys(attendus).filter(function (k) { return R.mot(r[k], attendus[k], pieges) !== 'juste'; }); };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
