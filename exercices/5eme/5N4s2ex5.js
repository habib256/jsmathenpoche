/*
 * 5N4s2ex5.js — « Simplifier une écriture littérale »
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
    id: '5N4s2ex5',
    titre: 'Simplifier une écriture littérale',
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !', non_developpee: 'C’est égal, mais donne une écriture sans parenthèses !' },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre. Pour le carré, utilise la touche ².', signe: 'Il ne doit plus rester de signe × !', non_reduite: 'Tu peux encore simplifier l’écriture !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, n = alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), a = n[0], b = n[1], p = a * b, l = alea.parmi(2, L.LETTRES), m = l[0], k = l[1];
      const c = [ // énoncé, étape, réponse
        ['2×π×r', '', '2πr'], ['π×r×r', '', 'πr²'], [m + '×' + a + '×' + k, a + '×' + m + '×' + k, a + m + k], [a + '×' + m + '×' + b + '×' + k, a + '×' + b + '×' + m + '×' + k, p + m + k], [a + '×' + m + '×' + b + '×' + m, a + '×' + b + '×' + m + '×' + m, p + m + '²'],
        [m + '×' + a + '+' + b + '×' + k, a + '×' + m + '+' + b + '×' + k, a + m + '+' + b + k], [m + '×' + a + '−' + b + '×' + k, a + '×' + m + '−' + b + '×' + k, a + m + '−' + b + k], [a + '+' + b + '×' + m, '', a + '+' + b + m], [m + '×' + a + '+' + b, a + '×' + m + '+' + b, a + m + '+' + b], [m + '×' + a + '−' + b, a + '×' + m + '−' + b, a + m + '−' + b]
      ][numero - 1];
      const lettres = numero < 3 ? ['r', 'π'] : numero === 5 || numero > 7 ? [m] : l;
      return {
        enonce: numero === 1 ? 'Donne l’écriture simplifiée de cette formule : longueur d’un cercle de rayon _r_.' : numero === 2 ? 'Donne l’écriture simplifiée de cette formule : aire d’un disque de rayon _r_.' : 'Donne l’écriture simplifiée de cette expression :',
        lignes: [c[0] + ' = {reponse}'], champs: { reponse: { v: c[2] } }, lettres: lettres, depart: c[0], rang: numero,
        note: numero < 3 ? 'La lettre _r_ désigne un nombre quelconque. La lettre π désigne le nombre « pi ».' : L.designe(lettres),
        correction: [numero === 2 ? 'On remplace _r_ × _r_ par _r_² :' : numero === 1 || numero === 8 ? 'On supprime les signes × :' : numero < 6 ? 'On place les nombres avant les lettres, puis on supprime les signes × :' : 'On écrit le nombre avant la lettre dans chaque produit. On ne peut pas aller plus loin :', '$' + c[0] + ' = ' + (c[1] ? c[1] + ' = ' : '') + c[2]]
      };
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    exemples: function (q) {
      const v = q.champs.reponse.v, l = [[q.depart, 'signe'], [v + '+', 'ecriture'], [q.lettres[0], 'faux'], [v + '+1', 'faux']], n = parseInt(v, 10);
      if (q.rang === 5) l.push([n + q.lettres[0] + q.lettres[0], 'non_reduite'], [2 * n + q.lettres[0], 'faux']);
      if (q.rang === 9) l.push([q.lettres[0] + v.replace(q.lettres[0], ''), 'envers'], [n + Number(v.split('+')[1]) + q.lettres[0], 'faux']);
      return l;
    },
    aide: function (zone) {
      MEP.litteral5N4.aide(zone, ['Dans chaque produit, on place les nombres avant les lettres et on multiplie les nombres entre eux. Ensuite, on supprime les signes ×.', ['t×4×s×5 = 4×5×t×s = 20ts'], 'Le produit de deux lettres égales se note avec un carré.', ['3×t×t = 3t²'], 'Dans une somme ou une différence, on garde les signes + et −.', ['t×7+13×s = 7t+13s'], 'On ne peut pas réduire 7_t_ + 13 : 7_t_ est un produit et 13 n’a pas de lettre.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
