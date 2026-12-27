/*
 * 6G7s4ex1.js — « Volume par calcul »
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
    id: '6G7s4ex1',
    titre: 'Volume par calcul',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7solides'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Il faut supprimer les zéros inutiles !' },
    // Dimensions en dixièmes de centimètre. Questions 1 à 6 : cubes de 1 cm ; 7 et 8 : longueurs entières ; 9 et 10 : multiples de 1,2 cm.
    tirer: function (numero, alea) {
      const n = numero, demi = function (oui) { return oui ? 5 : 0; };
      if (n > 8) return { cubes: false, L: 12 * alea.entier(4, 10), l: 12 * alea.entier(2, 4), h: 12 * alea.entier(2, 4) };
      return {
        cubes: n < 7,
        L: 10 * alea.entier(4, n === 3 || n === 6 ? 9 : 10) + demi(n === 3 || n === 6),
        l: 10 * alea.entier(3, n === 4 || n === 6 ? 4 : 5) + demi(n === 4 || n === 6),
        h: 10 * alea.entier(3, n === 5 ? 4 : 5) + demi(n === 5)
      };
    },
    cote: function (v) { return MEP.decimal(v, 1); },
    volume: function (q) { return MEP.decimal(q.L * q.l * q.h, 3); },
    verifier: function (q, r) { return MEP.decimaux.verifier(r, exo.volume(q)); },
    solution: function (q) { return MEP.saisi(exo.volume(q)); },
    explication: function (q) {
      const t = function (v) { return exo.cote(v).texte(); }, base = MEP.decimal(q.L * q.l, 2).texte();
      return 'On multiplie la longueur, la largeur et la hauteur : ' + t(q.L) + ' × ' + t(q.l) + ' × ' + t(q.h) + ' = ' + base + ' × ' + t(q.h) + ' = ' + exo.volume(q).texte() + '. Le volume est ' + exo.volume(q).texte() + ' cm³.';
    },
    exemples: function (q) {
      const v = exo.volume(q);
      return MEP.decimaux.malEcrits(v).concat([[MEP.saisi(MEP.decimal(10 * (q.L + q.l + q.h), 2)), 'faux'], [MEP.saisi(MEP.decimaux.decaler(v, 1)), 'faux']]);
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return (q.cubes ? [h('p', {}, 'Ce pavé droit est rempli de cubes de 1 cm d’arête. Certains cubes peuvent être coupés par moitié.'), h('p', {}, 'Calcule son volume en centimètres cubes.')]
        : [h('p', {}, 'Calcule le volume de ce pavé droit.')]).concat(h('p', {}, ['Volume : ', champ('reponse'), ' cm³']));
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10, etiquette: 'Volume en centimètres cubes' },
    outils: ['calculatrice'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    figure: function (q, zone) {
      const S = MEP.solides, svg = S.feuille(zone, 600, 400, 'Pavé droit en perspective cavalière'), L = q.L / 10, l = q.l / 10, h = q.h / 10;
      const pave = S.pave(L, l, h), v = S.cadrer(pave, [90, 25, 440, 325], { max: 60 });
      const p = S.dessiner(svg, pave, v);
      if (q.cubes) { // mêmes longueurs écrites que dans l'original
        // Une rangée de cubes le long de trois arêtes : la longueur devant, la profondeur à droite, la hauteur à gauche.
        const boites = [], rang = function (n, f) { for (let i = 0; i < n; i++) f(i, Math.min(1, n - i)); };
        const fin = Math.ceil(L) - 1, bout = Math.min(1, L - fin);
        rang(L, function (i, t) { boites.push([[i, 0, 0], [t, 1, 1]]); });
        rang(l, function (i, t) { if (i) boites.push([[fin, i, 0], [bout, t, 1]]); });
        rang(h, function (i, t) { if (i) boites.push([[0, 0, i], [1, 1, t]]); });
        S.empiler(svg, v, boites);
      }
      const cote = function (valeur, a, b, dx, dy, ancre) {
        MEP.svg('text', { x: S.arrondi((a[0] + b[0]) / 2 + dx), y: S.arrondi((a[1] + b[1]) / 2 + dy), style: 'font-size:22px;text-anchor:' + ancre }, svg, exo.cote(valeur).texte() + ' cm');
      };
      cote(q.L, p[3], p[2], 0, 32, 'middle');
      cote(q.h, p[0], p[3], -12, 7, 'end');
      cote(q.l, p[2], p[6], 12, 20, 'start');
    },
    aide: function (zone, etat) {
      const S = MEP.solides, svg = S.feuille(zone, 420, 165, 'Pavé droit de 4 cm sur 3 cm sur 2 cm', 'schema'), v = S.vue({ e: 36, x: 110, y: 130 });
      S.empiler(svg, v, S.cubes([[2, 2, 2, 2], [2, 2, 2, 2], [2, 2, 2, 2]]));
      [['4 cm', 182, 156, 'middle'], ['2 cm', 100, 100, 'end'], ['3 cm', 282, 124, 'start']].forEach(function (t) { MEP.svg('text', { x: t[1], y: t[2], style: 'font-size:18px;text-anchor:' + t[3] }, svg, t[0]); });
      S.puces(zone, ['Le volume d’un pavé droit est le produit : longueur × largeur × hauteur.', 'Les trois longueurs doivent être dans la même unité. En centimètres, le volume est en centimètres cubes (cm³).',
        'Ici : 4 × 3 × 2 = 24, le volume est 24 cm³.'].concat(etat.question && etat.question.cubes ? ['Un cube entier compte pour 1 cm de longueur, un demi-cube pour 0,5 cm.'] : []));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
