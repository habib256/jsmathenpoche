/*
 * 6G6s5ex2.js — « Qui a le plus d’axes de symétrie ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Cinq séries, d'après les dessins d'origine. Une figure : une liste de polygones, ou un disque.
  const series = function () {
    const g6 = MEP.g6, arrondi = [], drapeau = [], fleche = [[42, -9], [30, -9], [30, 39], [-42, 39], [-42, 15], [6, 15], [6, -9], [-6, -9], [18, -33]];
    [[72, 18, 0], [-72, 18, 90], [-72, -18, 180], [72, -18, 270]].forEach(function (c) { // coins arrondis, de rayon 26
      for (let a = 0; a <= 90; a += 10) arrondi.push([c[0] + 26 * Math.cos((c[2] + a) * Math.PI / 180), c[1] + 26 * Math.sin((c[2] + a) * Math.PI / 180)]);
    });
    for (let i = -20; i <= 20; i++) drapeau.push([4 * i, -36 + 15 * Math.sin(i * Math.PI / 20)]); // une ondulation entière
    for (let i = 20; i >= -20; i--) drapeau.push([4 * i, 36 + 15 * Math.sin(i * Math.PI / 20)]);
    const triangle = [[0, 0], [66, 0], [33, 33 * Math.sqrt(3)]];
    return [
      [[[[-46, -36], [46, -36], [81, 36], [-81, 36]]], [g6.rectangle(93, 36)], [[[-56, -33], [88, -33], [56, 33], [-88, 33]]]],
      [[g6.rectangle(58, 58)], [g6.regulier(3, 77)], [drapeau]],
      [[g6.croix(75, 33)], [arrondi], [[[-90, -48], [22, -48], [90, 48], [-90, 48]]]],
      [[fleche.map(function (p) { return [1.2 * (p[0] + 12), 1.2 * (p[1] - 45)]; }), fleche.map(function (p) { return [-1.2 * (p[0] + 12), -1.2 * (p[1] - 45)]; })],
        [0, 120, 240].map(function (a) { return g6.tourner([triangle], a)[0]; }), [g6.etoile(5, 78, 30)]],
      [[g6.regulier(6, 84)], { disque: 78 }, [g6.etoile(8, 84, 45)]]
    ];
  };

  const exo = {
    id: '6G6s5ex2',
    titre: 'Qui a le plus d’axes de symétrie ?',
    questions: 5,
    modules: ['figures', 'exercices/communs/6G6axes'],
    saisie: [],
    remarques: { vide: 'Il faut choisir une figure !' },
    messages: { faux: 'Faux !' },
    // Une série de trois figures par question, dans l'ordre de l'original ; places et inclinaisons au hasard.
    tirer: function (numero, alea) {
      return { serie: numero - 1, places: alea.melange([0, 1, 2]), tours: [0, 1, 2].map(function () { return alea.entier(-90, 89); }) };
    },
    figures: series,
    // Nombre d'axes, calculé sur la figure elle-même ; Infinity pour le disque.
    nombre: function (f) { return f.disque ? Infinity : MEP.g6.axesDe(f).length; },
    solution: function (q) {
      const n = q.places.map(function (p) { return exo.nombre(series()[q.serie][p]); });
      return String(n.indexOf(Math.max.apply(null, n)) + 1);
    },
    reponseJuste: function (q) { return exo.solution(q); },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    exemples: function (q) { return ['1', '2', '3'].filter(function (c) { return c !== exo.solution(q); }).map(function (c) { return [c, 'faux']; }); },
    consigne: function () {
      return [MEP.html('p', {}, 'Touche la figure qui a le plus grand nombre d’axes de symétrie, puis valide.'), MEP.html('p', {}, 'Attention, tu n’as qu’un seul essai !')];
    },
    texte: function (f) {
      const n = exo.nombre(f);
      return n === Infinity ? 'Une infinité d’axes : toutes les droites qui passent par le centre.' : !n ? 'Aucun axe de symétrie.' : n === 1 ? 'Un axe de symétrie.' : n + ' axes de symétrie.';
    },
    explication: function (q) { return 'La figure ' + exo.solution(q) + ' a le plus grand nombre d’axes de symétrie.'; },
    figure: function (q, zone) {
      const g6 = MEP.g6;
      return g6.choisirCarte(zone, { cote: [118, 118], solution: exo.solution(q), cartes: q.places.map(function (p, i) {
        const f = series()[q.serie][p], tour = q.tours[i];
        return { texte: exo.texte(f), dessiner: function (g, axes) {
          if (f.disque) MEP.svg('circle', { r: f.disque, fill: '#dce9f5', stroke: '#1f4e79', 'stroke-width': 3 }, g);
          else g6.dessinerFigure(g, g6.tourner(f, tour));
          const caps = !axes ? [] : f.disque ? [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5] : g6.axesDe(f), o = f.disque ? [0, 0] : g6.milieuDe(g6.tourner(f, tour));
          caps.forEach(function (c) {
            const a = (c + tour) * Math.PI / 180, x = 108 * Math.cos(a), y = 108 * Math.sin(a);
            MEP.svg('path', { d: 'M' + (o[0] - x) + ' ' + (o[1] - y) + 'L' + (o[0] + x) + ' ' + (o[1] + y), fill: 'none', stroke: '#a81414', 'stroke-width': 2.5, 'stroke-dasharray': '14 5 3 5' }, g);
          });
        } };
      }) });
    },
    aide: function (zone) {
      const h = MEP.html, g6 = MEP.g6, c = [];
      for (let i = 0; i < 3; i++) c.push(g6.tourner([g6.losange(62, 34)], 0)[0]);
      g6.schemaPliage(zone, [{ figure: [c[0]], cap: 0, texte: 'Un axe…' }, { figure: [c[1]], cap: 90, texte: '… puis un autre' }, { figure: [c[2]], cap: 45, texte: 'Pas un axe' }]);
      zone.append(h('p', {}, 'Pour chaque figure, cherche toutes les droites le long desquelles on peut la plier pour que les deux parties se superposent exactement.'),
        h('p', {}, 'Compte-les une par une. Ce losange a deux axes de symétrie : ses diagonales.'),
        h('p', {}, 'La position de la figure ne change rien : tourne la tête, ou imagine la figure redressée.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
