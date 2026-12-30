/*
 * 5N4s1ex4.js — « Additions à trous »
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
    id: '5N4s1ex4',
    titre: 'Additions à trous',
    essais: 2,
    modules: ['nombres', 'exercices/communs/5N4trous'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 3 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Vérifie la virgule et les espaces.', zeros: 'Supprime les zéros inutiles !' },
    // Entiers, puis dixièmes, puis décimaux quelconques. connu + ? = somme (questions impaires) ou ? + connu = somme.
    tirer: function (numero, alea) {
      let connu, somme;
      if (numero < 7) {
        const max = numero < 4 ? 20 : 99, a = alea.entier(1, max), rang = numero < 4 ? 0 : 1;
        connu = MEP.decimal(a, rang);
        somme = MEP.decimal(a + alea.entier(1, max), rang);
      } else {
        do { connu = MEP.trous5N4.decimal(alea, 999, 1, 3); somme = MEP.trous5N4.decimal(alea, 999, 1, 3); } while (connu.compare(somme) >= 0);
      }
      return { numero: numero, connu: connu.texte(), somme: somme.texte(), avant: numero % 2 === 0 };
    },
    cherche: function (q) { return MEP.nb(q.somme).moins(q.connu); },
    verifier: function (q, reponse) { return MEP.trous5N4.verifier(reponse, exo.cherche(q)); },
    solution: function (q) { return MEP.saisi(exo.cherche(q)); },
    autresJustes: function (q) { return MEP.trous5N4.collee(exo.cherche(q)); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 12, etiquette: 'Nombre manquant' },
    exemples: function (q) { return MEP.trous5N4.exemples(exo.cherche(q), MEP.nb(q.somme).plus(q.connu)); },
    consigne: function (q, champ) {
      return MEP.trous5N4.consigne('Complète l’égalité par le terme manquant de la somme.', q.avant ? null : q.connu, '+', q.avant ? q.connu : null, q.somme, champ);
    },
    explication: function (q) { return 'La réponse est ' + exo.cherche(q).texte() + '. En effet : ' + q.somme + ' − ' + q.connu + ' = ' + exo.cherche(q).texte() + '.'; },
    aide: function (zone) {
      MEP.trous5N4.aide(zone, 'Pour trouver un terme manquant dans une somme, on fait une soustraction.', [
        ['64 + ? = 71', ['On cherche le nombre à ajouter à 64 pour obtenir 71 : c’est l’écart entre 64 et 71.', '71 − 64 = 7. On vérifie : 64 + 7 = 71.']],
        ['? + 104,3 = 126,82', ['On peut changer l’ordre des termes d’une somme : la méthode est la même.', '126,82 − 104,3 = 22,52. On vérifie : 22,52 + 104,3 = 126,82.']]
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
