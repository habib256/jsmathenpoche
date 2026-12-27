/*
 * 6G7s2ex3.js — « Longueurs égales sur un patron »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const CADRE = [560, 460], CUBE = 2; // rang du patron de cube

  const exo = {
    id: '6G7s2ex3',
    titre: 'Longueurs égales sur un patron',
    essais: 2,
    modules: ['figures', 'choix', 'exercices/communs/6G7solides', 'exercices/communs/6G7patrons'],
    remarques: { vide: 'Il faut choisir des segments !' },
    messages: {
      trop: 'Tu as sélectionné trop de segments !',
      erreurs: function (q, r) { return exo.compte(q, r) + ' !'; },
      erreurs_incomplet: function (q, r) { return exo.compte(q, r) + ' dans une réponse incomplète !'; },
      incomplet: 'C’est bien, mais ta réponse est incomplète !',
      faux: 'Faux !'
    },
    compte: function (q, r) { const n = MEP.solides.compter(r, exo.solution(q)).fausses; return MEP.solides.nombre(n).replace(/^Un$/, 'Une') + (n > 1 ? ' erreurs' : ' erreur'); },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) { return { patron: partie.serie[numero - 1], code: alea.entier(1, 19) }; },
    segments: function (q) { return MEP.patrons.segments(MEP.patrons.ETUDES[q.patron]); },
    solution: function (q) {
      const s = exo.segments(q), l = s[q.code - 1].longueur;
      return s.map(function (x, i) { return x.longueur === l && i !== q.code - 1 ? String(i + 1) : ''; }).filter(function (n) { return n; });
    },
    // Pour un cube, tout cocher est juste : à dire aux tests.
    autresJustes: function (q) { return q.patron === CUBE ? [exo.solution(q)] : []; },
    verifier: function (q, r) {
      if (!r.length) return 'vide';
      const bon = exo.solution(q), c = MEP.solides.compter(r, bon);
      if (!c.fausses) return c.manque ? 'incomplet' : 'juste';
      if (r.length > bon.length) return 'trop';
      if (!c.bonnes) return 'faux';
      return r.length === bon.length ? 'erreurs' : 'erreurs_incomplet';
    },
    explication: function (q) {
      if (q.patron === CUBE) return 'Toutes les faces d’un cube sont des carrés superposables : les 19 segments ont la même longueur.';
      return 'Les côtés opposés d’un rectangle ont la même longueur, et deux segments qui se rejoignent quand on plie le patron aussi. Segments de même longueur que le segment codé : ' + exo.solution(q).join(', ') + '.';
    },
    exemples: function (q) {
      const bon = exo.solution(q), faux = [];
      for (let i = 1; i <= 19; i++) if (i !== q.code && bon.indexOf(String(i)) < 0) faux.push(String(i));
      const cas = [[bon.slice(1), 'incomplet'], [[], 'vide']];
      return faux.length ? cas.concat([[bon.concat(faux[0]), 'trop'], [bon.slice(1).concat(faux[0]), 'erreurs'], [bon.slice(2).concat(faux[0]), 'erreurs_incomplet'], [bon.slice(2).concat(faux.slice(0, 2)), 'erreurs'], [[faux[0]], 'faux']]) : cas;
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Voici un patron d’un ' + (q.patron === CUBE ? 'cube' : 'pavé droit') + '. Choisis tous les segments dont tu es sûr qu’ils ont la même longueur que le segment codé, tracé en rouge épais.'),
        h('p', { 'class': 'mode' }, 'Touche les segments sur la figure, ou coche leurs numéros.'), champ('reponse')];
    },
    saisie: function (q) {
      const n = [];
      for (let i = 1; i <= 19; i++) if (i !== q.code) n.push(String(i));
      return MEP.solides.listeCases(n);
    },
    figure: function (q, zone, champ) {
      const S = MEP.solides, P = MEP.patrons, brut = P.ETUDES[q.patron], b = P.bornes(brut), k = Math.min((CADRE[0] - 40) / b[2], (CADRE[1] - 40) / b[3]);
      const r = P.deplacer(brut, (CADRE[0] - k * b[2]) / 2, (CADRE[1] - k * b[3]) / 2, k), svg = S.feuille(zone, CADRE[0], CADRE[1], 'Patron dont les 19 segments sont numérotés'), segments = {};
      P.dessiner(MEP.svg('g', {}, svg), r);
      const s = P.segments(r);
      s.forEach(function (x, i) { segments[i + 1] = [x.a, x.b]; });
      S.marquer(svg, segments[q.code], 'stroke:#7f0a0d;stroke-width:7', .5);
      const choix = S.choisir(svg, segments, champ('reponse'), { code: .22 });
      s.forEach(function (x, i) { // le numéro au milieu du segment
        if (i + 1 === q.code) return;
        const m = [(x.a[0] + x.b[0]) / 2, (x.a[1] + x.b[1]) / 2];
        MEP.svg('circle', { cx: m[0], cy: m[1], r: 13, style: 'fill:#fff' }, svg);
        MEP.svg('text', { x: m[0], y: m[1], dy: '.35em', style: 'font-size:18px;font-weight:bold' }, svg, String(i + 1));
      });
      return { corriger: function () { choix.corriger(exo.solution(q)); }, bloquer: choix.bloquer };
    },
    aide: function (zone) {
      const S = MEP.solides, P = MEP.patrons, svg = S.feuille(zone, 420, 210, 'Morceau de patron : trois rectangles', 'schema');
      const r = [[60, 60, 60, 90], [120, 60, 130, 90], [120, 150, 130, 50]];
      P.dessiner(svg, r);
      [[[60, 60], [60, 150]], [[120, 60], [120, 150]], [[250, 60], [250, 150]]].forEach(function (s) { S.marquer(svg, s, 'stroke:#7f0a0d;stroke-width:5'); });
      MEP.svg('path', { d: 'M100 162A28 28 0 0 0 116 178', style: 'fill:none;stroke:#1c2733;stroke-width:2' }, svg);
      S.puces(zone, ['Chaque face est un rectangle : ses côtés opposés ont la même longueur. Un côté commun à deux rectangles sert de relais : les trois segments codés ici ont la même longueur.',
        'Quand on plie, deux côtés qui partent du même coin se rejoignent : ils forment une seule arête, donc ils ont la même longueur. C’est le cas des deux côtés reliés par le petit arc.',
        'Dans un cube, toutes les faces sont des carrés de même taille.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
