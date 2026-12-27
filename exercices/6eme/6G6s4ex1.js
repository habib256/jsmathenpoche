/*
 * 6G6s4ex1.js — « Axes de symétrie de figures simples »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6axes']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g6 = MEP.g6, DEMI = Math.atan2(40, 113) * 180 / Math.PI, D = Math.atan2(67, 188) * 180 / Math.PI, E = Math.atan2(107, 86) * 180 / Math.PI;
    const TRIANGLE = [[0, -95], [70, 95], [-70, 95]]; // deux côtés de 202, base de 140
    // Mesures et numéros de l'original ; droites : directions de (d1) à (d4), quand (d3) et (d4), ou (d1) et (d2), sont les diagonales du rectangle.
    const FIGURES = {
      1: { nature: 'rectangle', contour: g6.rectangle(188, 67), droites: [0, 90, D, 180 - D] },
      2: { nature: 'carré', contour: g6.rectangle(67, 67) },
      3: { nature: 'rectangle', contour: g6.rectangle(86, 107), droites: [0, 90, E, 180 - E] },
      4: { nature: 'rectangle', contour: g6.rectangle(113, 40), tour: 45, droites: [45 - DEMI, 45 + DEMI, 45, 135] },
      5: { nature: 'rectangle', contour: g6.rectangle(113, 40), tour: -45, droites: [135 - DEMI, 135 + DEMI, 45, 135] },
      6: { nature: 'carré', contour: g6.rectangle(68, 68), tour: 45 },
      7: { nature: 'losange', contour: g6.losange(60.5, 107.5) },
      8: { nature: 'losange', contour: g6.losange(107.5, 60.5) },
      9: { nature: 'losange', contour: g6.losange(60.5, 107.5), tour: 45 },
      10: { nature: 'losange', contour: g6.losange(60.5, 107.5), tour: -45 },
      11: { nature: 'triangle', contour: TRIANGLE },
      12: { nature: 'triangle', contour: TRIANGLE, tour: 90 },
      13: { nature: 'triangle', contour: TRIANGLE, tour: 180 }
    };
    const PHRASES = {
      rectangle: 'Un rectangle a deux axes de symétrie : les médiatrices de ses côtés.', carré: 'Un carré a quatre axes de symétrie : les médiatrices de ses côtés et ses deux diagonales.',
      losange: 'Un losange a deux axes de symétrie : ses diagonales.', triangle: 'Ce triangle isocèle a un axe de symétrie : la médiatrice de sa base.'
    };
    const exo = {
      id: '6G6s4ex1',
      titre: 'Axes de symétrie de figures simples',
      // Dix figures différentes parmi treize, comme dans l'original.
      preparer: function (alea) { return alea.parmi(10, Object.keys(FIGURES).map(Number)); },
      tirer: function (numero, alea, partie) { return { figure: partie.serie[numero - 1] }; },
      modele: function (q) { const f = FIGURES[q.figure]; return { figure: MEP.g6.tourner([f.contour], f.tour || 0), echelle: 1.2, droites: f.droites || [0, 90, 45, 135] }; },
      nature: function (q) { return FIGURES[q.figure].nature; },
      explication: function (q) {
        const g6 = MEP.g6, n = exo.solution(q).split(''), noms = g6.enListe(n.map(g6.nomAxe));
        return (n.length > 1 ? 'Les axes de symétrie sont ' + noms : 'L’axe de symétrie est ' + noms) + '. ' + PHRASES[FIGURES[q.figure].nature];
      },
      aide: function (zone) {
        const h = MEP.html, r = [MEP.g6.rectangle(66, 32)];
        MEP.g6.schemaPliage(zone, [{ figure: r, cap: 90, texte: 'C’est un axe.' }, { figure: r, cap: Math.atan2(32, 66) * 180 / Math.PI, texte: 'Ce n’est pas un axe.' }]);
        zone.append(h('p', {}, 'Une droite est un axe de symétrie si, en pliant le long de cette droite, les deux parties se superposent exactement. Les pointillés rouges montrent la figure retournée.'),
          h('ul', {}, ['Rectangle : les médiatrices de ses côtés sont des axes, pas ses diagonales.', 'Losange : ses deux diagonales sont des axes.', 'Carré : c’est à la fois un rectangle et un losange.', 'Triangle isocèle : la médiatrice de sa base est un axe.'].map(function (t) { return h('li', {}, t); })));
      }
    };
    return Object.assign(exo, MEP.g6.exerciceAxes(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
