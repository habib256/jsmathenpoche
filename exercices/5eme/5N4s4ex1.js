/*
 * 5N4s4ex1.js — « Tester une égalité »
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
    id: '5N4s4ex1',
    titre: 'Tester une égalité',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'equations', 'formules', 'exercices/communs/5N4balance'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète ! Calcule les deux membres.', choix: 'Il faut aussi choisir une des deux conclusions !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const jusqua = MEP.balance5N4.jusqua, ordre = alea.melange(['oui', 'non']);
      const a = alea.entier(3, 10), b = alea.entier(7, 14), x = alea.entier(2, 10), v = a * x + b, m = [a, b];
      const q = { x: x, g: m, d: [0, v], signe: '=', ordre: ordre };
      if (numero === 2) q.d = [0, v + alea.signe() * alea.entier(1, 3)];
      if (numero === 3) { q.g = [0, v]; q.d = m; }
      if (numero > 3) { // question 4 : égalité vérifiée ; question 5 : les deux membres diffèrent de 1 à 4
        const faux = numero === 5;
        q.d = jusqua(function () { const c = alea.entier(2, 13); return [c, v - c * x + (faux ? alea.signe() * alea.entier(1, 4) : 0)]; }, function (d) { return d[0] !== a && d[1] >= (faux ? 7 : 5) && d[1] <= 80 && v - d[0] * x > (faux ? 5 : 0); });
      }
      return q;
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
      zone.append(p('On calcule séparément chaque membre, en remplaçant la lettre par le nombre donné. La balance est en équilibre si les deux membres ont la même valeur.'));
      exemple(zone, { x: 4, g: [3, 5], d: [0, 26], signe: '=' }, 1);
      exemple(zone, { x: 3, g: [0, 13], d: [2, 7], signe: '=' }, 2);
      zone.append(p('Le nombre 13 ne dépend pas de la lettre : ce membre vaut toujours 13.'));
      exemple(zone, { x: 2, g: [2, 9], d: [5, 1], signe: '=' }, 3);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
