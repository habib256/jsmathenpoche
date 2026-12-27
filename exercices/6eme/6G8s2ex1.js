/*
 * 6G8s2ex1.js — « Unités de longueurs »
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
    id: '6G8s2ex1',
    titre: 'Unités de longueurs',
    essais: 2,
    modules: ['champs', 'nombres', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', aire: 'Tu confonds avec l’aire !' },
    // De n à 3n − 1 carreaux à la question n.
    tirer: function (numero, alea) { return { cases: MEP.aires.polyomino(alea, numero + alea.entier(0, 2 * numero - 1), 14, 8) }; },
    pieges: function (q) { return [[q.cases.length, 'aire']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, MEP.aires.perimetre(q.cases), exo.pieges(q)); },
    solution: function (q) { return String(MEP.aires.perimetre(q.cases)); },
    exemples: function (q) { return MEP.aires.exemples(MEP.aires.perimetre(q.cases), exo.pieges(q)); },
    explication: function (q) {
      const c = MEP.aires.cotes(q.cases);
      return 'On fait le tour de la figure : ' + c[0] + ' côtés horizontaux et ' + c[1] + ' côtés verticaux. ' + c[0] + ' + ' + c[1] + ' = ' + (c[0] + c[1]) + '. Le périmètre est ' + (c[0] + c[1]) + ' u.l.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Dénombre les unités de longueur (u.l.) qui composent le contour de la figure coloriée, afin de déterminer son périmètre.'), p(['Périmètre : ', champ('reponse'), ' u.l.'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Périmètre en unités de longueur' },
    figure: function (q, zone) {
      const A = MEP.aires, d = A.quadriller(zone, { colonnes: 18, lignes: 9, pasX: 42, pasY: 42, cases: q.cases, titre: 'Figure sur quadrillage et unité de longueur', unites: function (g, place) { A.uniteLongueur(g, place, 1, 4, 1); } });
      return { corriger: function () { A.compterContour(d, q.cases); } };
    },
    aide: function (zone) {
      const A = MEP.aires, cases = [[0, 0], [1, 0], [2, 0], [0, 1]], svg = MEP.html('div', { style: 'max-width:420px' });
      zone.append(A.p('Le périmètre d’une figure est la longueur de son contour. On compte les côtés de carreaux en faisant le tour, sans compter les traits qui sont à l’intérieur.'), svg);
      A.compterContour(A.quadriller(svg, { colonnes: 7, lignes: 4, gauche: 0, cases: cases, titre: 'Figure de 4 carreaux dont le contour est numéroté' }), cases);
      zone.append(A.liste(['Pars d’un sommet et retiens-le bien, pour savoir où t’arrêter.', 'Avance côté par côté jusqu’à revenir au départ. Ici, on compte 10 côtés : le périmètre est 10 u.l.', 'Ne compte pas les carreaux : leur nombre donne l’aire (ici 4 u.a.), pas le périmètre.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
