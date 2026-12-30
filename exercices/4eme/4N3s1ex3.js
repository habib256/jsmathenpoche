/*
 * 4N3s1ex3.js — « Signe »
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
    id: '4N3s1ex3',
    titre: 'Signe',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    outils: ['calculatrice-scientifique'],
    outilsPour: function (q) { return q.numero > 5 ? ['calculatrice-scientifique'] : []; }, // questions 1 à 5 : calcul mental
    calculatrice: { avec: ['²', '^'] },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { multiple: function (q) { return 'Tu as calculé le ' + (q.n === 2 ? 'double' : 'triple') + ' de ' + (q.oppose ? q.a : '(−' + q.a + ')') + ' et non pas son ' + (q.n === 2 ? 'carré' : 'cube') + ' !'; }, signe: 'Attention au signe !', faux: 'Faux !' },
    // Types : 1 (−a)², 2 (−a)³, 3 −a², 4 −a³. Les quatre premiers calculs ont des types différents ; les questions 6 à 10 reprennent les types de 1 à 5.
    preparer: function (alea) { const t = alea.melange([1, 2, 3, 4]); return { types: t.concat(alea.entier(1, 4)), a: alea.melange([1, 2, 3, 4, 5]) }; },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, type = partie.serie.types[(numero - 1) % 5], n = type % 2 ? 2 : 3, oppose = type > 2;
      let a = String(partie.serie.a[numero - 1]);
      if (numero === 6) a = String(alea.entier(2, 9) * alea.un([10, 100]));
      if (numero === 7) a = MEP.saisi(MEP.decimal(alea.entier(1, 9), alea.entier(1, 2)));
      if (numero > 7) { let k; do k = alea.entier(11, 101); while (k % 10 === 0); a = MEP.saisi(MEP.decimal(k, 1)); }
      const e = n === 2 ? '²' : '³', x = oppose ? '−' + a + e : '(−' + a + ')' + e, v = P.v(x), p = P.v('−' + n + '×' + a);
      const pieges = {};
      if (p !== v) pieges.multiple = p;
      pieges.signe = P.v('−1×(' + v + ')');
      return { numero: numero, genre: 'cases', a: a, n: n, oppose: oppose, corps: [numero < 6 ? 'Calcule mentalement.' : 'Calcule.', '$' + x + ' = {reponse}$'], t: { reponse: v }, plus: ',− ', max: 12, pieges: pieges,
        expl: oppose ? ['L’exposant ne porte que sur ' + a + ' : c’est l’opposé de $' + a + e + '$.', '=' + x + ' = −(' + P.produit(a, n) + ') = ' + v] : ['L’exposant porte sur (−' + a + ').', '=' + x + ' = ' + P.produit('−' + a, n) + ' = ' + v, 'Il y a ' + n + ' facteurs négatifs : le produit est ' + (n === 2 ? 'positif.' : 'négatif.')] };
    },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.p('Regarde bien sur quoi porte l’exposant :'), P.liste(['$(−6)² = (−6)×(−6) = 36$ : c’est (−6) qui est multiplié par lui-même ;', '$−6² = −(6×6) = −36$ : c’est l’opposé du carré de 6 ;', '$(−6)³ = (−6)×(−6)×(−6) = 36×(−6) = −216$ ;', '$−6³ = −(6×6×6) = −216$ : c’est l’opposé du cube de 6.']), P.p('Un produit de deux facteurs négatifs est positif ; un produit de trois facteurs négatifs est négatif.'));
    }
  };

  // Chaque question suit son genre : voir MEP.puissances4N3.genres.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const g = MEP.puissances4N3.genres[q.genre]; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
