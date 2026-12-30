/*
 * 3N9s3ex3.js — « Étude d’un tableau »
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
    const v = D.suite(90, 115, 5), tirer = function (alea, partie) { return Object.assign({}, partie.serie); }, bouts = function (q) { const b = D.deplier(v, q.n); return [b[0], b[b.length - 1]]; }, moins = function (q) { return D.somme(q.n.slice(0, q.s2 + 1)); };
    const probleme = function (question, rep, dire) { return { tirer: tirer, texte: function (q) { return ['Un groupe de ' + D.somme(q.n) + ' amis a participé à un semi-marathon (course à pied de 21 km). Leurs temps, en minutes, sont dans le tableau.', D.tableau([['Temps (min)'].concat(v), ['Effectif'].concat(q.n)])].concat(question(q)); }, rep: function (q) { return { reponse: rep(q) }; }, dire: dire }; };
    return [
      probleme(function (q) { return ['La fréquence exacte des amis arrivés en ' + v[q.s1] + ' min est {reponse}.', 'Donne une fraction, un nombre décimal ou un pourcentage.']; }, function (q) { const N = D.somme(q.n); return { v: MEP.quotient(q.n[q.s1], N), texte: q.n[q.s1] + '/' + N, genre: 'libre' }; }, function (q) { return [['Fréquence = ', MEP.fraction('effectif', 'effectif total'), ' = '].concat(D.quotient(q.n[q.s1], D.somme(q.n), true), '.')]; }),
      probleme(function (q) { return 'Le pourcentage exact des amis arrivés en ' + v[q.s2] + ' min au plus est {reponse} %.'; }, function (q) { return { v: MEP.nb(100 * moins(q)).divise(D.somme(q.n)), genre: 'pourcent' }; }, function (q) { const c = moins(q), N = D.somme(q.n), x = T(MEP.nb(100 * c).divise(N)); return ['« ' + v[q.s2] + ' min au plus » signifie ' + v[q.s2] + ' min ou moins : ' + q.n.slice(0, q.s2 + 1).join(' + ') + ' = ' + c + '.', [MEP.fraction(c, N), ' × 100 = ' + x + '. Le pourcentage est ' + x + ' %.']]; }),
      probleme(function () { return 'L’étendue des temps est égale à {reponse} min.'; }, function (q) { const b = bouts(q); return { v: b[1] - b[0], genre: 'nombre' }; }, function (q) { const b = bouts(q); return (q.n[0] && q.n[5] ? [] : ['Un temps d’effectif 0 n’est pas dans la série : on ne le prend pas en compte.']).concat(D.direEtendue(b[1], b[0], 'min')); }),
      probleme(function () { return 'Le temps moyen exact mis par ces amis est égal à {reponse} min.'; }, function (q) { return { v: MEP.nb(D.produits(v, q.n)).divise(D.somme(q.n)), genre: 'quotient' }; }, function (q) { const s = D.produits(v, q.n), N = D.somme(q.n); return ['Somme des temps : ' + D.calcul(v, q.n) + ' = ' + T(s) + ' min. Effectif total : ' + N + '.', D.moyenne('somme des temps', 'effectif total', s, N, 'min')]; }),
      probleme(function (q) { const m = D.milieux(D.deplier(v, q.n)); return (m[0] === m[1] ? 'Le temps médian' : 'Un temps médian') + ' est égal à {reponse} min.'; }, function (q) { return Object.assign({ genre: 'nombre' }, D.mediane(D.deplier(v, q.n))); }, function (q) { const m = D.mediane(D.deplier(v, q.n)); return ['Effectifs cumulés croissants : ' + D.cumuls(q.n).join(' ; ') + '.', D.direMediane(D.somme(q.n), m, 'min') + (m.de.egale(m.a) ? '' : ' Tout nombre compris entre ' + T(m.de) + ' et ' + T(m.a) + ' convient aussi.')]; })
    ];
  };

  const exo = {
    id: '3N9s3ex3',
    titre: 'Étude d’un tableau',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !', proportion: 'C’est la proportion : on demande un pourcentage !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    preparer: function (alea) {
      const D = MEP.donnees3N9, v = D.suite(90, 115, 5);
      return D.jusqua(function () { const N = alea.entier(15, 32); return { n: D.effectifs(alea, { classes: 6, haut: 8, max: 7, total: function () { return N; } }), s1: alea.entier(0, 5), s2: alea.entier(1, 4) }; },
        function (s) { const N = D.somme(s.n), c = D.somme(s.n.slice(0, s.s2 + 1)); return s.n[s.s1] > 0 && c > 0 && D.exact(s.n[s.s1], N, 4) && D.exact(100 * c, N, 2) && D.exact(D.produits(v, s.n), N, 4) && s.n.filter(Boolean).length > 1; });
    },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Exemple : âges de 20 jeunes d’un club de judo.'), D.tableau([['Âge (ans)', '11', '12', '13', '14'], ['Effectif', '4', '7', '6', '3']]),
        liste([['Fréquence des jeunes de 11 ans : ', MEP.fraction('4', '20'), ' = 0,2 = 20 %.'], ['Pourcentage des jeunes de 12 ans au plus (12 ans ou moins) : ', MEP.fraction('4 + 7', '20'), ' × 100 = 55, donc 55 %.'], 'Étendue : 14 − 11 = 3 ans.', ['Âge moyen : ', MEP.fraction('4 × 11 + 7 × 12 + 6 × 13 + 3 × 14', '20'), ' = ', MEP.fraction('248', '20'), ' = 12,4 ans.'], 'Âge médian : effectifs cumulés 4 ; 11 ; 17 ; 20. Les 10ᵉ et 11ᵉ valeurs sont égales à 12 : la médiane est 12 ans.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
