/*
 * tests/demos/demo125.js — toucher l’opération à faire en premier, le calcul se réécrit
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const juger = (q, r) => MEP.verifierPriorites(r, q.calcul);
  const exo = {
    id: 'demo125',
    titre: 'Priorités opératoires',
    questions: 5,
    essais: 2,
    modules: ['demonstration'],
    remarques: { vide: 'Touche le signe d’une opération !', incomplet: 'Le calcul n’est pas terminé !' },
    messages: { faux: (q, r) => 'Ce n’est pas l’opération à faire à la ligne ' + (juger(q, r).etape + 1) + ' !' },
    tirer: (numero, alea) => { const n = alea.parmi(4, [2, 3, 4, 5, 6, 7, 8, 9]); return { calcul: [n[0] + '+' + n[1] + '×(' + n[2] + '−' + n[3] + ')', n[0] + '×' + n[1] + '−' + n[2] + '×' + n[3], n[0] + '−[' + n[1] + '−(' + n[2] + '+' + n[3] + ')]×2'][numero % 3] }; },
    verifier: (q, r) => juger(q, r).code,
    fautes: (q, r) => juger(q, r).fautes,
    solution: q => ({ ordre: MEP.priorites(q.calcul).ordre }),
    explication: () => 'D’abord les parenthèses les plus intérieures, puis les multiplications et les divisions, enfin les additions et les soustractions.',
    consigne: () => 'À chaque ligne, touche l’opération à faire en premier. {ordre}',
    saisie: q => ({ type: 'demonstration:priorites', nom: 'ordre', calcul: q.calcul }),
    exemples: q => [[{ ordre: MEP.priorites(q.calcul).ordre.split(' ')[0] }, 'incomplet']],
    aide: zone => { zone.append(MEP.html('p', {}, 'Dans 20 − 3 × (1 + 4), on calcule d’abord 1 + 4, puis la multiplication, puis la soustraction.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
