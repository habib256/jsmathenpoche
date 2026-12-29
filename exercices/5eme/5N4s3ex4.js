/*
 * 5N4s3ex4.js — « Développements »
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
    id: '5N4s3ex4',
    titre: 'Développements',
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !', non_reduite: 'C’est égal, mais il faut noter le résultat simplifié !', zero: 'Correct, mais on n’écrit pas un terme égal à 0 !' },
    gratuites: { non_reduite: 2, zero: 2 },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre.', non_reduite: 'Le résultat n’est pas simplifié !', zero: 'On n’écrit pas un terme égal à 0 !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, n = function () { return alea.entier(2, 9); }, ab = alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9]), a = ab[0], b = ab[1], c = n(), d = n(), l = alea.un(L.LETTRES), E = L.nom(alea);
      // Termes de la parenthèse : [coefficient, lettre].
      const t = [[[b, ''], [1, l]], [[b, ''], [1, l]], [[1, l], [b, '']], [[b, ''], [-1, l]], [[b, ''], [c, l]], [[c, l], [b, '']], [[b, ''], [-c, l]], [[c, l], [-b, '']], [[c, 'x'], [-b, 'y']], [[c, 'x'], [b, 'y'], [-d, '']]][numero - 1];
      const dans = '(' + L.somme(t) + ')', v = L.somme(t.map(function (m) { return [a * m[0], m[1]]; })), lettres = numero > 8 ? ['x', 'y'] : [l], depart = numero === 2 ? dans + '×' + a : a + dans;
      return {
        enonce: 'Développe ' + E + '. Effectue les produits mentalement et note directement le résultat simplifié.', lignes: [E + ' = ' + depart, E + ' = {reponse}'], lettres: lettres, sans: ['×', '(', ')', '²'], champs: { reponse: { v: v } },
        note: L.designe(lettres), a: a, b: b, oubli: L.somme(t.map(function (m, i) { return [i ? m[0] : a * m[0], m[1]]; })),
        correction: ['On multiplie mentalement chaque terme de la parenthèse par ' + a + ' :', '$' + E + ' = ' + t.map(function (m, i) { return (m[0] < 0 ? '−' : i ? '+' : '') + a + '×' + L.somme([[Math.abs(m[0]), m[1]]]); }).join(''), '$' + E + ' = ' + v]
      };
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    exemples: function (q) { const v = q.champs.reponse.v, l = q.lettres[0]; return [[q.oubli, 'faux'], [v + '+1', 'faux'], [v + '+' + l + '−' + l, 'non_reduite'], [v + '+0', 'zero'], [l + '2', 'envers'], [v + '−', 'ecriture']]; },
    aide: function (zone) {
      const L = MEP.litteral5N4;
      L.aide(zone, ['La multiplication est distributive par rapport à l’addition et à la soustraction. Pour tous nombres _k_, _a_ et _b_ :', ['k(a+b) = k×a+k×b'], ['k(a−b) = k×a−k×b'], 'Exemple :']);
      zone.append(MEP.lignesFormules([['R', '6(2t−7)'], ['', '6×2t−6×7', 'à faire mentalement'], ['', '12t−42']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
