/*
 * 4N3s6ex7.js — « Identifier l’écriture scientifique »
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
    id: '4N3s6ex7',
    titre: 'Identifier l’écriture scientifique',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    remarques: { vide: 'Il faut choisir une écriture !' },
    messages: { faux: 'Faux !' },
    saisie: { type: 'choix', choix: function (q) { return q.choix.map(function (c) { return [c[0], MEP.formule(c[1])]; }); } },
    // Quatre écritures du même nombre, dont une seule est scientifique (a).
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, l = [[2, 5, 2, 9, 0], [2, 5, 11, 99, -1], [-4, -1, 11, 99, -1], [-7, -4, 101, 999, -2], [-5, -3, 11, 99, -1]][(numero - 1) % 5], p = alea.entier(l[0], l[1]), m = alea.entier(l[2], l[3]) * (numero % 5 ? 1 : -1);
      const e = [p, p + alea.signe(), p + 2 * alea.signe(), p + 3 * alea.signe()];
      return { definition: numero < 6, nombre: E.v(m, l[4] + p), choix: alea.melange(e.map(function (n, i) { return ['abcd'[i], E.ecrire(E.v(m, l[4] + p - n), n)]; })) };
    },
    consigne: function (q) { const E = MEP.ecritures4N3; return MEP.puissances4N3.corps((q.definition ? [E.DEFINITION, E.ENTIER] : []).concat('Choisis l’écriture scientifique de ' + q.nombre + ' :')); },
    verifier: function (q, r) { return !r ? 'vide' : r === 'a' ? 'juste' : 'faux'; },
    solution: function () { return 'a'; },
    exemples: function () { return [['b', 'faux'], ['d', 'faux']]; },
    explication: function (q) { const t = q.choix.filter(function (c) { return c[0] === 'a'; })[0][1]; return MEP.puissances4N3.corps(['Les quatre écritures sont égales à ' + q.nombre + '. Seul ' + t.split('×')[0] + ' a un seul chiffre avant la virgule, différent de 0 :', '$' + q.nombre + ' = ' + t + '$']); },
    aide: function (zone) { MEP.ecritures4N3.aideScientifique(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
