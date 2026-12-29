/*
 * 5G2s3ex1.js — « Découverte »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const U = 26, cm = function (n) { return MEP.decimal(n, 1).texte(); }; // longueurs en dixièmes de centimètre ; U : 1 cm sur la feuille
  const ranger = function (l) { return l.slice().sort(function (a, b) { return b - a; }); };
  const existe = function (l) { const t = ranger(l); return t[0] < t[1] + t[2]; };
  // Trois segments horizontaux : on les déplace par leur extrémité gauche, sans pouvoir les faire tourner.
  const barres = function (l) {
    const o = {};
    l.forEach(function (n, i) {
      const a = 'abc'[i], b = 'B' + i, x = Math.round(360 - n * U / 20);
      o[a] = ['point', x, 90 + 120 * i, { nom: '' }];
      o[b] = ['calcul', function (g) { const p = g.point(a); return [p[0] + n * U / 10, p[1]]; }, { nom: '' }];
      o['T' + i] = ['calcul', function (g) { const p = g.point(a); return [p[0] + n * U / 20, p[1] - 18]; }, { cache: true }];
      o['s' + i] = ['segment', a, b, { style: String(i + 1) }];
      o['t' + i] = ['texte', 'T' + i, a + ' : ' + cm(n) + ' cm'];
    });
    return { objets: o, mobiles: ['a', 'b', 'c'], conseil: 'Fais glisser un segment par son extrémité gauche.', garder: ['B0', 'B1', 'B2'], titre: 'Trois segments à déplacer, sans les tourner' };
  };
  const exo = {
    id: '5G2s3ex1',
    titre: 'Découverte',
    modules: ['nombres', 'transformations', 'figure-dynamique', 'choix'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    // Une chance sur deux que le triangle existe. Jamais de triangle plat.
    tirer: function (numero, alea) {
      const oui = alea.un([true, false]);
      for (;;) {
        const l = [0, 1, 2].map(function () { return alea.entier(30, 129); }), t = ranger(l);
        if (t[0] !== t[1] + t[2] && existe(l) === oui) return { l: l, tourne: numero < 6 };
      }
    },
    consigne: function (q) {
      return ['Les côtés d’un triangle mesurent ' + cm(q.l[0]) + '\xa0cm, ' + cm(q.l[1]) + '\xa0cm et ' + cm(q.l[2]) + '\xa0cm. Ce triangle est-il constructible ?',
        MEP.html('p', {}, q.tourne ? 'Pour t’aider à répondre, tu peux essayer de construire le triangle en déplaçant ses côtés.' : 'Attention ! Tu peux encore déplacer les côtés du triangle, mais tu ne peux plus les faire tourner.')];
    },
    saisie: function (q) {
      const choix = { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']], colonnes: 2 };
      return q.tourne ? [{ type: 'transformations:segments', segments: { a: q.l[0] / 10, b: q.l[1] / 10, c: q.l[2] / 10 }, unite: U }, choix] : choix;
    },
    figure: function (q, zone, champ) {
      if (q.tourne) { zone.append(champ('segments')); return null; }
      return { bloquer: MEP.creerFigure(zone, barres(q.l)).bloquer };
    },
    lue: function (r) { return r && typeof r === 'object' ? r.reponse : r; },
    solution: function (q) { const v = existe(q.l) ? 'oui' : 'non'; return q.tourne ? { reponse: v } : v; },
    verifier: function (q, r) { const v = exo.lue(r); return !v ? 'vide' : v === exo.lue(exo.solution(q)) ? 'juste' : 'faux'; },
    explication: function (q) {
      const t = ranger(q.l), s = cm(t[1]) + ' + ' + cm(t[2]) + ' = ' + cm(t[1] + t[2]);
      return 'Ce triangle ' + (existe(q.l) ? 'est' : 'n’est pas') + ' constructible car : ' + s + ' et ' + cm(t[0]) + (existe(q.l) ? ' < ' : ' > ') + cm(t[1] + t[2]) + '.';
    },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 560 190', 'class': 'schema', role: 'img', 'aria-label': 'À gauche, les deux petits segments mis bout à bout dépassent le grand ; à droite, ils sont trop courts' }, zone);
      const s = function (x, y, l, c, e) { MEP.svg('path', { d: 'M' + x + ' ' + y + 'h' + l + 'M' + x + ' ' + (y - 7) + 'v14M' + (x + l) + ' ' + (y - 7) + 'v14', fill: 'none', stroke: c, 'stroke-width': e || 4 }, svg); }, t = function (x, y, m) { MEP.svg('text', { x: x, y: y, 'font-size': 16 }, svg, m); };
      s(20, 60, 200, '#1c2733'); s(20, 110, 120, '#0b4f9e'); s(140, 110, 105, '#a81414');
      s(310, 60, 220, '#1c2733'); s(310, 110, 90, '#0b4f9e'); s(400, 110, 80, '#a81414');
      t(120, 40, 'le plus grand'); t(132, 142, 'les deux petits, bout à bout'); t(420, 40, 'le plus grand'); t(420, 142, 'les deux petits, bout à bout');
      t(132, 175, 'constructible'); t(420, 175, 'non constructible');
      zone.append(MEP.html('ul', {}, ['On compare la longueur du plus grand segment à la somme des longueurs des deux plus petits.', 'Si cette somme est supérieure à la longueur du plus grand, on peut construire un triangle.', 'Si elle est inférieure, les deux petits côtés ne peuvent pas se rejoindre : on ne peut pas construire de triangle.'].map(function (x) { return MEP.html('li', {}, x); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
