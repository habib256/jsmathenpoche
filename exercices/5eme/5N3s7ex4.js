/*
 * 5N3s7ex4.js — « Durées »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const an = function (n) { return 'l’an ' + MEP.nb(n).texte(); };
  // Par question : tirage, énoncé, question posée, unité, calcul (sous forme de termes) et explication.
  const PROBLEMES = [
    { tirer: function (a) { return { n: a.entier(-50, -41), m: a.entier(20, 29) }; }, duree: true, demande: 'Il a vécu :',
      enonce: function (q) { return ['Cesarius est né en ' + an(q.n) + '.', 'Il est mort en ' + an(q.m) + '.']; } },
    { tirer: function (a) { return { n: 10 * a.entier(0, 9) - 500, m: 10 * a.entier(0, 9) + 200 }; }, duree: true, demande: 'Il a duré :',
      enonce: function (q) { return ['L’Empire de Cesarius a été créé en ' + an(q.n) + '.', 'Il se termina en ' + an(q.m) + '.']; } },
    { tirer: function (a) { return { n: a.entier(-50, -41), m: a.entier(60, 69) }; }, demande: 'Il mourut en l’an :',
      enonce: function (q) { return ['Brutus naquit en ' + an(q.n) + '.', 'Il vécut ' + q.m + ' ans.']; } },
    { tirer: function (a) { return { n: a.entier(-500, -401), m: a.entier(60, 69) }; }, demande: 'Il naquit en l’an :',
      enonce: function (q) { return ['Romulus a vécu ' + q.m + ' ans.', 'Il mourut en ' + an(q.n) + '.']; } },
    { tirer: function (a) { return { n: a.entier(20, 29), m: a.entier(-40, -31), p: a.entier(10, 19) }; }, duree: true, demande: 'Brutus a vécu :',
      enonce: function (q) { return ['À la mort de Cesarius, Brutus avait ' + q.n + ' ans.', 'Cesarius est mort en ' + an(q.m) + '.', 'Brutus est mort en ' + an(q.p) + '.']; } }
  ];

  const exo = {
    id: '5N3s7ex4',
    titre: 'Durées',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { negatif: 'Faux ! Une durée est positive !', faux: 'Faux !' },
    tirer: function (numero, alea) { return Object.assign({ numero: numero }, PROBLEMES[numero - 1].tirer(alea)); },
    valeur: function (q) { return [q.m - q.n, q.m - q.n, q.n + q.m, q.n - q.m, q.p - q.m + q.n][q.numero - 1]; },
    verifier: function (q, r) {
      const lu = MEP.sommesRelatifs.lire(r);
      return lu.code || (lu.valeur.egale(exo.valeur(q)) ? 'juste' : PROBLEMES[q.numero - 1].duree && lu.valeur.signe() < 0 ? 'negatif' : 'faux');
    },
    solution: function (q) { return MEP.saisi(exo.valeur(q)); },
    explication: function (q) {
      const t = function (n) { return MEP.nb(n).texte(); }, v = t(exo.valeur(q)), duree = function (fin, debut) { return t(fin) + ' − (' + t(debut) + ') = ' + t(fin) + ' + ' + t(-debut); };
      if (q.numero < 3) return 'Durée = année de fin − année de début = ' + duree(q.m, q.n) + ' = ' + v + '.';
      if (q.numero === 3) return 'Année de fin = année de début + durée = ' + t(q.n) + ' + ' + q.m + ' = ' + v + '.';
      if (q.numero === 4) return 'Année de début = année de fin − durée = ' + t(q.n) + ' − ' + q.m + ' = ' + v + '.';
      return 'De la mort de Cesarius à celle de Brutus : ' + duree(q.p, q.m) + ' = ' + t(q.p - q.m) + ' ans. Brutus avait déjà ' + q.n + ' ans : ' + q.n + ' + ' + (q.p - q.m) + ' = ' + v + '.';
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = PROBLEMES[q.numero - 1];
      return p.enonce(q).map(function (t) { return h('p', {}, t); }).concat([h('p', { 'class': 'bilan' }, [p.demande + ' ', champ('reponse'), p.duree ? ' ans' : '']),
        h('p', {}, 'On compte comme les astronomes : leur calendrier a une année 0, contrairement à celui des historiens.')]);
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 5 },
    exemples: function (q) {
      const v = exo.valeur(q), e = [[MEP.saisi(-v), PROBLEMES[q.numero - 1].duree ? 'negatif' : 'faux'], [MEP.saisi(v + 1), 'faux'], ['−−3', 'ecriture'], ['012', 'zeros']];
      if (v > 0) e.push(['+' + v, 'juste']);
      return e;
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Un événement a une année de début, une année de fin et une durée. Une durée est toujours positive.'), h('ul', {}, [
        l([h('strong', {}, 'Durée = année de fin − année de début.'), ' Début : −50, fin : 70. Durée : 70 − (−50) = 70 + 50 = 120 ans.']),
        l([h('strong', {}, 'Année de début = année de fin − durée.'), ' Fin : 42, durée : 65 ans. Début : 42 − 65 = −23.']),
        l([h('strong', {}, 'Année de fin = année de début + durée.'), ' Début : −30, durée : 80 ans. Fin : −30 + 80 = 50.'])]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
