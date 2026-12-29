/*
 * 5G2s6ex4.js — « Où est le centre ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['6G3figures', '6G3construire', '6G6construire', '5G2figures', '5G2droites']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const G = MEP.g3, T = MEP.t5;
    // Les points marqués sur le cercle aident à construire : seul compte un point marqué ailleurs.
    const marques = function (q, r) { return r.objets.filter(function (o) { return o.type === 'point' && Math.abs(G.distance(o.p, q.o) - q.r) > 8; }); };
    return G.construire({
      id: '5G2s6ex4',
      titre: 'Où est le centre ?',
      modules: ['rapporteur'].concat(G.modules, 'exercices/communs/6G6construire', 'exercices/communs/5G2figures', 'exercices/communs/5G2droites'),
      remarques: { vide: function (q) { return 'Il faut marquer le centre ' + (q.arc ? 'de l’arc' : 'du cercle') + ' avec le crayon, en mode « Point » !'; }, trop: 'Tu as marqué plusieurs points en dehors de la courbe : garde seulement le centre !' },
      messages: { presque: 'Faux ! Tu es tout près : trace avec plus de précision.', faux: 'Faux ! Ton point n’est pas à égale distance des points de la courbe.' },
      tirer: function (numero, alea) {
        const arc = numero > 3;
        const q = T.tirerCercle(alea, function () { const d = alea.entier(0, 359); return arc ? [d, d + alea.entier(65, 75), d + 145] : [d, d + alea.entier(90, 140), d + alea.entier(210, 250)]; }, arc);
        return Object.assign(q, { arc: arc, noms: ['A', 'B', 'C'] });
      },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        const l = marques(q, r);
        if (l.length !== 1) return l.length ? 'trop' : 'vide';
        const d = G.distance(l[0].p, q.o);
        return d <= MEP.geo.TOL.position ? 'juste' : d <= 15 ? 'presque' : 'faux';
      },
      plan: function (q) { return { outils: ['crayon', 'gomme', 'compas'], modes: ['point', 'droite'], objets: [q.arc ? { type: 'arc', centre: q.o, rayon: q.r, depart: q.caps[0] - 8, balayage: 161 } : { type: 'cercle', centre: q.o, rayon: q.r }] }; },
      etapes: function (q) {
        return [{ texte: 'On marque trois points A, B et C sur ' + (q.arc ? 'l’arc' : 'le cercle') + '.', objets: q.pts.map(function (p, i) { return G.point(p, q.noms[i]); }) }].concat(T.etapesCentre(q, 2), T.etapesCentre(q, 0),
          { texte: 'Le centre O est à égale distance de A, de B et de C : c’est le point d’intersection des deux médiatrices.', objets: [G.point(q.o, 'O')] });
      },
      consigne: function (q) { return 'Retrouve le centre ' + (q.arc ? 'de l’arc de cercle' : 'du cercle') + ' et marque-le avec un point.'; },
      explication: function (q) { return 'Le centre ' + (q.arc ? 'de l’arc' : 'du cercle') + ' est sur la médiatrice de tout segment dont les extrémités sont sur la courbe. Deux médiatrices suffisent pour le trouver.'; },
      aide: function (zone) {
        const svg = G.feuille(zone, [0, 0, 420, 215], 'Cercle passant par E, F et G ; les médiatrices de [EF] et de [FG] se coupent au centre', 'schema'), c = [210, 108], P = { E: G.vers(c, 74, 160), F: G.vers(c, 74, 265), G: G.vers(c, 74, 10) };
        MEP.svg('circle', { 'class': 'trait', fill: 'none', cx: c[0], cy: c[1], r: 74 }, svg);
        [212.5, 317.5].forEach(function (d) { MEP.svg('path', { 'class': 'trait', 'stroke-dasharray': '9 5', d: 'M' + G.vers(c, 95, d).join(' ') + 'L' + G.vers(c, -45, d).join(' ') }, svg); });
        G.dessiner(svg, { points: P, segments: ['EF', 'FG'], centre: c });
        G.liseAide(zone, 'Le centre d’un cercle est à égale distance de tous les points du cercle. Un arc est un morceau de cercle : la méthode est la même.', ['Marque trois points E, F et G sur le cercle.', 'Le centre est à égale distance de E et de F : il est sur la médiatrice de [EF]. Trace-la au compas.', 'Trace aussi la médiatrice de [FG], puis marque le point d’intersection.'], G.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G6construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2droites.js
