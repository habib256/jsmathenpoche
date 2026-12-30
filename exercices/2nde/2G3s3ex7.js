/*
 * 2G3s3ex7.js — « Synthèse (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const V = MEP.vecteurs2G3;
    // somme, résultat, étapes, égalités utilisées
    const CAS = [null, ['12+35', '45', '43+35 = 45', '$vec(12) = vec(43)$'], ['12+34', '0', '12+21 = 11 = 0', '$vec(34) = vec(21)$'], ['15+45+23', '13', '15+52+23 = 13', '$vec(45) = vec(52)$'], ['24+35+45', '21', '24+45+51 = 21', '$vec(35) = vec(51)$'],
      ['51+52+53+54', '0', '51+15+52+25 = 0', '$vec(53) = vec(15)$ et $vec(54) = vec(25)$']];
    return V.exercice({
      id: '2G3s3ex7',
      titre: 'Synthèse (niveau 2)',
      questions: 5,
      toujoursExpliquer: true, // l'original montre les flèches aussi après une réponse juste
      tirer: function (numero, alea) { return { l: alea.parmi(5, 'ABCDEFGHIJ'.split('')), P: V.tirerPara(alea), cas: numero, nom: alea.un(V.noms8('1234')) }; },
      page: function (q) { return V.somme(q, V.para(q), 'Complète l’égalité, sachant que ' + q.nom + ' est un parallélogramme de centre 5 :', CAS[q.cas], { tour: '1234', tirets: ['13', '24'] }); },
      remarques: { vide: 'Il faut compléter l’égalité !' },
      aide: function (zone) { V.aideSomme(zone, ['Deux vecteurs opposés ont pour somme le vecteur nul, noté $vec(0)$ (touche 0).']); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
