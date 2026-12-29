/*
 * 5N3s1ex3.js — « Ascenseur (placement) »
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
    id: '5N3s1ex3',
    titre: 'Ascenseur (placement)',
    essais: 2,
    modules: ['nombres', 'zones', 'exercices/communs/5N3echelle'],
    remarques: { vide: 'Il faut toucher un niveau de l’immeuble !' },
    messages: { faux: function (q, r) { return 'Faux ! Tu as désigné le niveau ' + MEP.ecrireNiveau(r.niveau, true) + ' !'; } },
    preparer: function (alea) { return MEP.echelles5.tirage(alea, 10, -16, 8); },
    tirer: function (numero, alea, partie) { return { v: String(partie.serie[numero - 1]), plus: numero < 6 }; }, // ensuite, les nombres positifs sont écrits sans signe
    verifier: function (q, r) { return !r.niveau ? 'vide' : r.niveau === q.v ? 'juste' : 'faux'; },
    solution: function (q) { return { niveau: q.v }; },
    explication: function (q) { return MEP.echelles5.expliquerEtage(q.v); },
    consigne: function (q) { return ['Touche le niveau qui correspond au nombre ', MEP.html('strong', { style: 'font-size:24px;white-space:nowrap' }, MEP.ecrireNiveau(q.v, q.plus)), ', puis valide.']; },
    saisie: { type: 'zones:echelle', habit: 'etages', min: -16, max: 9 },
    figure: function (q, zone, champ) { zone.append(champ('niveau')); },
    exemples: function (q) { return [[{ niveau: String(Number(q.v) + 1) }, 'faux']].concat(q.v !== '0' && Number(q.v) >= -9 ? [[{ niveau: String(-Number(q.v)) }, 'faux']] : []); },
    aide: function (zone, etat) { MEP.echelles5.aideEtages(zone, etat && etat.question && etat.question.v); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
