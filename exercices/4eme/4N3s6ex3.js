/*
 * 4N3s6ex3.js — « Écrire en fonction d’une puissance de 10 »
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
    id: '4N3s6ex3',
    titre: 'Écrire en fonction d’une puissance de 10',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    essais: 2,
    remarques: { vide: function (q) { return q.exposant ? 'Trouve l’exposant manquant !' : 'Trouve le nombre décimal manquant !'; }, ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Questions 1 à 5 : l'exposant ; questions 6 à 10 : le nombre décimal, avec les mêmes tirages.
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, P = MEP.puissances4N3, k = (numero - 1) % 5 + 1, x = E.decimale(k === 5 ? 'b5' : 'a' + k, alea), exposant = numero < 6, r = Math.abs(x.n), cote = x.n > 0, d = E.dix(r), rangs = r + ' rang' + (r > 1 ? 's' : '');
      return { exposant: exposant, corps: [exposant ? 'Trouve l’exposant manquant :' : 'Trouve le nombre décimal manquant :', '$' + x.r + ' = ' + (exposant ? x.f + '×10^({reponse})' : '{reponse}×' + E.dix(x.n)) + '$'], t: { reponse: exposant ? P.n(x.n) : x.f }, plus: exposant ? '−' : ',− ', max: exposant ? 3 : 13,
        expl: [exposant ? 'De ' + x.f + ' à ' + x.r + ', la virgule se déplace de ' + rangs + ' vers la ' + (cote ? 'droite' : 'gauche') + ' : on a ' + (cote ? 'multiplié par $' + d + '$. ' : 'divisé par $' + d + '$, c’est-à-dire multiplié par $' + E.dix(x.n) + '$. ')
          : 'Le nombre cherché est le quotient de ' + x.r + ' par $' + E.dix(x.n) + '$. ' + (cote ? 'On divise par $' + d + '$' : 'Diviser par $' + E.dix(x.n) + '$, c’est multiplier par $' + d + '$') + ' : la virgule se déplace de ' + rangs + ' vers la ' + (cote ? 'gauche.' : 'droite.'), '$' + x.r + ' = ' + E.ecrire(x.f, x.n) + '$'] };
    },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.p('Exposant manquant : cherche de combien de rangs la virgule se déplace, en partant du nombre écrit devant × 10.'), P.liste(['$0,775 = 77 500×10^(−5)$ : de 77 500 à 0,775, la virgule se déplace de 5 rangs vers la gauche ;', '$620 = 0,062×10^(4)$ : de 0,062 à 620, elle se déplace de 4 rangs vers la droite.']),
        P.p('Nombre décimal manquant : c’est le résultat d’une division. Déplace la virgule dans l’autre sens.'), P.liste(['$85,3 = …×10^(3)$ : on calcule 85,3 ÷ 1 000 = 0,0853 ;', '$9,4 = …×10^(−5)$ : diviser par $10^(−5)$, c’est multiplier par $10^(5)$ ; on trouve 940 000.']));
    }
  };

  // Une ou deux cases : voir MEP.puissances4N3.genres.cases.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.puissances4N3.genres.cases; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
