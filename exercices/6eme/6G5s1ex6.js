/*
 * 6G5s1ex6.js — « Phrases équivalentes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G5placer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5;
        // {A} et {B} : les deux points. Les phrases justes disent toutes la même chose.
        const JUSTES = ['{A} est le symétrique de {B} par rapport à l’axe (d)', '{B} est le symétrique de {A} par rapport à l’axe (d)', '{A} et {B} sont symétriques par rapport à l’axe (d)', '({A}{B}) et (d) sont perpendiculaires et le milieu de [{A}{B}] est sur l’axe (d)',
          'La symétrie d’axe (d) transforme {A} en {B}', 'La symétrie d’axe (d) transforme {B} en {A}', 'L’image de {A} par la symétrie d’axe (d) est le point {B}', 'L’image de {B} par la symétrie d’axe (d) est le point {A}'];
        // [phrase, code, ce qui ne va pas]
        const SYMETRIE = 'la symétrie est la transformation ; un point, lui, est le symétrique d’un autre', SYMETRIQUE = 'la transformation s’appelle la symétrie, pas « la symétrique »';
        const FAUSSES = [['{A} est le symétrie de {B} par rapport à l’axe (d)', 'mot', SYMETRIE], ['{B} est le symétrie de {A} par rapport à l’axe (d)', 'mot', SYMETRIE], ['{A} et {B} sont symétries par rapport à l’axe (d)', 'mot', SYMETRIE],
          ['({A}{B}) et (d) sont parallèles et le milieu de [{A}{B}] est sur l’axe (d)', 'sens', 'l’axe est perpendiculaire à la droite ({A}{B}), il ne lui est pas parallèle'],
          ['La symétrique d’axe (d) transforme {A} en {B}', 'mot', SYMETRIQUE], ['La symétrique d’axe (d) transforme {B} en {A}', 'mot', SYMETRIQUE], ['L’image de {A} par la symétrique d’axe (d) est le point {B}', 'mot', SYMETRIQUE], ['L’image de {B} par la symétrique d’axe (d) est le point {A}', 'mot', SYMETRIQUE],
          ['({A}{B}) et (d) sont perpendiculaires et le centre de [{A}{B}] est sur l’axe (d)', 'mot', 'un segment a un milieu ; c’est un cercle qui a un centre']];
        const nommer = function (q, t) { return t.replace(/\{A\}/g, q.noms[0]).replace(/\{B\}/g, q.noms[1]); };
        const liste = function (r) { return [].concat(r || []).filter(Boolean); };
        const exo = {
          id: '6G5s1ex6',
          titre: 'Phrases équivalentes',
          essais: 2,
          large: true,
          modules: ['figures', 'choix', 'exercices/communs/6G5', 'exercices/communs/6G5placer'],
          remarques: { vide: 'Il faut sélectionner deux phrases !', une: 'Tu n’as sélectionné qu’une seule phrase !', trois: 'Tu as sélectionné les trois phrases !' },
          messages: { mot: 'Une des deux phrases emploie un mot à la place d’un autre !', sens: 'Une des deux phrases dit autre chose que l’énoncé !' },
          tirer: function (numero, alea) {
            const q = g5.tirerPlacer(alea, g5.angleAxe(alea), 0, 0), j = alea.parmi(3, JUSTES.map(function (x, i) { return i; }));
            q.noms = alea.lettres(2);
            q.enonce = j[0];
            q.fausse = alea.entier(0, FAUSSES.length - 1);
            q.phrases = alea.melange([j[1], j[2], 'f']);
            return q;
          },
          verifier: function (q, r) {
            const l = liste(r);
            if (l.length !== 2) return l.length ? l.length === 1 ? 'une' : 'trois' : 'vide';
            return l.indexOf('f') < 0 ? 'juste' : FAUSSES[q.fausse][1];
          },
          solution: function (q) { return q.phrases.filter(function (p) { return p !== 'f'; }).map(String); },
          explication: function (q) { const f = FAUSSES[q.fausse]; return '« ' + nommer(q, f[0]) + ' » ne convient pas : ' + nommer(q, f[2]) + '.'; },
          consigne: function (q) {
            return [MEP.html('p', {}, 'La phrase « ' + nommer(q, JUSTES[q.enonce]) + '. » est illustrée par la figure.'), MEP.html('p', {}, 'Coche les deux phrases qui veulent dire la même chose.')];
          },
          saisie: function (q) { return { type: 'cases', choix: q.phrases.map(function (p) { return [String(p), nommer(q, p === 'f' ? FAUSSES[q.fausse][0] : JUSTES[p]) + '.']; }) }; },
          exemples: function (q) { const s = exo.solution(q), c = FAUSSES[q.fausse][1]; return [[[s[0], 'f'], c], [[s[1], 'f'], c], [[s[0]], 'une'], [s.concat('f'), 'trois']]; },
          figure: function (q, zone) {
            const svg = g5.feuille(zone, 720, 420, 'Les points ' + q.noms.join(' et ') + ' de part et d’autre de la droite (d)');
            g5.dessinerFeuille(svg, 720, 420, q.axes, [{ p: q.A, nom: q.noms[0] }, { p: q.S, nom: q.noms[1] }]);
          },
          aide: function (zone) {
            g5.puces(zone, ['La symétrie : c’est la transformation. Elle a un axe et elle transforme un point en un autre point.', 'Le symétrique, ou l’image : c’est le point que l’on obtient.', 'Deux points symétriques : l’adjectif s’accorde avec « points ».', 'L’axe de la symétrie coupe le segment en son milieu, à angle droit.', 'Lis chaque phrase en entier et vérifie chaque mot. Si M est le symétrique de N, alors N est aussi le symétrique de M.']);
          }
        };
        return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
