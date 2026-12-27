/*
 * 6N3s6ex2.js — « Les bonnes données »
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
    id: '6N3s6ex2',
    titre: 'Les bonnes données',
    essais: 1,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N3problemes'],
    remarques: { vide: 'Il faut cocher les nombres utiles !' },
    // Cinq sortes de problèmes ; deux questions de chaque sorte, avec deux énoncés différents.
    preparer: function (alea) { return [0, 1, 2, 3, 4].reduce(function (l, g) { return l.concat(alea.parmi(2, [0, 1, 2, 3, 4]).map(function (p) { return [g, p]; })); }, []); },
    tirer: function (numero, alea, partie) { const s = partie.serie[numero - 1]; return { sorte: s[0], probleme: s[1] }; },
    donnees: function (q) { return MEP.problemes.DONNEES[q.sorte][q.probleme]; },
    nombres: function (q) { return exo.donnees(q)[0].match(/\[[^\]]+\]/g).map(function (t, i) { return [String(i), MEP.problemes.coller(t.slice(1, -1))]; }); },
    verifier: function (q, reponse) { return !reponse.length ? 'vide' : reponse.slice().sort().join() === exo.donnees(q)[1].join() ? 'juste' : 'faux'; },
    solution: function (q) { return exo.donnees(q)[1].map(String); },
    explication: function (q) { return 'Voici le calcul : ' + MEP.problemes.calcul(exo.donnees(q)[2]) + '. Les autres nombres ne servent pas.'; },
    consigne: function (q) {
      const h = MEP.html, morceaux = exo.donnees(q)[0].split(/[[\]]/).map(function (t, i) { t = MEP.problemes.coller(t); return i % 2 ? h('strong', {}, t) : t; });
      return [h('p', {}, morceaux), h('p', {}, 'Coche tous les nombres utiles pour répondre à la question, et seulement ceux-là.')];
    },
    saisie: { type: 'cases', choix: function (q) { return exo.nombres(q); } },
    exemples: function (q) { return [[exo.nombres(q).map(function (n) { return n[0]; }), 'faux'], [exo.solution(q).slice(0, 1), 'faux']]; },
    aide: function (zone) { MEP.problemes.aideDonnees(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
