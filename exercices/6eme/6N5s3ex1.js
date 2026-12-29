/*
 * 6N5s3ex1.js — « Compléter un tableau (sans utiliser les coefficients) »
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
  const d = function (n, r) { return MEP.decimal(n, r); };
  const E = function (n) { return MEP.problemes6N5.euros(n); };
  // a et b : première colonne ; m et n : nombres par lesquels on la multiplie
  const tirer = function (alea) { return MEP.fractions.jusqua(function () { return { a: alea.un([3, 6, 9]), b: alea.un([7, 11, 13]), m: alea.entier(3, 10), n: alea.un([2, 3, 5, 10]) }; }, function (q) { return q.m !== q.n; }); };
  // liens(q) : pour les colonnes 2 et 3, nombre par lequel la première est multipliée, ou ['÷', nombre]
  const probleme = function (lignes, enonce, premiere, liens, trous, prix) {
    const grille = function (q) {
      const u = premiere(q).map(MEP.nb), l = liens(q);
      return { lignes: lignes, colonnes: [u].concat(l.map(function (k) { return u.map(function (v) { return Array.isArray(k) ? v.divise(k[1]) : v.fois(k); }); })), trous: trous, prix: prix };
    };
    return {
      tirer: tirer, enonce: enonce, grille: grille,
      dire: function (q) {
        const c = grille(q).colonnes, l = liens(q);
        return ['On compare chaque colonne à la colonne complète.'].concat(trous.map(function (t) {
          const i = t[1] - 1, k = l[i - 1], su = t[0] === 'a' ? 1 : 0, ecrire = function (r) { return prix === 'ab'[r] ? MEP.problemes6N5.prix : T; }, calcul = function (r) { return ecrire(r)(c[0][r]) + (Array.isArray(k) ? ' ÷ ' + T(k[1]) : ' × ' + T(k)) + ' = ' + ecrire(r)(c[i][r]); };
          return lignes[su] + ' : ' + calcul(su) + '. On fait la même opération pour l’autre grandeur. ' + lignes[1 - su] + ' : ' + calcul(1 - su) + '.';
        }));
      }
    };
  };

  const PROBLEMES = [
    probleme(['Nombre de tours', 'Durée (min)'], function (q) { return ['Une grande roue fait ' + q.a + ' tours en ' + q.b + ' min, à vitesse régulière. Combien de tours fait-elle en ' + q.b * q.n + ' min ? Combien de temps faut-il pour ' + q.a * q.m + ' tours ?']; },
      function (q) { return [q.a, q.b]; }, function (q) { return [q.n, q.m]; }, ['a2', 'b3']),
    probleme(['Nombre d’articles', 'Prix (€)'], function (q) { return [2 * q.a + ' articles identiques coûtent ' + 2 * q.b + ' €. Combien d’articles peut-on acheter avec ' + q.b + ' € ? Combien coûtent ' + 2 * q.a * q.m + ' articles ?']; },
      function (q) { return [2 * q.a, 2 * q.b]; }, function (q) { return [['÷', 2], q.m]; }, ['a2', 'b3'], 'b'),
    probleme(['Nombre de billes', 'Masse (g)'], function (q) { return [q.n * q.a + ' billes identiques ont une masse de ' + q.n * q.b + ' g. Combien y a-t-il de billes dans ' + q.n * q.m * q.b + ' g ? Quelle est la masse de ' + q.a + ' billes ?']; },
      function (q) { return [q.n * q.a, q.n * q.b]; }, function (q) { return [q.m, ['÷', q.n]]; }, ['a2', 'b3']),
    probleme(['Masse (kg)', 'Prix (€)'], function (q) { return [T(d(q.a, 1)) + ' kg de fromage coûte ' + q.b + ' €. Quelle masse peut-on acheter avec ' + 10 * q.b + ' € ? Combien ' + (11 * q.a < 20 ? 'coûte ' : 'coûtent ') + T(d(11 * q.a, 1)) + ' kg de fromage ?']; },
      function (q) { return [d(q.a, 1), q.b]; }, function () { return [10, 11]; }, ['a2', 'b3'], 'b'),
    probleme(['Volume d’eau (cL)', 'Durée (h)'], function (q) { return ['Un robinet fuit régulièrement : il laisse échapper ' + q.a + ' cL d’eau en ' + q.b + ' h. Quel volume d’eau s’échappe en ' + T(d(5 * q.b, 1)) + ' h ? En combien de temps s’échappe-t-il ' + T(d(15 * q.a, 1)) + ' cL ?']; },
      function (q) { return [q.a, q.b]; }, function () { return [['÷', 2], d(15, 1)]; }, ['a2', 'b3'])
  ];

  const exo = {
    id: '6N5s3ex1',
    titre: 'Compléter un tableau (sans utiliser les coefficients)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', place: 'Bien ! Les quatre nombres de l’énoncé sont bien placés. Calcule maintenant les deux valeurs manquantes !', mal: 'Il faut placer correctement les quatre nombres de l’énoncé dans le tableau !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', placement: 'Faux ! Il faut placer correctement les quatre nombres de l’énoncé dans le tableau !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.problemes6N5.verifier(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.problemes6N5.exemples(exo, q); },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Exemple : 4 kg de fruits coûtent 9 €. Combien coûtent 12 kg ? Quelle masse peut-on acheter avec 4,50 € ?'), p('Étape 1 : on place les quatre nombres de l’énoncé.'),
        MEP.tableauDonnees([['Masse (kg)', '4', '12', '?'], ['Prix (€)', '9', '?', '4,50']], { entetes: 'colonne' }),
        p('Étape 2 : on compare chaque colonne à la colonne complète. On fait la même opération sur les deux lignes.'), liste(['12 = 4 × 3, donc le prix est 9 × 3 = 27, donc 27 €.', '4,50 = 9 ÷ 2, donc la masse est 4 ÷ 2 = 2, donc 2 kg.']),
        p('On peut aussi ajouter deux colonnes : pour 12 + 2 = 14 kg, on paie 27 + 4,50 = 31,50, donc 31,50 €.'), p('Si tu valides quand seuls les quatre nombres de l’énoncé sont écrits, on te dit s’ils sont bien placés.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
