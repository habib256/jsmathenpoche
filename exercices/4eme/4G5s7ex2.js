/*
 * 4G5s7ex2.js — « Double symétrie centrale »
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
    id: '4G5s7ex2',
    titre: 'Double symétrie centrale',
    questions: 10,
    essais: 2,
    modules: ['pieces', 'quadrillage', 'exercices/communs/4G5s4volumes'],
    remarques: { vide2: 'Il faut placer la cocotte n° 2 dans le quadrillage !', vide3: 'Il faut placer la cocotte n° 3 dans le quadrillage !', vide1: 'Il faut déplacer la cocotte n° 1 !' },
    messages: { sens: 'La cocotte n’est pas orientée comme il faut !', place: 'La cocotte n’est pas bien placée !' },
    // Trois séries de trois questions sur la même figure, puis une dernière figure à résoudre directement.
    preparer: function (alea) {
      const un = function () {
        for (;;) {
          const O1 = [alea.entier(5, 16), alea.entier(3, 4)], O2 = [alea.entier(5, 16), alea.entier(3, 5)], a = [alea.entier(1, 20), alea.entier(1, 2)], sym = function (p, o) { return [2 * o[0] - p[0], 2 * o[1] - p[1]]; };
          const b = sym(a, O1), c = sym(b, O2), l = [a, b, c, O1, O2];
          if ([b, c].some(function (p) { return p[0] < 2 || p[0] > 20 || p[1] < 2 || p[1] > 7; })) continue;
          if (l.every(function (p, i) { return l.every(function (r, j) { return i >= j || Math.max(Math.abs(p[0] - r[0]), Math.abs(p[1] - r[1])) >= (j < 3 ? 3 : 2); }); })) return { p: [a, b, c], O1: O1, O2: O2 };
        }
      };
      return { figures: [un(), un(), un(), un()] };
    },
    tirer: function (numero, alea, partie) {
      const f = partie.serie.figures[Math.floor((numero - 1) / 3)], genre = numero === 10 ? 4 : (numero - 1) % 3 + 1;
      const n = genre === 1 ? 2 : 3;
      return { p: f.p, O1: f.O1, O2: f.O2, genre: genre, piece: genre === 3 ? 1 : n, bonne: f.p[n - 1].concat([n === 2 ? 4 : 0, 0]).join(';'), modele: f.p[genre === 2 ? 1 : 0].join(';') };
    },
    verifier: function (q, r) { const v = r && r.cocotte; return !v ? 'vide' + q.piece : v === q.bonne ? 'juste' : v.split(';').slice(2).join(';') === q.bonne.split(';').slice(2).join(';') ? 'place' : 'sens'; },
    fautes: function (q, r) { return Object.keys(r).filter(function (n) { return r[n]; }); },
    solution: function (q) { return { cocotte: q.bonne }; },
    explication: function (q) {
      const V = MEP.volumes4G5;
      if (q.genre === 3) return V.blocs(['Deux symétries centrales de suite remplacent une translation : la cocotte n° 1 glisse jusqu’à la cocotte n° 3 sans tourner.']);
      if (q.genre === 4) return V.blocs(['La cocotte n° 2 a fait un demi-tour autour de O₁, puis la n° 3 un demi-tour autour de O₂.', 'La cocotte n° 3 est donc orientée comme la n° 1 : c’est une translation.']);
      return V.blocs(['On fait un demi-tour autour de ' + (q.genre === 1 ? 'O₁' : 'O₂') + '.', 'Ce point est le milieu du segment qui joint les deux gros points des cocottes.']);
    },
    consigne: function (q) {
      const p = MEP.volumes4G5.p;
      return q.genre === 1 ? [p('Place la cocotte n° 2, symétrique de la cocotte n° 1 par rapport au point O₁.')] : q.genre === 2 ? [p('Place la cocotte n° 3, symétrique de la cocotte n° 2 par rapport au point O₂.')]
        : q.genre === 3 ? [p('Déplace la cocotte n° 1 pour qu’elle se superpose à la cocotte n° 3. Tu peux la faire glisser ou utiliser les flèches du clavier.')]
        : [p('Sans placer la cocotte n° 2, symétrique de la n° 1 par rapport à O₁, place directement la cocotte n° 3, symétrique de la n° 2 par rapport à O₂.')];
    },
    CONTOUR: [[-1, -.95], [-.85, .1], [-.5, .9], [0, .4], [.45, .9], [.5, 0], [1, -.15], [.5, -.85], [0, -.2]],
    cocotte: function (g, pas, pale) {
      MEP.svg('path', { d: 'M' + exo.CONTOUR.map(function (p) { return p[0] * pas + ' ' + p[1] * pas; }).join('L') + 'Z', fill: pale ? '#e3edf5' : '#f7d9a0', stroke: pale ? '#1f4e79' : '#8a4b00', 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
      MEP.svg('circle', { cx: .55 * pas, cy: -.5 * pas, r: 2.5, fill: '#1c2733' }, g);
      MEP.svg('circle', { cx: 0, cy: 0, r: 4.5, fill: '#1c2733' }, g);
    },
    fond: function (figure, vues, centres) {
      return function (g, place) {
        const texte = function (x, y, t, taille) { const e = MEP.svg('text', { x: x, y: y, 'text-anchor': 'middle', 'font-size': taille, 'font-weight': 700, fill: '#1c2733', 'class': 'halo-blanc' }, g); e.textContent = t; };
        vues.forEach(function (n) {
          const p = place(figure.p[n - 1][0], figure.p[n - 1][1]), s = n === 2 ? -1 : 1;
          exo.cocotte(MEP.svg('g', { transform: 'translate(' + p.join(' ') + ') rotate(' + (n === 2 ? 180 : 0) + ')' }, g), 40, true);
          texte(p[0] - 20 * s, p[1] + 10 * s + 7, String(n), 21);
        });
        centres.forEach(function (n) {
          const o = figure['O' + n], p = place(o[0], o[1]);
          MEP.svg('path', { d: 'M' + (p[0] - 7) + ' ' + (p[1] - 7) + 'l14 14m0 -14l-14 14', stroke: '#7a1010', 'stroke-width': 3.5 }, g);
          texte(p[0] + 20, p[1] - 8, 'O' + '₁₂'[n - 1], 22);
        });
      };
    },
    saisie: function (q) {
      return { type: 'pieces', colonnes: 22, lignes: 8, pas: 40, dessous: q.genre === 3 ? 0 : 2.5, boutons: q.genre === 3 ? [] : ['gauche', 'droite', 'retourner', 'basculer'], demiTour: 90,
        fond: exo.fond(q, [[1], [1, 2], [1, 2, 3], [1]][q.genre - 1], [1, 2]),
        pieces: { cocotte: { dessin: function (g, pas) { exo.cocotte(g, pas); }, prise: [-1.1, -1.1, 2.2, 2.2], depart: q.genre === 3 ? q.p[0].concat([0, 0]).join(';') : '11;9.5;0;0', etiquette: 'cocotte n° ' + q.piece } } };
    },
    figure: function (q, zone, champ) { zone.append(champ('pieces')); },
    aide: function (zone) {
      const p = MEP.volumes4G5.p, d = MEP.html('div', { style: 'max-width:520px;margin:0 auto' });
      zone.append(p('Le symétrique d’une figure par rapport à un point s’obtient par un demi-tour autour de ce point : la cocotte a la tête en bas.'), p('Commence par le gros point : compte les carreaux pour aller jusqu’au centre de symétrie, puis refais le même trajet de l’autre côté.'), d);
      MEP.dessinerQuadrillage(d, { colonnes: 11, lignes: 5, titre: 'Une cocotte et sa symétrique par rapport au point O₁', fond: exo.fond({ p: [[2, 1], [8, 4]], O1: [5, 2.5] }, [1, 2], [1]) });
      zone.append(p('Pour orienter la cocotte, utilise les boutons sous la figure. Quand on fait deux symétries centrales de suite, regarde comment la dernière cocotte est orientée par rapport à la première.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
