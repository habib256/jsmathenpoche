/*
 * 5N3s1ex4.js — « Thermomètre (placement) »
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
    id: '5N3s1ex4',
    titre: 'Thermomètre (placement)',
    essais: 2,
    modules: ['nombres', 'zones', 'exercices/communs/5N3echelle'],
    remarques: { vide: 'Il faut toucher une graduation du thermomètre !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return MEP.echelles5.tirage(alea, 10, 0, 41); },
    tirer: function (numero, alea, partie) {
      const p = MEP.echelles5.partie(numero), rang = partie.serie[numero - 1] - (p ? 28 : 18);
      return { partie: p, rang: rang, v: MEP.echelles5.machine(rang, p) };
    },
    verifier: function (q, r) { return !r.niveau ? 'vide' : r.niveau === q.v ? 'juste' : 'faux'; },
    solution: function (q) { return { niveau: q.v }; },
    explication: function (q) { return MEP.echelles5.expliquerTemperature(q.v, q.rang, q.partie); },
    consigne: function (q) { // comme dans l'original, le signe + n'est écrit que pour les températures entières du début
      return ['Touche la graduation qui correspond à la température ', MEP.html('strong', { style: 'font-size:24px;white-space:nowrap' }, MEP.ecrireNiveau(q.v, !q.partie) + ' °C'), ', puis valide.'];
    },
    saisie: function (q) { return Object.assign({ type: 'zones:echelle' }, MEP.echelles5.thermometre(q.partie)); },
    figure: function (q, zone, champ) { zone.append(champ('niveau')); },
    exemples: function (q) { return [q.rang + 1, q.rang - 1].map(function (r) { return [{ niveau: MEP.echelles5.machine(r, q.partie) }, 'faux']; }); },
    aide: function (zone, etat) { MEP.echelles5.aideTemperature(zone, etat && etat.question && etat.question.v); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
