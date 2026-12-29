/*
 * tests/demos/demo41.js — forme factorisée exigée, avec crochets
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
    id: 'demo41',
    titre: 'Factoriser une expression',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !' },
    messages: { non_factorisee: 'C’est égal, mais ce n’est pas factorisé !', non_reduite: 'Il faut réduire chaque facteur !', moins: 'Attention au signe moins qui précède une parenthèse !' },
    tirer: function (numero, alea) {
      const a = alea.entier(1, 9), b = alea.entier(1, 4), c = alea.entier(b + 2, 9), k = alea.entier(3, 6), f = '(x+' + a + ')';
      return { depart: f + '(' + k + 'x+' + c + ')−' + f + '(x+' + b + ')', crochets: f + '[(' + k + 'x+' + c + ')−(x+' + b + ')]', fin: f + '(' + (k - 1) + 'x+' + (c - b) + ')', piege: f + '(' + (k - 1) + 'x+' + (c + b) + ')' };
    },
    verifier: function (q, r) { return MEP.comparerExpressions(r, q.fin, { forme: 'factorisee', pieges: { moins: q.piege } }).code; },
    solution: function (q) { return q.fin; },
    explication: function (q) { return ['Le facteur commun se met devant : ', MEP.formule('A=' + q.crochets), ', donc ', MEP.formule('A=' + q.fin), '.']; },
    consigne: function (q, champ) { return ['Factorise l’expression ', MEP.formule('A=' + q.depart), '.', MEP.html('p', {}, ['A = ', champ('reponse')])]; },
    saisie: { type: 'expressions', lettres: ['x'], avec: ['['], max: 24 },
    exemples: function (q) { return [[MEP.developper(q.depart), 'non_factorisee'], [q.crochets, 'non_reduite'], [q.piege, 'moins'], [q.fin + '2', 'ecriture']]; },
    autresJustes: function (q) { return [q.fin.replace(/^(\(.*\))(\(.*\))$/, '$2$1')]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.formule('(y+2)(5y+1)+(y+2)(y+3)=(y+2)[(5y+1)+(y+3)]=(y+2)(6y+4)'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
