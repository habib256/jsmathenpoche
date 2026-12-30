/*
 * 4N4s4ex6.js — « Synthèse (niveau 1) »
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
    id: '4N4s4ex6',
    titre: 'Synthèse (niveau 1)',
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s2lignes'],
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales;
      const l = M.lettres(alea, 1), x = l[0], un = '', A = Math.abs;
      const t = M.tirer(alea, 'abcdkmnp', function (v) {
        const a = v.a, b = v.b, c = v.c, d = v.d, k = v.k, m = v.m, n = v.n, p = v.p, entre = function (u) { return A(u) > 1 && A(u) < 100; };
        return [
          a * d + b * c + k * m < 100 && b * d + k * p < 100,
          entre(a * d - b * c - k * m) && b * d !== k * p,
          A(a * d - k * m) > 1 && entre(a * c - b * d - k * p - m * n) && b * c + p * n < 100,
          entre(k * p - a * d - b * c) && a * c + k * m < 100,
          A(k * p - a * d) > 1 && entre(b * d + a * c - k * m),
          entre(a * d - b * c - k * m) && b * d !== p * k,
          k * p + a * d + b * c < 100 && A(a * c - k * m) > 1,
          A(a * c - k * m) > 1 && entre(a * d - b * c + k * p - m * n) && n * p !== b * d,
          A(a * c - n * m) > 1 && entre(k * m - a * d - b * c + n * p) && k * p !== b * d,
          A(b * d - k * p) > 1 && entre(b * d - a * c - k * m + p * n)
        ][numero - 1];
      }), a = t.a, b = t.b, c = t.c, d = t.d, k = t.k, m = t.m, n = t.n, p = t.p;
      // Deux produits : [signe placé devant, premier facteur, deuxième facteur].
      const D = {
        1: [[1, [[a, x], [b, un]], [[c, x], [d, un]]], [1, [[k, un]], [[m, x], [p, un]]]],
        2: [[1, [[a, x], [-b, un]], [[c, x], [d, un]]], [-1, [[k, un]], [[m, x], [-p, un]]]],
        3: [[1, [[a, x], [-b, un]], [[c, un], [d, x]]], [1, [[k, x], [n, un]], [[-m, x], [-p, un]]]],
        4: [[1, [[k, x]], [[p, un], [m, x]]], [1, [[a, x], [-b, un]], [[c, x], [-d, un]]]],
        5: [[1, [[a, x], [-b, un]], [[c, un], [-d, x]]], [-1, [[k, x]], [[m, un], [-p, x]]]],
        6: [[1, [[a, x], [-b, un]], [[c, x], [d, un]]], [-1, [[m, x], [-p, un]], [[k, un]]]],
        7: [[1, [[k, x]], [[p, un], [m, x]]], [-1, [[a, x], [-b, un]], [[c, x], [-d, un]]]],
        8: [[1, [[a, x], [-b, un]], [[c, x], [d, un]]], [-1, [[k, x], [n, un]], [[m, x], [-p, un]]]],
        9: [[1, [[a, x], [-b, un]], [[c, x], [-d, un]]], [-1, [[-k, un], [n, x]], [[m, x], [-p, un]]]],
        10: [[-1, [[a, x], [b, un]], [[c, un], [-d, x]]], [1, [[-k, x], [-n, un]], [[m, un], [-p, x]]]]
      }[numero];
      const facteur = function (T) { return T.length > 1 ? M.P(T) : M.S(T); };
      const depart = D.map(function (p, i) { return (p[0] < 0 ? '−' : i ? '+' : '') + facteur(p[1]) + (p[2].length < 2 ? '×' : '') + facteur(p[2]); }).join('');
      const dev = D.map(function (p) { return M.dev(p[1], p[2]); }), T = D.reduce(function (s, p, i) { return s.concat(p[0] < 0 ? M.oppose(dev[i]) : dev[i]); }, []);
      const termes = M.S(T), res = M.reduit(termes), nom = MEP.litteral.nom(alea, l), directe = [1, 2, 5].indexOf(numero) >= 0;
      const signe = D.map(function (p, i) { return p[0] < 0 ? '−' : i ? '+' : ''; });
      const q = { numero: numero, nom: nom, lettres: l, depart: depart, correction: directe ? [termes, res] : [signe[0] + M.P(dev[0]) + signe[1] + M.P(dev[1]), termes, res], solution: { l1: termes, res: res },
        controles: [{ n: 'l1', forme: 'termes', attendue: termes, dire: directe ? 'première ligne' : 'deuxième ligne' }, { n: 'res', forme: 'reduite', attendue: res, dire: 'dernière ligne' }],
        lignes: [[nom, depart], ['', '{l1}'], ['', '{res}']],
        phrase: directe ? 'Première ligne : développe de tête les produits, sans réduire. Deuxième ligne : donne le résultat réduit.' : 'Première ligne : développe les deux produits. Deuxième ligne : supprime les parenthèses, sans réduire. Troisième ligne : donne le résultat final réduit.' };
      if (!directe) {
        const u = M.S(dev[0]), v = M.S(dev[1]);
        q.solution = { d1: u, d2: v, l1: termes, res: res };
        q.controles.unshift({ n: 'd1', forme: 'termes', attendue: u, dire: 'première ligne' }, { n: 'd2', forme: 'termes', attendue: v, dire: 'première ligne' });
        q.lignes.splice(1, 0, ['', signe[0] + '({d1})' + signe[1] + '({d2})']);
      }
      return q;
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
    explication: function (q) { return MEP.lignesLitterales.explication(q, 'On développe chaque produit, on supprime les parenthèses, puis on regroupe les termes semblables :'); },
    consigne: function (q, champ) { return MEP.lignesLitterales.consigne(q, champ, 'Développe, puis réduis :'); },
    saisie: function (q) { return MEP.lignesLitterales.saisie(q, { d1: 'Développement du premier produit', d2: 'Développement du deuxième produit', l1: 'Expression sans parenthèses, sans réduire', res: 'Expression réduite' }); },
    exemples: function (q) { return MEP.lignesLitterales.exemples(q); },
    aide: function (zone) {
      const M = MEP.lignesLitterales;
      zone.append(M.p('On développe chaque produit en gardant des parenthèses, on supprime ces parenthèses, puis on réduit. Exemple :'),
        MEP.lignesFormules([['A', '(10t−1)(t+11)−(2t−3)(t−12)'], ['', '(10t²+110t−t−11)−(2t²−24t−3t+36)', 'on développe'], ['', '10t²+110t−t−11−2t²+24t+3t−36', 'sans parenthèses'], ['', '8t²+136t−47', 'on réduit']]),
        M.p('Quand un signe − précède une parenthèse, on change le signe de tous ses termes. Quand un signe + la précède, les signes ne changent pas.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
