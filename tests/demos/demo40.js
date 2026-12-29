/*
 * tests/demos/demo40.js — expression réduite exigée : ordre libre, codes précis, pièges reconnus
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
    id: 'demo40',
    titre: 'Réduire une expression',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !' },
    messages: {
      non_reduite: 'C’est égal, mais tu peux encore réduire !', un: 'On n’écrit pas le facteur 1 !', zero: 'On n’écrit pas un terme nul !', signe_fois: 'On n’écrit pas le signe × devant une lettre !',
      produit: 'Tu as calculé un produit au lieu d’une somme !'
    },
    tirer: function (numero, alea) {
      const a = alea.entier(2, 9), b = alea.entier(2, 9), c = alea.entier(1, 3), d = alea.entier(1, 9), l = alea.un(['x', 'a', 'y']);
      return { lettre: l, depart: numero % 2 ? a + l + '+' + b + l : a + l + '²−' + c + l + '+' + b + l + '²+' + d, piege: numero % 2 ? a * b + l + '²' : (a + b) + l + '^(4)−' + c + l + '+' + d };
    },
    verifier: function (q, r) { return MEP.comparerExpressions(r, q.depart, { forme: 'reduite', precis: true, pieges: { produit: q.piege } }).code; },
    solution: function (q) { return MEP.developper(q.depart); },
    explication: function (q) { return ['On regroupe les termes semblables : ', MEP.formule(q.depart + '=' + MEP.developper(q.depart)), '.']; },
    consigne: function (q, champ) { return ['Réduis l’expression ', MEP.formule('A=' + q.depart), '.', MEP.html('p', {}, ['A = ', champ('reponse')])]; },
    saisie: function (q) { return { type: 'expressions', lettres: [q.lettre], avec: ['^'] }; },
    modules: ['expressions'],
    exemples: function (q) {
      const s = MEP.developper(q.depart), l = q.lettre;
      return [[q.depart, 'non_reduite'], ['0' + l + '^(3)+' + s, 'zero'], [s + '+0', 'zero'], [s.replace(l, '×' + l), 'signe_fois'], [s + '+1' + l + '^(3)−' + l + '^(3)', 'non_reduite'], [q.piege, 'produit'], [s + '+', 'ecriture'], ['(' + s, 'parenthese'], [s + '−−2', 'signes'], [l + '3', 'ecriture']]
        .concat(/−1?[a-z]\+/.test(s) ? [[s.replace(/−([a-z])\+/, '−1$1+'), 'un']] : []);
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.formule('5b+3b=(5+3)b=8b'), '.']), MEP.html('p', {}, ['On ne regroupe pas ', MEP.formule('b²'), ' et ', MEP.formule('b'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
