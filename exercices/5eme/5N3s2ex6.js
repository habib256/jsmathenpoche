/*
 * 5N3s2ex6.js — « Placer un point défini par son abscisse (graduations décimales) »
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
    id: '5N3s2ex6',
    titre: 'Placer un point défini par son abscisse (graduations décimales)',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'droite-graduee', 'exercices/communs/6N1droite', 'exercices/communs/5N3placer'],
    remarques: { vide: function (q) { return MEP.placer5.vide(q); } },
    tirer: function (numero, alea) { return MEP.placer5.tirer(numero, alea, 'decimaux'); },
    solution: function (q) { return MEP.placer5.solution(q); },
    verifier: function (q, reponse) { return MEP.placer5.verifier(q, reponse, false); },
    fautes: function (q) { return [q.nom]; },
    explication: function (q) { return MEP.placer5.expliquer(q); },
    consigne: function (q) {
      const h = MEP.html, gros = function (t) { return h('strong', { style: 'font-size:24px;white-space:nowrap' }, t); };
      return h('p', {}, ['Place sur la droite graduée le point ', gros(q.nom), ' d’abscisse ', gros(MEP.placer5.abscisse(q).texte()), '.']);
    },
    saisie: function (q) { return { type: 'droite', droite: MEP.droites.dessin(q, false), points: [q.nom] }; },
    figure: function (q, zone, champ) { zone.append(champ('droite')); },
    aide: function (zone) { MEP.placer5.aide(zone, 'decimaux'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
