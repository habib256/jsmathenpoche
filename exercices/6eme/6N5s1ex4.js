/*
 * 6N5s1ex4.js — « Problèmes et tableaux »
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
  // a, b, c : trois nombres différents de 2 à 15 ; n : de 2 à 10 ; k : coefficient des dernières questions
  const tirer = function (alea) { const v = alea.parmi(3, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]); return { a: v[0], b: v[1], c: v[2], n: alea.entier(2, 10), k: alea.un([3, 6, 7, 9, 11, 12, 13, 15, 17, 18, 19]) }; };
  // sens : on passe de la première à la seconde ligne en multipliant par coef(q) (« bas »), ou de la seconde à la première (« haut »).
  const probleme = function (lignes, enonce, colonnes, trous, coef, sens, prix) {
    return {
      tirer: tirer, enonce: enonce,
      grille: function (q) { return { lignes: lignes, colonnes: colonnes(q), trous: trous, prix: prix }; },
      dire: function (q) {
        const c = colonnes(q), k = coef(q), bas = sens === 'bas', X = prix === 'a' ? MEP.problemes6N5.prix : T, Y = prix === 'b' ? MEP.problemes6N5.prix : T;
        const lignesDire = trous.map(function (t) {
          const v = c[t[1] - 1], x = X(v[0]), y = Y(v[1]), multiplie = t[0] === 'b' === bas;
          return lignes[t[0] === 'a' ? 0 : 1] + ' : ' + (t[0] === 'a' ? y : x) + (multiplie ? ' × ' : ' ÷ ') + T(k) + ' = ' + (t[0] === 'a' ? x : y) + '.';
        });
        const u = X(c[0][0]), w = Y(c[0][1]);
        return ['On cherche le coefficient avec la colonne complète : ' + (bas ? w + ' ÷ ' + u : u + ' ÷ ' + w) + ' = ' + T(k) + '. On passe de la ' + (bas ? 'première ligne à la seconde' : 'seconde ligne à la première') + ' en multipliant par ' + T(k) + ', et dans l’autre sens en divisant par ' + T(k) + '.'].concat(lignesDire);
      }
    };
  };

  const PROBLEMES = [
    probleme(['Nombre de cubes', 'Volume (cm³)'], function (q) { return ['1 cube a un volume de ' + q.n + ' cm³. Quel est le volume de ' + q.c + ' de ces cubes ? Combien faut-il de cubes pour obtenir ' + q.n * q.b + ' cm³ ?']; },
      function (q) { return [[1, q.n], [q.c, q.n * q.c], [q.b, q.n * q.b]]; }, ['b2', 'a3'], function (q) { return q.n; }, 'bas'),
    probleme(['Nombre de plants', 'Prix (€)'], function (q) { return ['1 plant d’arbre fruitier coûte ' + q.a + ' €. Combien de plants peut-on acheter avec ' + q.a * q.b + ' € ? Combien coûtent ' + q.c + ' plants ?']; },
      function (q) { return [[1, q.a], [q.b, q.a * q.b], [q.c, q.a * q.c]]; }, ['a2', 'b3'], function (q) { return q.a; }, 'bas', 'b'),
    probleme(['Nombre d’articles', 'Prix (€)'], function (q) { return [q.a + ' articles identiques coûtent ' + q.n * q.a + ' €. Combien coûtent ' + q.b + ' articles ? Combien d’articles peut-on acheter avec ' + q.n * q.c + ' € ?']; },
      function (q) { return [[q.a, q.n * q.a], [q.b, q.n * q.b], [q.c, q.n * q.c]]; }, ['b2', 'a3'], function (q) { return q.n; }, 'bas', 'b'),
    probleme(['Nombre de pièces', 'Durée (min)'], function (q) { return ['Une machine fabrique ' + q.a + ' pièces en ' + q.n * q.a + ' min, à un rythme régulier. Combien de pièces fabrique-t-elle en ' + q.n * q.b + ' min ? Combien de temps lui faut-il pour ' + q.c + ' pièces ?']; },
      function (q) { return [[q.a, q.n * q.a], [q.b, q.n * q.b], [q.c, q.n * q.c]]; }, ['a2', 'b3'], function (q) { return q.n; }, 'bas'),
    probleme(['Nombre de graines', 'Masse (g)'], function (q) { return [q.a * q.k + ' graines identiques ont une masse de ' + q.a + ' g. Quelle est la masse de ' + q.b * q.k + ' graines ? Combien y a-t-il de graines dans ' + q.c + ' g ?']; },
      function (q) { return [[q.a * q.k, q.a], [q.b * q.k, q.b], [q.c * q.k, q.c]]; }, ['b2', 'a3'], function (q) { return q.k; }, 'haut'),
    probleme(['Distance (m)', 'Durée (min)'], function (q) { return ['Un petit robot avance à vitesse régulière. Il parcourt ' + q.a * q.k + ' m en ' + q.a + ' min. Quelle distance parcourt-il en ' + q.b + ' min ? Combien de temps lui faut-il pour parcourir ' + q.c * q.k + ' m ?']; },
      function (q) { return [[q.a * q.k, q.a], [q.b * q.k, q.b], [q.c * q.k, q.c]]; }, ['a2', 'b3'], function (q) { return q.k; }, 'haut'),
    probleme(['Nombre de perles', 'Prix (€)'], function (q) { return [q.a + ' perles identiques coûtent ' + E(d(3 * q.k * q.a, 2)) + '. Combien de perles peut-on acheter avec ' + E(d(3 * q.k * q.b, 2)) + ' ? Combien coûtent ' + q.c + ' perles ?']; },
      function (q) { return [q.a, q.b, q.c].map(function (n) { return [n, d(3 * q.k * n, 2)]; }); }, ['a2', 'b3'], function (q) { return d(3 * q.k, 2); }, 'bas', 'b'),
    probleme(['Masse (kg)', 'Prix (€)'], function (q) { return [T(d(q.a, 1)) + ' kg de fruits ' + (q.a < 20 ? 'coûte ' : 'coûtent ') + E(d(q.a * q.k, 1)) + '. Quelle masse peut-on acheter avec ' + E(d(q.b * q.k, 1)) + ' ? Combien coûtent ' + q.n + ' kg de ces fruits ?']; },
      function (q) { return [[d(q.a, 1), d(q.a * q.k, 1)], [d(q.b, 1), d(q.b * q.k, 1)], [q.n, q.n * q.k]]; }, ['a2', 'b3'], function (q) { return q.k; }, 'bas', 'b'),
    probleme(['Nombre de tours', 'Distance (km)'], function (q) { return ['Un cycliste s’entraîne sur un circuit. En ' + T(d(10 * q.a + 5, 1)) + ' tours, il parcourt ' + T(d((10 * q.a + 5) * 4 * q.k, 2)) + ' km. Quelle distance parcourt-il en ' + q.b + ' tours ? Combien de tours fait-il pour parcourir ' + T(d((10 * q.c + 5) * 4 * q.k, 2)) + ' km ?']; },
      function (q) { return [d(10 * q.a + 5, 1), MEP.nb(q.b), d(10 * q.c + 5, 1)].map(function (n) { return [n, n.fois(d(4 * q.k, 1))]; }); }, ['b2', 'a3'], function (q) { return d(4 * q.k, 1); }, 'bas'),
    probleme(['Masse (kg)', 'Prix (€)'], function (q) { return [T(d(5 * q.a, 2)) + ' kg de farine coûte ' + E(d(q.a * q.k, 2)) + '. Quelle masse de farine peut-on acheter avec ' + E(d(18 * q.b * q.k, 2)) + ' ? Combien ' + (7 * q.n < 20 ? 'coûte ' : 'coûtent ') + T(d(7 * q.n, 1)) + ' kg de farine ?']; },
      function (q) { return [d(5 * q.a, 2), d(9 * q.b, 1), d(7 * q.n, 1)].map(function (m) { return [m, m.fois(d(2 * q.k, 1))]; }); }, ['a2', 'b3'], function (q) { return d(2 * q.k, 1); }, 'bas', 'b')
  ];

  const exo = {
    id: '6N5s1ex4',
    titre: 'Problèmes et tableaux',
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
      zone.append(p('Exemple : 12 m de tissu coûtent 30 €. Combien coûtent 20 m ? Quelle longueur peut-on acheter avec 45 € ?'), p('Étape 1 : on place les quatre nombres de l’énoncé. Dans une même colonne, on écrit une longueur et le prix qui lui correspond.'),
        MEP.tableauProportionnel([['Longueur (m)', '12', '20', '?'], ['Prix (€)', '30', '?', '45']], { gauche: '2,5' }),
        p('Étape 2 : on cherche le coefficient avec la colonne complète. 30 ÷ 12 = 2,5.'), liste(['Pour descendre, on multiplie : 20 × 2,5 = 50, donc 50 €.', 'Pour monter, on divise : 45 ÷ 2,5 = 18, donc 18 m.']), p('Si tu valides quand seuls les quatre nombres de l’énoncé sont écrits, on te dit s’ils sont bien placés.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
