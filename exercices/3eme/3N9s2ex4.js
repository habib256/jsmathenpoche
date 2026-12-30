/*
 * 3N9s2ex4.js — « Médiane et tableau d’effectifs »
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
    const D1 = { classes: 6, haut: 15, max: 15 }, CUMUL = 'Effectif cumulé croissant', rangs = D.suite(1, 6);
    const effectifs = function (alea, o, total) { return D.effectifs(alea, Object.assign({}, o, { total: function () { return total(alea); } })); };
    const D3 = { classes: 6, haut: 89, max: 88, si: function (n) { return n[5] < n[4]; } }, D4 = { classes: 8, haut: [8, 8, 7, 8, 8, 8, 8], max: 8 };
    // o : { tirage, total(alea), noms(q), legende, texte(total), demande, unite, remplir: la ligne des cumuls est à compléter, tirer: données en plus }
    const problemeMediane = function (o) {
      const M = function (q) { return D.mediane(D.deplier(o.noms(q), q.n)); };
      return {
        tirer: function (alea) { return Object.assign({ n: effectifs(alea, o.tirage, o.total) }, o.tirer ? o.tirer(alea) : {}); },
        texte: function (q, champ) { return [o.texte(D.somme(q.n)), o.remplir ? D.debout([[o.legende].concat(o.noms(q)), ['Effectif'].concat(q.n), [CUMUL].concat(rangs.map(function (i) { return champ('c' + i); }))]) : D.tableau([[o.legende].concat(o.noms(q)), ['Effectif'].concat(q.n)]), o.demande + ' {' + (o.remplir ? 'm' : 'reponse') + '}' + (o.unite ? ' ' + o.unite : '')]; },
        rep: function (q) {
          const r = {}, m = Object.assign({ genre: 'nombre', etiquette: 'Médiane' }, M(q));
          if (!o.remplir) return { reponse: m };
          D.cumuls(q.n).forEach(function (v, i) { r['c' + (i + 1)] = { v: v, genre: 'entier', etiquette: 'Effectif cumulé, ' + o.noms(q)[i] }; });
          r.m = m;
          return r;
        },
        dire: function (q) {
          const c = D.cumuls(q.n), t = c[c.length - 1], m = M(q), k = Math.ceil(t / 2), noms = o.noms(q), ou = function (r) { return noms[c.findIndex(function (v) { return v >= r; })]; };
          return ['Effectifs cumulés croissants : ' + c.join(' ; ') + '. L’effectif total est ' + t + '.', D.direMediane(t, m, o.unite), t % 2 ? 'En effet, l’effectif cumulé dépasse ou atteint ' + k + ' pour la première fois à la valeur ' + ou(k) + '.' : 'En effet, l’effectif cumulé dépasse ou atteint ' + k + ' pour la première fois à la valeur ' + ou(k) + ', et ' + (k + 1) + ' à la valeur ' + ou(k + 1) + '.' + (m.de.egale(m.a) ? '' : ' Tout nombre compris entre ' + T(m.de) + ' et ' + T(m.a) + ' convient aussi.')];
        }
      };
    };
    const fixes = function (l) { return function () { return l; }; }, D2 = { classes: 6, haut: [18, 18, 17, 18, 18], max: 15 }, grand = function (alea) { return alea.entier(45, 89); };
    return [
      problemeMediane({ remplir: true, tirage: D1, total: function (alea) { return 41 + 2 * alea.entier(0, 29); }, noms: fixes(rangs), legende: 'Face', texte: function (t) { return 'Après avoir lancé ' + t + ' fois un dé à 6 faces, Matthieu a obtenu les résultats suivants. Complète les effectifs cumulés croissants.'; }, demande: 'Quelle est la médiane de cette série ?' }),
      problemeMediane({ remplir: true, tirage: D2, total: function (alea) { return 50 + 2 * alea.entier(0, 24); }, tirer: function (alea) { return { age: alea.entier(12, 41) }; }, noms: function (q) { return rangs.map(function (i) { return q.age + i; }); }, legende: 'Âge (ans)', texte: function () { return 'Le tableau donne la répartition d’un groupe de personnes en fonction de leur âge. Complète les effectifs cumulés croissants.'; }, demande: 'Quel est l’âge médian de ce groupe de personnes ?', unite: 'ans' }),
      problemeMediane({ remplir: true, tirage: D3, total: function (alea) { return alea.entier(250, 499); }, noms: fixes(D.suite(0, 5)), legende: 'Nombre d’enfants', texte: function () { return 'On a relevé le nombre d’enfants de moins de 20 ans dans les familles d’un village de France. Complète les effectifs cumulés croissants.'; }, demande: 'Quel est le nombre médian d’enfants de moins de 20 ans par famille dans ce village ?' }),
      problemeMediane({ tirage: D4, total: grand, noms: fixes(D.suite(0, 7)), legende: 'Nombre de buts', texte: function () { return 'Le tableau des effectifs a été obtenu lors d’une enquête statistique concernant le nombre de buts marqués lors des rencontres d’un tournoi de football.'; }, demande: 'Quel est le nombre médian de buts marqués lors de ce tournoi ?' }),
      problemeMediane({ tirage: D4, total: grand, noms: fixes(D.suite(40, 47)), legende: 'Diamètre (mm)', texte: function () { return 'Le tableau des effectifs a été obtenu lors d’un relevé statistique effectué sur une machine chargée de calibrer des fruits.'; }, demande: 'Quel est le diamètre médian des fruits calibrés par cette machine ?', unite: 'mm' })
    ];
  };

  const exo = {
    id: '3N9s2ex4',
    titre: 'Médiane et tableau d’effectifs',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il reste des cases vides !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Exemple : voici les distances parcourues par des élèves pendant un test d’endurance.'), D.debout([['Distance (m)', '1 600', '1 800', '2 000', '2 200'], ['Effectif', '4', '3', '7', '5'], ['Effectif cumulé croissant', '4', '7', '14', '19']]),
        liste(['L’effectif total est 19 : 19 = 9 + 1 + 9. On cherche la distance du 10ᵉ élève.', '7 élèves ont parcouru 1 800 m ou moins : ce n’est pas assez. 14 élèves ont parcouru 2 000 m ou moins.', 'Le 10ᵉ élève est donc parmi ceux qui ont parcouru 2 000 m : la médiane est 2 000 m.']),
        p('Si l’effectif total est pair, par exemple 20, on cherche les 10ᵉ et 11ᵉ valeurs. Si elles sont différentes, on peut prendre leur moyenne.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
