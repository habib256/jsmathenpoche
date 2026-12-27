/*
 * 6N2s4ex2.js — « Le juste multiple »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : bornes du nombre dont on cherche un multiple, puis bornes du nombre à ne pas dépasser.
  const TIRAGES = [[2, 5, 10, 20], [3, 7, 10, 30], [5, 10, 20, 40], [7, 12, 20, 50], [10, 20, 30, 60], [10, 20, 30, 60],
  [10, 20, 50, 100], [20, 50, 60, 120], [20, 50, 60, 120], [50, 100, 100, 300]];

  const exo = {
    id: '6N2s4ex2',
    titre: 'Le juste multiple',
    essais: 2,
    modules: ['nombres'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1];
      let m, max;
      do { m = alea.entier(t[0], t[1]); max = alea.entier(t[2], t[3]); } while (max % m === 0);
      return { m: m, max: max };
    },
    juste: function (q) { return q.max - q.max % q.m; },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      petit: 'Ton multiple est trop petit !', grand: 'Ton multiple est trop grand !',
      pasMultiple: function (q) { return 'Ton nombre n’est pas un multiple de ' + q.m + '.'; }
    },
    verifier: function (q, reponse) {
      if (!reponse) return 'vide';
      if (/^0\d/.test(reponse)) return 'zeros';
      const n = Number(reponse), s = exo.juste(q);
      return n === s ? 'juste' : n % q.m ? 'pasMultiple' : n < s ? 'petit' : 'grand';
    },
    solution: function (q) { return String(exo.juste(q)); },
    explication: function (q) {
      const l = [];
      for (let n = 0; n < q.max; n += q.m) l.push(n);
      return 'Multiples de ' + q.m + ' inférieurs à ' + q.max + ' : ' + l.join(' ; ') + '. Le suivant est ' + (exo.juste(q) + q.m) + ', plus grand que ' + q.max + '.';
    },
    consigne: function (q) { return 'Le plus grand multiple de ' + q.m + ' inférieur à ' + q.max + ' est : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 4 },
    exemples: function (q) {
      const s = exo.juste(q);
      return [[String(s - q.m), 'petit'], [String(s + q.m), 'grand'], [String(s + 1), 'pasMultiple'], ['0' + s, 'zeros']];
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Exemple : on cherche ', h('strong', {}, 'le plus grand multiple de 4 inférieur à 35'), '.']),
        h('p', {}, 'On écrit les multiples de 4 dans l’ordre : 0 ; 4 ; 8 ; 12 ; 16 ; 20 ; 24 ; 28 ; 32 ; 36.'),
        h('p', {}, '36 est plus grand que 35 : on s’arrête. Le nombre cherché est 32.'),
        h('p', {}, 'Pour aller plus vite, pars d’un multiple que tu connais : 4 × 5 = 20, 4 × 8 = 32, 4 × 9 = 36.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
