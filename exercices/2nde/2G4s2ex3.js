/*
 * 2G4s2ex3.js — « Lire les coordonnées (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
    return C.exercice({
      id: '2G4s2ex3',
      titre: 'Lire les coordonnées (bis)',
      questions: 10,
      essais: 2,
      preparer: function (alea) { // 24 points assez écartés pour que leurs noms se lisent ; dix départs et dix arrivées, tous différents
        const P = [];
        while (P.length < 24) { const p = [alea.entier(-12, 13), alea.entier(-11, 11)]; if (P.every(function (r) { return Math.abs(r[0] - p[0]) > 2 || Math.abs(r[1] - p[1]) > 1; })) P.push(p); }
        const rangs = P.map(function (p, i) { return i; });
        let g, h;
        do { g = alea.parmi(10, rangs); h = alea.parmi(10, rangs); } while (g.some(function (v, i) { return v === h[i]; }));
        return { noms: alea.melange('ABCDEFGHIJKLMNPQRSTUVWXYZ'.split('')).slice(0, 24), P: P, g: g, h: h };
      },
      tirer: function (numero, alea, partie) { const s = partie.serie; return { noms: s.noms, P: s.P, i: s.g[numero - 1], j: s.h[numero - 1] }; },
      page: function (q) {
        const a = q.P[q.i], b = q.P[q.j], n = q.noms[q.i] + q.noms[q.j], points = {};
        q.P.forEach(function (p, i) { points[q.noms[i]] = p; });
        const D = function (l) { return C.dessin(C.repere([-15, 15], [-13, 13], { objets: l.concat(C.points2(points)) })); };
        return { texte: ['Donne les coordonnées de ce vecteur :', '[[$vec(' + n + ')$({x} ; {y})]]'], items: [C.nombres({ x: b[0] - a[0], y: b[1] - a[1] })], fig: D([]), apres: D([['vecteur', a[0], a[1], b[0], b[1], '']]),
          exp: ['On lit ' + C.pt(n[0], a[0], a[1]) + ' et ' + C.pt(n[1], b[0], b[1]) + '.'].concat(C.calculVecteur(n, a, b)) };
      },
      aide: function (zone) {
        const d = MEP.html('div', { style: 'max-width:440px;margin:0 auto' });
        zone.append(d);
        MEP.dessinerRepere(d, C.repere([-6, 6], [-3, 4], { objets: [['segment', 4, 3, -3, 3, '', { style: 'tirets' }], ['segment', -3, 3, -3, -1, '', { style: 'tirets' }], ['vecteur', 4, 3, -3, -1, ''], ['point', 4, 3, 'E'], ['point', -3, -1, 'F']] }));
        C.dire(zone, 'Va de l’origine à l’extrémité du vecteur : positif vers la droite et vers le haut, négatif vers la gauche et vers le bas.', 'Pour aller de E vers F : 7 unités vers la gauche, puis 4 unités vers le bas, donc [[$vec(EF)$(−7 ; −4)]].');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
