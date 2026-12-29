/*
 * 5N5s3ex1.js — « Calculer l’échelle »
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
  const ECHELLES = [1, 2, 5, 10, 20, 50, 100];
  // k cm sur le plan ; n : dénominateur de l'échelle ; u : unité de la distance réelle
  const probleme = function (nom, tirer) {
    return {
      tirer: tirer,
      texte: function (q, champ) { return ['Sur ' + nom + ', ' + q.k + ' cm ' + (q.k > 1 ? 'représentent ' : 'représente ') + T(reel(q)) + ' ' + q.u + ' dans la réalité.', ['Quelle est l’échelle de ' + nom.replace(/^une?/, function (a) { return a === 'un' ? 'ce' : 'cette'; }) + ' ? ', MEP.fraction('1', champ('reponse'))]]; },
      reponses: function (q) { return { reponse: [q.n, 'Dénominateur de l’échelle'] }; },
      dire: function (q) {
        const c = T(q.k * q.n);
        return ['On écrit les deux distances dans la même unité' + (q.u === 'cm' ? ' : c’est déjà fait.' : '. ' + T(reel(q)) + ' ' + q.u + ' = ' + c + ' cm.'),
          q.k === 1 ? ['1 cm représente ' + c + ' cm, donc l’échelle est ', MEP.fractions.fr(1, q.n), '.'] : ['On divise la distance réelle par la distance sur le plan : ' + c + ' ÷ ' + q.k + ' = ' + T(q.n) + '. L’échelle est ', MEP.fractions.fr(1, q.n), '.']];
      }
    };
  };
  const reel = function (q) { return q.u === 'cm' ? MEP.nb(q.k * q.n) : d(q.k * q.n, q.u === 'm' ? 2 : 5); };
  const autre = function (alea, partie) { return alea.un(ECHELLES.filter(function (e) { return partie.precedentes.every(function (p) { return p.e !== e; }); })); };
  const enKm = function (f) { return function (alea, partie) { const e = autre(alea, partie); return { k: alea.entier(3, 20), n: e * f, e: e, u: 'km' }; }; };

  const PROBLEMES = [
    probleme('un plan', function (alea) { return { k: 1, n: 1000 * alea.entier(1, 10), u: 'cm' }; }),
    probleme('une carte', function (alea) { return { k: 1, n: 10000 * alea.entier(1, 10), u: 'cm' }; }),
    probleme('une carte', function (alea) { return { k: alea.entier(3, 20), n: alea.un([1000, 10000, 100000, 1000000]), u: 'cm' }; }),
    probleme('un plan', function (alea) { return { k: alea.entier(3, 10), n: alea.un([50, 500, 5000, 50000]), u: 'cm' }; }),
    probleme('un plan', function (alea) { return { k: alea.entier(3, 9), n: 100, u: 'm' }; }),
    probleme('un plan', function (alea) { return { k: alea.entier(10, 29), n: alea.un([50, 200]), u: 'm' }; }),
    probleme('une carte', enKm(100000)),
    probleme('une carte', enKm(100000)),
    probleme('une carte', enKm(10000)),
    probleme('une carte', enKm(10000))
  ];

  const exo = {
    id: '5N5s3ex1',
    titre: 'Calculer l’échelle',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['conversion-longueurs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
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
      zone.append(p('L’échelle s’écrit ici comme une fraction de numérateur 1. Son dénominateur dit combien de fois les distances réelles sont plus grandes que sur le plan.'),
        p('Les deux distances doivent être dans la même unité. Rappel : 1 m = 100 cm et 1 km = 100 000 cm.'), p('Exemple : sur un plan, 2 cm représentent 6 m.'),
        liste(['6 m = 600 cm.', '600 ÷ 2 = 300 : les distances réelles sont 300 fois plus grandes.', ['L’échelle est ', fr(1, 300), '.']]), p('Dans l’écriture du nombre, laisse un espace entre les groupes de trois chiffres : 25 000.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
