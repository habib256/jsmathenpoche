/*
 * 4N4s4ex2.js — « Effectuer le produit puis réduire »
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
    id: '4N4s4ex2',
    titre: 'Effectuer le produit puis réduire',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, numero === 10 ? 2 : 1), x = l[0], y = l[1], x2 = x + '²', un = '', A = Math.abs;
      const bornes = numero === 7 ? { a: [3, 9], b: [3, 9], c: [4, 9], e: [3, 9] } : numero > 7 ? { a: [3, 9], b: [4, 9], c: [3, 9], d: [4, 9] } : {};
      if (numero === 4) ['g', 'h', 'i', 'j'].forEach(function (n) { bornes[n] = [0, 1]; }); // signes
      const signer = function (v) { return numero === 4 ? Object.assign({}, v, { a: v.g ? v.a : -v.a, b: v.h ? v.b : -v.b, c: v.i ? v.c : -v.c, d: v.j ? v.d : -v.d }) : v; };
      const t = signer(M.tirer(alea, numero === 4 ? 'abcdghij' : 'abcdef', function (u) {
        const v = signer(u);
        if (numero === 4) return A(v.a * v.b + v.c * v.d) > 1;
        if (numero === 5) return A(v.a * v.b - v.d * v.e) > 1;
        if (numero === 6) return A(v.c * v.d - v.a * v.b - v.e * v.f) > 1;
        if (numero === 7) return A(v.a * v.c - v.d * v.b) > 1;
        return numero !== 10 || A(v.a * v.d - v.c * v.b) > 1;
      }, bornes)), a = t.a, b = t.b, c = t.c, d = t.d, e = t.e, f = t.f;
      const T = {
        1: [[1, [a, x], [b, un]], [1, [c, un], [d, x]]],
        2: [[1, [a, x], [b, x]], [1, [c, x], [d, x]]],
        3: [[1, [a, x2], [b, un]], [1, [c, un], [d, x2]]],
        4: [[1, [a, x], [b, un]], [1, [c, un], [d, x]]],
        5: [[1, [a, un], [b, x]], [1, [a, un], [c, un]], [-1, [d, un], [e, x]], [-1, [d, un], [-f, un]]],
        6: [[1, [-a, un], [b, x]], [1, [c, un], [d, x]], [-1, [e, un], [f, x]]],
        7: [[1, [a, x], [c, un]], [1, [a, x], [d, x]], [-1, [b, un], [c, un]], [-1, [b, un], [d, x]]],
        8: [[1, [a, x], [a, x]], [1, [a, x], [b, un]], [1, [b, un], [a, x]], [1, [b, un], [b, un]]],
        9: [[1, [a, x], [a, x]], [-1, [a, x], [b, un]], [-1, [b, un], [a, x]], [-1, [b, un], [-b, un]]],
        10: [[1, [a, x], [c, x]], [1, [a, x], [d, y]], [-1, [b, y], [c, x]], [-1, [b, y], [d, y]]]
      }[numero];
      const depart = M.chaine(T), termes = M.S(T.map(function (p) { const m = M.fois(p[1], p[2]); return [p[0] * m[0], m[1]]; })), res = M.reduit(termes), nom = MEP.litteral.nom(alea, l);
      return { numero: numero, nom: nom, lettres: l, depart: depart, correction: [termes, res], solution: { l1: termes, res: res }, controles: [{ n: 'l1', forme: 'termes', attendue: termes, dire: 'première ligne' }, { n: 'res', forme: 'reduite', attendue: res, dire: 'deuxième ligne' }], lignes: [[nom, depart], ['', '{l1}'], ['', '{res}']] };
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
      effectue: function (q, r) { return MEP.lignesLitterales.effectue(q, r); },
      non_reduite: 'Faux ! Il faut réduire à la dernière ligne !',
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); },
      non_developpee: 'Faux ! Il reste des parenthèses à supprimer !',
      simplifier: 'Faux ! Écris chaque terme plus simplement, sans signe × !',
      un: function (q, r) { return MEP.lignesLitterales.terme(q, r, '1'); }
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On effectue chaque produit, puis on regroupe les termes semblables :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Effectue les produits, puis réduis :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { l1: 'Première ligne, sans réduire', res: 'Expression réduite' }); },
    exemples: function (q) { return MEP.lignesLitterales.exemples(q); },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('Première ligne : on effectue chaque produit, sans réduire. Deuxième ligne : on regroupe les termes semblables. Exemples :'),
        MEP.lignesFormules([['A', '12k×3−2×(−5k)'], ['', '36k+10k', 'on effectue les produits'], ['', '46k', 'on réduit']]),
        MEP.lignesFormules([['B', '10k×2k+10k×(−3)+1×2k−1×3'], ['', '20k²−30k+2k−3'], ['', '20k²−28k−3']]),
        M.p('Un signe − devant un produit change le signe de ce produit : − 2 × (−5k) = + 10k.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
