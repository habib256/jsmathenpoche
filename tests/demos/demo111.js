/*
 * tests/demos/demo111.js — toucher deux angles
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
    id: 'demo111',
    titre: 'Deux angles à toucher',
    questions: 6,
    essais: 2,
    remarques: { vide: 'Il faut toucher deux angles !', nombre: 'Il faut toucher deux angles, ni plus ni moins !' },
    tirer: function (numero, alea) {
      const pente = alea.entier(-10, 10), s = alea.entier(-60, 60), nature = alea.un(['alternes-internes', 'correspondants', 'opposés par le sommet']);
      const G = [330 - s, 130], H = [330 + s, 290], v = [300, pente * 3];
      return { G: G, H: H, nature: nature, bouts: [[G[0] - v[0], G[1] - v[1] / 2], [G[0] + v[0], G[1] + v[1] / 2], [H[0] - v[0], H[1] + v[1] / 2], [H[0] + v[0], H[1] - v[1] / 2]], haut: [G[0] + (G[0] - H[0]) * .6, G[1] - 96], bas: [H[0] + (H[0] - G[0]) * .6, H[1] + 96] };
    },
    // Angles 1 à 4 autour de G, 5 à 8 autour de H, dans le même ordre : haut gauche, haut droite, bas droite, bas gauche.
    paires: function (q) { return { 'alternes-internes': [['3', '5'], ['4', '6']], correspondants: [['1', '5'], ['2', '6'], ['3', '7'], ['4', '8']], 'opposés par le sommet': [['1', '3'], ['2', '4'], ['5', '7'], ['6', '8']] }[q.nature]; },
    consigne: function (q) { return 'Touche deux angles ' + q.nature + '.'; },
    saisie: { type: 'zones', nombre: 2,
      zones: function (q) {
        const b = q.bouts, tour = function (o, g, d, h, bas, n) { return [[g, h], [h, d], [d, bas], [bas, g]].map(function (c, i) { return { id: String(n + i), forme: ['angle', c[0], o, c[1]], etiquette: 'angle ' + (n + i), rayon: 52 }; }); };
        return tour(q.G, b[0], b[1], q.haut, q.H, 1).concat(tour(q.H, b[2], b[3], q.G, q.bas, 5));
      } },
    figure: function (q, zone, champ) {
      zone.append(champ('zones'));
      const svg = zone.querySelector('svg'), g = MEP.svg('g', {});
      MEP.trait(q.bouts[0], q.bouts[1], g); MEP.trait(q.bouts[2], q.bouts[3], g); MEP.trait(q.haut, q.bas, g);
      svg.insertBefore(g, svg.querySelector('.zone-suivi'));
    },
    verifier: function (q, r) { const c = MEP.comparerZones(r, exo.paires(q)); return c === 'vide' || c === 'juste' ? c : MEP.nombreZones(r) !== 2 ? 'nombre' : 'faux'; },
    solution: function (q) { return { zones: exo.paires(q)[0].join(' ') }; },
    autresJustes: function (q) { return exo.paires(q).slice(1).map(function (p) { return { zones: p.join(' ') }; }); },
    explication: function () { return 'D’autres paires conviennent peut-être : regarde de quel côté de la sécante se trouve chaque angle.'; },
    exemples: function () { return [[{ zones: '1' }, 'nombre'], [{ zones: '1 2' }, 'faux'], [{ zones: '1 2 3' }, 'nombre']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Deux angles alternes-internes sont entre les deux droites, de part et d’autre de la sécante.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
