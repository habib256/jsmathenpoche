/*
 * 6N5s0ex2.js — « Recettes »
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

  const PROBLEMES = [
    {
      texte: function () { return ['Pour la pâte à crêpes, on mélange 200 g de farine de blé noir et 50 cL d’eau.', 'Quelle masse de farine faut-il pour 100 cL d’eau ?', 'Réponse : {reponse} g']; },
      reponses: function () { return { reponse: [400] }; },
      dire: function () { return ['Solution 1 : 100 cL, c’est 2 fois plus que 50 cL. Il faut aussi 2 fois plus de farine : 2 × 200 = 400, donc 400 g.', 'Solution 2 : 200 = 4 × 50. Le nombre de grammes de farine est 4 fois le nombre de centilitres d’eau : 4 × 100 = 400, donc 400 g.']; }
    },
    { // recette pour 3 × p personnes : 1 œuf, 20 g de sucre et 40 g de farine par personne
      tirer: function (alea) { return { p: alea.entier(3, 6) }; },
      texte: function (q) {
        const n = 3 * q.p;
        return ['Recette d’un gâteau pour ' + n + ' personnes : ' + 40 * n + ' g de farine, ' + 20 * n + ' g de sucre et ' + n + ' œufs.', 'Quelles quantités faut-il pour ' + q.p + ' personnes ?', 'Farine : {farine} g', 'Sucre : {sucre} g', 'Œufs : {oeufs}'];
      },
      reponses: function (q) { return { farine: [40 * q.p, 'Farine, en grammes'], sucre: [20 * q.p, 'Sucre, en grammes'], oeufs: [q.p, 'Nombre d’œufs'] }; },
      dire: function (q) {
        const n = 3 * q.p;
        return ['Solution 1 : ' + n + ' ÷ 3 = ' + q.p + '. Il y a 3 fois moins de personnes, donc il faut 3 fois moins de chaque ingrédient. Farine : ' + 40 * n + ' ÷ 3 = ' + 40 * q.p + ' ; sucre : ' + 20 * n + ' ÷ 3 = ' + 20 * q.p + ' ; œufs : ' + n + ' ÷ 3 = ' + q.p + '.',
          'Solution 2 : il faut autant d’œufs que de personnes. La masse de sucre, en grammes, est 20 fois le nombre de personnes : 20 × ' + q.p + ' = ' + 20 * q.p + '. La masse de farine est le double de celle du sucre : ' + 40 * q.p + '.'];
      }
    },
    { // même recette que la question 2 ; plusieurs réponses possibles
      tirer: function (alea, partie) { const p = 3 * partie.precedentes[partie.precedentes.length - 1].p; return { p: p, f: 40 * p, s: 20 * p }; },
      texte: function (q) { return ['Le gâteau pour ' + q.p + ' personnes était fait avec ' + q.f + ' g de farine et ' + q.s + ' g de sucre. Il était trop sucré !', 'Propose des quantités de farine et de sucre pour que le prochain gâteau soit moins sucré. Plusieurs réponses sont possibles.', 'Farine : {farine} g', 'Sucre : {sucre} g']; },
      reponses: function (q) { return { farine: [q.f, 'Farine, en grammes'], sucre: [q.s - 20, 'Sucre, en grammes'] }; },
      // Moins sucré : plus de deux fois plus de farine que de sucre. Les masses restent entre le quart et le double de la recette.
      juger: function (q, v) {
        if (v.farine.compare(q.f * 2) > 0 || v.farine.fois(4).compare(q.f) < 0 || v.sucre.compare(q.s * 2) > 0 || v.sucre.fois(4).compare(q.s) < 0) return 'mesure';
        return v.farine.compare(v.sucre.fois(2)) > 0 ? 'juste' : 'sucre';
      },
      exemples: function (q) {
        const r = function (f, s) { return { farine: MEP.saisi(f), sucre: MEP.saisi(s) }; };
        return [[r(q.f, q.s), 'sucre'], [r(q.f / 2, q.s / 2), 'sucre'], [r(q.f, q.s + 10), 'sucre'], [r(q.f + 50, q.s), 'juste'], [r(q.f, q.s / 2), 'juste'], [r(3 * q.f, q.s), 'mesure'], [r(q.f, 1), 'mesure'], [{ farine: '', sucre: '5' }, 'incomplet'], [{ farine: '012', sucre: '5' }, 'zeros'], [{ farine: '1234', sucre: '5' }, 'ecriture']];
      },
      dire: function (q) { return 'Dans la recette, il y a 2 fois plus de farine que de sucre. Pour un gâteau moins sucré, il faut moins de sucre pour la même masse de farine, par exemple ' + T(q.f) + ' g de farine et ' + (q.s - 20) + ' g de sucre. On peut aussi garder ' + q.s + ' g de sucre et mettre plus de ' + T(q.f) + ' g de farine. Attention, diviser les deux masses par un même nombre donne un gâteau tout aussi sucré.'; }
    },
    { // p, 2p et 3p personnes
      tirer: function (alea) { const p = alea.entier(2, 5), c = 10 * alea.entier(10 * p, 20 * p); return { p: p, c: c, b: Math.floor(c / 20) * 10 }; },
      texte: function (q, champ) {
        return ['Voici les quantités de chocolat et de beurre pour faire des truffes pour ' + 2 * q.p + ' personnes. Complète le tableau.',
          MEP.tableauDonnees([['Nombre de personnes', q.p, 2 * q.p, 3 * q.p], ['Chocolat (g)', champ('c1'), T(q.c), champ('c3')], ['Beurre (g)', champ('b1'), T(q.b), champ('b3')]])];
      },
      reponses: function (q) { return { c1: [q.c / 2, 'Chocolat pour ' + q.p + ' personnes'], c3: [3 * q.c / 2, 'Chocolat pour ' + 3 * q.p + ' personnes'], b1: [q.b / 2, 'Beurre pour ' + q.p + ' personnes'], b3: [3 * q.b / 2, 'Beurre pour ' + 3 * q.p + ' personnes'] }; },
      dire: function (q) {
        const c = q.c / 2, b = q.b / 2;
        return ['Pour ' + q.p + ' personnes, il faut 2 fois moins de chaque ingrédient que pour ' + 2 * q.p + ' : ' + T(q.c) + ' ÷ 2 = ' + T(c) + ' et ' + T(q.b) + ' ÷ 2 = ' + T(b) + '.',
          'Solution 1 : ' + 3 * q.p + ' = ' + 2 * q.p + ' + ' + q.p + '. On ajoute les quantités : ' + T(q.c) + ' + ' + T(c) + ' = ' + T(3 * c) + ' et ' + T(q.b) + ' + ' + T(b) + ' = ' + T(3 * b) + '.',
          'Solution 2 : ' + 3 * q.p + ' = 3 × ' + q.p + '. On multiplie par 3 les quantités prévues pour ' + q.p + ' personnes.'];
      }
    },
    { // t cL de sauce ; 4 g de viande et 6 g de spaghettis par cL
      tirer: function (alea) { return { t: 20 * alea.entier(1, 4) }; },
      texte: function (q) { return ['Pour des spaghettis à la bolognaise, on mélange ' + q.t + ' cL de sauce tomate et ' + 4 * q.t + ' g de viande hachée, avec ' + 6 * q.t + ' g de spaghettis.', 'Quelles quantités faut-il avec ' + 3 * q.t / 2 + ' cL de sauce tomate ?', 'Spaghettis : {spaghettis} g', 'Viande hachée : {viande} g']; },
      reponses: function (q) { return { spaghettis: [9 * q.t, 'Spaghettis, en grammes'], viande: [6 * q.t, 'Viande hachée, en grammes'] }; },
      dire: function (q) {
        const t = 3 * q.t / 2;
        return ['Solution 1 : ' + t + ' = ' + q.t + ' + ' + q.t / 2 + '. On prend chaque quantité, plus sa moitié. Spaghettis : ' + 6 * q.t + ' + ' + 3 * q.t + ' = ' + 9 * q.t + '. Viande : ' + 4 * q.t + ' + ' + 2 * q.t + ' = ' + 6 * q.t + '.',
          'Solution 2 : le nombre de grammes de viande est 4 fois le nombre de centilitres de sauce : 4 × ' + t + ' = ' + 4 * t + '. Pour les spaghettis, c’est 6 fois : 6 × ' + t + ' = ' + 6 * t + '.'];
      }
    }
  ];

  const exo = {
    id: '6N5s0ex2',
    titre: 'Recettes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', mesure: 'Ces quantités sont trop petites ou trop grandes pour ce gâteau. Reste proche de la recette !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', sucre: 'Faux ! Avec ces quantités, le gâteau ne serait pas moins sucré.' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.problemes6N5.verifier(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.problemes6N5.exemples(exo, q); },
    autresJustes: function (q) { return q.rang === 2 ? [{ farine: MEP.saisi(q.f + 1), sucre: MEP.saisi(q.s - 20) }, { farine: MEP.saisi(q.f), sucre: MEP.saisi(q.s - 19) }] : []; },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Quand on change le nombre de personnes, toutes les quantités sont multipliées, ou divisées, par le même nombre. Le goût reste le même.'),
        p('Exemple : pour 4 personnes, il faut 100 g de riz et 60 cL de lait.'),
        liste(['Pour 8 personnes, c’est 2 fois plus : 200 g de riz et 120 cL de lait.', 'Pour 2 personnes, c’est 2 fois moins : 50 g de riz et 30 cL de lait.', 'Pour 6 personnes : 6 = 4 + 2. On ajoute : 100 + 50 = 150, donc 150 g de riz ; 60 + 30 = 90, donc 90 cL de lait.']),
        p('Pour changer le goût, on change une seule quantité. Avec 100 g de riz et 80 cL de lait, le dessert contient plus de lait pour la même masse de riz.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
