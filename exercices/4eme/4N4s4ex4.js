/*
 * 4N4s4ex4.js — « Distributivité double »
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
    id: '4N4s4ex4',
    titre: 'Distributivité double',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, 1), x = l[0], un = '', A = Math.abs, trois = [3, 5, 8, 10].indexOf(numero) >= 0;
      const t = M.tirer(alea, 'abcd', function (v) {
        const croix = v.a * v.d + v.b * v.c;
        if (numero === 3 || numero === 8) return croix < 100;
        if (numero === 5) return croix > 10 && croix < 100;
        if (numero === 6) return A(v.a * v.c - v.b) > 1 && v.a * v.c > 9;
        if (numero === 7) return A(v.a - v.b * v.c) > 1 && v.a * v.c > 9;
        if (numero === 9) return v.a + v.b < 10;
        return numero !== 10 || (v.b * v.c > 10 || v.a * v.d > 10 || v.b * v.d > 10) && croix < 100;
      }, trois ? { a: [3, 9], c: [4, 9] } : numero === 2 ? { b: [3, 9] } : {}), a = t.a, b = t.b, c = t.c, d = t.d;
      const D = {
        1: [[[a, un], [b, x]], [[c, x], [1, un]]], 2: [[[a, x], [b, un]], [[1, un], [c, x]]], 3: [[[a, x], [b, un]], [[c, x], [d, un]]], 4: [[[1, un], [a, x]], [[b, x], [1, un]]], 5: [[[a, un], [b, x]], [[c, un], [d, x]]],
        6: [[[a, un], [-b, x]], [[c, x], [1, un]]], 7: [[[a, x], [b, un]], [[1, un], [-c, x]]], 8: [[[a, x], [-b, un]], [[c, x], [-d, un]]], 9: [[[1, un], [-a, x]], [[b, x], [-1, un]]], 10: [[[a, un], [-b, x]], [[c, un], [-d, x]]]
      }[numero], U = D[0], V = D[1], libre = [1, 2, 6, 7].indexOf(numero) >= 0;
      const depart = M.P(U) + M.P(V), etape = M.chaine(M.produits(U, V)), termes = M.S(M.dev(U, V)), res = M.reduit(termes), nom = MEP.litteral.nom(alea, l);
      return { numero: numero, nom: nom, lettres: l, depart: depart, correction: [etape, termes, res], solution: Object.assign(libre ? { l0: etape } : {}, { l1: termes, res: res }), libres: libre ? ['l0'] : [],
        controles: [{ n: 'l1', forme: 'termes', attendue: termes, dire: (libre ? 'deuxième' : 'première') + ' ligne' }, { n: 'res', forme: 'reduite', attendue: res, dire: (libre ? 'troisième' : 'deuxième') + ' ligne' }],
        lignes: [[nom, depart]].concat(libre ? [['', '{l0}', 'facultatif']] : [], [['', '{l1}'], ['', '{res}']]),
        phrase: libre ? 'La première ligne, pour les produits, n’est pas évaluée.' : 'Effectue les produits de tête.' };
    },
    remarques: {
      vide: 'Il faut compléter les zones de saisie !',
      incomplet: 'Il faut compléter toutes les zones de saisie !',
      ecriture: 'Ton expression est mal écrite !',
      signes: 'Deux signes se suivent : relis ton expression !',
      plus: 'Écris ta réponse plus simplement : le signe + du début est inutile !',
      parenthese: 'Il manque une parenthèse !'
    },
    messages: {
      faux: function (q, r) { return MEP.lignesLitterales.faux(q, r); },
      non_developpee: 'Faux ! Il reste des parenthèses à supprimer !',
      effectue: function (q, r) { return MEP.lignesLitterales.effectue(q, r); },
      non_reduite: 'Faux ! Il faut réduire à la dernière ligne !',
      un: function (q, r) { return MEP.lignesLitterales.terme(q, r, '1'); },
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); },
      simplifier: 'Faux ! Écris chaque terme plus simplement, sans signe × !'
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On multiplie chaque terme de la première parenthèse par chaque terme de la deuxième, puis on réduit :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Développe, puis réduis :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { l0: 'Produits, ligne facultative', l1: 'Ligne développée, sans réduire', res: 'Expression réduite' }); },
    exemples: function (q) { return MEP.lignesLitterales.exemples(q); },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('On multiplie chaque terme de la première parenthèse par chaque terme de la deuxième, avec son signe. On réduit ensuite. Exemples :'),
        MEP.lignesFormules([['A', '(10k+3)(k+12)'], ['', '10k×k+10k×12+3×k+3×12', 'les produits'], ['', '10k²+120k+3k+36', 'on développe'], ['', '10k²+123k+36', 'on réduit']]),
        MEP.lignesFormules([['B', '(1−11k)(2k−3)'], ['', '1×2k+1×(−3)−11k×2k−11k×(−3)'], ['', '2k−3−22k²+33k'], ['', '−22k²+35k−3']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
