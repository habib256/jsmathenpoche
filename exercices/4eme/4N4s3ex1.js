/*
 * 4N4s3ex1.js — « Simplification de produits »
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
    id: '4N4s3ex1',
    titre: 'Simplification de produits',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = numero === 10 ? ['π'] : M.lettres(alea, numero === 9 ? 2 : 1), x = l[0], y = l[1], x2 = x + '²';
      const t = M.tirer(alea, 'abcd'), a = t.a, b = t.b, c = t.c, d = t.d;
      const P = {
        1: [[[a, ''], [b, x]], [[c, x], [d, '']]],
        2: [[[-a, ''], [b, x]], [[c, x], [-d, '']]],
        3: [[[-a, ''], [-b, x]], [[c, x], [d, x]]],
        4: [[[a, ''], [-b, x]], [[-1, x], [-c, x]]],
        5: [[[1, x], [1, x]], [[-1, x], [-1, x]]],
        6: [[[a, ''], [b, x2]], [[-c, x], [-1, x]]],
        7: [[[a, ''], [-b, x2]], [[c, x2], [d, '']]],
        8: [[[-a, x], [-b, x]], [[-c, x], [d, x]]],
        9: [[[-a, x], [-1, y]], [[b, x], [-c, y]]],
        10: [[[a, ''], [b, x]], [[-c, x2], [d, '']]]
      }[numero];
      const suite = 'ABCDEFGHIJKLMNPQRSTUVWXYZ'.split('').filter(function (n) { return l.indexOf(n.toLowerCase()) < 0; }), i = alea.entier(0, suite.length - 2);
      const noms = [suite[i], suite[i + 1]], departs = P.map(function (p) { return M.chaine([[1, p[0], p[1]]]); }), res = P.map(function (p) { return M.mono(M.fois(p[0], p[1])); });
      return { numero: numero, noms: noms, lettres: l, departs: departs, produits: P, solution: { r1: res[0], r2: res[1] },
        controles: [{ n: 'r1', forme: 'reduite', attendue: res[0], dire: 'première réponse' }, { n: 'r2', forme: 'reduite', attendue: res[1], dire: 'deuxième réponse' }],
        lignes: [[noms[0], departs[0]], ['', '{r1}'], [noms[1], departs[1]], ['', '{r2}']] };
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
      non_reduite: 'Faux ! Tu peux encore simplifier l’écriture du produit !',
      un: function (q, r) { return MEP.lignesLitterales.terme(q, r, '1'); },
      zero: function (q, r) { return MEP.lignesLitterales.terme(q, r, '0'); }
    },
    verifier: function (q, r) { return MEP.lignesLitterales.juger(q, r).code; },
    fautes: function (q, r) { return MEP.lignesLitterales.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    explication: function (q) { 
      const M = MEP.lignesLitterales, S = q.solution, signe = function (p) { return p[0][0] * p[1][0] < 0; }, nombre = function (t) { return String(Math.abs(t[0])); };
      return ['On trouve d’abord le signe du produit, puis on multiplie les nombres entre eux et les lettres entre elles :', MEP.lignesFormules(q.produits.reduce(function (l, p, i) {
        const n = [nombre(p[0]), nombre(p[1])].filter(function (v) { return v !== '1'; }), x = p.map(function (t) { return t[1]; }).filter(function (v) { return v; });
        const etape = (signe(p) ? '−' : '') + n.concat(x).join('×');
        return l.concat([[q.noms[i], q.departs[i]]], etape === q.departs[i] ? [] : [['', etape]], [['', S['r' + (i + 1)]]]);
      }, []))];
     },
    consigne: function (q, champ) { 
      const M = MEP.lignesLitterales;
      return [M.p('Simplifie l’écriture des produits ' + q.noms[0] + ' et ' + q.noms[1] + ' :'), q.numero === 10 ? M.p('La lettre π désigne le nombre « pi ».') : M.quelconques(q), MEP.lignesFormules(q.lignes, champ)];
     },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { r1: 'Écriture simplifiée de ' + q.noms[0], r2: 'Écriture simplifiée de ' + q.noms[1] }, { max: 8 }); },
    exemples: function (q) { 
      const l = MEP.lignesLitterales.exemples(q).filter(function (e) { return e[1] !== 'non_reduite'; }), x = q.lettres[0];
      if (q.numero === 5) l.push([{ r1: x + x, r2: q.solution.r2 }, 'non_reduite'], [{ r1: q.solution.r1, r2: '1' + x + '²' }, 'un']);
      return l;
     },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('1. On cherche le signe : un produit de deux facteurs de même signe est positif, un produit de deux facteurs de signes contraires est négatif.'),
        M.p('2. On multiplie les nombres entre eux. 3. On multiplie les lettres entre elles. Exemples :'),
        MEP.lignesFormules([['A', '−12k×11n'], ['', '−(12×11)×(k×n)'], ['', '−132kn']]),
        MEP.lignesFormules([['B', '−10k×(−13k)'], ['', '(10×13)×(k×k)'], ['', '130k²']]),
        M.p('Quand une lettre est seule, elle est multipliée par 1, que l’on n’écrit pas :'),
        MEP.lignesFormules([['C', '−n×12n'], ['', '−12n²']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
