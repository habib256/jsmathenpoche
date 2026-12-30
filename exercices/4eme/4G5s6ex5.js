/*
 * 4G5s6ex5.js — « Translation dans un réseau de nœuds »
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
    id: '4G5s6ex5',
    titre: 'Translation dans un réseau de nœuds',
    questions: 10,
    essais: 2,
    modules: ['champs', 'figures', 'exercices/communs/4G5s4volumes'],
    remarques: { vide: 'Il faut saisir une réponse !' },
    messages: { faux: 'Faux !' },
    // Nœuds numérotés ligne par ligne ; P1 donne P2, image de P3 à trouver.
    tirer: function (numero, alea) {
      const L = numero < 6 ? 5 : 6, C = numero + 8, n = function (p) { return p[1] * C + p[0] + 1; }, tirer = function () { return [alea.entier(0, C - 1), alea.entier(0, L - 1)]; };
      for (;;) {
        const a = tirer(), b = tirer(), c = tirer(), d = [c[0] + b[0] - a[0], c[1] + b[1] - a[1]];
        if (n(a) === n(b) || n(a) === n(c) || (numero > 3 && Math.abs(a[0] - b[0]) < 3) || d[0] < 0 || d[0] >= C || d[1] < 0 || d[1] >= L) continue;
        return { L: L, C: C, a: a, b: b, c: c, d: d, na: n(a), nb: n(b), nc: n(c), nd: n(d) };
      }
    },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === q.nd ? 'juste' : 'faux'; },
    solution: function (q) { return String(q.nd); },
    exemples: function (q) { return [['', 'vide'], [String(q.nd + 1), 'faux'], [String(q.nc), 'faux'], ['999', 'faux']]; },
    consigne: function (q, champ) {
      const p = MEP.volumes4G5.p;
      return [p('L’image du nœud ' + q.nc + ' par la translation qui transforme ' + q.na + ' en ' + q.nb + ' est le nœud :'), p([champ('reponse')]), p('Les nœuds du réseau carré sont numérotés.')];
    },
    saisie: { type: 'champs', touches: '0123456789'.split(''), max: 3, etiquette: 'Numéro du nœud' },
    trajet: function (q) {
      const x = q.b[0] - q.a[0], y = q.b[1] - q.a[1], s = function (n) { return Math.abs(n) > 1 ? 's' : ''; }, l = [];
      if (x) l.push(Math.abs(x) + ' carreau' + (Math.abs(x) > 1 ? 'x' : '') + ' vers la ' + (x > 0 ? 'droite' : 'gauche'));
      if (y) l.push(Math.abs(y) + ' carreau' + (Math.abs(y) > 1 ? 'x' : '') + ' vers le ' + (y > 0 ? 'bas' : 'haut'));
      return l.join(' et ');
    },
    explication: function (q) { return MEP.volumes4G5.blocs(['Pour aller de ' + q.na + ' à ' + q.nb + ' : ' + exo.trajet(q) + '.', 'On fait le même trajet à partir de ' + q.nc + ' : on arrive au nœud ' + q.nd + '.']); },
    reseau: function (zone, q) {
      const P = 44, W = (q.C - 1) * P + 56, H = (q.L - 1) * P + 62, svg = MEP.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, 'class': 'figure', role: 'img', 'aria-label': 'Réseau de ' + q.L + ' lignes et ' + q.C + ' colonnes de nœuds numérotés de gauche à droite, puis de haut en bas' });
      const e = function (p) { return [28 + p[0] * P, 22 + p[1] * P]; };
      zone.append(svg);
      let d = '';
      for (let i = 0; i < q.C; i++) d += 'M' + e([i, 0]).join(' ') + 'V' + e([0, q.L - 1])[1];
      for (let j = 0; j < q.L; j++) d += 'M' + e([0, j]).join(' ') + 'H' + e([q.C - 1, 0])[0];
      MEP.svg('path', { d: d, fill: 'none', stroke: '#c3ccd6', 'stroke-width': 1 }, svg);
      const fleches = MEP.svg('g', {}, svg);
      for (let j = 0; j < q.L; j++) for (let i = 0; i < q.C; i++) {
        const p = e([i, j]);
        MEP.svg('circle', { cx: p[0], cy: p[1], r: 3.2, fill: '#1c2733' }, svg);
        MEP.svg('text', { x: p[0], y: p[1] + 18, 'text-anchor': 'middle', 'font-size': 15, 'class': 'halo-blanc', fill: '#1c2733' }, svg).textContent = String(j * q.C + i + 1);
      }
      return { fleche: function (a, b, tirets) {
        const u = e(a), v = e(b), n = Math.hypot(v[0] - u[0], v[1] - u[1]), x = (v[0] - u[0]) / n, y = (v[1] - u[1]) / n;
        MEP.svg('path', { d: 'M' + u.join(' ') + 'L' + v.join(' '), stroke: tirets ? '#1d6b32' : '#7a1010', 'stroke-width': 3, 'stroke-dasharray': tirets ? '8 5' : 'none', fill: 'none' }, fleches);
        MEP.svg('path', { d: 'M' + v.join(' ') + 'L' + [v[0] - 13 * x + 6 * y, v[1] - 13 * y - 6 * x].join(' ') + 'L' + [v[0] - 13 * x - 6 * y, v[1] - 13 * y + 6 * x].join(' ') + 'Z', fill: tirets ? '#1d6b32' : '#7a1010' }, fleches);
      } };
    },
    figure: function (q, zone) { const r = exo.reseau(zone, q); return { corriger: function () { r.fleche(q.a, q.b); r.fleche(q.c, q.d, true); } }; },
    aide: function (zone) {
      const p = MEP.volumes4G5.p;
      zone.append(p('Une translation fait glisser tous les points de la même façon : même direction, même sens, même longueur.'), p('Compte les carreaux pour aller du premier point à son image, puis refais le même trajet à partir de l’autre point.'));
      const r = exo.reseau(zone, { L: 4, C: 7 });
      r.fleche([1, 1], [4, 0]); r.fleche([2, 3], [5, 2], true);
      zone.append(p('Exemple : la translation qui transforme 9 en 5 fait avancer de 3 carreaux vers la droite et de 1 carreau vers le haut. L’image de 24 est donc 20.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
