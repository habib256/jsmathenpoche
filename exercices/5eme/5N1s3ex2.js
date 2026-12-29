/*
 * 5N1s3ex2.js — « Factoriser »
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
    id: '5N1s3ex2',
    titre: 'Factoriser',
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
      const nombre = function () { return 10 * R(2, 9) + R(1, 9); };
      return C.serie([1, 2, 3, 4, 5].map(function (n) {
        const signe = n === 5 ? alea.un(['+', '−']) : n % 2 ? '+' : '−';
        let k, a, b, premier = n < 3, second = n < 3; // le facteur commun est écrit en premier dans le produit
        do {
          k = R(20, 99); a = nombre(); b = nombre();
          if (n === 5) { if (signe === '+') a = k; else b = k; }
        } while (a <= b || n < 5 && (k === a || k === b));
        if (n === 5) { premier = R(0, 1) === 1; second = !premier; } // un des deux termes est aussi le facteur commun
        const produit = function (debut, x) { return debut ? k + '×' + x : x + '×' + k; };
        const expr = produit(premier, a) + signe + produit(second, b), s = [k, a, b].map(String);
        return { expr: expr, lignes: ['{n1}×({n2}' + signe + '{n3})'], sol: { n1: s[0], n2: s[1], n3: s[2] }, global: true,
          autres: signe === '+' ? [{ n1: s[0], n2: s[2], n3: s[1] }] : [], detail: [expr, k + '×(' + a + signe + b + ')'], note: 'Le facteur commun est ' + k + '.' };
      }));
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, reponse) { return MEP.calculs.verifier(q, reponse); },
    fautes: function (q, reponse) { return MEP.calculs.marquees(q, reponse); },
    solution: function (q) { return MEP.calculs.solution(q); },
    explication: function (q) { return MEP.calculs.explication(q); },
    consigne: function (q, champ) { return MEP.calculs.consigne('Factorise en écrivant d’abord le nombre commun aux deux produits.')(q, champ); },
    saisie: function (q) { return MEP.calculs.saisie(q); },
    exemples: function (q) { return MEP.calculs.exemples(q); },
    autresJustes: function (q) { return MEP.calculs.autresJustes(q); },
    aide: function (zone) {
      MEP.calculs.aide([
        'Factoriser, c’est transformer une somme ou une différence en un produit. On cherche le facteur commun k, et on l’écrit devant la parenthèse :',
        '• k × a + k × b = k × (a + b)',
        '• k × a − k × b = k × (a − b)',
        ['A', ['11×6,9+6,9×4,7', '6,9×(11+4,7)'], '6,9 est dans les deux produits : c’est le facteur commun. On peut changer l’ordre des termes d’une somme.'],
        ['B', ['13×78−13×65', '13×(78−65)'], 'On garde l’ordre des termes d’une différence.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
