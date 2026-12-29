/*
 * 5N4s2ex4.js — « Produits particuliers »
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
    id: '5N4s2ex4',
    titre: 'Produits particuliers',
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !' },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre. Pour le carré ou le cube, utilise les touches ² et ³.', signe: 'Il ne doit plus rester de signe × !', un: 'Multiplier par 1 ne change rien : on n’écrit pas ce facteur 1 !', zero: 'Un produit par 0 est égal à 0 : on ne l’écrit pas dans une somme !', calcule: 'On te demande de ne pas calculer le produit !', non_reduite: 'Tu peux encore simplifier l’écriture !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, l = alea.parmi(2, L.LETTRES), a = alea.entier(2, 12), q = { lettres: l, sans: ['(', ')', '²'] };
      const trois = function (enonce, lignes, valeurs, genre) {
        q.enonce = enonce; q.champs = {};
        q.lignes = lignes.map(function (t, i) { return t + ' = {r' + (i + 1) + '}'; });
        valeurs.forEach(function (v, i) { q.champs['r' + (i + 1)] = genre ? { v: v, genre: genre } : { v: v }; q.champs['r' + (i + 1)].titre = 'Réponse ' + (i + 1); });
      };
      const une = function (depart, v) { q.enonce = 'Donne une écriture simplifiée de cette expression :'; q.lignes = [depart + ' = {reponse}']; q.champs = { reponse: { v: v } }; q.depart = depart; };
      const fois = function (n, k) { return Array.from({ length: k }, function () { return n; }).join('×'); };
      if (numero === 1) {
        const n = alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
        trois('Effectue les produits suivants :', [n[0] + '×1', '1×' + n[1], '1×π'], [String(n[0]), String(n[1]), 'π']);
        q.lettres = ['π'];
      } else if (numero === 2) trois('Donne l’écriture simplifiée de ces produits :', ['1×' + l[0], l[1] + '×1'], [l[0], l[1]]);
      else if (numero === 3) une(a + '×' + l[0] + '+1×' + l[1], a + l[0] + '+' + l[1]);
      else if (numero === 4) une('1×' + l[0] + '−' + a + '×' + l[1], l[0] + '−' + a + l[1]);
      else if (numero === 5) une('0×' + l[0] + '+' + a + '×' + l[1], a + l[1]);
      else if (numero === 6) une(a + '×' + l[0] + '−0×' + l[1], a + l[0]);
      else if (numero < 9) {
        const n = alea.parmi(2, [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]), k = numero === 7 ? 2 : 3, s = k === 2 ? '²' : '³';
        trois('Écris, sans les calculer, chacun de ces produits en utilisant la notation « ' + (k === 2 ? 'carré' : 'cube') + ' » (touche ' + s + ').', n.map(function (v) { return fois(v, k); }), n.map(function (v) { return v + s; }), 'puissance');
        q.convention = 'Exemple : ' + (k === 2 ? '3 × 3 se note 3².' : '2 × 2 × 2 se note 2³.'); q.lettres = []; q.sans = ['(', ')'];
      } else if (numero === 9) { trois('Écris ces produits en utilisant les notations « carré » ou « cube » (touches ² et ³).', ['r×r', 'c×c×c'], ['r²', 'c³']); q.lettres = ['r', 'c']; } else { une('a×a+b×b', 'a²+b²'); q.enonce = 'Donne une écriture simplifiée de cette somme :'; q.lettres = ['a', 'b']; }
      if (numero > 6) { q.avec = ['³']; q.sans = ['(', ')']; }
      q.note = numero === 1 ? 'La lettre π désigne le nombre « pi ».' : q.lettres.length ? L.designe(q.lettres) : '';
      const phrase = numero < 5 ? 'Multiplier un nombre par 1 ne le change pas. On n’écrit donc pas le facteur 1 :' : numero < 7 ? 'Un produit dont un facteur est 0 est égal à 0 : on ne l’écrit pas dans la somme ou la différence :' : numero === 10 ? 'Le produit de deux facteurs égaux se note avec un carré.' : 'Deux facteurs égaux : on écrit un carré. Trois facteurs égaux : on écrit un cube.';
      q.correction = [phrase].concat(q.lignes.map(function (t) { return '$' + t.replace(/\{(\w+)\}/, function (m, n) { return q.champs[n].v; }); }));
      return q;
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    exemples: function (q) {
      const L = MEP.litteral5N4, n = Object.keys(q.champs)[0], v = q.champs[n].v, avec = function (t) { const c = {}; c[n] = t; return L.avec(q, c); };
      const l = [[avec('45'), 'faux'], [avec(v + '×1'), 'signe'], [avec(v + '×'), 'ecriture']];
      if (n !== 'reponse') l.push([avec(''), 'incomplet']);
      if (q.champs[n].genre) { const b = parseInt(v, 10), k = v.slice(-1) === '²' ? 2 : 3; l.push([avec(String(Math.pow(b, k))), 'calcule'], [avec(b + (k === 2 ? '³' : '²')), 'faux'], [avec(String(b * k)), 'faux']); }
      if (/^[a-z]/.test(v)) l.push([avec('1' + v), 'un']);
      if (/^\d+[a-z]$/.test(v)) l.push([avec(v + '+0'), 'zero'], [avec(v.slice(-1) + v.slice(0, -1)), 'envers']);
      if (v === 'a²+b²') l.push([avec('aa+bb'), 'non_reduite'], [avec('2a+2b'), 'faux'], [avec('a2+b2'), 'envers']);
      return l;
    },
    aide: function (zone) {
      MEP.litteral5N4.aide(zone, ['Multiplier un nombre par 1 ne le change pas : on n’écrit pas le facteur 1.', ['1×t = t'], ['2×t+s×1 = 2t+s'], 'Un produit dont un facteur est 0 est égal à 0.', ['18×t+0×s = 18t'], 'Un produit de deux facteurs égaux se note avec un carré, un produit de trois facteurs égaux avec un cube.', ['20×20 = 20²', '(20 au carré)'], ['t×t×t = t³', '(_t_ au cube)']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
