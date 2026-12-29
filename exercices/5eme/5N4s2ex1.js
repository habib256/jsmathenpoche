/*
 * 5N4s2ex1.js — « Simplifier le produit précédant une lettre »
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
    id: '5N4s2ex1',
    titre: 'Simplifier le produit précédant une lettre',
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète ! Il faut compléter toutes les cases.', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !' },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre.', signe: 'Il reste un signe × à supprimer !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, l = alea.un(L.LETTRES), q = { lettres: [l], sans: ['+', '−', '(', ')', '²'], note: L.designe([l]) };
      if (numero < 7) {
        const a = alea.entier(2, 12), v = a + l;
        q.enonce = numero === 3 || numero === 4 ? 'Complète afin d’obtenir l’écriture simplifiée de ce produit :' : 'Donne l’écriture simplifiée de ce produit :';
        if (numero < 3) {
          q.convention = 'On convient, dans une multiplication écrite en ligne, de ne plus noter le signe × quand il est placé devant une lettre désignant un nombre.';
          q.lignes = [a + '×' + l + ' = {reponse}'];
          q.champs = { reponse: { v: v } };
          q.correction = ['On n’écrit pas le signe × devant la lettre :', '$' + a + '×' + l + ' = ' + v];
        } else {
          q.lignes = [l + '×' + a + ' = ' + (numero < 5 ? '{s1}×' + l + ' = {s2}' : '{reponse}')];
          q.champs = numero < 5 ? { s1: { v: String(a), genre: 'nombre', titre: 'Nombre' }, s2: { v: v, titre: 'Écriture simplifiée' } } : { reponse: { v: v } };
          q.correction = ['On écrit le nombre avant la lettre, puis on supprime le signe × :', '$' + l + '×' + a + ' = ' + a + '×' + l + ' = ' + v];
        }
        return q;
      }
      const n = alea.parmi(2, (numero < 9 ? [] : [1]).concat([2, 3, 4, 5, 6, 7, 8, 9, 10, 11])), a = n[0], b = n[1], p = a * b;
      q.enonce = numero < 9 ? 'Complète afin d’obtenir l’écriture simplifiée de ce produit :' : 'Donne l’écriture simplifiée de ce produit :';
      q.lignes = [a + '×' + l + '×' + b + ' = ' + (numero < 9 ? '{s1}×{s2}×' + l + ' = {s3}×' + l + ' = {s4}' : '{reponse}')];
      q.champs = numero < 9 ? { s1: { v: String(a), genre: 'nombre', titre: 'Premier nombre' }, s2: { v: String(b), genre: 'nombre', titre: 'Deuxième nombre' }, s3: { v: String(p), genre: 'nombre', titre: 'Produit des nombres' }, s4: { v: p + l, titre: 'Écriture simplifiée' } } : { reponse: { v: p + l } };
      if (numero < 9) q.echange = [['s1', 's2']];
      q.correction = ['On change l’ordre des facteurs pour multiplier d’abord les nombres :', '$' + a + '×' + l + '×' + b + ' = ' + a + '×' + b + '×' + l + ' = ' + p + '×' + l + ' = ' + p + l];
      return q;
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    autresJustes: function (q) { return q.echange ? [MEP.litteral5N4.avec(q, { s1: q.champs.s2.v, s2: q.champs.s1.v })] : []; },
    exemples: function (q) {
      const L = MEP.litteral5N4, l = q.lettres[0], n = Object.keys(q.champs).pop(), v = q.champs[n].v, k = v.slice(0, -1), avec = function (t) { const c = {}; c[n] = t; return L.avec(q, c); };
      return [[avec(l + k), 'envers'], [avec(k + '×' + l), 'signe'], [avec(k), 'faux'], [avec(l), 'faux'], [avec('×' + l), 'ecriture']].concat(q.champs.s1 ? [[L.avec(q, { s1: '40' }), 'faux'], [L.avec(q, { s1: '' }), 'incomplet']] : []);
    },
    aide: function (zone) {
      MEP.litteral5N4.aide(zone, ['Entre un nombre et une lettre, on n’écrit pas le signe ×.', ['7×t = 7t'], 'On écrit toujours le nombre avant la lettre.', ['r×15 = 15×r = 15r'], 'S’il y a plusieurs nombres, on les multiplie d’abord entre eux.', ['4×t×6 = 4×6×t = 24×t = 24t']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
