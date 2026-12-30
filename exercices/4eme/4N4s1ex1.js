/*
 * 4N4s1ex1.js — « Produit ou somme ? »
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
    id: '4N4s1ex1',
    titre: 'Produit ou somme ?',
    essais: 1,
    modules: ['choix', 'exercices/communs/4N4litteral'],
    // s : signe de l'expression ; t : l'autre signe.
    tirer: function (numero, alea) {
      const L = MEP.litteral, x = L.lettre(alea), plus = alea.entier(0, 1) === 0, s = plus ? ' + ' : ' - ', t = plus ? ' - ' : ' + ';
      const n = function () { return alea.entier(2, 11); }, b = n(), c = n(), a = numero === 7 || numero === 9 ? n() : n() * alea.signe();
      return { numero: numero, x: x, nom: L.nom(alea, [x]), expression: [
        a + x + s + b,
        a + '(1' + s + x + ')',
        a + x + '²' + s + b + x + t + c,
        a + x + '(' + b + x + s + '1)',
        a + x + ' - (' + b + x + s + '1)',
        '(' + a + x + s + b + ')(' + c + x + t + '1)',
        '-(' + x + s + a + ') + (' + c + ' - ' + x + ')',
        a + '(' + x + s + b + ')' + t + '(' + c + ' - ' + x + ')',
        '(' + x + s + a + ')(' + x + t + a + ')' + s + x + '(' + x + t + a + ')',
        '(' + a + x + s + b + ')²'
      ][numero - 1] };
    },
    remarques: { vide: 'Il faut choisir une réponse !' },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return q.numero % 2 === 1 || q.numero === 8 ? 'somme' : 'produit'; },
    explication: function (q) {
      const pourquoi = {
        1: 'On calcule d’abord le produit. L’addition ou la soustraction se fait en dernier.',
        2: 'On calcule d’abord ce qui est entre parenthèses. La multiplication, qui n’est pas écrite, se fait en dernier.',
        3: 'On calcule d’abord le carré et les produits. Les additions et les soustractions se font en dernier.',
        4: 'On calcule d’abord ce qui est entre parenthèses. Les multiplications, qui ne sont pas écrites, se font en dernier.',
        5: 'On calcule d’abord ce qui est entre parenthèses et le produit. La soustraction devant la parenthèse se fait en dernier.',
        6: 'On calcule d’abord les deux parenthèses. La multiplication, qui n’est pas écrite entre elles, se fait en dernier.',
        7: 'On calcule d’abord les deux parenthèses. L’addition entre les deux se fait en dernier.',
        8: 'On calcule d’abord les parenthèses, puis le produit. L’addition ou la soustraction entre les deux parties se fait en dernier.',
        9: 'On calcule d’abord les parenthèses, puis les deux produits. L’addition ou la soustraction entre les deux produits se fait en dernier.',
        10: 'Un carré est un produit : on multiplie la parenthèse par elle-même. Cette multiplication se fait en dernier.'
      }[q.numero];
      return pourquoi + ' ' + q.nom + ' est ' + (exo.solution(q) === 'somme' ? 'une somme algébrique.' : 'un produit.');
    },
    consigne: function (q) {
      const L = MEP.litteral;
      return [L.p([L.E(q.x), ' désigne un nombre quelconque.']), L.p('L’expression ' + q.nom + ' suivante désigne-t-elle une somme algébrique ou un produit ?'), L.p(MEP.html('strong', {}, L.E(q.nom + ' = ' + q.expression)))];
    },
    saisie: { type: 'choix', choix: [['somme', 'une somme algébrique'], ['produit', 'un produit']] },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('Cherche l’opération que l’on ferait en dernier. Si c’est une addition ou une soustraction, l’expression est une somme algébrique. Si c’est une multiplication, c’est un produit.'),
        L.p('Attention, le signe × n’est pas toujours écrit : il est sous-entendu entre un nombre et une lettre, entre deux lettres, et devant une parenthèse quand aucun signe n’est écrit.'),
        L.liste([
          [E('mk + 9n'), ' veut dire ', E('m × k + 9 × n'), '. L’addition se fait en dernier : c’est une somme algébrique.'],
          [E('(7k + 13)(m - 5)'), ' : on calcule les parenthèses, puis on multiplie. C’est un produit.'],
          [E('4n - (16 - 7n)'), ' : la soustraction placée devant la parenthèse se fait en dernier. C’est une somme algébrique.'],
          [E('(k - 3)²'), ' veut dire ', E('(k - 3) × (k - 3)'), ' : c’est un produit.']
        ]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
