/*
 * tests/demos/demo90.js — figure dynamique : amener un point à la bonne place
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // La description est refaite à partir de la question, qui reste une donnée simple.
  const figure = function (q) {
    if (q.genre === 'droit') return {
      objets: {
        O: ['point', 100, 130], A: ['point', 100 + q.r, 130 + q.r], C: ['point', 600, 130 + q.h, { cache: true }],
        u: ['demi-droite', 'O', 'A'], v: ['demi-droite', 'O', 'C'], B: ['sur', 'v', q.t], s: ['segment', 'A', 'B'], a: ['angle', 'B', 'A', 'O', { mesure: 'angle OAB' }]
      },
      mobiles: ['B'], mesures: [{ nom: 'angle OAB', valeur: function (g) { return g.angle('O', 'A', 'B'); }, unite: '°', visible: false }]
    };
    if (q.genre === 'milieu') return {
      objets: { A: ['point', 90, q.ya], B: ['point', 600, q.yb], s: ['segment', 'A', 'B'], M: ['sur', 's', q.t] },
      mobiles: ['M'], mesures: [{ nom: 'AM', valeur: function (g) { return g.distance('A', 'M'); }, unite: 'cm' }, { nom: 'BM', valeur: function (g) { return g.distance('B', 'M'); }, unite: 'cm' }]
    };
    if (q.genre === 'rapport') return {
      objets: { A: ['point', 300, 210], B: ['point', 480, 210 + q.h], d: ['droite', 'A', 'B', { nom: '(d)' }], M: ['sur', 'd', -.4], x: ['graduations', 'A', 'B', 6, { de: -9, jusque: 14 }] }, mobiles: ['M']
    };
    if (q.genre === 'rectangle') return {
      objets: { O: ['point', 360, 215], c: ['cercle', 'O', 160], A: ['sur', 'c', 200], B: ['sur', 'c', 20 + q.e], C: ['sur', 'c', 290], t: ['polygone', 'A', 'B', 'C'], a: ['angle', 'A', 'C', 'B', { mesure: true }], s: ['segment', 'O', 'C', { style: 'tirets' }] },
      mobiles: ['A', 'C']
    };
    return { // isocèle : point libre ; le codage apparaît quand la condition est remplie
      objets: { A: ['point', 200, 330], B: ['point', 520, 330 - q.h], C: ['point', 250, 120], t: ['polygone', 'A', 'B', 'C'], k: ['codage', 'A', 'C', 2, { si: function (g) { return g.egal('CA', 'CB'); } }], l: ['codage', 'B', 'C', 2, { si: function (g) { return g.egal('CA', 'CB'); } }] },
      mobiles: ['C'], mesures: [{ nom: 'CA', valeur: function (g) { return g.distance('CA'); }, unite: 'cm' }, { nom: 'CB', valeur: function (g) { return g.distance('CB'); }, unite: 'cm' }]
    };
  };
  const CONSIGNES = { droit: 'Déplace le point B pour que le triangle OAB soit rectangle en A.', milieu: 'Place M au milieu de [AB].', rectangle: 'Déplace A et C pour que le triangle ABC soit rectangle en C.', isocele: 'Déplace C pour que ABC soit isocèle en C.' };
  const exo = {
    id: 'demo90',
    titre: 'Figure dynamique : déplacer un point',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut déplacer un point !' },
    messages: { proche: 'Presque ! Sois plus précis.', faux: 'Faux !', plat: 'Les trois points doivent former un vrai triangle !' },
    tirer: function (numero, alea) {
      return { genre: ['droit', 'milieu', 'isocele', 'rapport', 'rectangle'][numero - 1], r: alea.entier(120, 170), h: alea.entier(5, 30), t: alea.un([.15, .2, .25]), ya: alea.entier(120, 300), yb: alea.entier(120, 300), k: alea.un([[-1, 2], [3, 2], [5, 3]]), e: alea.signe() * alea.entier(6, 15) };
    },
    figure: function (q, zone, champ) { zone.append(champ('figure')); },
    saisie: function (q) { return Object.assign({ type: 'figure-dynamique' }, figure(q)); },
    modules: ['figure-dynamique'],
    verifier: function (q, r) {
      if (!r.figure) return 'vide';
      const g = MEP.figureDe(figure(q), r.figure);
      if (q.genre === 'droit') return g.angleEgal(['O', 'A', 'B'], 90, .5) ? 'juste' : g.angleEgal(['O', 'A', 'B'], 90, 3) ? 'proche' : 'faux';
      if (q.genre === 'milieu') return g.estMilieu('M', 'A', 'B') ? 'juste' : 'faux';
      if (q.genre === 'rapport') return g.confondus('M', ['image', 'B', 'homothetie', 'A', q.k[0] / q.k[1]], 3) ? 'juste' : 'faux';
      if (q.genre === 'rectangle') return g.distance('A', 'C') < 40 || g.distance('B', 'C') < 40 ? 'plat' : g.angleEgal(['A', 'C', 'B'], 90) ? 'juste' : 'faux';
      return g.distance('C', 'AB') < 40 ? 'plat' : g.egal('CA', 'CB') ? 'juste' : 'faux';
    },
    solution: function (q) {
      const f = figure(q), g = MEP.figureDe(f, '');
      const but = q.genre === 'droit' ? { B: g.point(['intersection', 'v', ['perpendiculaire', 'u', 'A']]) } : q.genre === 'milieu' ? { M: .5 } : q.genre === 'rapport' ? { M: q.k[0] / q.k[1] }
        : q.genre === 'rectangle' ? { A: 200 + q.e } : { C: g.point(['image', ['milieu', 'A', 'B'], 'translation', ['point', 0, 160], ['point', -q.h / 2, 0]]) };
      return { figure: MEP.ecrireFigure(f, but) };
    },
    explication: function (q) {
      return { droit: 'Le segment [AB] est perpendiculaire à [OA).', milieu: 'M est à la même distance de A et de B, sur [AB].', isocele: 'C est sur la médiatrice de [AB].', rapport: q.k[0] < 0 ? 'M et B sont de part et d’autre de A.' : 'M et B sont du même côté de A.', rectangle: '[AB] est un diamètre du cercle.' }[q.genre];
    },
    consigne: function (q) {
      if (q.genre !== 'rapport') return CONSIGNES[q.genre];
      return ['Place M sur (d) pour que ', MEP.formule('AM/AB = ' + Math.abs(q.k[0]) + '/' + q.k[1]), q.k[0] < 0 ? ', avec A entre M et B.' : ', avec M et B du même côté de A.'];
    },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, 'Fais glisser le point rond et regarde ce qui change. Pour les derniers millimètres, appuie sur les flèches.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
