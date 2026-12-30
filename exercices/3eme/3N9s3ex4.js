/*
 * 3N9s3ex4.js — « Étude d’un tableau (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Fabriqués au premier usage : les modules communs ne sont pas encore chargés à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const D = MEP.donnees3N9, T = D.T;
    const b = D.suite(310, 360, 10), c = D.suite(315, 355, 10), noms = D.classes(b, true), tirer = function (alea, partie) { return Object.assign({}, partie.serie); }, moins = function (q) { return D.somme(q.n.slice(0, q.s2)); };
    const bouts = function (q) { const l = D.deplier(b.slice(0, 5), q.n); return [l[0], l[l.length - 1] + 10]; };
    const probleme = function (question, rep, dire) { return { tirer: tirer, texte: function (q) { return ['Voici le nombre de tours effectués par les pilotes qui ont fait au moins 310 tours lors des 24 Heures du Mans.', D.tableau([['Nombre de tours'].concat(noms), ['Effectif'].concat(q.n)])].concat(question(q)); }, rep: function (q) { return { reponse: rep(q) }; }, dire: dire }; };
    return [
      probleme(function (q) { return 'Le nombre de pilotes de ce tableau qui ont effectué au moins ' + b[q.s1] + ' tours est {reponse}.'; }, function (q) { return { v: D.somme(q.n.slice(q.s1)), genre: 'entier' }; }, function (q) { const l = q.n.slice(q.s1); return '« Au moins ' + b[q.s1] + ' tours » signifie ' + b[q.s1] + ' tours ou plus : ' + l.join(' + ') + ' = ' + D.somme(l) + '.'; }),
      probleme(function (q) { return 'Le pourcentage exact des pilotes de ce tableau qui ont effectué moins de ' + b[q.s2] + ' tours est {reponse} %.'; }, function (q) { return { v: MEP.nb(100 * moins(q)).divise(D.somme(q.n)), genre: 'pourcent' }; }, function (q) { const k = moins(q), N = D.somme(q.n), x = T(MEP.nb(100 * k).divise(N)); return ['Moins de ' + b[q.s2] + ' tours : ' + q.n.slice(0, q.s2).join(' + ') + ' = ' + k + ' pilotes, sur un total de ' + N + '.', [MEP.fraction(k, N), ' × 100 = ' + x + '. Le pourcentage est ' + x + ' %.']]; }),
      probleme(function () { return ['On suppose que les valeurs extrêmes des classes sont atteintes.', 'L’étendue de cette série est égale à {reponse} tours.']; }, function (q) { const e = bouts(q); return { v: e[1] - e[0], genre: 'nombre' }; }, function (q) { const e = bouts(q); return (q.n[0] && q.n[4] ? [] : ['Une classe d’effectif 0 ne contient aucune valeur : on ne la prend pas en compte.']).concat(D.direEtendue(e[1], e[0], 'tours')); }),
      probleme(function () { return ['On remplace chaque classe par son centre.', 'Le nombre moyen exact de tours effectués est égal à {reponse}.']; }, function (q) { return { v: MEP.nb(D.produits(c, q.n)).divise(D.somme(q.n)), genre: 'quotient' }; }, function (q) { const s = D.produits(c, q.n), N = D.somme(q.n); return ['Centres des classes : ' + c.join(' ; ') + '.', 'Somme des produits : ' + D.calcul(c, q.n) + ' = ' + T(s) + '. Effectif total : ' + N + '.', D.moyenne('somme des produits (effectif × centre)', 'effectif total', s, N, 'tours')]; }),
      probleme(function () { return 'Un nombre médian de tours effectués, d’après ce tableau, est {reponse}.'; }, function (q) { const m = D.milieux(D.deplier(c, q.n))[0]; return { v: m, de: m - 5, a: m + 5, ouvert: m < 355, genre: 'nombre' }; }, function (q) { const N = D.somme(q.n), m = D.milieux(D.deplier(c, q.n))[0], k = Math.ceil(N / 2), nom = noms[c.indexOf(m)]; return ['Effectifs cumulés croissants : ' + D.cumuls(q.n).join(' ; ') + '. Il y a ' + N + ' pilotes.', N % 2 ? 'La médiane est la ' + k + 'ᵉ valeur de la série ordonnée. Elle est dans la classe ' + nom + '.' : 'La médiane est comprise entre la ' + k + 'ᵉ et la ' + (k + 1) + 'ᵉ valeur de la série ordonnée. Ces deux valeurs sont dans la classe ' + nom + '.', 'On peut prendre le centre de cette classe, ' + m + ', ou un autre nombre de cette classe.']; })
    ];
  };

  const exo = {
    id: '3N9s3ex4',
    titre: 'Étude d’un tableau (bis)',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !', proportion: 'C’est la proportion : on demande un pourcentage !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    preparer: function (alea) {
      const D = MEP.donnees3N9, c = D.suite(315, 355, 10);
      return D.jusqua(function () { const N = alea.entier(15, 26); return { n: D.effectifs(alea, { classes: 5, haut: 8, max: 7, total: function () { return N; } }), s1: alea.entier(1, 3), s2: alea.entier(2, 4) }; },
        function (s) { const N = D.somme(s.n), k = D.somme(s.n.slice(0, s.s2)), m = D.milieux(D.deplier(c, s.n)); return s.n[s.s1] > 0 && k > 0 && k < N && D.exact(100 * k, N, 2) && D.exact(D.produits(c, s.n), N, 4) && m[0] === m[1]; });
    },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Exemple : durées des trajets de 20 personnes.'), D.tableau([['Durée (min)', '[0 ; 10[', '[10 ; 20[', '[20 ; 30]'], ['Effectif', '5', '9', '6']]),
        liste(['« Au moins 10 min » signifie 10 min ou plus : 9 + 6 = 15 personnes.', ['Pourcentage des trajets de moins de 20 min : ', MEP.fraction('5 + 9', '20'), ' × 100 = 70, donc 70 %.'], 'Étendue, si les valeurs extrêmes sont atteintes : 30 − 0 = 30 min.', ['Durée moyenne, avec les centres 5 ; 15 ; 25 : ', MEP.fraction('5 × 5 + 9 × 15 + 6 × 25', '20'), ' = 15,5 min.'], 'Médiane : effectifs cumulés 5 ; 14 ; 20. Les 10ᵉ et 11ᵉ valeurs sont dans la classe [10 ; 20[ : on peut prendre 15 min.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
