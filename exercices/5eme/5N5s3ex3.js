/*
 * 5N5s3ex3.js — « Calculer la dimension représentée »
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
  const tirage = function (f, si) { return MEP.fractions.jusqua(f, si); };
  const PETITES = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000], GRANDES = [100000, 200000, 500000, 1000000, 2000000, 5000000];
  const echelle = function (n) { return MEP.fractions.fr(1, n); };
  // Nombre de centimètres dans l'unité.
  const CM = { cm: 1, m: 100, km: 100000 };
  const villes = function (alea) { const n = alea.un(GRANDES); return { n: n, v: n < 1000000 ? alea.entier(10, 40) : 10 * (n < 5000000 ? alea.entier(5, 30) : alea.entier(15, 90)) }; };
  // Une question : n, dénominateur de l'échelle ; v, distances réelles (nombres entiers de dixièmes d'unité) ; u, unité réelle ; p, unité sur le plan.
  const surPlan = function (q, v) { return MEP.nb(v).fois(CM[q.u] * (q.p === 'mm' ? 10 : 1)).divise(10 * q.n); };
  const D = function (v) { return d(v, 1); };
  // phrase(q, reel) : l'énoncé, avec les distances réelles ; noms : ce que l'on cherche (aucun, ou deux noms)
  const probleme = function (tirer, phrase, noms) {
    return {
      tirer: tirer,
      texte: function (q) {
        const t = phrase(q, q.v.map(function (v) { return T(D(v)) + ' ' + q.u; }));
        return [t[0], t[1]].concat(noms ? noms.map(function (n, i) { return n + ' : {r' + i + '} ' + q.p; }) : 'Réponse : {reponse} ' + q.p);
      },
      reponses: function (q) { const r = {}; q.v.forEach(function (v, i) { r[noms ? 'r' + i : 'reponse'] = [surPlan(q, v), noms ? noms[i] : 'Distance sur le plan']; }); return r; },
      dire: function (q) {
        return [['L’échelle est ', echelle(q.n), ' : les distances sur le plan sont ' + T(q.n) + ' fois plus petites que les distances réelles.']].concat(q.v.map(function (v, i) {
          const c = D(v).fois(CM[q.u] * (q.p === 'mm' ? 10 : 1)), s = T(surPlan(q, v));
          return (noms ? noms[i] + ' : ' : '') + (q.u === q.p ? '' : T(D(v)) + ' ' + q.u + ' = ' + T(c) + ' ' + q.p + '. On divise : ') + T(c) + ' ÷ ' + T(q.n) + ' = ' + s + ', donc ' + s + ' ' + q.p + '.';
        }));
      }
    };
  };
  const cas = function (n, v, u, p) { return { n: n, v: v.map(function (x) { return Math.round(10 * x); }), u: u, p: p || 'cm' }; };
  const entiers = function (liste, u) { return function (alea) { const n = alea.un(liste); return cas(n, [alea.entier(1, 10) * n / CM[u]], u); }; };
  const plan = function (q, mot) { return ['L’échelle ' + (mot || 'd’un plan') + ' est ', echelle(q.n), '. ']; };

  const PROBLEMES = [
    probleme(entiers([10, 20, 50], 'cm'), function (q, r) { return [plan(q).concat('Dans la réalité, deux points sont séparés de ' + r[0] + '.'), 'Quelle distance les sépare sur le plan ?']; }),
    probleme(entiers(PETITES, 'm'), function (q, r) { return [plan(q).concat('Dans la réalité, deux points sont séparés de ' + r[0] + '.'), 'Quelle distance les sépare sur le plan ?']; }),
    probleme(entiers(GRANDES, 'km'), function (q, r) { return [plan(q, 'd’une carte').concat('Dans la réalité, deux points sont séparés de ' + r[0] + '.'), 'Quelle distance les sépare sur la carte ?']; }),
    probleme(function (alea) { const n = alea.un([2000, 5000, 10000]); return cas(n, [100 * (n === 2000 ? alea.entier(5, 13) : alea.entier(7, 20))], 'm'); }, function (q, r) { return [plan(q, 'du plan d’une ville').concat('En ligne droite, le collège et le cinéma sont à ' + r[0] + ' l’un de l’autre.'), 'Quelle distance les sépare sur le plan ?']; }),
    probleme(function (alea) { return tirage(function () { return cas(alea.un([10, 20, 50]), [alea.entier(50, 200) / 10], 'cm', 'mm'); }, function (q) { return q.v[0] % q.n === 0; }); }, function (q, r) { return [plan(q, 'du dessin d’une machine').concat('Dans la réalité, une pièce de cette machine mesure ' + r[0] + '.'), 'Quelle est la longueur de cette pièce sur le dessin ?']; }),
    probleme(function (alea) { const n = alea.un([20000, 50000, 100000]); return cas(n, [n === 20000 ? alea.entier(3, 10) : alea.entier(10, 30)], 'km'); }, function (q, r) { return [plan(q, 'd’une carte').concat('Dans la réalité, une route mesure ' + r[0] + '.'), 'Quelle est la longueur de cette route sur la carte ?']; }),
    probleme(function (alea) { const t = villes(alea); return cas(t.n, [t.v], 'km'); }, function (q, r) { return [plan(q, 'd’une carte').concat('À vol d’oiseau, deux villes sont séparées de ' + r[0] + '.'), 'Quelle distance les sépare sur la carte ?']; }),
    probleme(function (alea) { return tirage(function () { return cas(alea.un([1000, 2000]), [10 * alea.entier(2, 12), 10 * alea.entier(2, 10)], 'm'); }, function (q) { return q.v[0] > q.v[1]; }); }, function (q, r) { return [plan(q, 'd’un plan de cadastre').concat('Un terrain rectangulaire mesure ' + r[0] + ' de long et ' + r[1] + ' de large.'), 'Quelles sont ses dimensions sur le plan ?']; }, ['Longueur', 'Largeur']),
    probleme(function (alea) { return tirage(function () { return cas(alea.un([50, 100]), [alea.entier(50, 150) / 10, alea.entier(40, 70) / 10], 'm'); }, function (q) { return q.v[0] > q.v[1]; }); }, function (q, r) { return [plan(q).concat('Une salle de classe rectangulaire mesure ' + r[0] + ' de long et ' + r[1] + ' de large.'), 'Quelles sont ses dimensions sur le plan ?']; }, ['Longueur', 'Largeur']),
    probleme(function (alea) { return tirage(function () { const n = alea.un([10000, 20000, 50000]); return n === 20000 ? cas(n, [100 * alea.entier(3, 12), 100 * alea.entier(5, 9)], 'm') : cas(n, [50 * alea.entier(6, 24), 50 * alea.entier(10, 18)], 'm'); }, function (q) { return q.v[0] > q.v[1]; }); }, function (q, r) { return [plan(q, 'd’une carte').concat('Un bois rectangulaire mesure ' + r[0] + ' de long et ' + r[1] + ' de large.'), 'Quelles sont ses dimensions sur la carte ?']; }, ['Longueur', 'Largeur'])
  ];

  const exo = {
    id: '5N5s3ex3',
    titre: 'Calculer la dimension représentée',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice', 'conversion-longueurs'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      const fr = MEP.fractions.fr;
      zone.append(p(['À l’échelle ', fr(1, 300), ', les distances sur le plan sont 300 fois plus petites que dans la réalité.']), p(['Exemple : un mur mesure 12 m. Quelle est sa longueur, en centimètres, sur un plan à l’échelle ', fr(1, 300), ' ?']),
        liste(['On écrit la longueur réelle en centimètres : 12 m = 1 200 cm.', 'On divise par le dénominateur : 1 200 ÷ 300 = 4. Sur le plan, le mur mesure 4 cm.']), p('Rappel : 1 cm = 10 mm, 1 m = 100 cm et 1 km = 1 000 m = 100 000 cm.'), p('Regarde l’unité demandée pour la réponse. Le bouton « Tableau de conversion » peut t’aider.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
