/*
 * 4N6s1ex3.js — « Problèmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  const E = function (n) { return MEP.problemes6N5.euros(n); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  const jusqua = function (tirage, condition) { return MEP.fractions.jusqua(tirage, condition); };
  const SITUATION = 'Dans chaque problème, on suppose qu’il s’agit d’une situation de proportionnalité.';
  const coute = function (masse) { return masse.compare(2) < 0 ? ' coûte ' : ' coûtent '; };
  // enonce(q) et question(q) -> phrases ; valeur(q) ; unite
  const probleme = function (o) {
    return {
      tirer: o.tirer, dire: o.dire,
      texte: function (q) { return [SITUATION].concat(o.enonce(q), 'Réponse : {reponse}' + (o.unite ? ' ' + o.unite : '')); },
      reponses: function (q) { return { reponse: [o.valeur(q), 'Ta réponse', o.unite === '€' ? 'prix' : ''] }; }
    };
  };

  const PROBLEMES = [
    // prix d'un cahier, puis de n cahiers
    probleme({ unite: '€', tirer: function (alea) { return jusqua(function () { return { p: alea.entier(4, 6), n: alea.entier(3, 7) }; }, function (t) { return t.p !== t.n; }); },
      enonce: function (q) { return 'Un cahier coûte ' + q.p + ' €. Combien coûtent ' + q.n + ' cahiers ?'; }, valeur: function (q) { return q.n * q.p; },
      dire: function (q) { return [q.n + ' cahiers coûtent ' + q.n + ' fois plus qu’un cahier : ' + q.n + ' × ' + q.p + ' = ' + q.n * q.p + '. Ils coûtent ' + q.n * q.p + ' €.']; } }),
    probleme({ unite: 'kg', tirer: function (alea) { return { n: alea.entier(5, 10), m: alea.entier(4, 5) }; },
      enonce: function (q) { return q.n + ' assiettes identiques ont une masse totale de ' + T(d(q.n * q.m, 1)) + ' kg. Quelle est la masse d’une assiette ?'; }, valeur: function (q) { return d(q.m, 1); },
      dire: function (q) { return ['Une assiette a une masse ' + q.n + ' fois plus petite : ' + T(d(q.n * q.m, 1)) + ' ÷ ' + q.n + ' = ' + T(d(q.m, 1)) + '. Sa masse est ' + T(d(q.m, 1)) + ' kg.']; } }),
    probleme({ unite: '€', tirer: function (alea) { return { m: alea.entier(2, 4), p: alea.un([25, 35]), k: alea.entier(3, 4) }; },
      enonce: function (q) { return q.m + ' kg de bananes coûtent ' + E(d(q.m * q.p, 1)) + '. Combien coûtent ' + q.k * q.m + ' kg de bananes ?'; }, valeur: function (q) { return d(q.k * q.m * q.p, 1); },
      dire: function (q) { const v = d(q.m * q.p, 1), r = v.fois(q.k); return [q.k * q.m + ' kg, c’est ' + q.k + ' fois plus que ' + q.m + ' kg. Le prix est donc ' + q.k + ' fois plus grand : ' + q.k + ' × ' + T(v) + ' = ' + T(r) + '. Ils coûtent ' + E(r) + '.']; } }),
    // a = c × i cubes, puis b = c × j cubes ; b ÷ a n'est pas un nombre simple
    probleme({ unite: 'cm', tirer: function (alea) { return jusqua(function () { return { c: alea.entier(3, 4), i: alea.un([3, 7, 9]), j: alea.entier(4, 11), h: alea.entier(3, 7) }; }, function (t) { return t.j > t.i && 100 * t.j % t.i !== 0; }); },
      enonce: function (q) { return 'Une pile de ' + q.c * q.i + ' cubes identiques a une hauteur de ' + q.c * q.i * q.h + ' cm. Quelle est la hauteur d’une pile de ' + q.c * q.j + ' de ces cubes ?'; }, valeur: function (q) { return q.c * q.j * q.h; },
      dire: function (q) { const a = q.c * q.i; return [a + ' ÷ ' + q.i + ' = ' + q.c + ' : une pile de ' + q.c + ' cubes est ' + q.i + ' fois moins haute. ' + a * q.h + ' ÷ ' + q.i + ' = ' + q.c * q.h + ' : elle mesure ' + q.c * q.h + ' cm.', q.c * q.j + ' ÷ ' + q.c + ' = ' + q.j + ' : la pile de ' + q.c * q.j + ' cubes est ' + q.j + ' fois plus haute que celle de ' + q.c + ' cubes. ' + q.j + ' × ' + q.c * q.h + ' = ' + q.c * q.j * q.h + ' : elle mesure ' + q.c * q.j * q.h + ' cm.']; } }),
    probleme({ unite: 'crayons', tirer: function (alea) { return { n: alea.un([5, 6, 8, 9, 10]) }; },
      enonce: function (q) { return 'Un lot de ' + q.n + ' crayons identiques coûte 7 €. Un lot de ' + 2 * q.n + ' de ces crayons coûte 14 €. Combien y a-t-il de crayons dans un lot à 21 € ?'; }, valeur: function (q) { return 3 * q.n; },
      dire: function (q) { return ['On remarque que 21 = 7 + 14. On ajoute les nombres de crayons : ' + q.n + ' + ' + 2 * q.n + ' = ' + 3 * q.n + '. Il y a ' + 3 * q.n + ' crayons dans le lot à 21 €.']; } }),
    // v : vingtièmes de litre dans un verre
    probleme({ unite: 'L', tirer: function (alea) { return { n: 2 * alea.entier(2, 5), v: alea.entier(4, 7) }; },
      enonce: function (q) { return 'Avec ' + T(d(5 * q.v * q.n, 2)) + ' L d’eau, on remplit exactement ' + q.n + ' verres identiques. Quel volume d’eau faut-il pour remplir exactement ' + 3 * q.n / 2 + ' verres ?'; }, valeur: function (q) { return d(5 * q.v * q.n, 2).fois('1,5'); },
      dire: function (q) { const v = d(5 * q.v * q.n, 2); return ['1,5 × ' + q.n + ' = ' + 3 * q.n / 2 + ' : il y a 1,5 fois plus de verres. Il faut donc 1,5 fois plus d’eau : 1,5 × ' + T(v) + ' = ' + T(v.fois('1,5')) + '. Il faut ' + T(v.fois('1,5')) + ' L d’eau.']; } }),
    // m et n en dixièmes de kilogramme, p en dixièmes d'euro
    probleme({ unite: '€', tirer: function (alea) { return jusqua(function () { return { m: alea.entier(3, 7), n: alea.entier(5, 15), p: 10 * alea.entier(8, 13) + 5 }; }, function (t) { return t.n % t.m !== 0; }); },
      enonce: function (q) { return T(d(q.m, 1)) + ' kg d’un fromage coûte ' + E(d(q.m * q.p, 2)) + '. Combien ' + coute(d(q.n, 1)).trim() + ' ' + T(d(q.n, 1)) + ' kg de ce fromage ?'; }, valeur: function (q) { return d(q.n * q.p, 2); },
      dire: function (q) { const m = T(d(q.m, 1)), n = d(q.n, 1), r = d(q.n * q.p, 2); return [T(d(q.m * q.p, 2)) + ' ÷ ' + m + ' = ' + T(d(q.p, 1)) + ' : 1 kg de ce fromage coûte ' + E(d(q.p, 1)) + '.', T(n) + ' × ' + T(d(q.p, 1)) + ' = ' + T(r) + ' : ' + T(n) + ' kg' + coute(n) + E(r) + '.']; } }),
    probleme({ unite: 'L', tirer: function (alea) { return { h: 2 * alea.entier(1, 3), v: alea.entier(3, 6) }; },
      enonce: function (q) { return 'Un robinet fuit toujours au même rythme. Il laisse échapper ' + T(d(q.h * q.v, 1)) + ' L d’eau en ' + q.h + ' heures. Quel volume d’eau s’échappe en ' + 5 * q.h / 2 + ' heures ?'; }, valeur: function (q) { return d(q.h * q.v, 1).fois('2,5'); },
      dire: function (q) { const v = d(q.h * q.v, 1); return ['2,5 × ' + q.h + ' = ' + 5 * q.h / 2 + ' : la durée est 2,5 fois plus grande. Le volume est donc 2,5 fois plus grand : 2,5 × ' + T(v) + ' = ' + T(v.fois('2,5')) + '. Il s’échappe ' + T(v.fois('2,5')) + ' L d’eau.']; } }),
    probleme({ unite: 'mm³', tirer: function (alea) { return jusqua(function () { return { a: 5 * alea.entier(3, 8), b: 5 * alea.entier(9, 14), v: alea.entier(3, 11) }; }, function (t) { return 2 * t.b % t.a !== 0; }); },
      enonce: function (q) { return 'Une chambre à air fuit toujours au même rythme. Elle laisse échapper ' + T(d(q.a * q.v, 1)) + ' mm³ d’air en ' + q.a + ' minutes. Quel volume d’air s’échappe en ' + q.b + ' minutes ?'; }, valeur: function (q) { return d(q.b * q.v, 1); },
      dire: function (q) { const v = T(d(q.v, 1)); return [T(d(q.a * q.v, 1)) + ' ÷ ' + q.a + ' = ' + v + ' : il s’échappe ' + v + ' mm³ d’air par minute.', v + ' × ' + q.b + ' = ' + T(d(q.b * q.v, 1)) + ' : en ' + q.b + ' minutes, il s’échappe ' + T(d(q.b * q.v, 1)) + ' mm³ d’air.']; } }),
    // a et b en dixièmes de kilogramme, a + b entier ; p en dixièmes d'euro
    probleme({ unite: '€', tirer: function (alea) { return jusqua(function () { const a = alea.un([15, 20, 25]); return { a: a, b: 10 * alea.entier(2, 4) - a, p: alea.entier(21, 29) }; }, function (t) { return t.b > 0 && t.b !== t.a && t.p !== 25; }); },
      enonce: function (q) { return 'Aurélie a acheté ' + T(d(q.a, 1)) + ' kg de pommes pour ' + E(d(q.a * q.p, 2)) + '. Benoît a acheté ' + T(d(q.b, 1)) + ' kg de ces mêmes pommes pour ' + E(d(q.b * q.p, 2)) + '. Combien vais-je payer pour ' + (q.a + q.b) / 10 + ' kg de ces pommes ?'; }, valeur: function (q) { return d((q.a + q.b) * q.p, 2); },
      dire: function (q) { const r = d((q.a + q.b) * q.p, 2); return ['On remarque que ' + (q.a + q.b) / 10 + ' = ' + T(d(q.a, 1)) + ' + ' + T(d(q.b, 1)) + '. On ajoute donc les prix : ' + T(d(q.a * q.p, 2)) + ' + ' + T(d(q.b * q.p, 2)) + ' = ' + T(r) + '. Je vais payer ' + E(r) + '.']; } })
  ];

  const exo = {
    id: '4N6s1ex3',
    titre: 'Problèmes',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('Dans une situation de proportionnalité, il y a plusieurs façons de calculer. Choisis la plus simple.'),
        liste(['Multiplier : 3 kg de cerises coûtent 18 €. 12 kg, c’est 4 fois plus, donc 4 × 18 = 72, soit 72 €.',
          'Ajouter : 3 kg coûtent 18 € et 12 kg coûtent 72 €. 15 = 3 + 12, donc 15 kg coûtent 18 + 72 = 90, soit 90 €.',
          'Passer par l’unité : 18 ÷ 3 = 6, donc 1 kg coûte 6 €. Alors 7 kg coûtent 7 × 6 = 42, soit 42 €.']),
        p('Tu peux aussi ranger les nombres dans un tableau :'), MEP.n6.tableau(['Masse (kg)', 'Prix (€)'], [[3, 18], [12, 72], [15, 90], [7, 42]], 6));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
