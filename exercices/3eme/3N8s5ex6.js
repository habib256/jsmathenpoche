/*
 * 3N8s5ex6.js — « Image par une fonction affine »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N8s5ex6',
    titre: 'Image par une fonction affine',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['e1', 'e2']); },
    tirer: function (numero, alea) {
      const n = (numero < 3 ? 1 : alea.signe()) * alea.entier(2, 9), affine = numero === 2 || numero > 2 && alea.entier(0, 1) === 1;
      const a = (numero === 2 ? 1 : alea.signe()) * alea.entier(2, numero < 3 ? 9 : 10), b = affine ? alea.signe() * alea.entier(2, numero === 2 ? 9 : 10) : 0;
      return A().image(numero, alea, a, b, n);
    },
    aide: function (zone) {
      A().aide(zone, ['Pour calculer l’image d’un nombre, on remplace $x$ par ce nombre dans l’expression de la fonction, puis on calcule en respectant les priorités.', 'Exemple : $g$ est la fonction affine définie par $g(x) = 11x+4$. L’image du nombre −3 se note $g(−3)$ :', { l: [['g(−3)', '11×(−3)+4'], ['', '−33+4'], ['', '−29']] }, 'L’image de −3 par $g$ est −29. N’oublie pas les parenthèses autour d’un nombre négatif.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
