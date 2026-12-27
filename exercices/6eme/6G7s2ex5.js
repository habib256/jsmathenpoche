/*
 * 6G7s2ex5.js — « Compléter un patron d’un cube »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Cinq carrés déjà placés [colonne, ligne] ; quatorze figures de l'original, en cinq groupes, un par question.
  const GROUPES = [
    [[[2,2],[2,3],[2,1],[2,4],[1,1]],
      [[1,2],[1,3],[1,1],[1,4],[2,1]],
      [[2,2],[2,3],[2,1],[2,4],[1,2]],
      [[1,2],[1,3],[1,1],[1,4],[2,2]]],
    [[[2,2],[2,3],[2,1],[2,4],[1,3]],
      [[1,2],[1,3],[1,1],[1,4],[2,3]],
      [[2,2],[2,3],[2,1],[2,4],[1,4]],
      [[1,2],[1,3],[1,1],[1,4],[2,4]]],
    [[[1,1],[1,2],[2,4],[1,3],[2,3]],
      [[2,1],[2,2],[1,4],[2,3],[1,3]]],
    [[[2,2],[2,3],[1,1],[2,4],[1,2]],
      [[1,2],[1,3],[2,1],[1,4],[2,2]]],
    [[[1,1],[2,1],[3,3],[2,2],[3,2]],
      [[3,1],[2,1],[1,3],[2,2],[1,2]]]
  ];

  const exo = {
    id: '6G7s2ex5',
    titre: 'Compléter un patron d’un cube',
    questions: 5,
    essais: 2,
    modules: ['figures', 'quadrillage', 'exercices/communs/6G7solides', 'exercices/communs/6G7patrons'],
    remarques: { vide: 'Il faut placer le carré !', plusieurs: 'Il faut placer un seul carré : efface les autres !', occupee: 'Cette case est déjà prise par la figure : place le carré à côté !' },
    messages: { detache: 'Le carré doit toucher la figure par un côté entier !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const c = alea.un(GROUPES[numero - 1]), max = function (i) { return Math.max.apply(null, c.map(function (p) { return p[i]; })); };
      return { carres: c, colonnes: max(0) + 2, lignes: max(1) + 2 };
    },
    // Un carré convient si le patron complété se plie vraiment en cube.
    convient: function (q, c) { return !!MEP.patrons.plier(q.carres.concat([c]).map(function (p) { return [p[0] * 30, p[1] * 30, 30, 30]; })); },
    places: function (q) {
      const r = [];
      for (let x = 0; x < q.colonnes; x++) for (let y = 0; y < q.lignes; y++) if (!exo.pris(q, [x, y]) && exo.convient(q, [x, y])) r.push([x, y]);
      return r;
    },
    pris: function (q, c) { return q.carres.some(function (p) { return p[0] === c[0] && p[1] === c[1]; }); },
    touche: function (q, c) { return q.carres.some(function (p) { return Math.abs(p[0] - c[0]) + Math.abs(p[1] - c[1]) === 1; }); },
    verifier: function (q, r) {
      const l = MEP.lirePoints(r.carre);
      if (!l.length) return 'vide';
      if (l.length > 1) return 'plusieurs';
      if (exo.pris(q, l[0])) return 'occupee';
      if (!exo.touche(q, l[0])) return 'detache';
      return exo.convient(q, l[0]) ? 'juste' : 'faux';
    },
    solution: function (q) { return { carre: MEP.ecrireCases([exo.places(q)[0]]) }; },
    autresJustes: function (q) { return exo.places(q).slice(1).map(function (c) { return { carre: MEP.ecrireCases([c]) }; }); },
    explication: function (q) { return 'Voici une correction : il y a ' + exo.places(q).length + ' places possibles, marquées d’un point. Ailleurs, deux faces se superposent quand on plie, et une face manque.'; },
    consigne: function () { return 'Cinq carrés sont déjà placés. Place le sixième pour que la figure obtenue soit un patron d’un cube.'; },
    saisie: function (q) {
      return { type: 'quadrillage', colonnes: q.colonnes, lignes: q.lignes, pasX: 64, pasY: 64, champs: { carre: { genre: 'cases', etiquette: 'Carré à placer' } },
        fond: function (g, place) {
          q.carres.forEach(function (c) { const p = place(c[0], c[1]); MEP.svg('rect', { x: p[0], y: p[1], width: 64, height: 64, style: 'fill:#bcd3e8;stroke:#1c2733;stroke-width:3' }, g); });
        } };
    },
    figure: function (q, zone, champ) {
      zone.append(champ('quadrillage'));
      return { corriger: function () { // toutes les places qui conviennent
        const g = zone.querySelector('.imprime-svg'), r = g.querySelector('rect'), m = Number(r.getAttribute('x')) - 64 * q.carres[0][0], n = Number(r.getAttribute('y')) - 64 * q.carres[0][1];
        exo.places(q).slice(1).forEach(function (c) { MEP.svg('circle', { cx: m + 64 * c[0] + 32, cy: n + 64 * c[1] + 32, r: 8, style: 'fill:#1d6b32' }, g); });
      } };
    },
    aide: function (zone) {
      const S = MEP.solides, svg = S.feuille(zone, 420, 210, 'Patron de cube en forme de croix, aux faces nommées', 'schema');
      [[1, 0, 'dessus'], [0, 1, 'gauche'], [1, 1, 'avant'], [2, 1, 'droite'], [3, 1, 'arrière'], [1, 2, 'dessous']].forEach(function (c) {
        MEP.svg('rect', { x: 80 + 64 * c[0], y: 9 + 64 * c[1], width: 64, height: 64, style: 'fill:#eaf2fa;stroke:#1c2733;stroke-width:2' }, svg);
        MEP.svg('text', { x: 112 + 64 * c[0], y: 41 + 64 * c[1], dy: '.35em', style: 'font-size:16px' }, svg, c[2]);
      });
      S.puces(zone, ['Plie la figure dans ta tête : choisis un carré qui reste posé, devant toi, et relève les autres autour de lui.',
        'Donne un nom à chaque face : avant, arrière, gauche, droite, dessus, dessous. Dans un alignement, le troisième carré est toujours opposé au premier.',
        'Cherche la face qui manque, puis un côté libre qui la touche. Deux carrés ne doivent jamais prendre la même face.',
        'Touche une case pour placer le carré ; touche-la encore pour l’enlever.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
