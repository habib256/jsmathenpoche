/*
 * 4N7s2ex4.js — « Utiliser la fréquence »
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
    const jusqua = MEP.fractions.jusqua, F = MEP.fractions, dec = function (p) { return T(MEP.decimal(p, 2)); };
    // Effectifs possibles pour que la fréquence soit un nombre décimal
    const GARCONS = { 20: [8, 12, 14, 15], 24: [18], 25: [5, 10, 15, 20], 30: [9, 12, 18, 21, 24] };
    const EXACTS = { 20: [4, 5, 6, 7, 8, 10, 12, 14, 15], 24: [3, 6, 9, 12, 15], 25: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], 28: [7, 14, 21], 30: [3, 6, 9, 12, 15, 18] };
    const simple = function (a, b) { const d = F.pgcd(a, b); return F.fr(a / d, b / d); }, fraction = function (a, b) { const d = F.pgcd(a, b); return [a / d, b / d]; };
    // Deux effectifs a sur ta et b sur tb, de totaux différents : le plus grand effectif a la plus petite fréquence.
    const croises = function (alea, totaux) {
      return jusqua(function () { const l = alea.parmi(2, totaux); return { ta: l[0], a: alea.un(EXACTS[l[0]]), tb: l[1], b: alea.un(EXACTS[l[1]]) }; }, function (q) { return (q.a - q.b) * (q.a * q.tb - q.b * q.ta) < 0; });
    };
    const comparer = function (q) { const l = [[q.a, q.ta], [q.b, q.tb]].map(function (x) { return x[0] + ' ÷ ' + x[1] + S.signe(x[0], x[1], 3); }); return ['Les deux classes n’ont pas le même nombre d’élèves : on compare les fréquences.', 'Quatrième A : ' + l[0] + '.', 'Quatrième B : ' + l[1] + '.']; };
    const plusFrequent = function (q) { return q.a * q.tb > q.b * q.ta ? 0 : 1; }, CLASSES = ['Quatrième A', 'Quatrième B'], TAILLES = ['T < 150', '150 ≤ T < 160', '160 ≤ T < 170', '170 ≤ T'];
    const partager = function (alea, n, c, t) { // le reste de la classe, réparti entre les trois autres tailles
      const r = jusqua(function () { const x = alea.entier(1, t - n), y = alea.entier(1, t - n); return [x, y, t - n - x - y]; }, function (l) { return l[2] > 0; });
      r.splice(c, 0, n);
      return r;
    };
    return [
      { tirer: function (alea) { return jusqua(function () { const l = alea.parmi(2, [20, 24, 25, 30]); return { ta: l[0], a: alea.un(GARCONS[l[0]]), tb: l[1], b: alea.un(GARCONS[l[1]]) }; }, function (q) { return q.a !== q.b && q.a * q.tb !== q.b * q.ta; }); },
        texte: function (q, champ) { return [['Dans la classe de 4e A, il y a ' + q.ta + ' élèves et ', simple(q.a, q.ta), ' des élèves sont des garçons. Dans la classe de 4e B, il y a ' + q.tb + ' élèves et ', simple(q.b, q.tb), ' des élèves sont des garçons.'], 'Calcule le nombre de garçons dans chaque classe.', '4e A : {a} garçons', '4e B : {b} garçons'].concat(V.questions(this.choix(q), champ)); },
        reponses: function (q) { return { a: [q.a, 'Garçons de 4e A'], b: [q.b, 'Garçons de 4e B'] }; },
        choix: function (q) { return { c: { etiquette: 'Dans quelle classe y a-t-il le plus de garçons ?', choix: [['c0', '4e A'], ['c1', '4e B']], bonne: q.a > q.b ? 'c0' : 'c1' } }; },
        dire: function (q) { const x = fraction(q.a, q.ta), y = fraction(q.b, q.tb); return ['4e A : ' + x[0] + ' × ' + q.ta + ' ÷ ' + x[1] + ' = ' + q.a + ' garçons.', '4e B : ' + y[0] + ' × ' + q.tb + ' ÷ ' + y[1] + ' = ' + q.b + ' garçons.', 'Il y a plus de garçons en 4e ' + (q.a > q.b ? 'A' : 'B') + '.']; } },
      { tirer: function (alea) {
          const q = jusqua(function () { const g = alea.entier(0, 1), p = 4 * alea.entier(10, 20); return { ta: g ? 150 : 75, tb: g ? 200 : 100, p: p, r: p - alea.entier(5, 10) }; }, function (x) { return x.p * x.ta < x.r * x.tb; });
          q.a = q.p * q.ta / 100; q.b = q.r * q.tb / 100;
          return q;
        },
        texte: function (q, champ) { return ['Une bouteille A de ' + q.ta + ' cL de jus d’orange contient ' + q.p + ' % de pur jus. Une bouteille B de ' + q.tb / 100 + ' L contient ' + q.r + ' % de pur jus.', 'Calcule la quantité de pur jus d’orange dans chaque bouteille.', 'Bouteille A : {a} cL', 'Bouteille B : {b} cL'].concat(V.questions(this.choix(q), champ)); },
        reponses: function (q) { return { a: [q.a, 'Bouteille A'], b: [q.b, 'Bouteille B'] }; },
        choix: function () { return { c: { etiquette: 'Quelle bouteille contient le plus de pur jus d’orange ?', choix: [['c0', 'La bouteille A'], ['c1', 'La bouteille B']], bonne: 'c1' } }; },
        dire: function (q) { return ['Bouteille A : ' + q.p + ' × ' + q.ta + ' ÷ 100 = ' + q.a + ' cL.', 'Bouteille B : ' + q.tb / 100 + ' L = ' + q.tb + ' cL, et ' + q.r + ' × ' + q.tb + ' ÷ 100 = ' + q.b + ' cL.', 'La bouteille B contient le plus de pur jus d’orange, même si son pourcentage est plus petit : elle est plus grande.']; } },
      V.choix({ essais: 1, tirer: function (alea) {
          const q = jusqua(function () { return { ta: 25 * alea.entier(3, 6), tb: 20 * alea.entier(3, 6), p: 4 * alea.entier(12, 18), r: 5 * alea.entier(10, 15) }; }, function (x) { return x.ta !== x.tb && (x.p - x.r) * (x.p * x.ta - x.r * x.tb) < 0; });
          q.a = q.p * q.ta / 100; q.b = q.r * q.tb / 100;
          return q;
        },
        texte: function (q) { return ['Le collège Vauban compte ' + q.ta + ' élèves de quatrième, et la fréquence de ces élèves qui courent le 60 m en moins de 10 secondes est ' + dec(q.p) + '. Il y a ' + q.tb + ' élèves de quatrième au collège Vasco, et la fréquence de ces élèves qui courent le 60 m en moins de 10 secondes est ' + dec(q.r) + '.', 'Dans quel collège y a-t-il le plus grand nombre d’élèves de quatrième qui courent le 60 m en moins de 10 secondes ?']; },
        choix: ['Au collège Vauban', 'Au collège Vasco'], bonne: function (q) { return q.a > q.b ? 0 : 1; },
        dire: function (q) { return ['Collège Vauban : ' + dec(q.p) + ' × ' + q.ta + ' = ' + q.a + ' élèves.', 'Collège Vasco : ' + dec(q.r) + ' × ' + q.tb + ' = ' + q.b + ' élèves.', 'La plus grande fréquence ne donne pas ici le plus grand effectif, car les effectifs totaux sont différents.']; } }),
      V.choix({ essais: 1, tirer: function (alea) { const q = jusqua(function () { return croises(alea, [20, 24, 25, 28, 30]); }, function (x) { return x.ta - x.a > 2 && x.tb - x.b > 2; }); q.c = alea.entier(0, 3); q.la = partager(alea, q.a, q.c, q.ta); q.lb = partager(alea, q.b, q.c, q.tb); return q; },
        texte: function (q) { return ['On a relevé les tailles des élèves de deux classes de quatrième. Les résultats sont regroupés dans le tableau.', V.tab([['Taille T (en cm)'].concat(TAILLES, 'Total'), ['Effectif (4e A)'].concat(q.la, q.ta), ['Effectif (4e B)'].concat(q.lb, q.tb)]), 'Dans quelle classe de quatrième trouve-t-on le plus fréquemment des élèves dont la taille est ' + ['inférieure à 150 cm', 'dans l’intervalle 150 ≤ T < 160', 'dans l’intervalle 160 ≤ T < 170', 'supérieure ou égale à 170 cm'][q.c] + ' ?']; },
        choix: CLASSES, bonne: plusFrequent, dire: comparer }),
      V.choix({ essais: 1, tirer: function (alea) { // a et b : effectifs du groupe étudié, m = 1 s'il a la moyenne
          const q = croises(alea, [20, 24, 25, 28]); q.m = alea.entier(0, 1);
          const bas = function () { return alea.entier(2, 9); }, haut = function () { return alea.entier(10, 20); }, l = q.m ? [haut, bas] : [bas, haut];
          q.la = S.remplir(alea, [q.a, q.ta - q.a], l); q.lb = S.remplir(alea, [q.b, q.tb - q.b], l);
          return q;
        },
        texte: function (q) { return ['Voici les notes sur 20 obtenues par deux classes de quatrième au devoir commun de mathématiques.', 'Dans quelle classe les élèves ont-ils eu ' + (q.m ? 'le plus' : 'le moins') + ' fréquemment la moyenne, c’est-à-dire 10 ou plus ?']; },
        choix: CLASSES, bonne: plusFrequent,
        dire: function (q) { return [q.m ? 'On compte les notes de 10 à 20 : ' + q.a + ' en 4e A et ' + q.b + ' en 4e B.' : 'On compte les notes inférieures à 10 : ' + q.a + ' en 4e A et ' + q.b + ' en 4e B. On cherche la classe où elles sont les plus fréquentes.'].concat(comparer(q)); },
        figure: function (q, zone) { zone.append(S.liste(q.la, 'Quatrième A (' + q.ta + ' élèves). Touche une note pour la barrer.'), S.liste(q.lb, 'Quatrième B (' + q.tb + ' élèves). Touche une note pour la barrer.')); return null; } })
    ];
  };

  const exo = {
    id: '4N7s2ex4',
    titre: 'Utiliser la fréquence',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut aussi répondre à la dernière question !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', choixFaux: 'Tes calculs sont justes, mais la dernière réponse est fausse !', e1: 'Une erreur !', e2: 'Deux erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Exemple : au club A, 30 % des 60 adhérents sont des adultes. Au club B, 25 % des 80 adhérents sont des adultes.'), V.liste(['Pour calculer un effectif : club A, 30 × 60 ÷ 100 = 18 adultes ; club B, 25 × 80 ÷ 100 = 20 adultes.', 'Le nombre d’adultes est plus grand au club B, mais leur fréquence est plus grande au club A.', 'Une question sur le nombre se résout en comparant les effectifs.', '« Le plus fréquemment » : on compare les fréquences. Fréquence = effectif ÷ effectif total.']),
        p('Attention aux unités : 1 L = 100 cL.'));
    }
  };

  // Certaines questions n'ont qu'un essai : chaque question est un temps, avec les fonctions de 5N6commun.js.
  exo.tirer = function (numero, alea, partie) { return MEP.stats.tirer(exo, numero, alea, partie); };
  exo.temps = function (q) { return MEP.series4N7.temps(exo, q); };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
