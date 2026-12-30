/*
 * 4N7s2ex3.js — « Comparer des fréquences »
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
    const S = MEP.stats, V = MEP.series4N7, T = S.T;
    const jusqua = MEP.fractions.jusqua, F = function (p) { const d = MEP.fractions.pgcd(p, 100); return MEP.fractions.fr(p / d, 100 / d); };
    const dec = function (p) { return T(MEP.decimal(p, 2)); };
    // Une fréquence p (en centièmes) écrite en pourcentage, en décimal ou en fraction, et sa conversion en décimal
    const ECRIRE = { pc: function (p) { return p + ' %'; }, dec: dec, fr: F };
    const CONVERTIR = { pc: function (p) { return p + ' % = ' + dec(p); }, fr: function (p) { const d = MEP.fractions.pgcd(p, 100); return [F(p), ' = ' + p / d + ' ÷ ' + 100 / d + ' = ' + dec(p)]; } };
    const deux = function (o) {
      return V.choix({ tirer: function (alea) { return jusqua(function () { return { a: 5 * alea.entier(o.a[0], o.a[1]), b: 5 * alea.entier(o.b[0], o.b[1]) }; }, function (q) { return q.a !== q.b && (o.genres[0] !== 'fr' || q.a !== 50); }); },
        texte: function (q) { return [o.phrase(ECRIRE[o.genres[0]](q.a), ECRIRE[o.genres[1]](q.b)), o.question]; }, choix: o.choix, bonne: function (q) { return q.a > q.b ? 0 : 1; },
        dire: function (q) { return ['On écrit les deux fréquences sous forme décimale.'].concat([CONVERTIR[o.genres[0]](q.a)], o.genres[1] === 'dec' ? [] : [CONVERTIR[o.genres[1]](q.b)], dec(q.a) + (q.a > q.b ? ' > ' : ' < ') + dec(q.b) + ' : la bonne réponse est « ' + o.choix[q.a > q.b ? 0 : 1] + ' ».'); } });
    };
    const trois = function (o) {
      return V.choix({ tirer: function (alea) { return { p: jusqua(function () { return o.tirer(alea); }, S.distincts) }; },
        texte: function (q) { return [o.dit, V.tab([[o.legende].concat(o.noms, 'Total'), ['Fréquence', F(q.p[0]), q.p[1] + ' %', dec(q.p[2]), '100 %']]), o.question]; }, choix: o.noms, bonne: function (q) { return q.p.indexOf(Math[o.grand ? 'max' : 'min'].apply(null, q.p)); },
        dire: function (q) { const x = Math[o.grand ? 'max' : 'min'].apply(null, q.p); return ['On écrit les trois fréquences sous forme décimale.', CONVERTIR.fr(q.p[0]), CONVERTIR.pc(q.p[1]), 'La troisième est déjà écrite sous forme décimale : ' + dec(q.p[2]) + '.', 'La plus ' + (o.grand ? 'grande' : 'petite') + ' est ' + dec(x) + ' : la bonne réponse est « ' + o.noms[q.p.indexOf(x)] + ' ».']; } });
    };
    return [
      deux({ genres: ['pc', 'dec'], a: [4, 12], b: [6, 14], choix: ['La quatrième A', 'La quatrième B'], question: 'D’après ces données, quelle classe a moins bien réussi ce devoir ?',
        phrase: function (x, y) { return ['Dans la classe de quatrième A, ' + x + ' des élèves n’ont pas eu la moyenne en maths au dernier devoir surveillé. En quatrième B, la fréquence des élèves qui n’ont pas eu la moyenne à ce même devoir est ' + y + '.']; } }),
      deux({ genres: ['fr', 'dec'], a: [3, 7], b: [3, 7], choix: ['Les salariés de plus de 50 ans', 'Les salariés de moins de 25 ans'], question: 'Entre ces deux groupes, quel est celui qui a le plus grand effectif ?',
        phrase: function (x, y) { return ['Dans une entreprise, ', x, ' des salariés ont plus de 50 ans. La fréquence des salariés de cette entreprise qui ont moins de 25 ans est ' + y + '.']; } }),
      deux({ genres: ['fr', 'pc'], a: [3, 7], b: [3, 7], choix: ['Lundi', 'Mardi'], question: 'Quel jour l’usine comptait-elle le plus de grévistes ?',
        phrase: function (x, y) { return ['Dans une usine, ', x, ' des ouvriers étaient grévistes le lundi et ' + y + ' des ouvriers étaient grévistes le mardi.']; } }),
      trois({ legende: 'Taille T (en cm)', noms: ['T < 160', '160 ≤ T < 170', '170 ≤ T'], dit: 'Le tableau donne la répartition, en fréquences, des élèves d’un collège suivant leur taille.', question: 'Quelle classe d’élèves a le plus petit effectif ?',
        tirer: function (alea) { const a = 2 * alea.entier(5, 20), c = 2 * alea.entier(10, 30); return [a, 100 - a - c, c]; } }),
      trois({ grand: true, legende: 'Âge A (en années)', noms: ['A < 30', '30 ≤ A < 50', '50 ≤ A'], dit: 'Le tableau donne la répartition, en fréquences, des employés d’une entreprise suivant leur âge.', question: 'Quelle classe d’employés a le plus grand effectif ?',
        tirer: function (alea) { const a = 5 * alea.entier(2, 7), c = alea.entier(15, 55); return [a, 100 - a - c, c]; } })
    ];
  };

  const exo = {
    id: '4N7s2ex3',
    titre: 'Comparer des fréquences',
    questions: 5,
    essais: 1,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    remarques: { vide: 'Il faut sélectionner une réponse !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Pour comparer des fréquences, on les écrit toutes sous la même forme, par exemple sous forme décimale.'), V.liste(['Un pourcentage : 85 % = 85 ÷ 100 = 0,85.', ['Une fraction : ', MEP.fractions.fr(7, 8), ' = 7 ÷ 8 = 0,875.'], 'On compare : 0,85 < 0,875.']),
        p('Attention au nombre de chiffres : 0,9 est plus grand que 0,875, car 0,9 = 0,900.'), p('Quand l’effectif total est le même, la plus grande fréquence correspond au plus grand effectif.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
