/*
 * 2G3s3ex6.js — « Synthèse (niveau 1) »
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
    // somme, résultat, étapes, flèches de la correction
    const CAS = [null, ['15+25', '14', '15+54 = 14', '$vec(25) = vec(54)$'], ['35+45', '32', '35+52 = 32', '$vec(45) = vec(52)$'], ['52+51', '41', '45+51 = 41', '$vec(52) = vec(45)$'], ['23+51', '25', '23+35 = 25', '$vec(51) = vec(35)$'], ['14+52', '15', '14+45 = 15', '$vec(52) = vec(45)$']];
    return V.exercice({
      id: '2G3s3ex6',
      titre: 'Synthèse (niveau 1)',
      questions: 5,
      toujoursExpliquer: true, // l'original montre les flèches aussi après une réponse juste
      preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]); },
      tirer: function (numero, alea, partie) {
        const q = { l: alea.parmi(5, 'ABCDEFGHIJ'.split('')), P: V.tirerPara(alea), cas: partie.serie[numero - 1], nom: alea.un(V.noms8('1234')) };
        return q;
      },
      page: function (q) { return V.somme(q, V.para(q), 'Complète l’égalité, sachant que ' + q.nom + ' est un parallélogramme de centre 5 :', CAS[q.cas], { tour: '1234', tirets: ['13', '24'] }); },
      remarques: { vide: 'Il faut compléter l’égalité !' },
      aide: function (zone) { V.aideSomme(zone); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
