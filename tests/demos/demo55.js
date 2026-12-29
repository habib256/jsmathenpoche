/*
 * tests/demos/demo55.js — listes de nombres : diviseurs, solutions d’une équation
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const montrer = function (t, place, jetons) { return MEP.montrerFormule(t, place, jetons); };
  const exo = {
    id: 'demo55',
    titre: 'Donner plusieurs nombres',
    questions: 6,
    essais: 2,
    modules: ['nombres-reels'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ta liste est mal écrite ! Sépare les nombres par un point-virgule.', zeros: 'Supprime les zéros inutiles !', double: 'Tu as écrit deux fois le même nombre !', ordre: 'Range tes nombres dans l’ordre croissant !', non_simplifie: 'C’est juste, mais simplifie les racines carrées !' },
    messages: { faux: 'Faux !', manque: 'Il manque un nombre !', trop: 'Il y a un nombre en trop !', valeur_exacte: 'Donne les valeurs exactes !' },
    tirer: function (numero, alea) {
      if (numero % 2) { const n = alea.entier(12, 40); return { n: n, liste: Array.from({ length: n }, function (x, i) { return i + 1; }).filter(function (d) { return n % d === 0; }) }; }
      const a = numero === 4 ? -alea.entier(1, 20) : alea.un([8, 12, 18, 20, 27, 28, 45, 50]);
      return { a: a, liste: a < 0 ? [] : ['−√' + a, '√' + a] };
    },
    verifier: function (q, r) { return MEP.comparerListe(r, q.liste, q.n ? { ordre: true } : { forme: 'simplifiee' }); },
    solution: function (q) { return q.liste.map(function (x) { return MEP.reel(x).texte(); }).join(';') || '∅'; },
    explication: function (q) {
      if (q.n) return 'Les diviseurs de ' + q.n + ' sont ' + q.liste.join(' ; ') + '.';
      return q.a < 0 ? 'Un carré n’est jamais négatif : il n’y a pas de solution.' : ['Les solutions sont ', MEP.formule(this.solution(q)), '.'];
    },
    consigne: function (q) { return q.n ? 'Écris les diviseurs de ' + q.n + ' dans l’ordre croissant, séparés par « ; » : {reponse}' : 'Donne toutes les solutions de x² = ' + MEP.saisi(q.a) + ', séparées par « ; », ou touche « aucun » : {reponse}'; },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(';−√∅'); }, max: 30, curseur: true, montrer: montrer },
    exemples: function (q) {
      if (!q.liste.length) return [['2', 'trop'], ['3;', 'trop'], ['3;4;;', 'ecriture']];
      const t = this.solution(q).split(';');
      return [[t.concat('1000').join(';'), 'trop'], [t.slice(1).join(';'), 'manque'], [t.concat(t[0]).join(';'), 'double'], ['∅', 'manque'], [q.n ? t.slice(1).concat('999').join(';') : MEP.saisi(MEP.arrondiReel(q.liste[1], 2)), q.n ? 'faux' : 'valeur_exacte'], [t.slice(1).concat('1000').join(';'), 'faux'], [t.join(';;'), 'ecriture'], q.n ? [t.slice().reverse().join(';'), 'ordre'] : [q.liste.join(';'), 'non_simplifie']];
    },
    autresJustes: function (q) { return q.a > 0 ? [this.solution(q).split(';').reverse().join(';')] : []; },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemples : les diviseurs de 10 sont 1 ; 2 ; 5 ; 10. Les solutions de x² = 75 sont ', MEP.formule('−5√3 ; 5√3'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
