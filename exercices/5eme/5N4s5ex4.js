/*
 * 5N4s5ex4.js — « Test d’inégalités »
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
    id: '5N4s5ex4',
    titre: 'Test d’inégalités',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'equations', 'formules', 'exercices/communs/5N4balance'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète ! Calcule les deux membres.', choix: 'Il faut aussi choisir une des deux conclusions !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const jusqua = MEP.balance5N4.jusqua, ordre = alea.melange(['oui', 'non']);
      const signe = alea.un(['<', '>']), x = alea.entier(2, 10);
      return numero < 4 ? jusqua(function () { return { x: x, g: [alea.entier(3, 12), alea.entier(8, 56)], d: [alea.entier(3, 12), alea.entier(8, 56)], signe: signe, ordre: ordre }; }, function (q) { return q.g[0] !== q.d[0] && q.g[1] !== q.d[1]; })
        : jusqua(function () {
          const membre = function () { return [alea.entier(2, 12), alea.entier(2, 12), alea.entier(8, 30)]; };
          return { x: x, y: alea.entier(2, 10), g: membre(), d: membre(), signe: signe, ordre: ordre };
        }, function (q) { return q.x !== q.y && [0, 1, 2].every(function (i) { return q.g[i] !== q.d[i]; }); });
    },
    verifier: function (q, r) { return MEP.balance5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.balance5N4.fautes(q, r); },
    solution: function (q) { return MEP.balance5N4.solution(q); },
    explication: function (q) { return MEP.balance5N4.explication(q); },
    figure: function (q, zone) { return MEP.balance5N4.figure(q, zone); },
    consigne: function (q, champ) { return MEP.balance5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.balance5N4.saisie(q); },
    exemples: function (q) { return MEP.balance5N4.exemples(q); },
    aide: function (zone) {
      const p = function (c) { return MEP.html('p', {}, c); }, exemple = MEP.balance5N4.exemple;
      zone.append(p('Une balance penche du côté le plus lourd. On calcule séparément chaque membre, en remplaçant chaque lettre par sa valeur, puis on compare les deux résultats.'));
      exemple(zone, { x: 2, g: [2, 9], d: [5, 1], signe: '>' }, 1);
      exemple(zone, { x: 4, g: [2, 9], d: [5, 1], signe: '>' }, 2);
      zone.append(p('Si les deux membres étaient égaux, l’inégalité ne serait pas vérifiée non plus.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
