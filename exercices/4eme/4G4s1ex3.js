/*
 * 4G4s1ex3.js — « Reconnaître dans le triangle rectangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;


  const cotes = function (q) { const l = q.l; return [l[0] + l[1], l[1] + l[2], l[0] + l[2]]; };
  const meme = function (q, s) { return cotes(q).filter(function (c) { return MEP.g3.memesLettres(c, s); })[0]; };

  const exo = {
    id: '4G4s1ex3',
    titre: 'Reconnaître dans le triangle rectangle',
    essais: 1,
    get modules() { return ['nombres', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles']; },
    remarques: { vide: 'Touche un côté du triangle !', ecriture: 'Touche un côté du triangle !', double: 'Touche un côté du triangle !' },
    messages: { hyp: 'Faux ! C’est l’hypoténuse, pas le côté adjacent.', droit: 'Faux ! C’est un côté de l’angle droit.', oppose: 'Faux ! Ce côté n’est pas un côté de l’angle étudié.' },
    tirer: function (numero, alea) { return MEP.g44.vocabulaire(numero, alea); },
    verifier: function (q, r) { return !r ? 'vide' : MEP.g44.jugerCote(q, '[' + r + ']'); },
    solution: function (q) { return meme(q, MEP.g44.cherche(q)); },
    autresJustes: function () { return []; },
    exemples: function (q) { const G = MEP.g44; return q.hyp ? [[meme(q, G.adjacent(q)), 'droit']] : [[meme(q, G.hypotenuse(q)), 'hyp'], [meme(q, G.oppose(q)), 'oppose']]; },
    consigne: function (q) { return MEP.g44.demande(q, 'Touche ', ' du triangle ' + MEP.g44.triangle(q) + ', rectangle en ' + q.l[q.droit] + '.'); },
    saisie: [],
    figure: function (q, zone) {
      const t = MEP.g41.toucher(zone, { titre: MEP.g44.titre(q), figure: MEP.g44.figure(q), segments: cotes(q), invite: 'Touche un côté du triangle.' });
      return { lire: t.lire, bloquer: t.bloquer, corriger: function () { t.corriger([exo.solution(q)]); } };
    },
    explication: function (q) { return MEP.g44.expliquer(q); },
    aide: function (zone) { MEP.g44.aideHypotenuse(zone); MEP.g44.aideAdjacent(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
