/*
 * 5N5s1ex1.js — « Petits problèmes »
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
  // Nombre v4 de l'original : ses produits par 7 ou 11 ne donnent pas de confusion avec les autres données.
  const V4 = function (alea, min) { return jusqua(function () { return alea.entier(min, 29); }, function (n) { return [7, 11, 14, 20, 21, 22, 28].indexOf(n) < 0; }); };
  const tirer = function (alea) { const v = alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9, 10]); return { a: v[0], b: v[1], n: alea.entier(2, 5) }; };
  // n différent de b ; c : V4, au moins min
  const suite = function (min) { return function (alea) { return jusqua(function () { const q = tirer(alea); q.n = alea.entier(1, 5); q.c = V4(alea, min); return q; }, function (q) { return q.b !== q.n; }); }; };
  const s = function (n) { return n > 1 ? 's' : ''; };
  // texte(q) : phrase et question ; reponse(q) ; unite
  const probleme = function (tirer, texte, reponse, unite, dire) {
    return {
      tirer: tirer, dire: dire,
      texte: function (q) { return texte(q).concat('Réponse : {reponse} ' + unite); },
      reponses: function (q) { return { reponse: [reponse(q), 'Ta réponse', unite === '€' ? 'prix' : ''] }; }
    };
  };
  const prix = function (n) { return MEP.problemes6N5.prix(n); };

  const PROBLEMES = [
    probleme(tirer, function (q) { return ['1 article coûte ' + q.b + ' €.', 'Combien coûtent ' + q.n + ' articles identiques ?']; }, function (q) { return q.n * q.b; }, '€',
      function (q) { return q.n + ' articles coûtent ' + q.n + ' fois plus qu’un seul : ' + q.n + ' × ' + q.b + ' = ' + q.n * q.b + ', donc ' + q.n * q.b + ' €.'; }),
    probleme(tirer, function (q) { return [q.b + ' objets identiques pèsent ' + q.b * q.n + ' kg.', 'Combien pèse 1 objet ?']; }, function (q) { return q.n; }, 'kg',
      function (q) { return '1 objet pèse ' + q.b + ' fois moins : ' + q.b * q.n + ' ÷ ' + q.b + ' = ' + q.n + ', donc ' + q.n + ' kg.'; }),
    probleme(function (alea) { return jusqua(function () { return tirer(alea); }, function (q) { return q.a < q.b; }); }, // au moins 1 € le kilogramme
      function (q) { return [q.a + ' kg d’un fruit coûtent ' + q.b + ' €.', 'Combien coûtent ' + q.n * q.a + ' kg de ce fruit ?']; }, function (q) { return q.n * q.b; }, '€',
      function (q) { return q.n * q.a + ' = ' + q.n + ' × ' + q.a + '. La masse est ' + q.n + ' fois plus grande, donc le prix aussi : ' + q.n + ' × ' + q.b + ' = ' + q.n * q.b + ', donc ' + q.n * q.b + ' €.'; }),
    probleme(tirer, function (q) { return [q.n * q.b + ' cubes identiques empilés occupent un volume de ' + q.b * q.a + ' cm³.', 'Quel volume occupent ' + q.n + ' de ces cubes ?']; }, function (q) { return q.a; }, 'cm³',
      function (q) { return q.n * q.b + ' ÷ ' + q.b + ' = ' + q.n + '. Il y a ' + q.b + ' fois moins de cubes, donc le volume est ' + q.b + ' fois plus petit : ' + q.b * q.a + ' ÷ ' + q.b + ' = ' + q.a + ', donc ' + q.a + ' cm³.'; }),
    probleme(tirer, function (q) { return ['Un lot de ' + q.n + ' objets identiques est affiché à 7 €. Un lot de ' + 2 * q.n + ' de ces mêmes objets est affiché à 14 €.', 'Au même tarif, combien d’objets y a-t-il dans un lot à 21 € ?']; }, function (q) { return 3 * q.n; }, 'objets',
      function (q) { return ['Solution 1 : 21 = 3 × 7. On a donc 3 fois plus d’objets : 3 × ' + q.n + ' = ' + 3 * q.n + '.', 'Solution 2 : 21 = 7 + 14. On ajoute les deux lots : ' + q.n + ' + ' + 2 * q.n + ' = ' + 3 * q.n + ' objets.']; }),
    probleme(suite(10), // c centilitres par verre
      function (q) { return ['On peut remplir ' + q.n + ' verre' + s(q.n) + ' avec ' + T(d(q.n * q.c, 2)) + ' L de jus. Tous les verres contiennent la même quantité.', 'Quel volume de jus faut-il pour remplir ' + q.b + ' verres ?']; }, function (q) { return d(q.b * q.c, 2); }, 'L',
      function (q) { const u = T(d(q.c, 2)), r = T(d(q.b * q.c, 2)); return (q.n > 1 ? 'Pour 1 verre : ' + T(d(q.n * q.c, 2)) + ' ÷ ' + q.n + ' = ' + u + ', donc ' + u + ' L. ' : '') + 'Pour ' + q.b + ' verres : ' + q.b + ' × ' + u + ' = ' + r + ', donc ' + r + ' L.'; }),
    probleme(suite(8), // c dixièmes d'euro par kilogramme
      function (q) { return [q.a + ' kg de pommes coûtent ' + E(d(q.a * q.c, 1)) + '.', 'Combien coûtent ' + T(d(10 * q.n + 5, 1)) + ' kg de ces pommes ?']; }, function (q) { return d((10 * q.n + 5) * q.c, 2); }, '€',
      function (q) { const u = d(q.c, 1), m = T(d(10 * q.n + 5, 1)), r = d((10 * q.n + 5) * q.c, 2); return '1 kg coûte ' + prix(d(q.a * q.c, 1)) + ' ÷ ' + q.a + ' = ' + prix(u) + ', donc ' + E(u) + '. ' + m + ' kg coûtent ' + m + ' × ' + prix(u) + ' = ' + prix(r) + ', donc ' + E(r) + '.'; }),
    probleme(function (alea) { const q = suite(3)(alea); q.k = alea.un([9, 15]); return q; }, // c dixièmes de litre en 6n heures
      function (q) { return ['Un robinet fuit régulièrement. Il laisse échapper ' + T(d(q.c, 1)) + ' L d’eau en ' + 6 * q.n + ' h.', 'Quel volume d’eau s’échappe en ' + q.k * q.n + ' h ?']; }, function (q) { return d(q.c * q.k / 3 * 5, 2); }, 'L',
      function (q) { const u = T(d(5 * q.c, 2)), m = q.k / 3, r = T(d(q.c * m * 5, 2)); return ['On passe par ' + 3 * q.n + ' h, la moitié de ' + 6 * q.n + ' h : ' + T(d(q.c, 1)) + ' ÷ 2 = ' + u + ', donc ' + u + ' L.', q.k * q.n + ' h, c’est ' + m + ' fois ' + 3 * q.n + ' h : ' + m + ' × ' + u + ' = ' + r + ', donc ' + r + ' L.']; }),
    probleme(suite(3),
      function (q) { return ['Une chambre à air est percée. Elle laisse échapper régulièrement ' + T(d(4 * q.c, 1)) + ' mm³ d’air en ' + q.n + ' min.', 'Quel volume d’air s’échappe en ' + 8 * q.n + ' min ?']; }, function (q) { return d(32 * q.c, 1); }, 'mm³',
      function (q) { const r = T(d(32 * q.c, 1)); return 8 * q.n + ' = 8 × ' + q.n + '. La durée est 8 fois plus grande, donc le volume d’air aussi : 8 × ' + T(d(4 * q.c, 1)) + ' = ' + r + ', donc ' + r + ' mm³.'; }),
    probleme(suite(8), // 4,4 kg coûtent c euros
      function (q) { return ['11 kg d’une marchandise valent ' + E(d(25 * q.c, 1)) + ' et 4,4 kg de cette marchandise valent ' + q.c + ' €.', 'Combien coûtent 6,6 kg de cette marchandise ?']; }, function (q) { return d(15 * q.c, 1); }, '€',
      function (q) { const a = d(25 * q.c, 1), r = d(15 * q.c, 1); return ['Solution 1 : 6,6 = 11 − 4,4. On soustrait donc les prix : ' + prix(a) + ' − ' + q.c + ' = ' + prix(r) + ', donc ' + E(r) + '.', 'Solution 2 : 6,6 = 4,4 + 2,2. 2,2 kg coûtent 2 fois moins que 4,4 kg : ' + q.c + ' ÷ 2 = ' + prix(d(5 * q.c, 1)) + '. ' + q.c + ' + ' + prix(d(5 * q.c, 1)) + ' = ' + prix(r) + ', donc ' + E(r) + '.']; })
  ];

  const exo = {
    id: '5N5s1ex1',
    titre: 'Petits problèmes',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.rang > 4 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.grandeurs.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.grandeurs.solution(exo, q); },
    explication: function (q) { return MEP.grandeurs.explication(exo, q); },
    consigne: function (q, champ) { return MEP.grandeurs.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.grandeurs.saisie(exo, q); },
    regles: function (zone) { MEP.grandeurs.regles(zone, true); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Dans chaque situation, les deux grandeurs sont proportionnelles : si l’une est 3 fois plus grande, l’autre aussi.'), p('Exemple : 6 stylos identiques coûtent 9 €.'),
        liste(['18 stylos : 18 = 3 × 6, on multiplie aussi le prix par 3. 3 × 9 = 27, donc 27 €.', '2 stylos : 2 = 6 ÷ 3, on divise aussi le prix par 3. 9 ÷ 3 = 3, donc 3 €.', '20 stylos : 20 = 18 + 2, on ajoute les prix. 27 + 3 = 30, donc 30 €.', '5 stylos : on cherche d’abord le prix d’un seul. 9 ÷ 6 = 1,50, donc 1,50 €. Puis 5 × 1,50 = 7,50, donc 7,50 €.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
