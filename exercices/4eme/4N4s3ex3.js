/*
 * 4N4s3ex3.js — « Distributivité simple (niveau 2) »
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
    id: '4N4s3ex3',
    titre: 'Distributivité simple (niveau 2)',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, numero === 4 || numero === 8 || numero === 10 ? 2 : 1), x = l[0], y = l[1];
      const t = M.tirer(alea, 'abcd'), a = t.a, b = t.b, c = t.c, d = t.d;
      const D = {
        1: [[a, ''], [[1, x], [b, '']]], 2: [[b, ''], [[a, x], [1, '']]], 3: [[-a, ''], [[c, x], [-b, '']]], 4: [[-a, ''], [[b, x], [-c, y], [d, '']]], 5: [[-a, ''], [[b, x + '²'], [-1, x], [d, '']]],
        6: [[a, x], [[1, x], [b, '']]], 7: [[a, x], [[b, x], [c, '']]], 8: [[a, x], [[b, y], [1, x]]], 9: [[-a, x], [[b, x], [-c, '']]], 10: [[-a, x], [[-b, y], [1, x]]]
      }[numero], k = D[0], T = D[1];
      const depart = numero === 2 ? M.P(T) + '×' + b : M.mono(k) + M.P(T), etape = M.chaine(M.produits([k], T)), res = M.S(M.dev([k], T)), nom = MEP.litteral.nom(alea, l), libre = numero < 6;
      return { numero: numero, nom: nom, lettres: l, depart: depart, correction: [etape, res], solution: libre ? { l1: etape, res: res } : { res: res }, libres: libre ? ['l1'] : [],
        controles: [{ n: 'res', forme: 'reduite', attendue: res }], lignes: [[nom, depart]].concat(libre ? [['', '{l1}', 'facultatif']] : [], [['', '{res}']]), phrase: libre ? 'Le calcul intermédiaire n’est pas évalué : la première ligne peut rester vide.' : '' };
    },
    remarques: {
      vide: 'Il faut compléter la dernière zone de saisie !',
      ecriture: 'Ton expression est mal écrite !',
      signes: 'Deux signes se suivent : relis ton expression !',
      plus: 'Écris ta réponse plus simplement : le signe + du début est inutile !',
      parenthese: 'Il manque une parenthèse !'
    },
    messages: {
      faux: function (q, r) { return MEP.lignesLitterales.faux(q, r); },
      non_reduite: 'Faux ! Tu peux encore réduire le résultat final !',
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); }
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On multiplie chaque terme de la parenthèse par le facteur, en faisant attention aux signes :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Développe ' + q.nom + ' en donnant un résultat simplifié :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { l1: 'Calcul intermédiaire, facultatif', res: 'Résultat simplifié' }); },
    exemples: function (q) { return MEP.lignesLitterales.exemples(q); },
    autresJustes: function (q) { return q.libres.length ? [{ l1: '', res: q.solution.res }] : []; },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('On multiplie chaque terme de la parenthèse par le facteur. Le produit de deux nombres de même signe est positif, le produit de deux nombres de signes contraires est négatif. Exemples :'),
        MEP.lignesFormules([['A', '−12(2k−5)'], ['', '−12×2k−12×(−5)', 'on développe'], ['', '−24k+60', 'on simplifie']]),
        M.p('Quand le facteur contient une lettre, k×k s’écrit k² :'),
        MEP.lignesFormules([['B', '11k(k+3)'], ['', '11k×k+11k×3'], ['', '11k²+33k']]),
        MEP.lignesFormules([['C', '−10k(4k−3n)'], ['', '−10k×4k−10k×(−3n)'], ['', '−40k²+30kn']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
