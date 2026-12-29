/*
 * 5N5s2ex4.js — « Exprimer en pourcentage »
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
  // total, part : les deux nombres de l'énoncé ; p : pourcentage cherché
  // rempli : le tableau est donné, avec un « ? » ; sinon l'élève peut remplir le sien.
  const probleme = function (tirer, texte, lignes, rempli, dire) {
    const pb = {
      tirer: tirer,
      texte: function (q) { return texte(q).concat(rempli ? MEP.grandeurs.montrer([[lignes[0], q.total, 100], [lignes[1], q.part, '?']]) : [], 'Réponse : {reponse} %'); },
      reponses: function (q) { return { reponse: [q.p, 'Pourcentage'] }; },
      dire: function (q) { return ['On cherche le nombre qui correspond à 100. ' + quatre(q.part, 100, q.total) + '. La réponse est ' + T(q.p) + ' %.', dire(q)]; }
    };
    if (!rempli) pb.tableau = function (q) { return { lignes: lignes, colonnes: [[q.total, q.part], [100, q.p]], cherche: ['b2'] }; };
    return pb;
  };
  // Le coefficient pour passer d'une ligne à l'autre ou d'une colonne à l'autre.
  const diviser = function (q) { const k = MEP.nb(q.total).divise(100); return k.egale(1) ? '' : 'Autre façon : on passe de ' + T(q.total) + ' à 100 en divisant par ' + T(k) + '. On divise donc aussi ' + T(q.part) + ' par ' + T(k) + '.'; };

  const PROBLEMES = [
    probleme(function (alea) {
      const total = alea.un([20, 25, 40, 50]);
      const part = jusqua(function () { return alea.entier(5, total - 1); }, function (n) { return 10 * total % n !== 0 && 100 * n % total === 0; });
      return { total: total, part: part, p: 100 * part / total };
    }, function (q) { return ['Dans un poulailler de ' + q.total + ' poules, il y a ' + q.part + ' poules blanches.', 'Quel pourcentage du nombre total de poules représentent les poules blanches ?']; }, ['Total', 'Poules blanches'], true,
      function (q) { return 'Autre façon : on passe de ' + q.total + ' à 100 en multipliant par ' + T(MEP.nb(100).divise(q.total)) + '. ' + q.part + ' × ' + T(MEP.nb(100).divise(q.total)) + ' = ' + q.p + '.'; }),
    probleme(function (alea) {
      return jusqua(function () { const t = 100 * alea.entier(1, 5) + 50, p = 2 * alea.entier(3, 7); return { total: t, part: t * p / 100, p: p }; }, function (q) { return q.total % q.part !== 0; });
    }, function (q) { return ['Un commerçant accorde une remise de ' + q.part + ' € sur un article qui coûte ' + q.total + ' €.', 'Quel pourcentage du prix initial représente cette remise ?']; }, ['Prix initial (€)', 'Remise (€)'], true, diviser),
    probleme(function (alea) {
      return jusqua(function () { const t = 2 * alea.entier(10, 20), k = alea.un([2, 4, 5]); return { total: t, k: k, part: t / k, p: 100 / k }; }, function (q) { return 10000 % q.total !== 0 && q.total % q.k === 0; });
    }, function (q) { return ['Dans un match de handball, Emilian a tiré ' + q.total + ' fois au but et a marqué ' + q.part + ' fois.', 'Quel est le pourcentage de réussite d’Emilian ?']; }, ['Nombre de tirs', 'Buts marqués'], true,
      function (q) { return 'Autre façon : dans la première colonne, on passe du nombre de tirs au nombre de buts en divisant par ' + q.k + '. 100 ÷ ' + q.k + ' = ' + q.p + '.'; }),
    probleme(function (alea) {
      const t = 20 * alea.entier(6, 9), p = jusqua(function () { return alea.entier(80, 95); }, function (n) { return t * n % 100 === 0; });
      return { total: t, part: t * p / 100, p: p };
    }, function (q) { return ['Dans le collège d’Emilian, ' + q.total + ' élèves de troisième ont passé le brevet des collèges et ' + q.part + ' ont été reçus.', 'Quel est le pourcentage de réussite au brevet ?']; }, ['Candidats', 'Élèves reçus'], false, diviser),
    probleme(function (alea) { const k = alea.entier(5, 15), t = alea.entier(2, 4); return { total: 100 * k, part: d(k * (10 * t + 5), 1), p: d(10 * t + 5, 1) }; },
      function (q) { return ['Julien a placé ' + T(q.total) + ' € sur un livret. Un an plus tard, il reçoit ' + E(q.part) + ' d’intérêts.', 'Quel est le taux d’intérêt annuel de ce livret, c’est-à-dire le pourcentage de la somme placée que représentent les intérêts ?']; }, ['Somme placée (€)', 'Intérêts (€)'], false, diviser)
  ];

  const exo = {
    id: '5N5s2ex4',
    titre: 'Exprimer en pourcentage',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', tBien: 'Le tableau est bien rempli, mais ta réponse est fausse !', tPlace: 'Les nombres de l’énoncé sont bien placés dans le tableau, mais ta réponse est fausse !', tIncomplet: 'Faux ! Tu peux compléter le tableau pour t’aider !', tVide: 'Faux ! Tu peux utiliser le tableau !', tFaux: 'Faux ! Ton tableau est mal rempli !' },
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
      zone.append(p('Un pourcentage est une proportion pour 100. On cherche ce que l’on aurait si le total était 100.'), p('Exemple : dans un bus de 80 personnes, il y a 28 enfants. Quel est le pourcentage d’enfants ?'),
        MEP.grandeurs.montrer([['Total', '80', '100'], ['Enfants', '28', '?']]),
        liste(['Les deux lignes sont proportionnelles.', 'On passe de 80 à 100 en multipliant par 1,25 : 28 × 1,25 = 35.', 'Ou bien : 28 × 100 ÷ 80 = 35.', 'Il y a 35 % d’enfants : 35 pour 100.']), p('Vérifie ta réponse : une partie du total ne peut pas dépasser 100 %.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
