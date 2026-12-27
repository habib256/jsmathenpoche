/*
 * 6G6s1ex4.js — « Axes sur papier pointé »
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
      id: '6G6s1ex4',
      titre: 'Axes sur papier pointé',
      // Droite, nombre de segments, et côté où se trouvent les extrémités : du même côté, de part et d'autre, ou n'importe où.
      tirer: function (numero, alea) {
        const g6 = MEP.g6, s = [['d1', 1, 'avant'], ['d2', 1, 'avant'], ['d1', 1, 'travers'], ['d2', 1, 'travers'], ['d1', 2], ['d2', 2], ['d3', 1], ['d4', 2], ['d3', 3], ['d4', 3]][numero - 1];
        const d = g6.droite(s[0], (s[0] === 'd1' ? alea.entier(4, 9) : alea.entier(2, 5)) + .5), i = s[0] === 'd1' ? 0 : 1, cle = function (p) { return p.join(';'); };
        const dedans = function (p) { return p[0] >= 0 && p[1] >= 0 && p[0] <= 14 && p[1] <= 8; };
        for (;;) {
          const vus = {}, base = [];
          for (let k = 0; k < s[1]; k++) base.push([]);
          for (let k = 0; k < 2 * s[1]; k++) {
            let p, m;
            do { p = [alea.entier(0, 14), alea.entier(0, 8)]; m = g6.image(p, d); }
            while (!dedans(m) || cle(m) === cle(p) || vus[cle(p)] || s[2] && (p[i] < d[0][i]) !== (s[2] === 'avant' || k === 0));
            vus[cle(p)] = vus[cle(m)] = true;
            base[k >> 1].push(p);
          }
          const traits = base.map(function (b) { return g6.imageSegment(b, d); });
          // Chaque segment est assez long, et aucun ne se confond avec son symétrique ou avec un autre.
          if (base.every(function (b) { return Math.hypot(b[0][0] - b[1][0], b[0][1] - b[1][1]) >= 2; }) && MEP.ecrireSegments(traits).split(' ').length === s[1] && MEP.ecrireSegments(base.concat(traits)).split(' ').length === 2 * s[1])
            return { base: base, traits: traits, axes: [{ nom: s[0], d: d }] };
        }
      },
      consigne: function (q) {
        const n = q.traits.length;
        return ['Trace ', MEP.html('strong', {}, 'exactement ' + (n === 1 ? 'un segment' : MEP.g6.NOMBRES[n] + ' segments')), ' pour que la droite (' + q.axes[0].nom + ') soit un axe de symétrie de la figure finale.'];
      },
      explication: function (q) { return (q.traits.length > 1 ? 'On trace le symétrique de chaque segment' : 'On trace le symétrique du segment') + ' par rapport à (' + q.axes[0].nom + ') : il suffit de placer les symétriques de ses deux extrémités.'; },
      aide: function (zone) {
        const h = MEP.html, g6 = MEP.g6, v = [[3.5, 0], [3.5, 4]], o = [[8, 0], [12, 4]], a = [[1, 1], [2, 3]], b = [[10, 0], [12, 1]];
        g6.schemaQuadrillage(zone, 13, 4, 'points', 'Un segment et son symétrique, avec un axe vertical puis un axe oblique', function (g, place) {
          [[v, a], [o, b]].forEach(function (x) {
            const i = g6.imageSegment(x[1], x[0]), trait = function (s, classe) { MEP.svg('path', { 'class': classe, d: 'M' + place(s[0][0], s[0][1]).join(' ') + 'L' + place(s[1][0], s[1][1]).join(' ') }, g); };
            g6.dessinerAxes(g, place, [{ d: x[0] }]);
            g6.fleches(g, place, [[x[1][0], i[0]], [x[1][1], i[1]]]);
            trait(x[1], 'trait epais'); trait(i, 'marque');
          });
        });
        zone.append(h('p', {}, 'Le symétrique d’un segment est un segment : cherche les symétriques de ses deux extrémités, puis joins-les.'),
          h('p', {}, 'Pour une extrémité, avance de point en point vers l’axe, perpendiculairement à lui, puis continue d’autant de l’autre côté. Si l’axe est oblique, on avance en diagonale.'),
          h('p', {}, 'Un segment peut traverser l’axe : ses extrémités sont alors de part et d’autre, et leurs symétriques aussi.'));
      }
    };
    return Object.assign(exo, MEP.g6.exerciceSegments(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
