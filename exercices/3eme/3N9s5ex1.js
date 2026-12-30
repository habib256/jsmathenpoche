/*
 * 3N9s5ex1.js — « Quartiles »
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
    const NOMS = ['La médiane de la série', 'La médiane de cette partie, appelée premier quartile de la série,', 'La médiane de cette partie, appelée troisième quartile de la série,'];
    const parties = function (b) { const k = (b.length - 1) / 2; return [b, b.slice(0, k), b.slice(k + 1)]; };
    // i : 0, toute la série ; 1, première partie ; 2, deuxième partie
    const partie = function (i) {
      const l = function (q) { return parties(q.b)[i]; }, k = function (q) { return (l(q).length + 1) / 2; }, ou = i ? ' de cette partie' : ' de la série';
      return {
        tirer: function (alea, p) { return { b: p.serie }; },
        texte: function (q) {
          const n = q.b.length, p = parties(q.b);
          return (i ? ['La médiane ' + q.b[(n - 1) / 2] + ' partage la série en deux parties.', 'Première partie :', D.serie(p[1]), 'Deuxième partie :', D.serie(p[2]), 'On s’intéresse à la ' + (i === 1 ? 'première' : 'deuxième') + ' partie. Elle contient ' + l(q).length + ' valeurs.'] : ['Voici une série de ' + n + ' nombres rangés dans l’ordre croissant :', D.serie(q.b)])
            .concat('La médiane est la {r1}ᵉ valeur' + ou + ' : en effet, il y a {av} valeurs avant cette valeur et {ap} valeurs après' + (i ? ' dans cette partie' : '') + '.', NOMS[i] + ' est donc égale à {m}.');
        },
        rep: function (q) { const r = k(q); return { r1: { v: r, genre: 'entier', etiquette: 'Rang' }, av: { v: r - 1, genre: 'entier', etiquette: 'Valeurs avant' }, ap: { v: r - 1, genre: 'entier', etiquette: 'Valeurs après' }, m: { v: l(q)[r - 1], genre: 'nombre', etiquette: ['Médiane', 'Premier quartile', 'Troisième quartile'][i] } }; },
        dire: function (q) { const r = k(q), n = l(q).length; return ['Il y a ' + n + ' valeurs dans cette ' + (i ? 'partie' : 'série') + ' : ' + n + ' = ' + (r - 1) + ' + 1 + ' + (r - 1) + '. La médiane est donc la ' + r + 'ᵉ valeur' + ou + ' : ' + l(q)[r - 1] + '.'].concat(i ? (i === 1 ? 'Le premier' : 'Le troisième') + ' quartile de la série est ' + l(q)[r - 1] + '.' : []); }
      };
    };
    const tableau = function (o) {
      const s = function (q) { return D.deplier(o.valeurs, q.n); }, rang = function (q) { return (D.somme(q.n) + 1) / 4; };
      return {
        tirer: function (alea) { return { n: D.effectifs(alea, { classes: o.valeurs.length, haut: 7, max: 3, total: function () { return o.min + 4 * alea.entier(0, o.pas); } }) }; },
        texte: function (q) { return [o.texte(D.somme(q.n)), D.tableau([[o.legende].concat(o.valeurs), ['Effectif'].concat(q.n)]), 'La médiane de cette série est {m}.', 'Le premier quartile est {q1}.', 'Le troisième quartile est {q3}.']; },
        rep: function (q) { const l = s(q), k = rang(q), r = function (i, nom) { return { v: l[i * k - 1], genre: 'nombre', etiquette: nom }; }; return { m: r(2, 'Médiane'), q1: r(1, 'Premier quartile'), q3: r(3, 'Troisième quartile') }; },
        dire: function (q) {
          const l = s(q), k = rang(q), n = l.length;
          return ['Effectifs cumulés croissants : ' + D.cumuls(q.n).join(' ; ') + '.', 'Il y a ' + n + ' valeurs : ' + n + ' = ' + (2 * k - 1) + ' + 1 + ' + (2 * k - 1) + '. La médiane est la ' + 2 * k + 'ᵉ valeur : ' + l[2 * k - 1] + '.', 'Avant la médiane, il y a ' + (2 * k - 1) + ' valeurs. Le premier quartile est la valeur du milieu de cette partie, la ' + k + 'ᵉ valeur de la série : ' + l[k - 1] + '.', 'Après la médiane, il y a aussi ' + (2 * k - 1) + ' valeurs. Le troisième quartile est la ' + 3 * k + 'ᵉ valeur de la série (' + 2 * k + ' + ' + k + ') : ' + l[3 * k - 1] + '.'];
        }
      };
    };
    return [
      partie(0), partie(1), partie(2),
      tableau({ valeurs: D.suite(0, 20), min: 51, pas: 10, legende: 'Note', texte: function (n) { return 'Voici les notes sur 20 obtenues par les ' + n + ' candidats d’un examen.'; } }),
      tableau({ valeurs: D.suite(0, 15), min: 43, pas: 7, legende: 'Nombre de livres', texte: function (n) { return 'On a demandé à ' + n + ' adolescents : « Combien de livres as-tu lus en un an, sans compter les livres lus pour l’école ? »'; } })
    ];
  };

  const exo = {
    id: '3N9s5ex1',
    titre: 'Quartiles',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice', 'brouillon'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il reste des cases vides !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // Une liste pour les questions 1 à 3 : effectif 23, 27… 43 (multiple de 4, plus 3), médiane et quartiles différents de leurs voisins
    preparer: function (alea) {
      const D = MEP.donnees3N9;
      return D.jusqua(function () { const l = []; for (let i = 23 + 4 * alea.entier(0, 5); i > 0; i--) l.push(alea.entier(0, 99)); return D.ranger(l); },
        function (b) { const k = (b.length - 3) / 4; return [k, 2 * k + 1, 3 * k + 2].every(function (i) { return b[i - 1] < b[i] && b[i] < b[i + 1]; }); });
    },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Exemple : 3 ; 5 ; 8 ; 9 ; 12 ; 13 ; 17 ; 18 ; 21 ; 24 ; 30 (11 valeurs rangées dans l’ordre croissant).'),
        liste(['11 = 5 + 1 + 5 : la médiane est la 6ᵉ valeur, 13.', 'Première partie, avant la médiane : 3 ; 5 ; 8 ; 9 ; 12. Sa médiane est la 3ᵉ valeur, 8 : c’est le premier quartile.', 'Deuxième partie, après la médiane : 17 ; 18 ; 21 ; 24 ; 30. Sa médiane est la 3ᵉ valeur, 21 : c’est le troisième quartile.']),
        p('Au moins un quart des valeurs sont inférieures ou égales au premier quartile ; au moins trois quarts sont inférieures ou égales au troisième quartile.'), p('Avec un tableau d’effectifs, calcule d’abord les effectifs cumulés croissants pour trouver chaque valeur.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
