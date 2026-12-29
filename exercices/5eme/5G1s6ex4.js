/*
 * 5G1s6ex4.js — « Symétrie dans un réseau carré »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/5G1']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const gc = MEP.gc;
    const numero = function (q, p) { return p[1] * (q.colonnes + 1) + p[0] + 1; };
    const dans = function (q, p) { return p[0] >= 0 && p[1] >= 0 && p[0] <= q.colonnes && p[1] <= q.lignes; };
    const reseau = function (zone, q, points) { // points : { numéro: couleur }
      const haut = 52, large = 46, L = 40 + q.colonnes * large, H = 44 + q.lignes * haut, svg = MEP.svg('svg', { viewBox: '0 0 ' + (L + 18) + ' ' + H, role: 'img', 'aria-label': 'Réseau de ' + (q.colonnes + 1) * (q.lignes + 1) + ' nœuds, numérotés ligne par ligne' }, zone);
      let t = '';
      const X = function (x) { return 20 + x * large; }, Y = function (y) { return 14 + y * haut; };
      for (let x = 0; x <= q.colonnes; x++) t += 'M' + X(x) + ' ' + Y(0) + 'V' + Y(q.lignes);
      for (let y = 0; y <= q.lignes; y++) t += 'M' + X(0) + ' ' + Y(y) + 'H' + X(q.colonnes);
      MEP.svg('path', { d: t, fill: 'none', stroke: '#8fa3b5', 'stroke-width': 1.3 }, svg);
      for (let y = 0; y <= q.lignes; y++) for (let x = 0; x <= q.colonnes; x++) {
        const n = numero(q, [x, y]), c = points && points[n];
        if (c) MEP.svg('circle', { cx: X(x), cy: Y(y), r: 8, fill: '#fff', stroke: c, 'stroke-width': 4 }, svg);
        else MEP.svg('circle', { cx: X(x), cy: Y(y), r: 3, fill: '#1c2733' }, svg);
        MEP.svg('text', { x: X(x) + 5, y: Y(y) + 21, 'font-size': 15, 'font-weight': c ? 'bold' : 'normal', style: 'text-anchor:start;fill:' + (c || '#1c2733') }, svg, String(n));
      }
      return { svg: svg, X: X, Y: Y };
    };
    const place = function (q, n) { const k = n - 1, c = q.colonnes + 1; return [k % c, Math.floor(k / c)]; };
    const segment = function (r, a, b) { MEP.svg('path', { d: 'M' + r.X(a[0]) + ' ' + r.Y(a[1]) + 'L' + r.X(b[0]) + ' ' + r.Y(b[1]), fill: 'none', stroke: '#1d6b32', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, r.svg); };
    const exo = {
      id: '5G1s6ex4',
      titre: 'Symétrie dans un réseau carré',
      essais: 2,
      large: true,
      modules: ['figures', 'exercices/communs/5G1'],
      remarques: { vide: 'Il faut écrire un nombre !' },
      messages: {
        ordre: function (q) { return 'Attention à l’ordre des nœuds : le centre de la symétrie est le nœud ' + numero(q, q.O) + ' !'; },
        pliage: 'Tu as fait comme dans un pliage. Pour une symétrie centrale, il faut faire un demi-tour !', faux: 'Faux !'
      },
      // Une colonne de plus à chaque question, une ligne de plus à partir de la question 6 ; dès la question 4, au moins 3 carreaux d'écart.
      tirer: function (n, alea) {
        const q = { colonnes: n + 7, lignes: n < 6 ? 4 : 5 };
        do {
          q.O = [alea.entier(1, q.colonnes - 1), alea.entier(1, q.lignes - 1)];
          q.A = [alea.entier(0, q.colonnes), alea.entier(0, q.lignes)];
          q.S = gc.image(q.A, q.O);
        } while (!dans(q, q.S) || gc.dist(q.A, q.O) < 0.5 || n > 3 && Math.abs(q.A[0] - q.O[0]) < 3 || n === 1 && numero(q, q.O) === 23 && numero(q, q.A) === 11); // pas l'exemple de l'aide
        return q;
      },
      solution: function (q) { return String(numero(q, q.S)); },
      verifier: function (q, r) {
        if (!r) return 'vide';
        if (Number(r) === numero(q, q.S)) return 'juste';
        const est = function (p) { return dans(q, p) && Number(r) === numero(q, p); };
        if (est(gc.image(q.O, q.A))) return 'ordre';
        return q.A[0] !== q.O[0] && q.A[1] !== q.O[1] && gc.pliages(q.A, q.O).some(est) ? 'pliage' : 'faux';
      },
      exemples: function (q) {
        const l = [[String(numero(q, q.A)), 'faux'], [String(numero(q, q.O)), 'faux'], ['999', 'faux']], o = gc.image(q.O, q.A);
        if (dans(q, o)) l.push([String(numero(q, o)), 'ordre']);
        if (q.A[0] !== q.O[0] && q.A[1] !== q.O[1]) gc.pliages(q.A, q.O).forEach(function (p) { if (dans(q, p)) l.push([String(numero(q, p)), 'pliage']); });
        return l;
      },
      consigne: function (q) { return 'On a numéroté les nœuds du réseau. Le symétrique du nœud ' + numero(q, q.A) + ' par rapport au nœud ' + numero(q, q.O) + ' est le nœud {reponse}.'; },
      saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3 },
      explication: function (q) { return 'Le nœud ' + numero(q, q.O) + ' est le milieu du segment qui joint les nœuds ' + numero(q, q.A) + ' et ' + numero(q, q.S) + '.'; },
      figure: function (q, zone) {
        reseau(zone, q);
        return { lire: function (s) { return s; }, corriger: function () {
          MEP.vider(zone);
          const c = {}; c[numero(q, q.A)] = '#0b4f9e'; c[numero(q, q.O)] = '#a81414'; c[numero(q, q.S)] = '#1d6b32';
          const r = reseau(zone, q, c);
          segment(r, q.A, q.S);
        }, bloquer: function () {} };
      },
      aide: function (zone) {
        const q = { colonnes: 8, lignes: 4 }, c = { 11: '#0b4f9e', 23: '#a81414', 35: '#1d6b32' }, r = reseau(zone, q, c);
        r.svg.setAttribute('class', 'schema');
        MEP.svg('path', { d: 'M' + [[1, 1], [4, 1], [4, 2], [7, 2], [7, 3]].map(function (p) { return r.X(p[0]) + ' ' + r.Y(p[1]); }).join('L'), fill: 'none', stroke: '#a81414', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, r.svg);
        zone.append(MEP.html('ul', {}, ['Exemple : le symétrique du nœud 11 par rapport au nœud 23.', 'Compte les carreaux pour aller du nœud 11 au centre : 3 vers la droite, puis 1 vers le bas.', 'Refais le même déplacement à partir du centre 23 : tu arrives au nœud 35.'].map(function (t) { return MEP.html('li', {}, t); })));
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
