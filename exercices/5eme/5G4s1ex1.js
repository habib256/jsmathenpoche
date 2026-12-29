/*
 * 5G4s1ex1.js — « Comptage dans un quadrillage »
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
    id: '5G4s1ex1',
    titre: 'Comptage dans un quadrillage',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { confusion: 'Tu confonds aire et périmètre !' },
    // Aire aux questions impaires, périmètre aux questions paires ; de plus en plus de carreaux de 1 cm de côté.
    tirer: function (numero, alea) { return { aire: numero % 2 === 1, cases: MEP.aires.polyomino(alea, 5 + alea.entier(0, 2 * numero - 1), 21, 8) }; },
    attendu: function (q) { return q.aire ? q.cases.length : MEP.aires.perimetre(q.cases); },
    pieges: function (q) { return [[q.aire ? MEP.aires.perimetre(q.cases) : q.cases.length, 'confusion']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) { return String(exo.attendu(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)); },
    explication: function (q) {
      const A = MEP.aires, n = exo.attendu(q), c = A.cotes(q.cases);
      return q.aire ? 'Un carreau a une aire de 1 cm². Rangée par rangée : ' + A.parRangees(q.cases) + ' carreaux. L’aire est ' + A.cm2(n) + '.'
        : 'On suit le tour : ' + c[0] + ' côtés horizontaux et ' + c[1] + ' côtés verticaux de 1 cm. ' + c[0] + ' + ' + c[1] + ' = ' + n + '. Le périmètre est ' + A.cm(n) + '.';
    },
    consigne: function (q, champ) { const p = MEP.aires.p; return [p('Quel' + (q.aire ? 'le est l’aire' : ' est le périmètre') + ' de cette figure ?'), p([q.aire ? 'Aire : ' : 'Périmètre : ', champ('reponse'), q.aire ? ' cm²' : ' cm'])]; },
    saisie: function (q) { return { type: 'champs', touches: '1234567890, '.split(''), max: 5, etiquette: q.aire ? 'Aire en centimètres carrés' : 'Périmètre en centimètres' }; },
    figure: function (q, zone) {
      const A = MEP.aires, d = A.quadriller(zone, { colonnes: 26, lignes: 10, pasX: 29, pasY: 29, cases: q.cases, titre: 'Figure sur un quadrillage de 1 cm', unites: function (g, place) { A.uniteLongueur(g, place, 1, 8, 1, '1 cm'); } });
      return { corriger: function () { if (q.aire) A.numeroter(d, q.cases); else A.compterContour(d, q.cases); } };
    },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:420px' }), cases = [[0, 0], [1, 0], [0, 1], [1, 1]];
      zone.append(A.p('Dans chaque question, le côté d’un carreau mesure 1 cm.'), d);
      A.numeroter(A.quadriller(d, { colonnes: 6, lignes: 4, gauche: 0, cases: cases, titre: 'Figure de 4 carreaux numérotés' }), cases);
      zone.append(A.liste(['Le périmètre est la longueur du tour. On compte les côtés de carreau autour de la figure. Ici : 8 côtés de 1 cm, donc 8 cm.', 'L’aire est la mesure de la surface. On compte les carreaux de 1 cm². Ici : 4 carreaux, donc 4 cm².']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
