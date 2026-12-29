/*
 * 5N5s2ex5.js — « Exprimer en pourcentage (bis) »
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
  // x × y ÷ z, écrit en entier avec son résultat (toujours décimal).
  const quatre = function (x, y, z) { return T(x) + ' × ' + T(y) + ' ÷ ' + T(z) + ' = ' + T(MEP.nb(x).fois(y).divise(z)); };
  // total, part : ce que l'on compare (dans les billes, repérées par k, c'est le total qu'il faut calculer) ; p : pourcentage cherché ; avant(q) : calcul à faire d'abord ; autre(q) : pourcentage d'une autre grandeur
  const probleme = function (tirer, texte, lignes, rempli, avant, autre) {
    const pb = {
      tirer: tirer,
      texte: function (q) { return texte(q).concat(rempli ? MEP.grandeurs.montrer([[lignes[0], q.total, 100], [lignes[1], rempli === 'part' ? '' : q.part, '?']]) : [], 'Réponse : {reponse} %'); },
      reponses: function (q) { return { reponse: [q.p, 'Pourcentage'] }; },
      dire: function (q) { return [].concat(avant(q), 'Ensuite, on cherche le nombre qui correspond à 100 : ' + quatre(q.part, 100, q.total) + '. La réponse est ' + T(q.p) + ' %.'); }
    };
    if (autre) pb.pieges = function (q) { return [[{ reponse: MEP.saisi(MEP.nb(100).moins(q.p)) }, 'autre']]; };
    if (!rempli) pb.tableau = function (q) { return { lignes: lignes, colonnes: [[q.total, q.part], [100, q.p]], cherche: [q.k ? 'a1' : 'b1', 'b2'] }; };
    return pb;
  };

  const PROBLEMES = [
    probleme(function (alea) { // k : une fille pour k licenciés
      return jusqua(function () { const t = 10 * alea.un([4, 6, 7, 8]), k = alea.un([4, 5]); return { total: t, autre: t / k, part: t - t / k, p: 100 - 100 / k, k: k }; }, function (q) { return q.total % q.k === 0; });
    }, function (q) { return ['Mon club de handball compte ' + q.total + ' licenciés, parmi lesquels il y a exactement ' + q.autre + ' filles.', ['Quel pourcentage du nombre de licenciés représentent ', MEP.html('strong', {}, 'les garçons'), ' ?']]; }, ['Nombre de licenciés', 'Nombre de garçons'], 'part',
      function (q) { return 'On calcule d’abord le nombre de garçons : ' + q.total + ' − ' + q.autre + ' = ' + q.part + '.'; }, true),
    probleme(function (alea) {
      return jusqua(function () { const t = 50 * alea.entier(4, 9), p = 5 * alea.entier(12, 18); return { total: t, part: t * p / 100, p: p }; }, function (q) { return q.total * q.p % 100 === 0; });
    }, function (q) { return ['Dans un pot de ' + q.total + ' g de confiture, il y a ' + q.part + ' g de fruits et ' + (q.total - q.part) + ' g de sucre.', 'Quel est le pourcentage de fruits ?']; }, ['Masse totale (g)', 'Masse de fruits (g)'], 'tout',
      function () { return 'On compare la masse de fruits à la masse totale. La masse de sucre ne sert pas.'; }, true),
    probleme(function (alea) {
      return jusqua(function () { const t = 10 * alea.entier(6, 9), k = alea.un([4, 5, 10]); return { total: t, part: t / k, p: 100 / k, k: k }; }, function (q) { return q.total % q.k === 0; });
    }, function (q) { return ['Un sac contient ' + q.part + ' billes rouges et ' + (q.total - q.part) + ' billes blanches.', 'Quel pourcentage du nombre total de billes représentent les billes rouges ?']; }, ['Nombre total de billes', 'Nombre de billes rouges'], false,
      function (q) { return 'On calcule d’abord le nombre total de billes : ' + q.part + ' + ' + (q.total - q.part) + ' = ' + q.total + '.'; }, true),
    probleme(function (alea) { const k = alea.entier(6, 9), t = alea.entier(2, 4); return { total: 200 * k, part: k * (10 * t + 5) / 5, p: d(10 * t + 5, 1) }; },
      function (q) { return ['Fabienne place ' + T(q.total) + ' € sur un livret. Au bout d’un an, elle possède ' + T(q.total + q.part) + ' €.', 'Quel pourcentage de la somme placée représente le montant des intérêts ?']; }, ['Somme placée (€)', 'Intérêts (€)'], false,
      function (q) { return 'On calcule d’abord le montant des intérêts : ' + T(q.total + q.part) + ' − ' + T(q.total) + ' = ' + q.part + ', donc ' + q.part + ' €.'; }),
    probleme(function (alea) { const t = 100 * alea.entier(1, 6) + 20 * alea.entier(1, 4), p = 5 * alea.entier(2, 5); return { total: t, part: t * p / 100, p: p }; },
      function (q) { return ['Un article qui valait ' + q.total + ' € est soldé à ' + (q.total - q.part) + ' €.', 'De quel pourcentage du prix initial le prix a-t-il baissé ?']; }, ['Prix initial (€)', 'Baisse (€)'], false,
      function (q) { return 'On calcule d’abord la baisse du prix : ' + q.total + ' − ' + (q.total - q.part) + ' = ' + q.part + ', donc ' + q.part + ' €.'; }, true)
  ];

  const exo = {
    id: '5N5s2ex5',
    titre: 'Exprimer en pourcentage (bis)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', autre: 'Faux ! Relis la question : ce n’est pas ce pourcentage que l’on demande.', tBien: 'Le tableau est bien rempli, mais ta réponse est fausse !', tPlace: 'Les nombres de l’énoncé sont bien placés dans le tableau, mais ta réponse est fausse !', tIncomplet: 'Faux ! Tu peux compléter le tableau pour t’aider !', tVide: 'Faux ! Tu peux utiliser le tableau !', tFaux: 'Faux ! Ton tableau est mal rempli !' },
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
      zone.append(p('Avant de calculer un pourcentage, cherche deux nombres : le total, et la partie dont parle la question. L’un des deux n’est pas toujours donné.'), p('Exemple : un bouquet contient 12 roses et 18 tulipes. Quel est le pourcentage de roses ?'),
        liste(['Le total n’est pas donné : 12 + 18 = 30 fleurs.', 'On place les nombres dans un tableau de proportionnalité.']), MEP.grandeurs.montrer([['Nombre total de fleurs', '30', '100'], ['Nombre de roses', '12', '?']]),
        liste(['12 × 100 ÷ 30 = 40 : il y a 40 % de roses.']), p('Pour une hausse ou une baisse, la partie est la différence entre les deux prix, et le total est le prix de départ.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
