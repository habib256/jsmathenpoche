/*
 * 3N2s3ex1.js — « Identités et calculs astucieux »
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
    id: '3N2s3ex1',
    titre: 'Identités et calculs astucieux',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(['incomplet', 'astuce']); },
    messages: {
      dernier: 'Le résultat final est demandé à la dernière ligne !', astucieux: 'Il faut réécrire astucieusement le calcul demandé !', sans_calcul: 'Aucun calcul n’est demandé à cette étape !', developper: 'Écris correctement le développement, sans calculer !',
      chaque_terme: 'Il faut calculer chaque terme de l’expression développée !', mal_calcule: 'Un terme de l’expression développée est mal calculé !', resultat: 'Le résultat final est faux !', calculer: 'Il faut donner le résultat du calcul à la dernière ligne !'
    },

    tirer: function (numero, alea) {
      const e = function (a, b) { return alea.entier(a, b); }, nom = 'ABCDE'[numero - 1], s = numero === 1 || numero === 4 ? '+' : '−', conj = numero === 3;
      let A = 100, B = numero === 3 ? e(2, 5) : e(1, 4);
      if (numero === 4) { do { A = 100 * e(2, 4); B = e(1, 4); } while (2 * A * B >= 1000); }
      if (numero === 5) { const t = alea.un([[40, 5], [50, 2], [500, 2], [200, 5], [400, 4]]); A = t[0]; B = t[1]; }
      const n = conj ? (A + B) + '×' + (A - B) : (s === '+' ? A + B : A - B) + '²', astuce = conj ? '(' + A + '+' + B + ')×(' + A + '−' + B + ')' : '(' + A + s + B + ')²', d = A * B, a2 = A * A, b2 = B * B;
      const termes = conj ? A + '²−' + B + '²' : A + '²' + s + '2×' + A + '×' + B + '+' + B + '²', calculs = conj ? a2 + '−' + b2 : a2 + s + 2 * d + '+' + b2, r = String(conj ? a2 - b2 : s === '+' ? a2 + 2 * d + b2 : a2 - 2 * d + b2), long = numero > 2;
      const forme = conj ? '(a+b)(a−b)=a²−b²' : s === '+' ? '(a+b)²=a²+2ab+b²' : '(a−b)²=a²−2ab+b²', p = A + '×' + B;
      return { nom: nom, lettres: [], A: A, B: B, type: conj ? 'c' : s, phrase: 'Calcule $' + nom + '$ astucieusement, sans poser d’opération.', note: long ? '' : 'On remarque que $' + (s === '+' ? A + B : A - B) + '=' + A + s + B + '$.',
        lignes: [[nom, n]].concat(long ? [['', '{l0}', 'Transforme le calcul.']] : [['', astuce]], [['', '{l1}', 'Développe sans calculer.' + (long ? '' : ' Ligne facultative.')], ['', '{l2}', 'Calcule chaque terme.'], ['', '{r}', 'Donne le résultat.']]),
        champs: Object.assign(long ? { l0: 'Calcul transformé' } : {}, { l1: 'Développement', l2: 'Termes calculés', r: 'Résultat' }), solution: Object.assign(long ? { l0: astuce } : {}, { l1: termes, l2: calculs, r: r }), facultatifs: long ? [] : ['l1'],
        controles: (long ? [{ n: 'l0', genre: 'astuce' }] : []).concat([{ n: 'l1', genre: 'termes' }, { n: 'l2', genre: 'calculs' }, { n: 'r', genre: 'nombre' }]),
        dire: 'On utilise l’identité $' + forme + '$ avec $a=' + A + '$ et $b=' + B + '$ :', correction: [[nom, n], ['', astuce], ['', termes], ['', calculs], ['', r]],
        justes: [conj ? { l1: A + '×' + A + '−' + p + '+' + B + '×' + A + '−' + B + '×' + B, l2: a2 + '−' + d + '+' + d + '−' + b2 } : { l1: A + '×' + A + s + p + s + p + '+' + B + '×' + B, l2: a2 + s + d + s + d + '+' + b2 }]
          .concat(long ? [{ l0: conj ? '(' + A + '−' + B + ')(' + B + '+' + A + ')' : '(' + A + s + B + ')×(' + A + s + B + ')' }] : [{ l1: '' }]),
        essais: [[{ l2: '17' }, 'mal_calcule'], [{ l1: calculs }, 'sans_calcul'], [{ l1: astuce }, 'developper'], [{ l1: r }, 'dernier'], [{ l2: termes }, 'chaque_terme'], [{ l2: r }, 'dernier'], [{ r: '17' }, 'resultat'], [{ r: calculs }, 'calculer']]
          .concat(long ? [[{ l0: n }, 'astucieux'], [{ l0: termes }, 'sans_calcul'], [{ l0: conj ? '(' + (A + 1) + '+' + (B - 1) + ')×(' + A + '−' + B + ')' : '(' + (A - 1) + s + (s === '+' ? B + 1 : B - 1) + ')²' }, 'astuce']] : []) };
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['On écrit le nombre comme une somme ou une différence avec un nombre rond, puis on utilise une identité remarquable :', [[null, '(a+b)² = a²+2ab+b²'], [null, '(a−b)² = a²−2ab+b²'], [null, '(a+b)(a−b) = a²−b²']], 'Exemples :', [['M', '1 003²'], ['', '(1 000+3)²'], ['', '1 000²+2×1 000×3+3²'], ['', '1 000 000+6 000+9'], ['', '1 006 009']], [['N', '31×29'], ['', '(30+1)×(30−1)'], ['', '30²−1²'], ['', '900−1'], ['', '899']]]);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
