/*
 * 6G0s1ex1.js — « Le crayon »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  if (typeof module !== 'undefined' && !(racine.MEP && racine.MEP.priseEnMain)) {
    ['moteur', 'figures', 'rapporteur', 'instruments'].forEach(function (f) { require('../../' + f + '.js'); });
  }
  const MEP = racine.MEP;

  // Construit après le chargement des instruments.
  const definir = function () {
    const geo = MEP.geo;
    const lettreLibre = function (p, q) { return !q || p[1] <= q[1] ? [0, -18] : [0, 20]; };
    const point = function (alea) { return [alea.entier(60, 600), alea.entier(110, 300)]; };

    const exo = MEP.priseEnMain({
      id: '6G0s1ex1', titre: 'Le crayon', instrument: 'crayon', article: 'le crayon',
      messages: { pointe: 'La mine n’est pas sur le point A !', trait: 'Le trait doit aller exactement de A à B !', rien: 'Il n’y a pas encore de trait !', trop: 'Il y a un trait en trop : efface-le !' },
      poser: function (numero, alea) { return { x: alea.entier(80, 600), y: alea.entier(110, 300) }; },
      quatrieme: {
        tirer: function (alea) { return { A: point(alea) }; },
        consigne: 'Amène la mine du crayon sur le point A.',
        options: function (q) { return { objets: [{ type: 'point', p: q.A, nom: 'A', lettre: [0, 20] }] }; },
        verifier: function (q, r) {
          const c = r.instruments.crayon;
          return !c.visible ? 'cache' : geo.poseJuste(c, { x: q.A[0], y: q.A[1] }) ? 'juste' : 'pointe';
        },
        etapes: function (q) { return [{ texte: 'La mine du crayon touche le point A.', instruments: { crayon: { x: q.A[0], y: q.A[1] } } }]; },
        explication: 'Regarde : c’est la mine, et non le corps du crayon, qui se pose sur le point A.'
      },
      cinquieme: {
        tirer: function (alea) {
          const A = point(alea);
          let B;
          do B = point(alea); while (Math.abs(A[0] - B[0]) < 100 && Math.abs(A[1] - B[1]) < 100);
          return { A: A, B: B };
        },
        consigne: 'Trace le trait joignant les points A et B.',
        options: function (q) {
          return { outils: ['crayon', 'gomme'], modes: ['segment'], objets: [
            { type: 'point', p: q.A, nom: 'A', lettre: lettreLibre(q.A, q.B) }, { type: 'point', p: q.B, nom: 'B', lettre: lettreLibre(q.B, q.A) }] };
        },
        verifier: function (q, r) {
          const traits = r.objets;
          if (!traits.length) return r.instruments.crayon.visible ? 'rien' : 'cache';
          if (!traits.some(function (o) { return geo.estSegment(o, q.A, q.B); })) return 'trait';
          return traits.every(function (o) { return geo.estSegment(o, q.A, q.B); }) ? 'juste' : 'trop';
        },
        etapes: function (q) { return [{ texte: 'Le crayon part du point A et s’arrête au point B.', instruments: { crayon: { x: q.A[0], y: q.A[1] } }, objets: [{ type: 'segment', a: q.A, b: q.B }] }]; },
        explication: 'Le trait part exactement du point A et s’arrête exactement au point B.'
      },
      aide: [
        'Touche le bouton « Crayon » pour le montrer ; touche-le à nouveau pour le ranger. Un cadre épais entoure le bouton de l’outil choisi.',
        'Pour déplacer le crayon, prends-le par son corps et fais-le glisser : ton doigt ne cache pas la mine. S’il est assez proche de la cible, sa position est affinée.',
        'Les flèches le déplacent un tout petit peu à la fois. La loupe agrandit ce qui entoure la mine.',
        'Pour tracer un trait : fais glisser ton doigt d’un point à l’autre, ou touche le premier point puis le second.',
        'Si tu te trompes, utilise « Annuler » ou la gomme.'
      ]
    });

    delete exo.messages.tourne; // le crayon ne se tourne pas : ce message ne peut pas sortir
    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else {
    ['figures', 'rapporteur', 'instruments'].reduce(function (avant, f) {
      return avant.then(function () { return MEP.charger(f + '.js'); });
    }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
  }
})(typeof window !== 'undefined' ? window : global);
