/*
 * 5N3s3ex9.js — « Placer un point (synthèse) »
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
    id: '5N3s3ex9',
    titre: 'Placer un point (synthèse)',
    essais: 2,
    modules: ['nombres', 'repere', 'exercices/communs/5N3repere'],
    remarques: { vide: 'Il faut d’abord placer le point !' },
    messages: { inverse: 'Tu confonds abscisse et ordonnée !', faux: 'Faux !' },
    preparer: function (alea) { // ni deux fois la même abscisse, ni deux fois la même ordonnée
      const suite = function (min, max) { const l = []; for (let n = min; n <= max; n++) l.push(n); return alea.parmi(10, l); };
      return { x: suite(-10, 8), y: suite(-7, 5) };
    },
    tirer: function (numero, alea, partie) { return { nom: MEP.reperes5.NOMS[numero - 1], x: partie.serie.x[numero - 1], y: partie.serie.y[numero - 1] }; },
    verifier: function (q, r) { return MEP.reperes5.verifierPlace(q, r, false); },
    fautes: function (q) { return [q.nom]; },
    solution: function (q) { return MEP.reperes5.attendu(q, false); },
    explication: function (q) { return MEP.reperes5.expliquerPlace(q, false); },
    consigne: function (q) { return MEP.reperes5.consignePlace(q, false); },
    saisie: function (q) { return MEP.reperes5.saisiePlace(q, 'un'); },
    figure: function (q, zone, champ) { zone.append(champ('repere')); },
    aide: function (zone, etat) { MEP.reperes5.aidePlace(zone, 'un', etat); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
