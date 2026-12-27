/*
 * 6N3s6ex3.js — « Les bonnes opérations »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = { '+': 'cette somme', '−': 'cette différence', '×': 'ce produit', '÷': 'ce quotient' };

  const exo = {
    id: '6N3s6ex3',
    titre: 'Les bonnes opérations',
    essais: 1,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N3problemes'],
    remarques: { vide: function (q) { return exo.plusieurs(q) ? 'Il faut choisir les bonnes opérations !' : 'Il faut choisir la bonne opération !'; } },
    messages: {
      nombres: function (q, r) { const p = exo.propositions(q)[Number(r)]; return 'Les nombres dans ' + NOMS[/[+−×÷]/.exec(p)[0]] + ' ne correspondent pas à l’énoncé !'; },
      faux: 'Faux !'
    },
    tirer: function (numero, alea) { return { niveau: numero - 1, probleme: alea.entier(0, 4), ordre: alea.melange((numero < 6 ? '0123' : '01234').split('')) }; },
    donnees: function (q) { return MEP.problemes.OPERATIONS[q.niveau][q.probleme]; },
    plusieurs: function (q) { return q.niveau > 4; },
    propositions: function (q) { const p = exo.donnees(q); return p[1].map(function (t) { return t.split(' = ')[0]; }).concat(p[2]); }, // les justes d'abord
    verifier: function (q, reponse) {
      if (!reponse || !reponse.length) return 'vide';
      if (exo.plusieurs(q)) return reponse.slice().sort().join() === exo.solution(q).join() ? 'juste' : 'faux';
      return reponse === '0' ? 'juste' : q.niveau < 3 && reponse === '3' ? 'nombres' : 'faux';
    },
    solution: function (q) { return exo.plusieurs(q) ? exo.donnees(q)[1].map(function (t, i) { return String(i); }) : '0'; },
    explication: function (q) {
      const p = exo.donnees(q);
      return (exo.plusieurs(q) ? 'On calcule dans l’ordre : ' : 'On calcule : ') + p[1].map(MEP.problemes.calcul).join(', puis ') + '. La réponse est ' + MEP.problemes.coller(p[1][p[1].length - 1].split(' = ')[1] + ' ' + p[3]) + '.' +
        (MEP.problemes.autreChemin(q.niveau, q.probleme) ? ' Un autre calcul peut aussi convenir ; ici, on cherchait les opérations de la liste.' : '');
    },
    consigne: function (q) {
      return MEP.problemes.paragraphes([exo.donnees(q)[0], exo.plusieurs(q) ? 'Coche toutes les opérations à effectuer pour répondre, et seulement celles-là.' : 'Coche l’opération à effectuer pour répondre.']);
    },
    saisie: function (q) {
      const t = exo.propositions(q);
      return { type: exo.plusieurs(q) ? 'cases' : 'choix', choix: q.ordre.map(function (n) { return [n, MEP.problemes.calcul(t[n])]; }) };
    },
    exemples: function (q) {
      if (!exo.plusieurs(q)) return [['1', 'faux'], ['2', 'faux'], ['3', q.niveau < 3 ? 'nombres' : 'faux']];
      return [[exo.solution(q).slice(0, 1), 'faux'], [q.ordre, 'faux']];
    },
    aide: function (zone) { MEP.problemes.aideOperations(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
