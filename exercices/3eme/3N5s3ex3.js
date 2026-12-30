/*
 * 3N5s3ex3.js — « Inéquations de base »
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
    id: '3N5s3ex3',
    titre: 'Inéquations de base',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations', 'exercices/communs/3N5s3resoudre'],
    // Genre 1 : l'inconnue à gauche ; 2 : à droite ; 3 : dans les deux membres. Chaque membre est écrit [[coefficient, lettre], [nombre, '']].
    preparer: function (alea) {
      return { suite: [1, 2].concat(alea.melange([3, 3, alea.entier(1, 2)])).map(function (genre) {
        const x = alea.un(R().LETTRES), forme = alea.entier(0, genre === 1 ? 3 : 2);
        const t = I().jusqua(function () {
          const a = alea.entier(2, 20), b = alea.entier(1, 99), c = alea.entier(1, 99), k = alea.entier(2, 20), d = alea.entier(1, 99), droite = genre === 2 && forme === 2;
          if (genre === 3) return [{ p: a, n: b, r: k, m: d }, { p: -a, n: b, r: k, m: -d }, { p: a, n: -b, r: -k, m: -d, renverse: true }][forme];
          return [{ p: a, n: b, r: 0, m: c }, { p: a, n: -b, r: 0, m: -c }, { p: droite ? -alea.entier(2, 50) : -alea.entier(1, 99), n: droite ? alea.entier(1, 49) : a, r: 0, m: c, renverse: true }, { p: -a, n: b, r: 0, m: -c }][forme];
        }, function (v) { const h = v.m - v.n, k = v.p - v.r; return k !== 0 && h !== 0 && Math.abs(h) < 10 * Math.abs(k) && h !== k; });
        const g = I().l(t.renverse ? [[t.n, ''], [t.p, x]] : [[t.p, x], [t.n, '']]), d = I().l([[t.r, x], [t.m, '']]), s = ' ' + alea.un(I().SIGNES) + ' ';
        return { e: genre === 2 ? d + s + g : g + s + d, x: x, ordre: alea.melange(I().SIGNES) };
      }) };
    },
    // Question impaire : on résout ; question paire : on conclut pour la même inéquation.
    tirer: function (numero, alea, partie) { return Object.assign({ conclure: numero % 2 === 0 }, partie.serie.suite[Math.floor((numero - 1) / 2)]); },
    temps: function (q) { return q.conclure ? R().conclusion(q) : [R().pas(q)]; },
    aide: function (zone) { R().aide(zone); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
