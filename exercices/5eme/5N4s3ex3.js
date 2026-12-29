/*
 * 5N4s3ex3.js — « Développements assistés »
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
    id: '5N4s3ex3',
    titre: 'Développements assistés',
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !' },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre.', non_reduite: 'Le résultat n’est pas simplifié !', zero: 'On n’écrit pas un terme égal à 0 !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, n = function () { return alea.entier(2, 9); }, ab = alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9]), a = ab[0], b = ab[1], c = n(), d = n(), l = alea.un(L.LETTRES), E = L.nom(alea);
      // m, p : les deux termes de la parenthèse [coefficient, lettre] ; s : signe entre les deux.
      const cas = [[[b, ''], '+', [1, l]], [[b, ''], '+', [1, l]], [[1, l], '+', [b, '']], [[b, ''], '−', [1, l]], [[b, ''], '+', [c, l]], [[c, l], '+', [b, '']], [[b, ''], '−', [c, l]], [[c, l], '−', [b, '']], [[c, 'x'], '−', [b, 'y']], [[c, 'x'], '+', [b, 'y']]][numero - 1];
      const m = cas[0], s = cas[1], p = cas[2], k = s === '+' ? 1 : -1, dix = numero === 10;
      const dans = L.somme([m, [k * p[0], p[1]]].concat(dix ? [[-d, '']] : [])), et = function (t) { return a + '×' + L.somme([t]); };
      const developpe = et(m) + s + et(p) + (dix ? '−' + a + '×' + d : ''), v = L.somme([[a * m[0], m[1]], [k * a * p[0], p[1]]].concat(dix ? [[-a * d, '']] : []));
      const depart = numero === 2 ? '(' + dans + ')×' + a : a + (numero < 6 ? '×(' : '(') + dans + ')';
      const f = function (x, i) { return { v: x, genre: 'facteur', titre: 'Facteur ' + i }; };
      const champs = { s1: f(String(a), 1), s2: f(L.somme([m]), 2), s3: f(String(a), 3), s4: f(L.somme([p]), 4) };
      if (dix) { champs.s6 = f(String(a), 5); champs.s7 = f(String(d), 6); }
      champs.s5 = { v: v, titre: 'Résultat simplifié' };
      const lettres = numero > 8 ? ['x', 'y'] : [l];
      return {
        enonce: 'Développe ' + E + ', puis donne un résultat simplifié :', lettres: lettres, sans: ['×', '(', ')', '²'], champs: champs, a: a, depart: depart,
        lignes: [E + ' = ' + depart, E + ' = {s1}×{s2}' + s + '{s3}×{s4}' + (dix ? '−{s6}×{s7}' : ''), E + ' = {s5}'],
        // Une ou deux lettres : la ligne entière est jugée par sa valeur ; avec x et y, produit par produit.
        ensemble: numero < 9 ? [{ noms: ['s1', 's2', 's3', 's4'], calcul: '{s1}×{s2}' + s + '{s3}×{s4}', v: developpe }]
          : [{ noms: ['s1', 's2'], calcul: '{s1}×{s2}', v: et(m) }, { noms: ['s3', 's4'], calcul: '{s3}×{s4}', v: et(p) }].concat(dix ? [{ noms: ['s6', 's7'], calcul: '{s6}×{s7}', v: a + '×' + d }] : []),
        note: (numero < 3 ? 'Le nombre ' + a + ' multiplie chaque terme de la parenthèse : ' + b + ', puis _' + l + '_. ' : '') + L.designe(lettres),
        correction: ['On multiplie chaque terme de la parenthèse par ' + a + ', puis on effectue les produits :', '$' + E + ' = ' + developpe, '$' + E + ' = ' + v]
      };
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    autresJustes: function (q) { const v = q.champs; return [MEP.litteral5N4.avec(q, { s1: v.s2.v, s2: v.s1.v, s3: v.s4.v, s4: v.s3.v })]; },
    exemples: function (q) {
      const L = MEP.litteral5N4, v = q.champs.s5.v, l = q.lettres[0], avec = function (n, t) { const c = {}; c[n] = t; return L.avec(q, c); };
      return [[avec('s1', String(q.a + 1)), 'faux'], [avec('s4', ''), 'incomplet'], [avec('s5', v + '+1'), 'faux'], [avec('s5', v + '+' + l + '−' + l), 'non_reduite'], [avec('s5', l + '2'), 'envers'], [avec('s5', v + '−'), 'ecriture']].concat(/^\d+[a-z]/.test(v) ? [] : [[avec('s5', v + '+0'), 'zero']], [[avec('s5', '3'), 'faux']]);
    },
    aide: function (zone) {
      const L = MEP.litteral5N4;
      L.aide(zone, ['La multiplication est distributive par rapport à l’addition et à la soustraction. Pour tous nombres _k_, _a_ et _b_ :', ['k(a+b) = k×a+k×b'], ['k(a−b) = k×a−k×b'], 'Exemple :']);
      zone.append(MEP.lignesFormules([['R', '6(2t−7)'], ['', '6×2t−6×7', 'on multiplie chaque terme par 6'], ['', '12t−42', 'on effectue les produits']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
