/*
 * 5N5s5ex4.js — « Problèmes complexes (bis) »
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
  // Deux étapes : une grandeur change, puis l'autre.
  // etapes(q) : deux fois [phrase, lignes du tableau, calcul] ; la première donne a, la seconde b
  const probleme = function (tirer, texte, unite, etapes) {
    const etape = function (e, nom) { return [e[0], MEP.grandeurs.montrer(e[1]), nom + ' = ' + e[2] + '.']; };
    return {
      tirer: tirer, texte: function (q) { return texte(q).concat('Réponse : {reponse} ' + unite); }, reponses: function (q) { return { reponse: [q.r] }; },
      dire: function (q) { const e = etapes(q); return etape(e[0], 'a').concat(etape(e[1], 'b'), 'La réponse est ' + T(q.r) + ' ' + unite + '.'); }
    };
  };
  const div = function (x, y, z, r) { return T(x) + ' × ' + T(y) + ' ÷ ' + T(z) + ' = ' + T(r); };

  const PROBLEMES = [
    probleme(function (alea) { // une machine : v journaux en m min ; n machines ; j journaux en r min
      const m = 5 * alea.entier(1, 3), u = 25 * alea.entier(2, 4), n = alea.entier(2, 5), r = 5 * jusqua(function () { return alea.entier(2, 10); }, function (x) { return 5 * x !== m; });
      return { m: m, v: u * m / 5, n: n, j: u * n * r / 5, r: r };
    }, function (q) { return ['En ' + q.m + ' min, une machine d’imprimerie imprime ' + T(q.v) + ' journaux.', 'Combien de temps faut-il à ' + q.n + ' machines identiques pour imprimer ' + T(q.j) + ' journaux ?']; }, 'min', function (q) {
      return [['En ' + q.m + ' min, le nombre de journaux est proportionnel au nombre de machines.', [['Nombre de machines', 1, q.n], ['Nombre de journaux', q.v, 'a']], T(q.v) + ' × ' + q.n + ' = ' + T(q.v * q.n)],
        ['Avec ' + q.n + ' machines, la durée est proportionnelle au nombre de journaux.', [['Nombre de journaux', q.v * q.n, q.j], ['Durée (min)', q.m, 'b']], div(q.m, q.j, q.v * q.n, q.r)]];
    }),
    probleme(function (alea) { // s : surface entretenue par un jardinier en 1 h
      const q = jusqua(function () { return { n: alea.entier(2, 3), k: alea.entier(3, 5) }; }, function (x) { return x.n !== x.k; });
      q.h = alea.entier(6, 10); q.s = 100 * alea.entier(1, 3); q.r = jusqua(function () { return alea.entier(2, 20); }, function (x) { return x !== q.h; });
      return q;
    }, function (q) { return [q.n + ' jardiniers entretiennent un jardin de ' + T(q.n * q.h * q.s) + ' m² en ' + q.h + ' h.', 'Combien de temps faut-il à ' + q.k + ' jardiniers, au même rythme, pour entretenir un jardin de ' + T(q.k * q.r * q.s) + ' m² ?']; }, 'h', function (q) {
      const a = q.k * q.h * q.s;
      return [['En ' + q.h + ' h, la surface entretenue est proportionnelle au nombre de jardiniers.', [['Nombre de jardiniers', q.n, q.k], ['Surface (m²)', q.n * q.h * q.s, 'a']], div(q.n * q.h * q.s, q.k, q.n, a)],
        ['Avec ' + q.k + ' jardiniers, la durée est proportionnelle à la surface.', [['Surface (m²)', a, q.k * q.r * q.s], ['Durée (h)', q.h, 'b']], div(q.h, q.k * q.r * q.s, a, q.r)]];
    }),
    probleme(function (alea) { // c : cinquièmes de kilogramme par personne et par jour
      const q = jusqua(function () { const n = 5 * alea.entier(1, 3), k = alea.entier(2, 3); return { n: n, k: k * n }; }, function (x) { return x.k < 30; });
      q.j = alea.entier(8, 12); q.c = alea.entier(5, 10); q.i = jusqua(function () { return alea.entier(4, 20); }, function (x) { return x !== q.j; }); q.r = q.k / 5 * q.i * q.c;
      return q;
    }, function (q) { return ['Sur un bateau, il faut embarquer ' + q.n / 5 * q.j * q.c + ' kg de nourriture pour ' + q.n + ' personnes et un voyage de ' + q.j + ' jours.', 'Quelle masse de nourriture faut-il prévoir pour ' + q.k + ' personnes et un voyage de ' + q.i + ' jours ?']; }, 'kg', function (q) {
      const m = q.n / 5 * q.j * q.c, a = q.k / 5 * q.j * q.c;
      return [['Pour ' + q.j + ' jours, la masse de nourriture est proportionnelle au nombre de personnes.', [['Nombre de personnes', q.n, q.k], ['Masse (kg)', m, 'a']], div(m, q.k, q.n, a)],
        ['Pour ' + q.k + ' personnes, la masse de nourriture est proportionnelle à la durée.', [['Durée (jours)', q.j, q.i], ['Masse (kg)', a, 'b']], div(a, q.i, q.j, q.r)]];
    }),
    probleme(function (alea) { // c : briques cassées par un karatéka en une minute
      return jusqua(function () { return { n: alea.entier(2, 10), m: alea.entier(2, 10), k: alea.entier(2, 10), c: alea.entier(6, 10), r: alea.entier(4, 20) }; }, function (q) { return q.m !== q.k && q.n !== q.r && q.n * q.k * q.c < 1000 && q.r * q.k * q.c < 1000; });
    }, function (q) { return ['Lors d’une démonstration, ' + q.n + ' karatékas cassent ' + q.n * q.m * q.c + ' briques en ' + q.m + ' min.', 'Combien faut-il de karatékas, au même rythme, pour casser ' + q.r * q.k * q.c + ' briques en ' + q.k + ' min ?']; }, 'karatékas', function (q) {
      const a = q.n * q.k * q.c;
      return [['Pour ' + q.n + ' karatékas, le nombre de briques cassées est proportionnel à la durée.', [['Durée (min)', q.m, q.k], ['Nombre de briques', q.n * q.m * q.c, 'a']], div(q.n * q.m * q.c, q.k, q.m, a)],
        ['En ' + q.k + ' min, le nombre de karatékas est proportionnel au nombre de briques cassées.', [['Nombre de briques', a, q.r * q.k * q.c], ['Nombre de karatékas', q.n, 'b']], div(q.n, q.r * q.k * q.c, a, q.r)]];
    }),
    probleme(function (alea) { // c : contrôles faits par un gendarme en un jour
      const q = jusqua(function () { return { j: alea.entier(4, 14), i: alea.entier(2, 7), n: alea.entier(2, 10), k: alea.entier(2, 20), c: alea.entier(10, 20) }; }, function (x) { return x.j !== x.i && x.j % x.i === 0 && x.k !== x.n && x.k % x.n === 0 && x.n * x.j * x.c < 1000 && x.k * x.i * x.c < 1000; });
      q.r = q.k * q.i * q.c;
      return q;
    }, function (q) { return ['En ' + q.j + ' jours, ' + q.n + ' gendarmes ont effectué ' + q.n * q.j * q.c + ' contrôles routiers.', 'Au même rythme, combien de contrôles routiers ' + q.k + ' gendarmes vont-ils effectuer en ' + q.i + ' jours ?']; }, 'contrôles', function (q) {
      const a = q.n * q.i * q.c;
      return [['Pour ' + q.n + ' gendarmes, le nombre de contrôles est proportionnel à la durée.', [['Durée (jours)', q.j, q.i], ['Nombre de contrôles', q.n * q.j * q.c, 'a']], div(q.n * q.j * q.c, q.i, q.j, a)],
        ['En ' + q.i + ' jours, le nombre de contrôles est proportionnel au nombre de gendarmes.', [['Nombre de gendarmes', q.n, q.k], ['Nombre de contrôles', a, 'b']], div(a, q.k, q.n, q.r)]];
    })
  ];

  const exo = {
    id: '5N5s5ex4',
    titre: 'Problèmes complexes (bis)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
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
    regles: function (zone) { MEP.grandeurs.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Ici, deux grandeurs changent à la fois. On procède en deux étapes, et on ne change qu’une seule grandeur à chaque étape.'), p('Exemple : 2 robinets identiques versent 60 L en 5 min. Quel volume versent 6 robinets en 15 min ?'),
        p('Étape 1 : la durée reste 5 min, le nombre de robinets change.'), MEP.grandeurs.montrer([['Nombre de robinets', '2', '6'], ['Volume (L)', '60', 'a']]), p('6 = 2 × 3, donc a = 60 × 3 = 180.'),
        p('Étape 2 : il y a toujours 6 robinets, la durée change.'), MEP.grandeurs.montrer([['Durée (min)', '5', '15'], ['Volume (L)', '180', 'b']]), p('15 = 5 × 3, donc b = 180 × 3 = 540. Le volume est 540 L.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
