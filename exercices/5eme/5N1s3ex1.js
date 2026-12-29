/*
 * 5N1s3ex1.js — « Développer »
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
    id: '5N1s3ex1',
    titre: 'Développer',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: {
      vide: function (q) { return MEP.calculs.vide(q); },
      incomplet: 'Réponse incomplète !',
      ecriture: 'Un nombre est mal écrit ! Exemples d’écritures correctes : 1\xa0250 ou 0,75.',
      zeros: 'Supprime les zéros inutiles !'
    },
    messages: { faux: function (q, r) { return MEP.calculs.faux(q, r); } },
    preparer: function (alea) {
      const C = MEP.calculs, R = alea.entier;
      const question = function (forme) { // 0 : k × (a + b) ; 1 : k × (a − b) ; 2 et 3 : k à droite
        let a, b, k = String(R(20, 99));
        do { a = 10 * R(2, 9) + R(1, 9); b = 10 * R(2, 9) + R(1, 9); } while (a <= b);
        a = String(a); b = String(b);
        const signe = forme % 2 ? '−' : '+', somme = '(' + a + signe + b + ')';
        const produits = function (x, y) { // x + y, chaque produit dans un sens ou dans l'autre
          return [[k, x, k, y], [k, x, y, k], [x, k, k, y], [x, k, y, k]].map(function (l) { return { n1: l[0], n2: l[1], n3: l[2], n4: l[3] }; });
        };
        const justes = produits(a, b).concat(signe === '+' ? produits(b, a) : []);
        const sol = justes.splice(forme < 2 ? 0 : 3, 1)[0], expr = forme < 2 ? k + '×' + somme : somme + '×' + k;
        const vus = [JSON.stringify(sol)], autres = justes.filter(function (r) { const t = JSON.stringify(r); return vus.indexOf(t) < 0 && vus.push(t); });
        return { expr: expr, lignes: ['{n1}×{n2}' + signe + '{n3}×{n4}'], sol: sol, autres: autres, global: true,
          detail: [expr, sol.n1 + '×' + sol.n2 + signe + sol.n3 + '×' + sol.n4], note: 'On distribue le facteur ' + k + ' : il multiplie ' + a + ' et ' + b + '.' };
      };
      return C.serie([0, 1, 2, 3, R(0, 3)].map(question));
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, reponse) { return MEP.calculs.verifier(q, reponse); },
    fautes: function (q, reponse) { return MEP.calculs.marquees(q, reponse); },
    solution: function (q) { return MEP.calculs.solution(q); },
    explication: function (q) { return MEP.calculs.explication(q); },
    consigne: function (q, champ) { return MEP.calculs.consigne('Développe afin de compléter l’égalité.')(q, champ); },
    saisie: function (q) { return MEP.calculs.saisie(q); },
    exemples: function (q) { return MEP.calculs.exemples(q); },
    autresJustes: function (q) { return MEP.calculs.autresJustes(q); },
    aide: function (zone) {
      MEP.calculs.aide([
        'Développer un produit, c’est le transformer en une somme ou en une différence. On multiplie chaque terme de la parenthèse par le facteur k :',
        '• k × (a + b) = k × a + k × b',
        '• k × (a − b) = k × a − k × b',
        ['A', ['19×(100+11)', '19×100+19×11'], '19 multiplie 100, puis 19 multiplie 11.'],
        ['B', ['(67−4,5)×13', '67×13−4,5×13'], 'Le facteur 13 est à droite : la règle est la même.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
