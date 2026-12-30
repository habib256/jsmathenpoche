/*
 * exercices/communs/4G2.js — outils communs du chapitre 4G2 (triangles, milieux et parallèles)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const T = MEP.t4 = MEP.t4 || {};
  const NB = String.fromCharCode(160);

  /* ---------- Noms et mesures ---------- */

  T.modules = ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2'];
  // A, B, C… : rôles dans le programme. q.n donne les lettres affichées : T.nom(q, 'AB') -> 'DF'.
  T.lettres = function (alea, autres) {
    const l = alea.parmi(3, 'ABCDEF'.split('')), m = alea.parmi(2, 'LMNRST'.split('')), n = { A: l[0], B: l[1], C: l[2] };
    (autres || ['M', 'N']).forEach(function (r, i) { n[r] = m[i]; });
    return n;
  };
  T.nom = function (q, roles) { return roles.split('').map(function (r) { return q.n[r] || r; }).join(''); };
  T.renommer = function (q, objet) { // { AB: … } ou { A: [x, y] } -> avec les lettres affichées
    const r = {};
    Object.keys(objet || {}).forEach(function (k) { r[T.nom(q, k)] = objet[k]; });
    return r;
  };
  T.mesure = function (n, decimales, unite) { return MEP.decimal(n, decimales).texte() + NB + (unite || 'cm'); };
  T.egal = function (nom, valeur) { return nom + NB + '=' + NB + valeur; };
  T.liste = function (l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]; };
  T.p = function (contenu) { return MEP.html('p', {}, contenu); };
  T.unite = function (champ, unite) { return MEP.html('span', { style: 'white-space:nowrap' }, [champ, NB + (unite || 'cm')]); }; // l'unité reste à côté du champ

  /* ---------- Nombres lus et arrondis ---------- */

  T.DECIMAL = '1234567890'.split('').concat(',');
  // Un quotient exact, arrondi au rang demandé.
  T.arrondir = function (quotient, rang) {
    const dix = BigInt('1' + '0'.repeat(rang)), deux = BigInt(2);
    return MEP.decimal((deux * quotient.num * dix + quotient.den) / (deux * quotient.den), rang);
  };
  T.tombeJuste = function (quotient, rang) { const d = quotient.decimal(); return !!d && d.decimales <= rang; };
  // « = 8,4 » ou « ≈ 8,6 »
  T.valeur = function (quotient, rang) { return (T.tombeJuste(quotient, rang) ? '=' : '≈') + NB + T.arrondir(quotient, rang).texte(); };
  // Valeur approchée à 10^-rang près : l'écart ne dépasse pas une unité du rang.
  T.proche = function (lu, quotient, rang) {
    const e = MEP.quotient(lu, 1).moins(quotient), u = MEP.quotient(1, MEP.nb('1' + '0'.repeat(rang)));
    return e.compare(u) <= 0 && MEP.quotient(0, 1).moins(e).compare(u) <= 0;
  };

  /* ---------- Figures ---------- */

  T.sur = function (a, b, k) { return [a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1])]; };
  T.arrondi = function (p) { return [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]; };
  // Triangle ABC dessiné à l'échelle de ses trois longueurs, [BC] presque horizontal, A en haut ou en bas.
  T.triangle = function (alea, ab, ac, bc, cadre) {
    const G = MEP.g3, B = [0, 0], C = MEP.polaire(0, 0, bc, alea.entier(-6, 6));
    const A = G.sommet(B, C, ab, ac, alea.signe()), f = G.cadrer([A, B, C], cadre || [60, 60, 480, 290]);
    return { A: f[0], B: f[1], C: f[2] };
  };
  // Trois longueurs bien différentes, en dixièmes, multiples de pas : triangle ouvert.
  T.cotes = function (alea, min, max, pas) {
    for (;;) {
      const l = [0, 0, 0].map(function () { return pas * alea.entier(Math.ceil(min / pas), Math.floor(max / pas)); });
      if (Math.abs(l[0] - l[1]) < 5 || Math.abs(l[0] - l[2]) < 5 || Math.abs(l[1] - l[2]) < 5) continue;
      const m = Math.max.apply(null, l);
      if (m * m < 1.25 * (l[0] * l[0] + l[1] * l[1] + l[2] * l[2] - m * m)) return l;
    }
  };
  // Décalage d'un nom, à droite ou à gauche du sens a -> b.
  T.cote = function (a, b, d) { const c = MEP.direction(a, b) + 90, p = MEP.polaire(0, 0, d, c); return [Math.round(p[0]), Math.round(p[1])]; };
  T.bout = function (a, b, d) { const p = MEP.polaire(0, 0, d, MEP.direction(a, b)); return [Math.round(p[0]), Math.round(p[1])]; };
  // Place du nom d'un point p du côté [ab], à l'opposé de c.
  T.dehors = function (a, b, c, d) { const v = T.cote(a, b, d || 24); return (c[0] - a[0]) * v[0] + (c[1] - a[1]) * v[1] > 0 ? [-v[0], -v[1]] : v; };
  T.graduer = function (svg, a, b, n) {
    const v = T.cote(a, b, 9);
    for (let i = 1; i < n; i++) { const p = T.sur(a, b, i / n); MEP.svg('path', { 'class': 'trait', d: 'M' + T.arrondi([p[0] - v[0], p[1] - v[1]]).join(' ') + 'L' + T.arrondi([p[0] + v[0], p[1] + v[1]]).join(' ') }, svg); }
  };
  // Double flèche de a à b, avec sa longueur ; dx, dy : place du texte par rapport au milieu.
  T.fleche = function (svg, a, b, texte, dx, dy) {
    const c = MEP.direction(a, b), pointe = function (p, s) { const u = MEP.polaire(p[0], p[1], 9, c + s + 25), v = MEP.polaire(p[0], p[1], 9, c + s - 25); return 'M' + T.arrondi(u).join(' ') + 'L' + p.join(' ') + 'L' + T.arrondi(v).join(' '); };
    MEP.svg('path', { 'class': 'fleche', fill: 'none', 'stroke-width': 1.5, d: 'M' + a.join(' ') + 'L' + b.join(' ') + pointe(a, 0) + pointe(b, 180) }, svg);
    MEP.g3.ecrire([(a[0] + b[0]) / 2 + (dx || 0), (a[1] + b[1]) / 2 + (dy || 0)], texte, svg);
  };

  /* ---------- Point à poser sur une graduation ---------- */

  // o : segments [{ cle: 'AB', a, b, n }], nom : lettre du point, dessin(svg) : la figure sans le point.
  // Se lit « AB:3 » (troisième graduation en partant de A), ou '' si le point n'a pas été déplacé.
  T.glisser = function (zone, o) {
    const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 600 400', 'class': 'mobile', role: 'group', 'aria-label': 'Figure graduée' }, zone);
    o.dessin(svg);
    const places = [].concat.apply([], o.segments.map(function (s) {
      const l = [];
      for (let i = 1; i < s.n; i++) l.push({ cle: s.cle + ':' + i, p: T.arrondi(T.sur(s.a, s.b, i / s.n)), v: s.v || T.cote(s.a, s.b, -26) });
      return l;
    }));
    places.forEach(function (l) { MEP.svg('circle', { cx: l.p[0], cy: l.p[1], r: 3, fill: 'none', 'data-place': l.cle }, svg); });
    let ici = -1, bloque = false, doigt = null;
    const poser = function (l, classe) {
      const g = MEP.svg('g', { 'class': classe }, svg);
      MEP.svg('circle', { cx: l.p[0], cy: l.p[1], r: 10, fill: '#fff6e6', 'fill-opacity': 0.6, stroke: classe.indexOf('corrige') >= 0 ? '#1d6b32' : '#b36b00', 'stroke-width': 3, 'stroke-dasharray': classe.indexOf('refuse') >= 0 ? '4 4' : 'none' }, g);
      MEP.croix(l.p[0], l.p[1], g);
      MEP.svg('text', { 'class': 'lettre', x: l.p[0] + l.v[0], y: l.p[1] + l.v[1], dy: '.35em', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' }, g, o.nom);
      return g;
    };
    const etat = h('p', { 'class': 'mode', role: 'status' });
    let marque = null;
    const afficher = function () {
      if (marque) svg.removeChild(marque);
      marque = ici < 0 ? null : poser(places[ici], '');
      etat.textContent = ici < 0 ? 'Touche une graduation pour y placer le point ' + o.nom + ', ou fais glisser le doigt.' : 'Le point ' + o.nom + ' est placé. Tu peux encore le déplacer.';
    };
    const viser = function (e) {
      const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
      const q = p.matrixTransform(svg.getScreenCTM().inverse());
      let mieux = -1, moins = 60;
      places.forEach(function (l, i) { const d = MEP.g3.distance(l.p, [q.x, q.y]); if (d < moins) { moins = d; mieux = i; } });
      if (mieux >= 0 && mieux !== ici) { ici = mieux; afficher(); }
    };
    svg.addEventListener('pointerdown', function (e) { if (bloque || doigt !== null || e.button) return; e.preventDefault(); doigt = e.pointerId; svg.setPointerCapture(doigt); viser(e); });
    svg.addEventListener('pointermove', function (e) { if (!bloque && e.pointerId === doigt) viser(e); });
    ['pointerup', 'pointercancel'].forEach(function (t) { svg.addEventListener(t, function (e) { if (e.pointerId === doigt) doigt = null; }); });
    const pas = function (d) { return function () { if (bloque) return; ici = ici < 0 ? (d > 0 ? 0 : places.length - 1) : (ici + d + places.length) % places.length; afficher(); }; };
    const boutons = h('div', { 'class': 'commandes' }, [h('button', { type: 'button', 'class': 'touche', 'aria-label': 'Graduation précédente', clic: pas(-1) }, '◄'), h('button', { type: 'button', 'class': 'touche', 'aria-label': 'Graduation suivante', clic: pas(1) }, '►')]);
    zone.append(etat, boutons);
    afficher();
    return {
      lire: function () { return ici < 0 ? '' : places[ici].cle; },
      corriger: function (cle) {
        const bon = places.filter(function (l) { return l.cle === cle; })[0], eleve = ici < 0 ? null : places[ici];
        if (marque) svg.removeChild(marque);
        marque = null;
        if (eleve && eleve !== bon) poser(eleve, 'reponse-svg refuse');
        poser(bon, 'reponse-svg corrige');
        etat.textContent = 'En trait plein vert : la bonne place. En pointillés : la tienne.';
      },
      bloquer: function () { bloque = true; boutons.hidden = true; }
    };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
