/*
 * 5N3s3ex7.js — « Coordonnées décimales »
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
    id: '5N3s3ex7',
    titre: 'Coordonnées décimales',
    essais: 2,
    modules: ['nombres', 'repere', 'exercices/communs/5N3repere'],
    remarques: { vide: 'Il faut d’abord placer le point !' },
    messages: { inverse: 'Tu confonds abscisse et ordonnée !', faux: 'Faux !' },
    tirer: function (numero, alea) { return MEP.reperes5.tirer(numero, alea); },
    verifier: function (q, r) { return MEP.reperes5.verifierPlace(q, r, true); },
    fautes: function (q) { return [q.nom]; },
    solution: function (q) { return MEP.reperes5.attendu(q, true); },
    explication: function (q) { return MEP.reperes5.expliquerPlace(q, true); },
    consigne: function (q) { return MEP.reperes5.consignePlace(q, true); },
    saisie: function (q) { return MEP.reperes5.saisiePlace(q, 'dixieme'); },
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone, etat) { MEP.reperes5.aidePlace(zone, 'dixieme', etat); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
