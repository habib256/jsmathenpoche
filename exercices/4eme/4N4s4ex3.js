/*
 * 4N4s4ex3.js — « Distributivité simple »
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
    id: '4N4s4ex3',
    titre: 'Distributivité simple',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, 1), x = l[0], x2 = x + '²', un = '', A = Math.abs, m = { min: [3, 9], fort: [4, 9] };
      const bornes = { 1: { c: [1, 8] }, 2: { b: m.min, d: m.fort }, 6: { a: m.min }, 7: { a: m.min, b: m.min, c: m.fort, e: m.min }, 8: { a: m.min, b: m.min }, 9: { a: m.min }, 10: { a: m.min, b: m.fort, c: m.min, d: m.fort, e: m.min, f: m.fort } }[numero] || {};
      const t = M.tirer(alea, 'abcdef', function (v) {
        const e = { 1: v.a - v.b, 2: v.a - v.b * v.c, 3: v.b * v.c - v.a, 4: v.b * v.d - v.a, 7: v.a * v.b - v.d * v.f, 8: v.c - v.a, 9: v.a - v.b * v.c, 10: v.a * v.c - v.e * v.f }[numero];
        return numero === 5 ? v.a !== v.b : numero === 6 ? v.a * v.b !== v.c : A(e) > 1 && (numero !== 7 || v.d * v.e !== v.a * v.c);
      }, bornes), a = t.a, b = t.b, c = t.c, d = t.d, e = t.e, f = t.f;
      // Morceaux : un terme seul [terme], ou un facteur et une parenthèse [facteur, termes].
      const D = {
        1: [[[a, x]], [[-b, un], [[1, x], [-c, un]]]],
        2: [[[a, x]], [[-b, un], [[c, x], [-d, un]]]],
        3: [[[-a, x]], [[1, un]], [[b, un], [[c, x], [-1, un]]]],
        4: [[[1, un]], [[-a, x]], [[-b, un], [[c, un], [-d, x]]]],
        5: [[[a, un], [[1, x], [-1, un]]], [[b, un], [[1, x], [1, un]]]],
        6: [[[a, un], [[1, x], [b, un]]], [[-1, un], [[1, x], [c, un]]]],
        7: [[[a, un], [[b, x], [-c, un]]], [[d, un], [[e, un], [-f, x]]]],
        8: [[[-a, un], [[1, x], [-b, un]]], [[c, un], [[1, x], [-1, un]]]],
        9: [[[1, x], [[-1, x], [a, un]]], [[-b, un], [[1, x2], [c, x]]]],
        10: [[[a, x], [[-b, x], [c, un]]], [[-f, un], [[d, x2], [e, x], [-1, un]]]]
      }[numero];
      const joindre = function (s, v) { return s + (s && v[0] !== '−' ? '+' : '') + v; };
      const facteur = function (k) { return k[1] ? M.mono(k) : k[0] === -1 ? '−' : k[0] === 1 ? '' : M.mono(k); };
      const depart = numero === 10 ? M.mono([a, x]) + M.P(D[0][1]) + '−' + M.P(D[1][1]) + '×' + f : D.map(function (p) { return p[1] ? facteur(p[0]) + M.P(p[1]) : M.mono(p[0]); }).reduce(joindre, '');
      const T = D.reduce(function (s, p) { return s.concat(p[1] ? M.dev([p[0]], p[1]) : [p[0]]); }, []);
      const etape = D.map(function (p) { return !p[1] ? M.mono(p[0]) : p[0][0] === -1 && !p[0][1] ? M.S(M.dev([p[0]], p[1])) : M.chaine(M.produits([p[0]], p[1])); }).reduce(joindre, '');
      const termes = M.S(T), res = M.reduit(termes), nom = MEP.litteral.nom(alea, l), libre = numero === 10;
      return { numero: numero, nom: nom, lettres: l, depart: depart, correction: [etape, termes, res], solution: Object.assign(libre ? { l0: etape } : {}, { l1: termes, res: res }), libres: libre ? ['l0'] : [], controles: [{ n: 'l1', forme: 'termes', attendue: termes, dire: (libre ? 'deuxième' : 'première') + ' ligne' }, { n: 'res', forme: 'reduite', attendue: res, dire: (libre ? 'troisième' : 'deuxième') + ' ligne' }],
        lignes: [[nom, depart]].concat(libre ? [['', '{l0}', 'facultatif']] : [], [['', '{l1}'], ['', '{res}']]), phrase: libre ? 'Seules les deux dernières lignes sont évaluées.' : '' };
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
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On développe, puis on regroupe les termes semblables :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Développe, puis réduis :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { l0: 'Première ligne, facultative', l1: 'Ligne développée, sans réduire', res: 'Expression réduite' }); },
    exemples: function (q) { return MEP.lignesLitterales.exemples(q); },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('On supprime d’abord les parenthèses en développant, sans réduire. On regroupe ensuite les termes semblables. Exemples :'),
        MEP.lignesFormules([['A', '20k−3(2k−5)'], ['', '20k−3×2k−3×(−5)', 'de tête'], ['', '20k−6k+15', 'on développe'], ['', '14k+15', 'on réduit']]),
        M.p('Le signe − devant le facteur change le signe de chaque produit. Devant une parenthèse seule, il change le signe de chaque terme :'),
        MEP.lignesFormules([['B', '11(k+2)−(k−4)'], ['', '11k+22−k+4'], ['', '10k+26']]),
        MEP.lignesFormules([['C', 'k(12−k)−2(k²+3k)'], ['', '12k−k²−2k²−6k'], ['', '−3k²+6k']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
