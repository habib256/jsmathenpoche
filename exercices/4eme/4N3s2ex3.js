/*
 * 4N3s2ex3.js — « Exposants 0 et 1 »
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
    id: '4N3s2ex3',
    titre: 'Exposants 0 et 1',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    get remarques() { return MEP.puissances4N3.REMARQUES_VALEUR; },
    get messages() { return MEP.puissances4N3.MESSAGES_VALEUR; },
    // Les exposants 0 et 1 alternent d’une question à l’autre.
    preparer: function (alea) { return { premier: alea.entier(0, 1) }; },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, n = (partie.serie.premier + numero) % 2, k = (numero - 1) % 5;
      let b;
      if (k === 0) b = String(alea.entier(2, 9));
      if (k === 1) b = MEP.saisi(MEP.decimal(10 * alea.entier(0, 9) + alea.entier(1, 9), 1));
      if (k === 2) b = '−' + alea.entier(2, 9);
      if (k > 2) { let f; do f = MEP.divisions4N2.reduire([alea.entier(1, 9), alea.entier(2, 9)]); while (f[1] === 1); b = k === 4 ? '(−' + f[0] + ')/' + f[1] : f[0] + '/' + f[1]; }
      const x = P.puissance(b, n), f = P.fraction(x), d = k > 2 && n ? P.v(x) : null;
      return { numero: numero, calcul: x, f: f, formes: k > 2, expl: [n ? 'Un nombre à la puissance 1 est égal à lui-même :' : 'Un nombre différent de 0, à la puissance 0, est égal à 1 :', '$' + x + ' = ' + MEP.divisions4N2.simple(f) + (d ? ' = ' + d : '') + '$'] };
    },
    consigne: function (q, champ) { const P = MEP.puissances4N3; return (q.numero < 6 ? [P.p(P.ZERO_UN)] : []).concat(P.corps(['Complète :', q.formes ? '$' + q.calcul + ' = …$' : '$' + q.calcul + ' = {reponse}$'], champ), q.formes ? MEP.html('p', {}, [champ('reponse')]) : []); },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.p(P.ZERO_UN), P.p('Exemples :'), P.liste(['$25^(0) = 1$ et $25^(1) = 25$ ;', '$(−12)^(0) = 1$ et $(−12)^(1) = −12$ ;', '$(3/10)^(0) = 1$ et $(3/10)^(1) = 3/10 = 0,3$.']));
    }
  };

  // Questions à nombre ou fraction. q : { calcul, f: [numérateur, dénominateur], formes, expl }
  exo.verifier = function (q, r) { return MEP.puissances4N3.verifierValeur(r, q.f); };
  exo.solution = function (q) { return q.formes ? MEP.divisions4N2.simple(q.f) : MEP.puissances4N3.v(q.calcul); };
  exo.exemples = function (q) { return MEP.puissances4N3.exemplesValeur(q.f, !q.formes); };
  exo.autresJustes = function (q) { return q.formes ? MEP.puissances4N3.autresValeurs(q.f) : []; };
  exo.saisie = function (q) { return q.formes ? { type: 'deroulement:forme', formes: MEP.puissances4N3.FORMES } : { type: 'champs', touches: '1234567890'.split('').concat(',', '−'), max: 6 }; };
  exo.explication = function (q) { return MEP.puissances4N3.expliquer(q.expl); };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
