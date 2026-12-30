/*
 * 4N2s2ex10.js — « Le bon calcul »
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
    id: '4N2s2ex10',
    titre: 'Le bon calcul',
    questions: 5,
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    // Cinq égalités : x est au numérateur aux questions impaires, au dénominateur aux questions paires ; x = a × b ÷ c.
    preparer: function (alea) { return alea.melange(['a', 'b', 'c', 'd', 'e']); },
    tirer: function (numero, alea, partie) {
      const t = MEP.fractions.jusqua(function () { return [alea.entier(2, 19), alea.entier(2, 19), alea.entier(2, 19)]; }, function (c) { return MEP.fractions.pgcd(c[1], c[2]) === 1 && c[0] !== c[1] && c[0] !== c[2]; });
      return { numero: numero, x: partie.serie[numero - 1], a: t[0], b: t[1], c: t[2], ordre: alea.melange(['ab/c', 'ac/b', 'bc/a']) };
    },
    lettre: function (q) { return MEP.html('i', {}, q.x); },
    egalite: function (q) {
      const F = MEP.fractions, x = exo.lettre(q), l = q.numero % 2 ? [MEP.fraction(x, String(q.a)), F.fr(q.b, q.c)] : [MEP.fraction(String(q.a), x), F.fr(q.c, q.b)];
      if (q.numero === 3 || q.numero === 4) l.reverse();
      return F.ensemble([l[0], ' = ', l[1]]);
    },
    verifier: function (q, r) { return !r ? 'vide' : r === 'ab/c' ? 'juste' : 'faux'; },
    solution: function () { return 'ab/c'; },
    calcul: function (q, c) { const v = { 'ab/c': [q.a, q.b, q.c], 'ac/b': [q.a, q.c, q.b], 'bc/a': [q.c, q.b, q.a] }[c]; return MEP.fractions.ensemble([exo.lettre(q), ' = ', MEP.fraction(v[0] + ' × ' + v[1], String(v[2]))]); },
    explication: function (q) { return ['Les produits en croix sont égaux : ', MEP.fractions.ensemble([exo.lettre(q), ' × ' + q.c + ' = ' + q.a + ' × ' + q.b]), ', donc ', exo.calcul(q, 'ab/c'), '.']; },
    consigne: function (q) { return [MEP.fractions.p(['On considère l’égalité suivante : ', exo.egalite(q)]), MEP.fractions.p(['Choisis le calcul qui permet de trouver ', exo.lettre(q), '.'])]; },
    saisie: function (q) { return { type: 'choix', choix: q.ordre.map(function (c) { return [c, exo.calcul(q, c)]; }) }; },
    aide: function (zone) {
      const F = MEP.fractions, x = function () { return MEP.html('i', {}, 'n'); };
      zone.append(F.p('Deux fractions sont égales si leurs produits en croix sont égaux.'),
        F.p(['Exemple : ', F.ensemble([MEP.fraction(x(), '21'), ' = ', F.fr(221, 119)]), '. Les produits en croix sont ', F.ensemble([x(), ' × 119']), ' et 21 × 221.']),
        F.p(['Sachant que ', x(), ' multiplié par 119 donne 21 × 221, pour trouver ', x(), ' il suffit de diviser 21 × 221 par 119 : ', F.ensemble([x(), ' = ', MEP.fraction('21 × 221', '119'), ' = 39']), '.']),
        F.p('On multiplie donc les deux nombres connus qui sont en diagonale, puis on divise par le troisième. Cette méthode est valable quelle que soit la place du nombre inconnu.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
