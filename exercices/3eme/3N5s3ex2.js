/*
 * 3N5s3ex2.js — « Inéquations de type ax < B »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; }, R = function () { return MEP.resoudre3N5; };
  const exo = {
    id: '3N5s3ex2',
    titre: 'Inéquations de type ax < B',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations', 'exercices/communs/3N5s3resoudre'],
    // Deux coefficients positifs, deux négatifs, le cinquième au hasard.
    preparer: function (alea) {
      return { suite: alea.melange([1, 1, -1, -1, alea.signe()]).map(function (signe) {
        const x = alea.un(R().LETTRES), t = I().jusqua(function () { return { a: alea.entier(2, 20), b: alea.entier(1, 99) }; }, function (v) { return v.b < 10 * v.a && v.b !== v.a; });
        return { e: I().mono(signe * t.a, x) + ' ' + alea.un(I().SIGNES) + ' ' + t.b, x: x, ordre: alea.melange(I().SIGNES) };
      }) };
    },
    // Question impaire : on résout ; question paire : on conclut pour la même inéquation.
    tirer: function (numero, alea, partie) { return Object.assign({ conclure: numero % 2 === 0 }, partie.serie.suite[Math.floor((numero - 1) / 2)]); },
    temps: function (q) { return q.conclure ? R().conclusion(q) : [R().pas(q)]; },
    aide: function (zone) { R().aide(zone); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
