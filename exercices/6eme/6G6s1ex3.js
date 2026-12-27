/*
 * 6G6s1ex3.js — « Axes sur un quadrillage »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6quadrillage']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const exo = {
      id: '6G6s1ex3',
      titre: 'Axes sur un quadrillage',
      essais: 2,
      modules: ['quadrillage', 'exercices/communs/6G6quadrillage'],
      remarques: { vide: 'Colorie des cases avant de valider !', peu: 'Tu n’as pas colorié assez de cases !', trop: 'Tu as colorié trop de cases !' },
      messages: { faux: function (q, r) { return MEP.g6.erreurs(exo.mauvaises(q, r)); } },
      // Droite demandée, puis droites en plus (à partir de la question 6), comme dans l'original.
      tirer: function (numero, alea) {
        const g6 = MEP.g6, noms = ['d1', 'd2', 'd2', 'd3', 'd4', 'd1 d3', 'd2 d4', 'd2 d3 d4', 'd3 d2', 'd4 d2 d3'][numero - 1].split(' ');
        const droites = noms.map(function (n) { return { nom: n, d: g6.droite(n, n === 'd1' ? alea.entier(4, 10) : alea.entier(2, 6)) }; });
        return { droites: droites, cases: g6.tirerCases(alea, 10, droites[0].d) };
      },
      solution: function (q) { return { cases: MEP.ecrireCases(q.cases.map(function (c) { return MEP.g6.imageCase(c, q.droites[0].d); })) }; },
      // Cases coloriées par l'élève ; celles qui étaient déjà coloriées ne comptent pas.
      siennes: function (q, r) { const deja = MEP.ecrireCases(q.cases).split(' '); return r.cases ? r.cases.split(' ').filter(function (c) { return deja.indexOf(c) < 0; }) : []; },
      mauvaises: function (q, r) { const s = exo.solution(q).cases.split(' '); return exo.siennes(q, r).filter(function (c) { return s.indexOf(c) < 0; }).length; },
      verifier: function (q, r) {
        const n = exo.siennes(q, r).length;
        return !n ? 'vide' : n < q.cases.length ? 'peu' : n > q.cases.length ? 'trop' : exo.mauvaises(q, r) ? 'faux' : 'juste';
      },
      consigne: function (q) { return ['Colorie le minimum de cases pour que la droite (', MEP.html('strong', {}, q.droites[0].nom), ') soit un axe de symétrie de la figure finale.']; },
      explication: function (q) { return 'À chaque case déjà coloriée correspond sa symétrique par rapport à (' + q.droites[0].nom + ') : il faut donc colorier ' + MEP.g6.NOMBRES[q.cases.length] + ' cases.'; },
      saisie: function (q) {
        return MEP.g6.quadrillage('carreaux', { cases: { genre: 'cases' } }, function (g, place) { MEP.g6.dessinerCases(g, place, q.cases, 'quadrillage'); MEP.g6.dessinerAxes(g, place, q.droites); });
      },
      figure: function (q, zone, champ) { MEP.g6.placerQuadrillage(q, zone, champ); },
      aide: function (zone) {
        const h = MEP.html, g6 = MEP.g6, fleche = function (d, c) { return c.map(function (p) { const i = g6.imageCase(p, d); return [[p[0] + .5, p[1] + .5], [i[0] + .5, i[1] + .5]]; }); };
        const v = [[4, 0], [4, 4]], o = [[9, 0], [13, 4]], cv = [[1, 1], [3, 3]], co = [[11, 0], [12, 2]];
        g6.schemaQuadrillage(zone, 13, 4, 'carreaux', 'Des cases et leurs symétriques, avec un axe vertical puis un axe oblique', function (g, place) {
          g6.dessinerCases(g, place, cv.concat(co), 'quadrillage');
          [[v, cv], [o, co]].forEach(function (x) {
            x[1].forEach(function (c) { const i = g6.imageCase(c, x[0]), a = place(i[0], i[1]); MEP.svg('rect', { 'class': 'marque pleine', x: a[0] + 3, y: a[1] + 3, width: 34, height: 34 }, g); });
            g6.dessinerAxes(g, place, [{ d: x[0] }]);
            g6.fleches(g, place, fleche(x[0], x[1]));
          });
        });
        zone.append(h('p', {}, 'Pour chaque case coloriée, cherche sa symétrique : compte les carreaux jusqu’à l’axe, perpendiculairement à cet axe, puis compte-en autant de l’autre côté.'),
          h('p', {}, 'Si l’axe est oblique, on compte en diagonale.'),
          h('p', {}, 'Regarde bien le nom de la droite demandée : il peut y en avoir plusieurs sur le dessin.'));
      }
    };
    return Object.assign(exo, exo);
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
