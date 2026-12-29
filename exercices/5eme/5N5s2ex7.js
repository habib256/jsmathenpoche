/*
 * 5N5s2ex7.js — « Problèmes (bis) »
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
  // colonnes(q) : trois colonnes, la première est complète ; deux cases à trouver : cherche[0] répond à la première question
  const probleme = function (tirer, texte, lignes, colonnes, cherche, unites, dire) {
    const prix = unites[0] === '€' ? 'b' : '';
    const valeur = function (q, c) { return colonnes(q)[c[1] - 1][c[0] === 'a' ? 0 : 1]; };
    return {
      tirer: tirer, dire: dire,
      texte: function (q) { const t = texte(q); return [t[0], t[1] + ' {r1} ' + unites[0], t[2] + ' {r2} ' + unites[1]]; },
      reponses: function (q) { return { r1: [valeur(q, cherche[0]), 'Réponse à la première question', prix ? 'prix' : ''], r2: [valeur(q, cherche[1]), 'Réponse à la seconde question'] }; },
      tableau: function (q) { return { lignes: lignes, colonnes: colonnes(q), cherche: cherche, prix: prix }; }
    };
  };
  const P = function (n) { return MEP.problemes6N5.prix(n); };

  const PROBLEMES = [
    probleme(function (alea) { // t tours en m min, de 20 à 40 s par tour ; i et j : fois plus de temps, fois plus de tours
      return jusqua(function () { const t = alea.entier(5, 12); return { t: t, m: Math.round(t * alea.entier(20, 40) / 60), i: alea.entier(2, 4), j: alea.entier(2, 5) }; }, function (q) { return 100 * q.t % q.m !== 0 && q.i !== q.j; });
    }, function (q) { return ['Sur une piste, un cycliste roule à allure régulière. Il met ' + q.m + ' min pour faire ' + q.t + ' tours.', 'Combien de tours fait-il en ' + q.m * q.i + ' min ?', 'Combien de temps lui faut-il pour faire ' + q.t * q.j + ' tours ?']; },
    ['Nombre de tours', 'Durée (min)'], function (q) { return [[q.t, q.m], [q.t * q.i, q.m * q.i], [q.t * q.j, q.m * q.j]]; }, ['a2', 'b3'], ['tours', 'min'],
    function (q) { return [q.m * q.i + ' ÷ ' + q.m + ' = ' + q.i + '. La durée est ' + q.i + ' fois plus grande, donc le nombre de tours aussi : ' + q.t + ' × ' + q.i + ' = ' + q.t * q.i + ' tours.', q.t * q.j + ' ÷ ' + q.t + ' = ' + q.j + '. Il fait ' + q.j + ' fois plus de tours, donc il met ' + q.j + ' fois plus de temps : ' + q.m + ' × ' + q.j + ' = ' + q.m * q.j + ' min.']; }),
    probleme(function (alea) { // c dixièmes d'euro par kilogramme ; k kg pesés ; a et b dixièmes de kilogramme
      const q = { c: alea.entier(11, 19) };
      Object.assign(q, jusqua(function () { return { k: alea.entier(2, 3), a: alea.entier(5, 15) }; }, function (x) { return 100 * x.k % x.a !== 0; }));
      q.b = jusqua(function () { return alea.entier(7, 20); }, function (n) { return n % q.k !== 0 && 10 * n % q.a !== 0; });
      return q;
    }, function (q) { return ['Dans un magasin, Nicolas pèse ' + q.k + ' kg de bananes. La balance indique le prix à payer : ' + E(d(q.k * q.c, 1)) + '.', 'Combien coûtent ' + T(d(q.a, 1)) + ' kg de ces bananes ?', 'Marie a payé ' + E(d(q.b * q.c, 2)) + '. Quelle masse de bananes est inscrite sur son ticket ?']; },
    ['Masse (kg)', 'Prix (€)'], function (q) { return [[q.k, d(q.k * q.c, 1)], [d(q.a, 1), d(q.a * q.c, 2)], [d(q.b, 1), d(q.b * q.c, 2)]]; }, ['b2', 'a3'], ['€', 'kg'],
    function (q) { const u = d(q.c, 1); return ['Prix de 1 kg : ' + P(d(q.k * q.c, 1)) + ' ÷ ' + q.k + ' = ' + P(u) + ', donc ' + E(u) + '. On passe de la masse au prix en multipliant par ' + T(u) + '.', 'Prix de ' + T(d(q.a, 1)) + ' kg : ' + T(d(q.a, 1)) + ' × ' + T(u) + ' = ' + P(d(q.a * q.c, 2)) + ', donc ' + E(d(q.a * q.c, 2)) + '.', 'Masse achetée par Marie : ' + P(d(q.b * q.c, 2)) + ' ÷ ' + T(u) + ' = ' + T(d(q.b, 1)) + ', donc ' + T(d(q.b, 1)) + ' kg.']; }),
    probleme(function (alea) { // p1 × p2 km en p1 × p3 min
      const q = jusqua(function () { return { p1: alea.entier(2, 3), p2: alea.entier(5, 10), p3: alea.entier(10, 18) }; }, function (x) { return 10 * x.p3 > 14 * x.p2 && 10 * x.p3 < 25 * x.p2 && 10 * x.p3 % x.p2 === 0 && x.p3 % x.p2 !== 0; });
      return Object.assign(q, jusqua(function () { return { p4: alea.entier(2, 12), p5: alea.entier(2, 20) }; }, function (x) { return x.p4 !== q.p1 && x.p4 !== x.p5 && x.p5 !== q.p1 && x.p4 % q.p1 === 0 && 10 * x.p5 % q.p1 === 0; }));
    }, function (q) { return ['Lors d’une sortie en mer, un bateau avance à allure constante. Il parcourt ' + q.p1 * q.p2 + ' km en ' + q.p1 * q.p3 + ' min.', 'Quelle distance parcourt-il en ' + q.p3 * q.p4 + ' min ?', 'Combien de temps lui faut-il pour parcourir ' + q.p2 * q.p5 + ' km ?']; },
    ['Distance (km)', 'Durée (min)'], function (q) { return [q.p1, q.p4, q.p5].map(function (n) { return [q.p2 * n, q.p3 * n]; }); }, ['a2', 'b3'], ['km', 'min'],
    function (q) { const m = q.p4 / q.p1, k = MEP.nb(q.p5).divise(q.p1); return [q.p3 * q.p4 + ' ÷ ' + q.p1 * q.p3 + ' = ' + m + '. La durée est multipliée par ' + m + ', donc la distance aussi : ' + q.p1 * q.p2 + ' × ' + m + ' = ' + q.p2 * q.p4 + ' km.', q.p2 * q.p5 + ' ÷ ' + q.p1 * q.p2 + ' = ' + T(k) + '. La distance est multipliée par ' + T(k) + ', donc la durée aussi : ' + q.p1 * q.p3 + ' × ' + T(k) + ' = ' + q.p3 * q.p5 + ' min.']; }),
    probleme(function (alea) { // 5 × p2 cm pèsent 5 × p3 dixièmes de kilogramme
      return jusqua(function () { return { p2: alea.entier(5, 15), p3: alea.entier(3, 8), p4: alea.entier(2, 17) }; }, function (q) { return 10 * q.p3 % q.p2 === 0 && q.p2 !== q.p3 && q.p4 !== 5; });
    }, function (q) { return ['On découpe une barre de fer en morceaux. La masse d’un morceau est proportionnelle à sa longueur. Un morceau de ' + 5 * q.p2 + ' cm pèse ' + T(d(5 * q.p3, 1)) + ' kg.', 'Combien pèse un morceau qui mesure ' + q.p2 * q.p4 + ' cm ?', 'Combien mesure un morceau qui pèse ' + T(d(q.p3 * (5 + q.p4), 1)) + ' kg ?']; },
    ['Longueur (cm)', 'Masse (kg)'], function (q) { return [5, q.p4, 5 + q.p4].map(function (n) { return [q.p2 * n, d(q.p3 * n, 1)]; }); }, ['b2', 'a3'], ['kg', 'cm'],
    function (q) {
      const k = d(q.p3, 1).divise(q.p2), l = T(5 * q.p2), m = T(d(5 * q.p3, 1)), l2 = T(q.p2 * q.p4), m2 = T(d(q.p3 * q.p4, 1)), m3 = T(d(q.p3 * (5 + q.p4), 1));
      return ['Masse de 1 cm : ' + m + ' ÷ ' + l + ' = ' + T(k) + '. On passe de la longueur à la masse en multipliant par ' + T(k) + ' : ' + l2 + ' × ' + T(k) + ' = ' + m2 + ' kg.', 'Longueur du dernier morceau : ' + m3 + ' ÷ ' + T(k) + ' = ' + T(q.p2 * (5 + q.p4)) + ' cm.', 'Autre façon : ' + m3 + ' = ' + m + ' + ' + m2 + '. On ajoute aussi les longueurs : ' + l + ' + ' + l2 + ' = ' + T(q.p2 * (5 + q.p4)) + ' cm.'];
    }),
    probleme(function (alea) { // p1 × p2 m sont représentés par p1 × p3 cm ; la hauteur est c fois plus petite que la longueur
      return jusqua(function () { const p1 = alea.entier(5, 8); return { p1: p1, p2: alea.entier(2, 8), p3: alea.entier(10, 20), p4: p1 === 5 ? 2 : 3, c: alea.entier(4, 5) }; }, function (q) { return q.p3 % q.p2 === 0 && q.p1 * q.p2 > 10 && q.p1 * q.p2 < 40; });
    }, function (q) { return ['Simon veut réaliser la maquette d’un bateau long de ' + q.p1 * q.p2 + ' m, large de ' + q.p2 * q.p4 + ' m et haut de ' + T(MEP.nb(q.p1 * q.p2).divise(q.c)) + ' m. La maquette aura une longueur de ' + q.p1 * q.p3 + ' cm. Ses dimensions sont proportionnelles à celles du bateau.', 'Quelle sera la largeur de la maquette ?', 'Quelle sera la hauteur de la maquette ?']; },
    ['Bateau (m)', 'Maquette (cm)'], function (q) { return [[q.p1 * q.p2, q.p1 * q.p3], [q.p2 * q.p4, q.p3 * q.p4], [MEP.nb(q.p1 * q.p2).divise(q.c), MEP.nb(q.p1 * q.p3).divise(q.c)]]; }, ['b2', 'b3'], ['cm', 'cm'],
    function (q) { const k = q.p3 / q.p2, h = MEP.nb(q.p1 * q.p2).divise(q.c), g = MEP.nb(q.p1 * q.p3).divise(q.c); return [q.p1 * q.p3 + ' ÷ ' + q.p1 * q.p2 + ' = ' + k + ' : 1 m du bateau est représenté par ' + k + ' cm sur la maquette. On passe de la première ligne à la seconde en multipliant par ' + k + '.', 'Largeur : ' + q.p2 * q.p4 + ' × ' + k + ' = ' + q.p3 * q.p4 + ' cm.', 'Hauteur : ' + T(h) + ' × ' + k + ' = ' + T(g) + ' cm.']; })
  ];

  const exo = {
    id: '5N5s2ex7',
    titre: 'Problèmes (bis)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !' },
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
      zone.append(p('Range d’abord les nombres de l’énoncé dans un tableau : une ligne pour chaque grandeur, une colonne pour chaque situation.'), p('Exemple : 4 classeurs identiques pèsent 6 kg. Combien pèsent 12 classeurs ? Combien de classeurs pèsent 15 kg ?'),
        MEP.grandeurs.montrer([['Nombre de classeurs', '4', '12', '?'], ['Masse (kg)', '6', '?', '15']]),
        liste(['Avec les colonnes : 12 = 4 × 3, donc 6 × 3 = 18. 12 classeurs pèsent 18 kg.', 'Avec les lignes : 6 ÷ 4 = 1,5. On passe du nombre de classeurs à la masse en multipliant par 1,5, et dans l’autre sens en divisant par 1,5. 15 ÷ 1,5 = 10. Il y a 10 classeurs.']), p('Choisis la méthode qui donne les calculs les plus simples.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
