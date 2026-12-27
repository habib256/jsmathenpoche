/*
 * 6N1s2ex6.js — « Écrire un décimal en lettres »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question, cinq nombres : [le nombre, fausse proposition, fausse proposition].
  // Une fausse proposition : [entier, numérateur, rang] (rang 1 : dizaines ; -1 : dixièmes…) ou un entier seul.
  const LISTES = [
    [['5,4', 54, [5, 4, 1]], ['8,3', 38, [8, 3, 1]], ['3,9', 39, [3, 9, 1]], ['4,8', 48, [4, 8, 1]], ['3,7', 37, [3, 7, 1]]],
    [['2,17', 217, [2, 17, -1]], ['4,85', 485, [4, 85, -1]], ['3,38', 338, [3, 38, -1]], ['5,19', 519, [5, 19, -1]], ['9,99', 999, [9, 99, -1]]],
    [['0,528', 528, [0, 528, -1]], ['0,247', 247, [0, 247, -1]], ['0,172', 172, [0, 172, -1]], ['0,419', 419, [0, 419, -1]], ['0,836', 836, [0, 836, -1]]],
    [['2,054', [2, 54, -2], [2, 54, -1]], ['3,507', [3, 57, -3], [3, 507, -2]], ['4,086', [4, 86, -2], [4, 86, -1]], ['7,034', [7, 34, -1], [7, 34, -2]], ['12,401', [12, 41, -3], [12, 401, -2]]],
    [['7,0045', [7, 45, -3], [7, 45, -2]], ['8,0027', [8, 27, -3], [8, 27, -2]], ['9,0036', [9, 36, -3], [9, 36, -2]], ['19,4003', [19, 43, -4], [19, 4003, -1]], ['25,5005', [25, 55, -4], [25, 5005, -1]]],
    [['5,00046', [5, 46, -3], [5, 46, -4]], ['8,00064', [8, 64, -3], [8, 64, -4]], ['9,00057', [9, 57, -3], [9, 57, -4]], ['11,50009', [11, 59, -5], [11, 5009, -5]], ['13,80006', [13, 86, -5], [13, 8006, -5]]],
    [['5714,314', [5714, 314, -1], [50714, 314, -1]], ['12317,048', [12317, 48, -1], [12307, 48, -3]], ['45094,2', [45094, 2, -2], [4594, 2, -1]], ['72615,45', [72615, 45, -1], [720615, 45, -1]], ['8895,35', [8895, 35, -1], [8885, 35, -1]]],
    [['5004,2', [504, 2, -1], [5004, 2, -2]], ['54000,14', [54000000, 14, -1], [54000, 14, -1]], ['70005,9', [7005, 9, -1], [70005, 9, -2]], ['800307,21', [800037, 21, -2], [800307, 21, -1]], ['5001,5', [50001, 5, -2], [5001, 5, -2]]],
    [['700,007', [700, 7, -2], [7, 7, -2]], ['500,005', [500, 5, -1], [5, 5, -1]], ['3003,003', [3003, 3, -2], [303, 3, -2]], ['4007,007', [4007, 7, -2], [40007, 7, -2]], ['5008,008', [50008, 8, -1], [5008, 8, -1]]],
    [['7000,0007', [7000, 7, -3], [7, 7, -4]], ['50005,70002', [5005, 70002, -5], [50005, 70002, -4]], ['507000,50004', [500700, 50004, -5], [507000, 50004, -4]], ['9000001,817002', [91, 817002, -6], [9000001, 8172, -6]], ['5000,0009', [50000, 9, -3], [5000, 9, -3]]]
  ];

  const exo = {
    id: '6N1s2ex6',
    titre: 'Écrire un décimal en lettres',
    outils: ['tableau-decimaux'],
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero, alea) {
      const l = alea.un(LISTES[numero - 1]), D = MEP.decimaux;
      const textes = [D.enLettres(l[0])].concat(l.slice(1).map(function (p) { return typeof p === 'number' ? MEP.enLettres(p) : D.lettres(p[0], p[1], p[2]); }));
      const ordre = alea.melange([0, 1, 2]);
      return { nombre: l[0], choix: ordre.map(function (n, i) { return ['abc'[i], textes[n]]; }), bonne: 'abc'[ordre.indexOf(0)] };
    },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === q.bonne ? 'juste' : 'faux'; },
    solution: function (q) { return q.bonne; },
    explication: function (q) {
      const d = MEP.decimaux.decouper(q.nombre);
      return MEP.nb(q.nombre).texte() + ' a ' + MEP.decimaux.apresVirgule(-d[2]) + ' après la virgule : le dernier est le chiffre des ' + MEP.decimaux.rang(d[2]) + '. Le nombre se lit « ' + MEP.decimaux.enLettres(q.nombre) + ' ».';
    },
    consigne: function (q) { return 'Le nombre ' + MEP.nb(q.nombre).texte() + ' s’écrit en lettres :'; },
    saisie: { type: 'choix', choix: function (q) { return q.choix; } },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Exemple avec ', h('strong', {}, '20,034'), ' :']),
        MEP.decimaux.tableau([['dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes']], ['2', '0', '0', '3', '4'], 1), h('ol', {}, [
          'Lis la partie entière : vingt unités.',
          'Lis la partie décimale comme un entier : 034, c’est trente-quatre.',
          'Cherche le rang du dernier chiffre : 4 est le chiffre des millièmes.'
        ].map(function (t) { return h('li', {}, t); })), h('p', {}, 'On lit : « vingt unités et trente-quatre millièmes ».'),
        h('p', {}, 'Ne confonds pas les dizaines, avant la virgule, et les dixièmes, après la virgule.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
