/*
 * tests/demos/demo126.js — priorités en plusieurs temps : toucher l’opération, puis écrire son résultat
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
    id: 'demo126',
    titre: 'Calculer étape par étape',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'champs'],
    remarques: { vide: 'Touche une opération et écris son résultat !', incomplet: 'Il faut toucher l’opération et écrire son résultat !', ecriture: 'Ton nombre est mal écrit !' },
    messages: { priorite: 'Ce n’est pas l’opération à faire en premier !', calcul: 'C’est la bonne opération, mais le résultat est faux !' },
    tirer: (numero, alea) => { const n = alea.parmi(4, [2, 3, 4, 5, 6, 7, 8, 9]); return { calcul: numero % 2 ? n[0] + '−' + n[1] + '×' + n[2] : n[0] + '×(' + n[1] + '−' + n[2] + ')+' + n[3] }; },
    consigne: q => ['Calcule ', MEP.formule(q.calcul), ' en touchant à chaque fois l’opération à faire en premier.'],
    temps: q => MEP.tempsPriorites(q.calcul, { resultats: true }),
    aide: zone => { zone.append(MEP.html('p', {}, 'Dans 2 − 3 × 5, on commence par 3 × 5 = 15, puis 2 − 15 = −13.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
