/*
 * 5N5s3ex2.js — « Calculer la dimension réelle »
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
  // phrase(q, plan) : l'énoncé, avec les distances du plan ; noms : ce que l'on cherche (un seul nom vide, ou deux noms)
  const probleme = function (tirer, phrase, noms) {
    return {
      tirer: tirer,
      texte: function (q) {
        const t = phrase(q, q.v.map(function (v) { return T(surPlan(q, v)) + ' ' + q.p; }));
        return [t[0], t[1]].concat(noms ? noms.map(function (n, i) { return n + ' : {r' + i + '} ' + q.u; }) : 'Réponse : {reponse} ' + q.u);
      },
      reponses: function (q) { const r = {}; q.v.forEach(function (v, i) { r[noms ? 'r' + i : 'reponse'] = [D(v), noms ? noms[i] : 'Distance réelle']; }); return r; },
      dire: function (q) {
        const un = d(q.n, q.p === 'mm' ? 1 : 0), enU = d(q.n, { cm: 0, m: 2, km: 5 }[q.u] + (q.p === 'mm' ? 1 : 0));
        const l = [['L’échelle est ', echelle(q.n), ' : les distances réelles sont ' + T(q.n) + ' fois plus grandes. 1 ' + q.p + ' sur le plan représente ' + (q.p === 'mm' ? T(q.n) + ' mm' : T(un) + ' cm') + (q.u === 'cm' ? '' : ', donc ' + T(enU) + ' ' + q.u) + '.']];
        return l.concat(q.v.map(function (v, i) { const s = surPlan(q, v); return (noms ? noms[i] + ' : ' : 'Distance réelle : ') + T(s) + ' × ' + T(enU) + ' = ' + T(D(v)) + ', donc ' + T(D(v)) + ' ' + q.u + '.'; }));
      }
    };
  };
  const cas = function (n, v, u, p) { return { n: n, v: v.map(function (x) { return Math.round(10 * x); }), u: u, p: p || 'cm' }; };
  const un = function (liste, u) { return function (alea) { const n = alea.un(liste); return cas(n, [n / CM[u]], u); }; };
  const plan = function (q, mot) { return ['Sur ' + (mot || 'un plan') + ' à l’échelle ', echelle(q.n)]; };

  const PROBLEMES = [
    probleme(un([10, 20, 50], 'cm'), function (q, s) { return [plan(q).concat(', deux points sont séparés de ' + s[0] + '.'), 'Quelle est la distance réelle entre ces deux points ?']; }),
    probleme(un(PETITES, 'm'), function (q, s) { return [plan(q).concat(', deux points sont séparés de ' + s[0] + '.'), 'Quelle est la distance réelle entre ces deux points ?']; }),
    probleme(un(GRANDES, 'km'), function (q, s) { return [plan(q, 'une carte').concat(', deux points sont séparés de ' + s[0] + '.'), 'Quelle est la distance réelle entre ces deux points ?']; }),
    probleme(function (alea) { const n = alea.un([2000, 5000, 10000]); return cas(n, [100 * alea.entier(5, n === 2000 ? 10 : 20)], 'm'); }, function (q, s) { return [plan(q, 'le plan d’une ville').concat(', une avenue mesure ' + s[0] + '.'), 'Quelle est la longueur réelle de cette avenue ?']; }),
    probleme(function (alea) { return cas(alea.un([50, 100]), [alea.entier(20, 40) / 2], 'm'); }, function (q, s) { return [plan(q, 'le plan d’une maison').concat(', la façade mesure ' + s[0] + ' de long.'), 'Quelle est la longueur réelle de la façade ?']; }),
    probleme(function (alea) { const n = alea.un([20000, 50000, 100000]); return cas(n, [n === 20000 ? alea.entier(6, 20) : alea.entier(10, 30)], 'km'); }, function (q, s) { return [plan(q, 'une carte').concat(', le tracé d’une rivière mesure ' + s[0] + '.'), 'Quelle est la longueur réelle de cette rivière ?']; }),
    probleme(function (alea) { const t = villes(alea); return cas(t.n, [t.v], 'km'); }, function (q, s) { return [plan(q, 'une carte').concat(', deux villes sont séparées de ' + s[0] + '.'), 'Quelle est la distance réelle entre ces deux villes, à vol d’oiseau ?']; }),
    probleme(function (alea) { return tirage(function () { return cas(alea.un([1000, 2000]), [10 * alea.entier(2, 12), 10 * alea.entier(2, 10)], 'm'); }, function (q) { return q.v[0] > q.v[1]; }); }, function (q, s) { return [plan(q, 'un plan de cadastre').concat(', un terrain rectangulaire mesure ' + s[0] + ' de long et ' + s[1] + ' de large.'), 'Quelles sont ses dimensions réelles ?']; }, ['Longueur', 'Largeur']),
    probleme(function (alea) { return cas(alea.un([20, 50, 100]), [alea.entier(20, 30) / 10, alea.entier(8, 14) / 10], 'm', 'mm'); }, function (q, s) { return [plan(q).concat(', une estrade rectangulaire mesure ' + s[0] + ' de long et ' + s[1] + ' de large.'), 'Quelles sont ses dimensions réelles ?']; }, ['Longueur', 'Largeur']),
    probleme(function (alea) { return tirage(function () { const n = alea.un([10000, 20000, 50000]); return n === 20000 ? cas(n, [100 * alea.entier(3, 12), 100 * alea.entier(5, 9)], 'm') : cas(n, [50 * alea.entier(6, 24), 50 * alea.entier(10, 18)], 'm'); }, function (q) { return q.v[0] !== q.v[1]; }); }, function (q, s) { return [plan(q, 'une carte').concat(', un bois a la forme d’un triangle isocèle. Sa base mesure ' + s[0] + ' et la hauteur correspondante mesure ' + s[1] + '.'), 'Quelles sont ses dimensions réelles ?']; }, ['Base', 'Hauteur'])
  ];

  const exo = {
    id: '5N5s3ex2',
    titre: 'Calculer la dimension réelle',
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
      zone.append(p(['À l’échelle ', fr(1, 300), ', les distances réelles sont 300 fois plus grandes que sur le plan.']), p(['Exemple : sur un plan à l’échelle ', fr(1, 300), ', un mur mesure 4 cm. Quelle est sa longueur réelle en mètres ?']),
        liste(['On multiplie par le dénominateur : 4 × 300 = 1 200. La longueur réelle est 1 200 cm.', 'On change d’unité : 1 200 cm = 12 m.']), p('Rappel : 1 m = 100 cm = 1 000 mm et 1 km = 1 000 m = 100 000 cm.'), p('Regarde l’unité demandée pour la réponse. Le bouton « Tableau de conversion » peut t’aider.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
