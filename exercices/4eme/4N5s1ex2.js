/*
 * 4N5s1ex2.js — « Tester une équation »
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
    id: '4N5s1ex2',
    titre: 'Tester une équation',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'equations', 'formules', 'nombres', 'exercices/communs/5N4balance'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète !', choix: 'Il faut sélectionner une réponse !' },
    messages: { faux: 'Faux !' },
    // Une fois sur deux, le terme constant de droite est décalé de 1 à 4 : l'égalité est alors fausse.
    tirer: function (numero, alea) {
      const B = MEP.balance5N4, e = function (min, max) { return alea.entier(min, max); };
      return B.jusqua(function () {
        const s = e(0, 1) ? (e(0, 1) ? 1 : -1) * e(1, 4) : 0, q = { x: e(2, 10), signe: '=', ordre: alea.melange(['oui', 'non']) };
        if (numero > 3) { q.y = e(2, 10); q.g = [e(3, 12), e(3, 12), e(10, 31)]; q.d = [e(2, 12), e(2, 12), 0]; }
        else { q.g = [e(3, 12), e(3, 12)]; q.d = [numero === 1 ? 0 : e(2, 12), 0]; }
        q.d[q.d.length - 1] = B.valeur(q, q.g) - B.valeur(q, q.d) + s;
        return q;
      }, function (q) {
        const n = q.g.length - 1, f = q.d[n];
        return f > 6 && f < (numero > 3 ? 31 : 81) && f !== q.g[n] && q.g[0] !== q.d[0] && (numero < 4 || q.g[1] !== q.d[1] && q.x !== q.y);
      });
    },
    verifier: function (q, r) { return MEP.balance5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.balance5N4.fautes(q, r); },
    solution: function (q) { return MEP.balance5N4.solution(q); },
    explication: function (q) { return MEP.balance5N4.explication(q); },
    consigne: function (q, champ) { return MEP.balance5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.balance5N4.saisie(q); },
    figure: function (q, zone) { return MEP.balance5N4.figure(q, zone); },
    exemples: function (q) { return MEP.balance5N4.exemples(q); },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, 'Pour tester une égalité, on remplace chaque lettre par sa valeur, puis on calcule séparément les deux membres.'));
      MEP.balance5N4.exemple(zone, { x: 5, g: [2, 4], d: [0, 14], signe: '=' }, 1);
      MEP.balance5N4.exemple(zone, { x: 6, g: [4, 1], d: [2, 12], signe: '=' }, 2);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
