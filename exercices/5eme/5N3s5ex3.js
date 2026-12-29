/*
 * 5N3s5ex3.js — « Additions de décimaux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Signes des deux nombres, question par question.
  const FORMES = ['+-', '--', '-+', '+-', '--', '-+', '+-', '--', '-+', '++'];

  const exo = {
    id: '5N3s5ex3',
    titre: 'Additions de décimaux',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // En dixièmes, de 0,1 à 2,5, aux questions 1 à 4 et 10 ; en centièmes, de 0,01 à 2,5, aux autres.
    preparer: function (alea) {
      const suite = function () { const l = []; while (l.length < 10) { const n = alea.entier(1, 250); if (l.indexOf(n) < 0) l.push(n); } return l; };
      return { a: suite(), b: suite() };
    },
    tirer: function (numero, alea, partie) {
      const f = FORMES[numero - 1], dixiemes = numero < 5 || numero === 10;
      const nombre = function (n, s) { return (s === '-' ? '-' : '') + (dixiemes ? MEP.decimal(Math.ceil(n / 10), 1) : MEP.decimal(n, 2)).texte(); };
      return { a: nombre(partie.serie.a[numero - 1], f[0]), b: nombre(partie.serie.b[numero - 1], f[1]) };
    },
    verifier: function (q, r) {
      const lu = MEP.sommesRelatifs.lire(r, { parentheses: true });
      return lu.code || (lu.valeur.egale(MEP.nb(q.a).plus(q.b)) ? 'juste' : 'faux');
    },
    solution: function (q) { return MEP.saisi(MEP.nb(q.a).plus(q.b)); },
    explication: function (q) { return MEP.sommesRelatifs.expliquerDeux(q.a, q.b); },
    consigne: function (q, champ) {
      const h = MEP.html, S = MEP.sommesRelatifs;
      return [h('p', {}, 'Effectue le calcul.'), h('p', { 'class': 'bilan' }, [S.affiche(q.a) + ' + ' + S.affiche(q.b) + ' = ', champ('reponse')])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat([',', '+', '−', '(', ')']), max: 8 },
    exemples: function (q) {
      const s = MEP.nb(q.a).plus(q.b), t = exo.solution(q), e = [['(' + t + ')', 'juste'], [MEP.saisi(MEP.nb(q.a).moins(q.b)), 'faux'], ['−', 'ecriture'], ['+−' + t, 'ecriture']];
      if (s.signe()) e.push([MEP.saisi(s.oppose()), 'faux']);
      if (s.signe() > 0) e.push(['+' + t, 'juste'], ['(+' + t + ')', 'juste']);
      if (s.signe()) e.push([t.replace(/^(−?)/, '$10'), 'zeros']);
      return e;
    },
    aide: function (zone) { MEP.sommesRelatifs.aideDeux(zone, ['(−4,3) + (−3,2) = −7,5, car 4,3 + 3,2 = 7,5.', '(−4,3) + (+3,2) = −1,1, car 4,3 est plus grand que 3,2 et 4,3 − 3,2 = 1,1.', '(+4,3) + (−4,3) = 0 : la somme de deux nombres opposés est nulle.']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
