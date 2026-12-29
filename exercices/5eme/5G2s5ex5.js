/*
 * 5G2s5ex5.js — « Cercle circonscrit »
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
    const cercles = function (r) { return r.objets.filter(function (o) { return o.type === 'arc' || o.type === 'cercle'; }); };
    const passe = function (q, o) { return q.pts.every(function (p) { return Math.abs(G.distance(o.centre, p) - o.rayon) <= MEP.geo.TOL.sur; }); };
    const donnee = function (q, i) { const e = T.elements(q, i), m = G.arrondi(G.milieu(e.a, e.b)); return G.droite(m, G.vers(m, 100, G.cap(e.a, e.b) + 90)); };
    return G.construire({
      id: '5G2s5ex5',
      titre: 'Cercle circonscrit',
      modules: ['rapporteur'].concat(G.modules, 'exercices/communs/6G6construire', 'exercices/communs/5G2figures', 'exercices/communs/5G2droites'),
      remarques: { vide: 'Il faut tracer le cercle circonscrit au triangle ! Utilise le compas.' },
      messages: { incomplet: 'Ton cercle est bien placé, mais il doit être complet !', centre: 'Faux ! Ton cercle ne passe par aucun des trois sommets.', un: 'Faux ! Ton cercle ne passe que par un sommet.', deux: 'Faux ! Ton cercle ne passe que par deux sommets.' },
      // Questions 1 et 2 : triangle quelconque ; 3 et 4 : un angle obtus ; 5 : un angle droit.
      tirer: function (numero, alea) {
        const q = T.tirerCercle(alea, function () {
          for (;;) {
            const a = numero < 3 ? alea.entier(35, 82) : numero < 5 ? alea.entier(105, 124) : 90, b = alea.entier(25, 82), c = 180 - a - b;
            if (c < 25 || numero < 3 && c > 82 || Math.abs(b - c) < 6 || Math.abs(a - b) < 6 || Math.abs(a - c) < 6) continue;
            const d = alea.entier(0, 359);
            return [d, d + 2 * c, d + 2 * c + 2 * a];
          }
        });
        return Object.assign(q, { noms: G.lettres(alea, 3, 3), traces: numero === 1 ? [0, 2] : numero === 2 ? [0] : [] });
      },
      verifier: function (q, r) {
        if (!r || !r.gestes || !cercles(r).length) return 'vide';
        const l = cercles(r), bons = l.filter(function (o) { return passe(q, o); });
        if (bons.length) return bons.some(function (o) { return MEP.geo.couverture(l, o.centre, o.rayon) >= 355; }) ? 'juste' : 'incomplet';
        const n = Math.max.apply(null, l.map(function (o) { return q.pts.filter(function (p) { return Math.abs(G.distance(o.centre, p) - o.rayon) <= MEP.geo.TOL.sur; }).length; }));
        return ['centre', 'un', 'deux'][Math.min(n, 2)];
      },
      plan: function (q) {
        const P = {};
        q.noms.forEach(function (n, i) { P[n] = q.pts[i]; });
        return { outils: ['crayon', 'gomme', 'compas'], modes: ['droite'], objets: G.contour(P, q.noms.join('')).concat(G.donnes(P, q.noms, G.centre(q.pts)), q.traces.map(function (i) { return donnee(q, i); })) };
      },
      etapes: function (q) {
        const l = [0, 2].filter(function (i) { return q.traces.indexOf(i) < 0; }).reduce(function (r, i) { return r.concat(T.etapesCentre(q, i)); }, []);
        return l.concat({ texte: 'Les médiatrices se coupent en un point équidistant des trois sommets : c’est le centre. On trace le cercle qui passe par ' + q.noms[0] + '.', instruments: { compas: G.compas(q.o, q.pts[0]) }, objets: [G.cercle(q.o, q.pts[0])] });
      },
      consigne: function (q) { return 'Trace le cercle circonscrit au triangle ' + q.noms.join('') + ['.', ' en t’aidant de la médiatrice déjà tracée.', ' en t’aidant des deux médiatrices déjà tracées.'][q.traces.length]; },
      explication: function () { return 'Le cercle circonscrit passe par les trois sommets. Son centre est le point d’intersection des médiatrices des côtés.'; },
      aide: function (zone) {
        const svg = G.feuille(zone, [0, 0, 420, 215], 'Cercle passant par E, F et G ; les médiatrices de [EF] et de [FG] se coupent au centre', 'schema'), c = [210, 108], P = { E: G.vers(c, 74, 160), F: G.vers(c, 74, 265), G: G.vers(c, 74, 10) };
        MEP.svg('circle', { 'class': 'trait', fill: 'none', cx: c[0], cy: c[1], r: 74 }, svg);
        [212.5, 317.5].forEach(function (d) { MEP.svg('path', { 'class': 'trait', 'stroke-dasharray': '9 5', d: 'M' + G.vers(c, 95, d).join(' ') + 'L' + G.vers(c, -45, d).join(' ') }, svg); });
        G.dessiner(svg, { points: P, segments: ['EF', 'FG'], centre: c });
        G.liseAide(zone, 'Le cercle circonscrit à un triangle est le cercle qui passe par ses trois sommets.', ['Son centre est à égale distance de E et de F : il est sur la médiatrice de [EF]. Il est aussi sur la médiatrice de [FG].', 'Deux médiatrices suffisent : le centre est leur point d’intersection.', 'Pointe le compas sur le centre, écarte-le jusqu’à un sommet et trace le cercle en entier.'], 'Pour tracer une médiatrice : trace quatre arcs de même écartement, de centres les deux extrémités du côté, puis relie leurs croisements.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G6construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2droites.js
