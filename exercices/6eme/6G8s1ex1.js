/*
 * 6G8s1ex1.js — « Unités d’aire (1) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '6G8s1ex1',
    titre: 'Unités d’aire (1)',
    essais: 2,
    modules: ['champs', 'nombres', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', perimetre: 'Tu confonds avec le périmètre !' },
    // De n à 3n − 1 carreaux à la question n.
    tirer: function (numero, alea) { return { cases: MEP.aires.polyomino(alea, numero + alea.entier(0, 2 * numero - 1), 14, 8) }; },
    pieges: function (q) { return [[MEP.aires.perimetre(q.cases), 'perimetre']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, q.cases.length, exo.pieges(q)); },
    solution: function (q) { return String(q.cases.length); },
    exemples: function (q) { return MEP.aires.exemples(q.cases.length, exo.pieges(q)); },
    explication: function (q) { return 'On compte les carreaux, rangée par rangée : ' + MEP.aires.parRangees(q.cases) + '. L’aire est ' + q.cases.length + ' u.a.'; },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Dénombre les unités d’aire (u.a.) qui composent la figure coloriée, afin de déterminer son aire.'), p(['Aire : ', champ('reponse'), ' u.a.'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Aire en unités d’aire' },
    figure: function (q, zone) {
      const A = MEP.aires, d = A.quadriller(zone, { colonnes: 18, lignes: 9, pasX: 42, pasY: 42, cases: q.cases, titre: 'Figure sur quadrillage et unité d’aire', unites: function (g, place) { A.uniteAire(g, place, 1, 4, 1, 1); } });
      return { corriger: function () { A.numeroter(d, q.cases); } };
    },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:420px' }), cases = [[0, 0], [1, 0], [2, 0], [0, 1]];
      zone.append(A.p('L’aire est la mesure de la surface. Ici, l’unité d’aire (1 u.a.) est un carreau : on compte les carreaux coloriés.'), d);
      A.numeroter(A.quadriller(d, { colonnes: 7, lignes: 4, gauche: 0, cases: cases, titre: 'Figure de 4 carreaux numérotés' }), cases);
      zone.append(A.liste(['Compte rangée par rangée, pour n’oublier aucun carreau : 3 + 1 = 4. L’aire est 4 u.a.', 'Ne compte pas les côtés du contour : tu trouverais le périmètre.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
