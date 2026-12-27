/*
 * 6N1s2ex7.js — « Conversion de longueurs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const UNITES = { km: 3, hm: 2, dam: 1, m: 0, dm: -1, cm: -2, mm: -3 };

  const exo = {
    id: '6N1s2ex7',
    titre: 'Conversion de longueurs',
    outils: ['conversion-longueurs'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) {
      const e = alea.entier, impair = function () { return 25 * alea.un([5, 7, 9, 11, 13, 15]); }; // 125, 175… 375
      const cinq = function () { return e(1, 9) * 10 + 5; }; // 15, 25… 95
      const fin3 = ['mm', 'cm', 'dm'], n = e(0, 2), d = e(0, 1);
      const t = [ // [entier, puissance de dix, unité de départ, unité d'arrivée]
        function () { return [e(2, 9), 0, 'm', 'dm']; },
        function () { return [e(2, 9), 0, 'm', 'cm']; },
        function () { return [e(2, 9), e(-2, -1), 'm', 'mm']; },
        function () { return [e(11, 99), e(0, 1), 'm', 'dam']; },
        function () { return [cinq(), e(1, 2), 'm', 'km']; },
        function () { return [cinq(), e(-2, -1), 'km', 'm']; },
        function () { return [25 * alea.un([5, 6, 7, 9, 10, 11, 13, 14, 15]), e(0, 1), 'cm', 'm']; },
        function () { return [cinq(), e(-2, -1), 'hm', 'm']; },
        function () { return [impair(), e(1, 2), fin3[n], ['m', 'dam', 'hm'][n]]; },
        function () { return [impair(), e(1, 2), ['dm', 'm'][d], ['dam', 'hm'][d]]; }
      ][numero - 1]();
      return { nombre: MEP.decimaux.decaler(t[0], t[1]).texte(0, false), de: [t[2], UNITES[t[2]]], vers: [t[3], UNITES[t[3]]] };
    },
    verifier: function (q, reponse) { return MEP.decimaux.conversion.verifier(q, reponse); },
    solution: function (q) { return MEP.decimaux.conversion.solution(q); },
    explication: function (q) { return MEP.decimaux.conversion.explication(q); },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    exemples: function (q) { return MEP.decimaux.malEcrits(MEP.decimaux.conversion.resultat(q)).concat([[MEP.saisi(q.nombre), 'faux']]); },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Dans le tableau, chaque unité vaut dix fois celle qui est à sa droite. Exemple : convertir 3,07 hm en m.'),
        MEP.decimaux.tableau([['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm']], ['', '3', '0', '7', '', '', ''], 1), h('ol', {}, [
          'Place le chiffre des unités, 3, dans la colonne de l’unité de départ : hm.',
          'Écris les autres chiffres, un par colonne.',
          'Déplace la virgule jusqu’à la colonne de l’unité demandée : m. Écris des zéros dans les colonnes vides, s’il en faut.'
        ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['On lit ', h('strong', {}, '3,07 hm = 307 m'), '. Dans l’autre sens, 307 m = 3,07 hm.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
