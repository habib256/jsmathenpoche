/*
 * 5G6s1ex2.js — « Conversions : volumes et capacités »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Mêmes questions que 6G7s3ex5, mais « 1000 » écrit sans espace est accepté comme « 1 000 » : c'est la différence entre les deux programmes d'origine.
  const grouper = function (texte) { const t = texte.trim(); return /\s/.test(t.split(',')[0]) ? t : t.replace(/^\d+/, function (e) { return e.replace(/\B(?=(\d{3})+$)/g, ' '); }); };

  const exo = {
    id: '5G6s1ex2',
    titre: 'Conversions : volumes et capacités',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) { return MEP.volumes.tirerCapacite(numero, alea); },
    verifier: function (q, reponse) { return MEP.decimaux.conversion.verifier(q, grouper(reponse)); },
    solution: function (q) { return MEP.decimaux.conversion.solution(q); },
    autresJustes: function (q) { const s = exo.solution(q), t = s.replace(/\s/g, ''); return t === s ? [] : [t]; },
    exemples: function (q) { return MEP.volumes.exemples(q); },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 24 },
    outils: ['conversion-volumes'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    explication: function (q) { return MEP.volumes.explicationCapacite(q); },
    aide: function (zone) { MEP.volumes.aideCapacite(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
