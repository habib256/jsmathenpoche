/*
 * 3N9s3ex2.js — « Étude d’un diagramme »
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
    const v = D.suite(0, 10), tirer = function (alea, partie) { return Object.assign({}, partie.serie); }, bouts = function (q) { const b = D.deplier(v, q.n); return [b[0], b[b.length - 1]]; }, cent = function (q) { return MEP.nb(100 * q.n[q.s2]).divise(D.somme(q.n)); };
    const probleme = function (question, rep, dire) { return { tirer: tirer, texte: function (q) { return ['Voici le diagramme en bâtons des notes sur 10 obtenues à un contrôle par les élèves d’une classe.'].concat(question(q)); }, rep: function (q) { return { reponse: rep(q) }; }, dire: dire, figure: function (q, zone) { return D.graphe(zone, { genre: 'batons', valeurs: v, n: q.n, titreX: 'Note' }); } }; };
    return [
      probleme(function (q) { return 'Le nombre d’élèves qui ont obtenu une note au moins égale à ' + q.s1 + ' est {reponse}.'; }, function (q) { return { v: D.somme(q.n.slice(q.s1)), genre: 'entier' }; }, function (q) { const l = q.n.slice(q.s1); return '« Au moins égale à ' + q.s1 + ' » signifie ' + q.s1 + ' ou plus : ' + (l.length > 1 ? l.join(' + ') + ' = ' : '') + D.somme(l) + '.'; }),
      probleme(function (q) { return 'Le pourcentage exact des élèves qui ont obtenu la note ' + q.s2 + ' est {reponse} %.'; }, function (q) { return { v: cent(q), genre: 'pourcent' }; }, function (q) { const t = D.somme(q.n); return ['Effectif total : ' + q.n.join(' + ') + ' = ' + t + '.', ['Effectif de la note ' + q.s2 + ' : ' + q.n[q.s2] + '. ', MEP.fraction(q.n[q.s2], t), ' × 100 = ' + T(cent(q)) + '. Le pourcentage est ' + T(cent(q)) + ' %.']]; }),
      probleme(function () { return 'L’étendue des notes est égale à {reponse}.'; }, function (q) { const b = bouts(q); return { v: b[1] - b[0], genre: 'nombre' }; }, function (q) { const b = bouts(q); return D.direEtendue(b[1], b[0]); }),
      probleme(function () { return 'La moyenne exacte des notes est égale à {reponse}.'; }, function (q) { return { v: MEP.nb(D.produits(v, q.n)).divise(D.somme(q.n)), genre: 'quotient' }; }, function (q) { const s = D.produits(v, q.n), t = D.somme(q.n); return ['Somme des notes : ' + D.calcul(v, q.n) + ' = ' + s + '. Effectif total : ' + t + '.', D.moyenne('somme des notes', 'effectif total', s, t)]; }),
      probleme(function (q) { const m = D.milieux(D.deplier(v, q.n)); return (m[0] === m[1] ? 'La médiane' : 'Une médiane') + ' des notes est égale à {reponse}.'; }, function (q) { return Object.assign({ genre: 'nombre' }, D.mediane(D.deplier(v, q.n))); }, function (q) { const m = D.mediane(D.deplier(v, q.n)); return ['Effectifs cumulés croissants : ' + D.cumuls(q.n).join(' ; ') + '.', D.direMediane(D.somme(q.n), m) + (m.de.egale(m.a) ? '' : ' Tout nombre compris entre ' + T(m.de) + ' et ' + T(m.a) + ' convient aussi.')]; })
    ];
  };

  const exo = {
    id: '3N9s3ex2',
    titre: 'Étude d’un diagramme',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !', proportion: 'C’est la proportion : on demande un pourcentage !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    preparer: function (alea) {
      const D = MEP.donnees3N9, v = D.suite(0, 10);
      return D.jusqua(function () { const N = alea.un([25, 32]); return { n: D.effectifs(alea, { classes: 11, haut: 8, max: 32, total: function () { return N; } }), s1: alea.entier(2, 9), s2: alea.entier(1, 10) }; },
        function (s) { return s.n[s.s2] > 0 && D.somme(s.n.slice(0, s.s1)) > 1 && D.somme(s.n.slice(s.s1)) > 0 && D.exact(100 * s.n[s.s2], D.somme(s.n), 2) && D.exact(D.produits(v, s.n), D.somme(s.n), 4); });
    },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Exemple : nombre de livres lus par 10 élèves.'));
      D.graphe(zone, { genre: 'batons', valeurs: D.suite(1, 4), n: [3, 1, 4, 2], titreX: 'Nombre de livres' });
      zone.append(liste(['« Au moins 3 livres » signifie 3 ou plus : 4 + 2 = 6 élèves.', ['Pourcentage des élèves qui ont lu 1 livre : ', MEP.fraction('3', '10'), ' × 100 = 30, donc 30 %.'], 'Étendue : 4 − 1 = 3 livres. On regarde les valeurs, pas les hauteurs.', ['Moyenne : ', MEP.fraction('3 × 1 + 1 × 2 + 4 × 3 + 2 × 4', '10'), ' = 2,5 livres.'], 'Médiane : effectifs cumulés 3 ; 4 ; 8 ; 10. Les 5ᵉ et 6ᵉ valeurs sont égales à 3 : la médiane est 3 livres.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
