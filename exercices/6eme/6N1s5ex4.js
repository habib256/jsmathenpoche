/*
 * 6N1s5ex4.js — « Positionner un point (bis) »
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
    id: '6N1s5ex4',
    titre: 'Positionner un point (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'droite-graduee', 'exercices/communs/6N1droite'],
    remarques: { vide: function (q) { return 'Il faut placer le point ' + q.nom + ' sur la droite graduée !'; } },
    tirer: function (numero, alea) { return MEP.droites.tirer(numero, alea, true); },
    solution: function (q) { const r = {}; r[q.nom] = String(q.pos + q.decalage); return r; },
    verifier: function (q, reponse) { return !reponse[q.nom] ? 'vide' : reponse[q.nom] === exo.solution(q)[q.nom] ? 'juste' : 'faux'; },
    fautes: function (q) { return [q.nom]; },
    explication: function (q) { return MEP.droites.expliquer(q); },
    consigne: function (q) { return 'Place le point ' + q.nom + ' d’abscisse ' + MEP.droites.abscisse(q).texte() + ' sur la droite graduée.'; },
    saisie: function (q) { return { type: 'droite', droite: MEP.droites.dessin(q, false), points: [q.nom] }; },
    figure: function (q, zone, champ) { zone.append(champ('droite')); },
    aide: function (zone) { MEP.droites.aide(zone, true, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
