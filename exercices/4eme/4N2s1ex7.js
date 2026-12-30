/*
 * 4N2s1ex7.js — « Multiples de nombres »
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
    id: '4N2s1ex7',
    titre: 'Multiples de nombres',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    outils: ['calculatrice'],
    get remarques() { return MEP.fractions4N2.multiples.REMARQUES; },
    get messages() { return Object.assign({ plus_grand: 'Attention ! Le plus grand nombre n’est pas forcément multiple de tous les autres !' }, MEP.fractions4N2.multiples.MESSAGES); },
    // q.l : les nombres dont on cherche un multiple commun.
    // Tous les groupes de k nombres différents, de 2 à 51, dont le plus petit multiple commun est entre 52 et max.
    groupes: function (k, max) {
      const l = [], ajouter = function (t, m) {
        if (t.length === k) { if (m > 51) l.push(t); return; }
        for (let n = (t[t.length - 1] || 1) + 1; n < 52; n++) { const p = MEP.fractions4N2.ppcm([m, n]); if (p <= max) ajouter(t.concat(n), p); }
      };
      ajouter([], 1);
      return l;
    },
    // Questions 1 à 5 : le plus petit multiple commun est dans la liste ; ensuite, il n'y est pas.
    tirer: function (numero, alea) {
      const R = alea.entier, P = MEP.fractions4N2.ppcm;
      if (numero > 5) return { l: alea.melange(alea.un(exo.groupes(numero < 9 ? 3 : 4, numero < 9 ? 99 : 120))) };
      const l = MEP.fractions.jusqua(function () {
        const a = R(2, 51), t = numero < 4 ? [a, R(a, 99)] : [a, R(2, 51), R(2, 51)];
        return t.concat(P(t));
      }, function (t) { return t[t.length - 1] < (numero < 4 ? 60 : 101) && t.every(function (n, i) { return t.indexOf(n) === i; }); });
      return { l: alea.melange(l) };
    },
    verifier: function (q, r) { const c = MEP.fractions4N2.multiples.verifier(q.l, r); return c === 'partiel' && Number(r) === Math.max.apply(null, q.l) ? 'plus_grand' : c; },
    solution: function (q) { return String(MEP.fractions4N2.ppcm(q.l)); },
    autresJustes: function (q) { return MEP.fractions4N2.multiples.autres(q.l); },
    explication: function (q) { return MEP.fractions4N2.multiples.expliquer(q.l); },
    consigne: function (q, champ) { return [MEP.fractions.p(['Donne un multiple commun aux nombres ', MEP.html('strong', {}, MEP.fractions4N2.et(q.l)), ', différent de 0.']), MEP.fractions.p(['Réponse : ', champ('reponse')])]; },
    figure: function (q, zone) { return MEP.fractions4N2.multiples.figure(q, zone); },
    saisie: function () { return MEP.fractions4N2.multiples.saisie; },
    exemples: function (q) { const m = String(Math.max.apply(null, q.l)); return MEP.fractions4N2.multiples.exemples(q.l).map(function (x) { return x[0] === m && x[1] === 'partiel' ? [m, 'plus_grand'] : x; }); },
    aide: function (zone) {
      MEP.fractions4N2.multiples.aide(zone);
      zone.append(MEP.fractions.p('Avec plusieurs nombres, on cherche d’abord un multiple commun aux deux premiers, puis un multiple commun à ce résultat et au nombre suivant. Exemple avec 45, 105 et 6 : 315 convient pour 45 et 105, puis 2 × 315 = 630 convient aussi pour 6, car 630 = 105 × 6.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
