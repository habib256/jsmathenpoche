/*
 * 3G4s1ex1.js — « Angles et triangles isocèles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    // Triangle isocèle posé sur un côté égal ou sur sa base, puis agrandi pour tenir dans la feuille. Rang 0 : sommet principal.
    const points = function (q) {
      const u = function (a) { return [Math.cos(a * Math.PI / 180), -Math.sin(a * Math.PI / 180)]; }, a = q.p, t = [90 - a / 2, 0, 180 - a][q.tour];
      const P = [[0, 0], u(t + (q.tour ? 0 : 180)), u(t + (q.tour ? a : 180 + a))], xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
      const x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), l = Math.max.apply(null, xs) - x0, h = Math.max.apply(null, ys) - y0, k = Math.min(520 / l, 300 / h) * (0.75 + q.cote / 1000);
      return P.map(function (p) { return [360 + k * (p[0] - x0 - l / 2), 210 + k * (p[1] - y0 - h / 2)]; });
    };
    return C.exercice({
      id: '3G4s1ex1',
      titre: 'Angles et triangles isocèles',
      tirer: function (numero, alea) {
        const n = alea.lettres(3); // n[0] : sommet principal
        let p; // angle au sommet principal, de 54° à 152° ; 64° est l'exemple de l'aide
        do p = 2 * alea.entier(27, 76); while (p === 64);
        return { n: n, p: p, donne: alea.entier(0, 2), tour: alea.un([0, 1, 2]), cote: alea.entier(120, 209) };
      },
      page: function (q) {
        const n = q.n, base = (180 - q.p) / 2, noms = [n[1] + n[0] + n[2], n[0] + n[1] + n[2], n[0] + n[2] + n[1]], m = [q.p, base, base], a = [0, 1, 2].filter(function (i) { return i !== q.donne; });
        const o = {}, P = points(q);
        n.forEach(function (x, i) { o[x] = ['point', P[i][0], P[i][1]]; });
        Object.assign(o, { t: ['polygone', n[0], n[1], n[2], { style: 'vide' }], k1: ['codage', n[0], n[1], 2], k2: ['codage', n[0], n[2], 2] });
        o.a = ['angle', noms[q.donne][0], noms[q.donne][1], noms[q.donne][2], { mesure: true, droit: false, rayon: 34 }];
        const calcul = q.donne ? 'Les deux angles à la base ont la même mesure, donc ^' + noms[3 - q.donne] + '^ = ' + base + '°. La somme des mesures des angles d’un triangle est 180°, donc ^' + noms[0] + '^ = 180° − 2 × ' + base + '° = ' + q.p + '°.'
          : 'Les deux angles à la base ont la même mesure, et la somme des mesures des angles d’un triangle est 180°. Donc ^' + noms[1] + '^ = ^' + noms[2] + '^ = (180° − ' + q.p + '°) ÷ 2 = ' + base + '°.';
        return {
          fig: { objets: o, mobiles: [], titre: 'Triangle ' + n.join('') + ' isocèle en ' + n[0] },
          texte: [n.join('') + ' est un triangle isocèle en ' + n[0] + '. On donne : ^' + noms[q.donne] + '^ = ' + m[q.donne] + '°. Complète :', '^' + noms[a[0]] + '^ = {x}', '^' + noms[a[1]] + '^ = {y}'],
          att: { x: C.mesure(m[a[0]]), y: C.mesure(m[a[1]]) }, noms: { x: 'Mesure de l’angle ' + noms[a[0]], y: 'Mesure de l’angle ' + noms[a[1]] },
          exp: calcul
        };
      },
      outils: ['calculatrice'],
      aide: function (zone) {
        C.puces(zone, ['Si un triangle est isocèle, alors ses deux angles à la base ont la même mesure.', 'Dans un triangle, la somme des mesures des angles est égale à 180°.']);
        const d = MEP.html('div', {}); zone.append(d);
        MEP.creerFigure(d, { objets: { K: ['point', 360, 60], L: ['point', 190, 330], M: ['point', 530, 330], t: ['polygone', 'K', 'L', 'M', { style: 'vide' }], k1: ['codage', 'K', 'L', 2], k2: ['codage', 'K', 'M', 2] }, mobiles: [], titre: 'Triangle KLM isocèle en K' });
        zone.append(C.p('Exemple 1 : si ^KLM^ = 58°, alors ^KML^ = 58° et ^LKM^ = 180° − (58° + 58°) = 180° − 116° = 64°.'), C.p('Exemple 2 : si ^LKM^ = 50°, alors les deux angles à la base mesurent chacun (180° − 50°) ÷ 2 = 130° ÷ 2 = 65°.'));
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
