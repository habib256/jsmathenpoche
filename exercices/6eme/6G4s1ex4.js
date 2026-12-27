/*
 * 6G4s1ex4.js — « Nommer un angle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les dix figures, relevées dans le SWF d'origine : une par question, dans cet ordre.
  // points : [x, y, x du nom, y du nom] ; croix : numéros des points à marquer ;
  // angles : [sommet, points du 1er côté, points du 2e côté, sens imposé pour un angle plat].
  const FIGURES = [
    { points: [[205, 172, 176, 171], [400, 85, 368, 71], [470, 201, 464, 224]], croix: [2, 3],
      traits: [[205, 172, 450, 63], [205, 172, 582, 213]], angles: [[1, [2], [3]]] },
    { points: [[318, 93, 305, 76], [126, 204, 97, 202], [613, 174, 630, 179]], croix: [],
      traits: [[318, 93, 126, 204], [126, 204, 613, 174], [613, 174, 318, 93]], angles: [[1, [2], [3]]] },
    { points: [[181, 173, 148, 172], [376, 87, 345, 69], [326, 189, 327, 211], [442, 202, 443, 223]], croix: [2, 3, 4],
      traits: [[181, 173, 426, 65], [181, 173, 558, 214]], angles: [[1, [2], [3, 4]]] },
    { points: [[177, 164, 144, 158], [299, 88, 273, 70], [384, 187, 377, 209], [477, 141, 480, 126], [351, 55, 343, 34]], croix: [3, 4, 5],
      traits: [[177, 164, 371, 43], [177, 164, 509, 200], [299, 88, 539, 160]], angles: [[1, [2, 5], [3]], [2, [5], [4]]] },
    { points: [[512, 92, 525, 88], [330, 58, 322, 40], [266, 153, 253, 133], [351, 132, 334, 112], [344, 201, 342, 223]], croix: [2, 3, 4, 5],
      traits: [[512, 92, 264, 46], [512, 92, 231, 162], [512, 92, 280, 242]], angles: [[1, [2], [3, 4]], [1, [5], [3, 4]]] },
    { points: [[499, 85, 511, 81], [317, 51, 308, 34], [252, 146, 239, 126], [338, 125, 321, 105], [331, 194, 329, 216]], croix: [2, 3, 4, 5],
      traits: [[499, 85, 250, 39], [499, 85, 218, 155], [499, 85, 267, 235]], angles: [[1, [2], [3, 4]], [1, [2], [5]]] },
    { points: [[204, 118, 174, 119], [468, 44, 478, 26], [278, 145, 263, 168], [559, 72, 575, 76], [376, 181, 369, 205], [318, 48, 299, 63]], croix: [2, 3, 6],
      traits: [[204, 118, 475, 42], [204, 118, 457, 210], [559, 72, 296, 46], [559, 72, 294, 230]], angles: [[1, [2], [3, 5]], [4, [6], [5]]] },
    { points: [[299.6, 201.8, 279, 212], [366, 127, 345, 116], [432.4, 52.2, 443, 36], [460, 161.2, 480, 170]], croix: [],
      cercle: [366, 127, 100],
      traits: [[299.6, 201.8, 432.4, 52.2], [299.6, 201.8, 460, 161.2], [366, 127, 460, 161.2]], angles: [[1, [2, 3], [4]], [2, [3], [4]]] },
    { points: [[217, 66, 193, 60], [567, 66, 582, 60], [567, 191, 582, 194], [217, 191, 193, 194], [392, 128.5, 392, 108]], croix: [],
      traits: [[217, 66, 567, 66], [567, 66, 567, 191], [567, 191, 217, 191], [217, 191, 217, 66], [217, 66, 567, 191], [567, 66, 217, 191]],
      angles: [[1, [3, 5], [4]], [5, [4], [3]]] },
    { points: [[172, 31.5, 151, 30], [464, 119, 455, 96], [614, 121.4, 612, 104], [558, 147.2, 547, 168], [172, 114.4, 151, 134]], croix: [3, 4],
      traits: [[172, 31.5, 172, 237], [126, 113.7, 648, 122], [172, 31.5, 631, 169.1]], angles: [[1, [2, 4], [5]], [2, [3], [5], 1]] }
  ];

  const exo = {
    id: '6G4s1ex4',
    titre: 'Nommer un angle',
    essais: 2,
    modules: ['figures'],
    messages: { notation: 'Notation incorrecte : le nom d’un angle s’écrit avec trois lettres.', faux: 'Faux !' },
    figures: FIGURES,

    tirer: function (numero, alea) {
      const f = FIGURES[numero - 1];
      const lettres = alea.lettres(f.points.length);
      const choix = alea.entier(0, f.angles.length - 1);
      const a = f.angles[choix];
      const nom = function (i) { return lettres[i - 1]; };
      const noms = []; // toutes les notations justes
      a[1].forEach(function (i) {
        a[2].forEach(function (j) { noms.push(nom(i) + nom(a[0]) + nom(j), nom(j) + nom(a[0]) + nom(i)); });
      });
      return { numero: numero, choix: choix, lettres: lettres, noms: noms };
    },
    verifier: function (q, reponse) {
      if (!reponse) return 'vide';
      if (reponse.length !== 3) return 'notation';
      return q.noms.indexOf(reponse) >= 0 ? 'juste' : 'faux';
    },
    solution: function (q) { return q.noms[0]; },
    autresJustes: function (q) { return q.noms.slice(1); },
    exemples: function (q) { const n = q.noms[0]; return [[n[1] + n[0] + n[2], 'faux'], [n.slice(0, 2), 'notation']]; },
    explication: function (q) {
      const phrase = ['Le sommet est ' + q.noms[0][1] + ' : sa lettre est au milieu. Réponses possibles : '];
      q.noms.forEach(function (n, i) { phrase.push(i ? ', ' : '', MEP.chapeau(n)); });
      return phrase.concat('.');
    },
    consigne: function () { return 'Cet angle a pour nom :'; },
    saisie: {
      type: 'pave', max: 5, majuscules: true, accepte: /^[A-Z]$/,
      touches: function (q) { return q.lettres.slice().sort(); },
      montrer: function (t) { return MEP.chapeau(t); }
    },

    balayage: function (f, a) { // en degrés, entre -180 et 180
      const s = f.points[a[0] - 1];
      const ecart = MEP.direction(s, f.points[a[2][0] - 1]) - MEP.direction(s, f.points[a[1][0] - 1]);
      const b = ((ecart + 540) % 360 + 360) % 360 - 180;
      return a[3] && b * a[3] < 0 ? b + 360 * a[3] : b;
    },
    figure: function (q, zone) {
      const f = FIGURES[q.numero - 1], a = f.angles[q.choix], s = f.points[a[0] - 1], c = f.cercle;
      const xs = [], ys = [];
      f.points.concat(f.traits, c ? [[c[0] - c[2], c[1] - c[2], c[0] + c[2], c[1] + c[2]]] : []).forEach(function (t) {
        xs.push(t[0], t[2]);
        ys.push(t[1], t[3]);
      });
      const x0 = Math.min.apply(null, xs) - 16, y0 = Math.min.apply(null, ys) - 18;
      const svg = MEP.svg('svg', {
        viewBox: [x0, y0, Math.max.apply(null, xs) + 16 - x0, Math.max.apply(null, ys) + 18 - y0].join(' '),
        role: 'img', 'aria-label': 'Figure avec un angle marqué d’un secteur ; points ' + q.lettres.join(', ')
      }, zone);
      MEP.secteur(s[0], s[1], 42, MEP.direction(s, f.points[a[1][0] - 1]), exo.balayage(f, a), svg);
      if (c) MEP.svg('circle', { 'class': 'trait', cx: c[0], cy: c[1], r: c[2] }, svg);
      f.traits.forEach(function (t) { MEP.trait([t[0], t[1]], [t[2], t[3]], svg); });
      f.points.forEach(function (p, i) {
        if (f.croix.indexOf(i + 1) >= 0) MEP.croix(p[0], p[1], svg);
        MEP.lettre(p[2], p[3], q.lettres[i], svg);
      });
    },
    aide: function (zone) {
      const h = MEP.html;
      const svg = MEP.svg('svg', { viewBox: '0 0 320 130', 'class': 'schema', role: 'img', 'aria-label': 'Angle de sommet S ; R est sur un côté, T et U sont sur l’autre' }, zone);
      MEP.secteur(50, 100, 45, -27, 27, svg);
      MEP.trait([50, 100], [210, 18.5], svg);
      MEP.trait([50, 100], [300, 100], svg);
      MEP.lettre(32, 100, 'S', svg);
      [[170, 39, 162, 20, 'R'], [160, 100, 160, 118, 'T'], [250, 100, 250, 118, 'U']].forEach(function (p) {
        MEP.croix(p[0], p[1], svg);
        MEP.lettre(p[2], p[3], p[4], svg);
      });
      zone.append(
        h('p', {}, 'Pour nommer un angle, on écrit trois lettres surmontées d’un chapeau : un point d’un côté, le sommet, puis un point de l’autre côté.'),
        h('p', {}, h('strong', {}, 'La lettre du sommet est toujours au milieu.')),
        h('p', {}, ['Ici, le sommet est S. L’angle marqué se nomme ', MEP.chapeau('RST'), ' ou ', MEP.chapeau('TSR'),
          '. Le point U est sur le même côté que T : ', MEP.chapeau('RSU'), ' et ', MEP.chapeau('USR'), ' conviennent aussi.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
