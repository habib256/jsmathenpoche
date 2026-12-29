/*
 * 5N4s4ex2.js — « Tester une égalité (bis) »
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
    id: '5N4s4ex2',
    titre: 'Tester une égalité (bis)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'equations', 'formules', 'exercices/communs/5N4balance'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète ! Calcule les deux membres.', choix: 'Il faut aussi choisir une des deux conclusions !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const jusqua = MEP.balance5N4.jusqua, ordre = alea.melange(['oui', 'non']);
      const vraie = alea.entier(0, 1) === 0, ecart = function () { return vraie ? 0 : alea.signe() * alea.entier(1, 4); }, x = alea.entier(2, 10);
      if (numero < 4) {
        return jusqua(function () {
          const a = alea.entier(3, 12), b = alea.entier(3, 12), c = alea.entier(2, 12);
          return { x: x, g: [a, b], d: [c, a * x + b - c * x + ecart()], signe: '=', ordre: ordre };
        }, function (q) { return q.g[0] !== q.d[0] && q.g[1] !== q.d[1] && q.d[1] >= 7 && q.d[1] <= 80; });
      }
      return jusqua(function () {
        const y = alea.entier(2, 10), a = alea.entier(3, 12), b = alea.entier(3, 12), c = alea.entier(10, 31), d = alea.entier(2, 12), e = alea.entier(2, 12);
        return { x: x, y: y, g: [a, b, c], d: [d, e, a * x + b * y + c - d * x - e * y + ecart()], signe: '=', ordre: ordre };
      }, function (q) { return q.x !== q.y && [0, 1, 2].every(function (i) { return q.g[i] !== q.d[i]; }) && q.d[2] >= 7 && q.d[2] <= 32; });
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
      zone.append(p('On calcule séparément chaque membre, en remplaçant chaque lettre par sa valeur. La balance est en équilibre si les deux membres ont la même valeur.'));
      exemple(zone, { x: 2, g: [2, 9], d: [5, 1], signe: '=' }, 1);
      exemple(zone, { x: 3, y: 5, g: [2, 4, 11], d: [6, 3, 4], signe: '=' }, 2);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
