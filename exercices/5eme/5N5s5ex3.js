/*
 * 5N5s5ex3.js — « Problèmes complexes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  const E = function (n) { return MEP.problemes6N5.euros(n); };
  const jusqua = function (f, si) { return MEP.fractions.jusqua(f, si); };
  const P = function (n) { return MEP.problemes6N5.prix(n); };
  // n objets de valeur a chacun ; combien d'objets de valeur b pour le même total ?
  const probleme = function (tirer, texte, unite, dire) {
    return {
      tirer: tirer, texte: function (q) { return texte(q).concat('Réponse : {reponse} ' + unite); },
      reponses: function (q) { return { reponse: [q.r === undefined ? MEP.nb(q.n).fois(q.a).divise(q.b) : q.r] }; },
      dire: function (q) { return dire(q, MEP.nb(q.n).fois(q.a), T(MEP.nb(q.n).fois(q.a).divise(q.b))); }
    };
  };
  const calculs = function (q, t, r, total, fin) { return [q.n + ' × ' + T(q.a) + ' = ' + T(t) + '. ' + total + T(t) + ' ' + fin[0], T(t) + ' ÷ ' + T(q.b) + ' = ' + r + '. ' + fin[1]]; };

  const PROBLEMES = [
    probleme(function (alea) { const b = alea.entier(15, 20); return { n: b * alea.entier(20, 50), a: alea.entier(7, 10), b: b }; },
      function (q) { return ['On dispose de ' + T(q.n) + ' rails de ' + q.a + ' m.', 'Combien faut-il de rails de ' + q.b + ' m pour les remplacer ?']; }, 'rails',
      function (q, t, r) { return calculs({ n: T(q.n), a: q.a, b: q.b }, t, r, 'La longueur totale est ', ['m.', 'Il faut ' + r + ' rails de ' + q.b + ' m.']); }),
    probleme(function (alea) { const b = alea.entier(5, 6); return { n: b * alea.entier(5, 15), a: alea.entier(2, 4), b: b }; },
      function (q) { return ['Un camion qui transporte ' + q.a + ' t fait ' + q.n + ' voyages pour emporter des déblais.', 'Combien de voyages auraient suffi avec un camion qui transporte ' + q.b + ' t ?']; }, 'voyages',
      function (q, t, r) { return calculs(q, t, r, 'La masse de déblais à transporter est ', ['t.', r + ' voyages auraient suffi.']); }),
    probleme(function (alea) { return Object.assign({ n: 12 * alea.entier(8, 10) }, jusqua(function () { return { a: 25 * alea.entier(2, 3), b: 25 * alea.entier(2, 4) }; }, function (q) { return q.a !== q.b; })); },
      function (q) { return ['Avec le jus d’un tonneau, on a rempli ' + q.n + ' bouteilles de ' + q.a + ' cL.', 'Combien de bouteilles ' + (q.b === 100 ? 'd’un litre' : 'de ' + q.b + ' cL') + ' aurait-on pu remplir ?']; }, 'bouteilles',
      function (q, t, r) { return calculs(q, t, r, 'Le volume de jus est ', ['cL.' + (q.b === 100 ? ' Une bouteille d’un litre contient 100 cL.' : ''), 'On aurait pu remplir ' + r + ' bouteilles.']); }),
    probleme(function (alea) { // a et b en centimes au tirage
      const x = jusqua(function () { const c = alea.entier(2, 8); return { c: c, n: c * alea.entier(2, 6), u: alea.entier(100, 250), m: alea.entier(3, 8) }; }, function (v) { return v.n < 20 && v.c * v.u > 400 && v.m !== v.c; });
      return { n: x.n, a: d(x.u * x.m, 2), b: d(x.u * x.c, 2) };
    }, function (q) { return ['Avec son argent de poche, Pierre peut acheter exactement ' + q.n + ' livres à ' + E(q.a) + ' chacun.', 'Combien peut-il acheter de livres à ' + E(q.b) + ' chacun ?']; }, 'livres',
      function (q, t, r) { return [q.n + ' × ' + P(q.a) + ' = ' + P(t) + '. Pierre dispose de ' + E(t) + '.', P(t) + ' ÷ ' + P(q.b) + ' = ' + r + '. Il peut acheter ' + r + ' livres à ' + E(q.b) + '.']; }),
    Object.assign(probleme(function (alea) {
      return jusqua(function () { const c = alea.entier(2, 9), k = alea.entier(2, 6), u = alea.entier(8, 15), m = alea.entier(3, 8); return { n: c * k, a: u * m, b: u * c, r: c * k - k * m }; }, function (q) { return q.n < 30 && q.b > q.a && 2 * q.b < 3 * q.a; });
    }, function (q) { return ['Un collectionneur vend ' + q.n + ' pièces de sa collection à ' + q.a + ' € l’une.', 'S’il les avait vendues à ' + q.b + ' € l’une, combien de pièces aurait-il pu garder tout en gagnant la même somme ?']; }, 'pièces',
      function (q, t, r) { return calculs(q, t, r, 'La vente lui a rapporté ', ['€.', 'Il aurait suffi de vendre ' + r + ' pièces.']).concat(q.n + ' − ' + r + ' = ' + q.r + '. Il aurait pu garder ' + q.r + ' pièce' + (q.r > 1 ? 's' : '') + '.'); }),
    { pieges: function (q) { return 2 * q.r === q.n ? [] : [[{ reponse: MEP.saisi(q.n - q.r) }, 'reste']]; } })
  ];

  const exo = {
    id: '5N5s5ex3',
    titre: 'Problèmes complexes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', reste: 'Faux ! Relis la question : on demande combien de pièces il aurait gardées.' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.grandeurs.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.grandeurs.solution(exo, q); },
    explication: function (q) { return MEP.grandeurs.explication(exo, q); },
    consigne: function (q, champ) { return MEP.grandeurs.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.grandeurs.saisie(exo, q); },
    regles: function (zone) { MEP.grandeurs.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Dans ces problèmes, une quantité totale ne change pas. Cherche-la d’abord.'), p('Exemple : pour carreler une bande, on a posé 40 carreaux de 15 cm. Combien aurait-il fallu de carreaux de 20 cm ?'),
        liste(['La longueur totale : 40 × 15 = 600, donc 600 cm.', 'Le nombre de carreaux de 20 cm : 600 ÷ 20 = 30.', 'Il aurait fallu 30 carreaux.']), p('Attention : si les carreaux sont plus grands, il en faut moins. Le nombre de carreaux n’est pas proportionnel à leur longueur.'), p('Relis la question à la fin : ta réponse est-elle bien le nombre demandé ?'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
