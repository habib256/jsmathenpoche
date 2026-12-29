/*
 * 5G1s1ex5.js — « Points symétriques »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/5G1', 'exercices/communs/6G5']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const gc = MEP.gc, h = MEP.html, X = function (i) { return 40 + 72 * (i - 1); };
    const PHRASES = [ // p1 et p3 symétriques par rapport à p2 ; {r} : la lettre à trouver
      'Le point {r} est le symétrique du point {1} par rapport au point {2}.',
      'Le point {3} est le symétrique du point {1} par rapport au point {r}.',
      'Le point {3} est le symétrique du point {r} par rapport au point {2}.'
    ];
    const lettre = function (q, i) { return q.lettres[q.p[i - 1] - 1]; };
    const place = function (q) { return q.p[[2, 1, 0][q.forme]]; }; // rang du point cherché
    // Les autres points que l'on trouve si l'on se trompe de centre.
    const confusions = function (q) {
      const c = q.p.filter(function (x) { return x !== place(q); }), l = [2 * c[0] - c[1], 2 * c[1] - c[0], (c[0] + c[1]) / 2];
      return l.filter(function (x) { return x !== place(q) && x > 0 && x < 11 && x === Math.floor(x); });
    };
    const dessiner = function (zone, noms, marques) { // noms : { rang: lettre }
      const svg = MEP.svg('svg', { viewBox: '0 0 728 120', role: 'img', 'aria-label': 'Points alignés et régulièrement espacés' }, zone);
      MEP.trait([8, 74], [720, 74], svg);
      for (let i = 1; i < 11; i++) { MEP.croix(X(i), 74, svg); if (noms[i]) MEP.lettre(X(i), 104, noms[i], svg); }
      if (marques) MEP.svg('path', { d: 'M' + [marques[0], marques[1], marques[2]].map(X).map(function (x, i, l) { return i ? 'A' + (x - l[i - 1]) / 2 + ' ' + Math.min(44, (x - l[i - 1]) / 2) + ' 0 0 1 ' + x + ' 66' : x + ' 66'; }).join(''), fill: 'none', stroke: '#1d6b32', 'stroke-width': 3 }, svg);
      return svg;
    };
    const exo = {
      id: '5G1s1ex5',
      titre: 'Points symétriques',
      essais: 2,
      modules: ['figures', 'champs', 'etiquettes', 'exercices/communs/5G1', 'exercices/communs/6G5'],
      remarques: { vide: function (q) { return q.placer ? 'Il faut placer le point ' + lettre(q, 3 - q.forme) + ' !' : 'Il faut écrire une lettre !'; } },
      messages: {
        ordre: function (q) { return q.placer ? 'Attention à l’ordre des points : relis bien quel point est le centre de la symétrie !' : 'Attention à l’ordre des points dans la phrase !'; },
        donne: 'Ce point est déjà dans la phrase !', faux: 'Faux !'
      },
      // Dix points régulièrement espacés. Q1-5 : écrire la lettre qui manque ; Q6-10 : placer la lettre.
      tirer: function (numero, alea) {
        const e = alea.entier(1, 4), a = alea.entier(1, 10 - 2 * e);
        return { p: [a, a + e, a + 2 * e], lettres: alea.lettres(10), forme: alea.entier(0, 2), placer: numero > 5 };
      },
      champs: function (q) { const c = []; for (let i = 1; i < 11; i++) if (i === place(q) || q.p.indexOf(i) < 0) c.push('c' + i); return c; },
      solution: function (q) {
        if (!q.placer) return q.lettres[place(q) - 1];
        return exo.champs(q).reduce(function (s, c) { s[c] = c === 'c' + place(q) ? lettre(q, 3 - q.forme) : ''; return s; }, {});
      },
      verifier: function (q, r) {
        const n = q.placer ? Number((Object.keys(r).filter(function (c) { return r[c]; })[0] || '').slice(1)) : r ? q.lettres.indexOf(r) + 1 : 0;
        if (!n) return !q.placer && r ? 'faux' : 'vide';
        if (n === place(q)) return 'juste';
        return q.p.indexOf(n) >= 0 ? 'donne' : confusions(q).indexOf(n) >= 0 ? 'ordre' : 'faux';
      },
      exemples: function (q) {
        const rep = function (n) { if (!q.placer) return q.lettres[n - 1]; const s = {}; exo.champs(q).forEach(function (c) { s[c] = c === 'c' + n ? lettre(q, 3 - q.forme) : ''; }); return s; }, l = confusions(q).map(function (n) { return [rep(n), 'ordre']; });
        for (let i = 1; i < 11; i++) if (q.p.indexOf(i) < 0 && confusions(q).indexOf(i) < 0) l.push([rep(i), 'faux']);
        if (!q.placer) q.p.forEach(function (i) { if (i !== place(q)) l.push([rep(i), 'donne']); });
        return l;
      },
      explication: function (q) { return 'Les points ' + lettre(q, 1) + ' et ' + lettre(q, 3) + ' sont symétriques par rapport au point ' + lettre(q, 2) + ', car ' + lettre(q, 2) + ' est le milieu du segment [' + lettre(q, 1) + lettre(q, 3) + '].'; },
      consigne: function (q, champ) {
        if (q.placer) return 'Place le point ' + lettre(q, 3 - q.forme) + ' sachant que le point ' + lettre(q, 1) + ' est le symétrique du point ' + lettre(q, 3) + ' par rapport au point ' + lettre(q, 2) + '. Les points sont régulièrement espacés.';
        return [h('p', {}, 'Les points sont régulièrement espacés. Complète la phrase.'), h('p', { 'class': 'phrase' }, PHRASES[q.forme].split(/\{(\w)\}/).map(function (t, i) { return i % 2 ? t === 'r' ? champ('reponse') : lettre(q, Number(t)) : t; }))];
      },
      saisie: function (q) {
        if (!q.placer) return { type: 'champs', touches: q.lettres.slice().sort(), max: 1 };
        const l = lettre(q, 3 - q.forme);
        return { type: 'etiquettes', etiquettes: [[l, l]], cibles: exo.champs(q).reduce(function (s, c) { s[c] = { classe: 'petite', etiquette: 'Point numéro ' + c.slice(1) }; return s; }, {}) };
      },
      figure: function (q, zone, champ) {
        const noms = {};
        for (let i = 1; i < 11; i++) if (!q.placer || q.p.indexOf(i) >= 0 && i !== place(q)) noms[i] = q.lettres[i - 1];
        const boite = h('div', {}), svg = dessiner(boite, noms);
        zone.append(boite);
        if (q.placer) exo.champs(q).forEach(function (c) { MEP.surFigure(svg, champ(c), X(Number(c.slice(1))), 36); });
        return { lire: function (s) { return s; }, corriger: function () { const l = {}; for (let i = 1; i < 11; i++) if (!q.placer || q.p.indexOf(i) >= 0) l[i] = q.lettres[i - 1]; zone.append(h('p', {}, 'Correction :')); dessiner(zone, l, q.p); }, bloquer: function () {} };
      },
      aide: function (zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 440 100', 'class': 'schema', role: 'img', 'aria-label': 'Sept points alignés ; E est le milieu du segment [DU]' }, zone), n = ['A', 'D', 'G', 'E', 'F', 'U', 'S'];
        MEP.trait([10, 60], [430, 60], svg);
        n.forEach(function (l, i) { MEP.croix(40 + 60 * i, 60, svg); MEP.lettre(40 + 60 * i, 86, l, svg); });
        MEP.svg('path', { d: 'M100 52A60 34 0 0 1 220 52A60 34 0 0 1 340 52', fill: 'none', stroke: '#a81414', 'stroke-width': 3 }, svg);
        MEP.g5.puces(zone, ['On cherche ici le symétrique du point D par rapport au point E : c’est l’autre extrémité du segment qui commence en D et dont le milieu est E.', 'De D à E, il y a deux intervalles. On en compte encore deux après E : c’est le point U.', 'Le centre de la symétrie est toujours au milieu des deux autres points.']);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
