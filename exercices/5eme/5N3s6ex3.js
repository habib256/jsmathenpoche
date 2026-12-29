/*
 * 5N3s6ex3.js — « Somme algébrique (deux termes) »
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
    id: '5N3s6ex3',
    titre: 'Somme algébrique (deux termes)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { // vingt-cinq valeurs possibles pour chaque nombre, sans répétition dans la partie
      const suite = function () { const l = []; for (let i = 1; i <= 25; i++) l.push(i); return alea.parmi(10, l); };
      return { a: suite(), b: suite() };
    },
    tirer: function (numero, alea, partie) {
      const f = FORMES[numero - 1], a = partie.serie.a[numero - 1], b = partie.serie.b[numero - 1];
      return { a: String(f[0] === '-' ? -a : a), b: String(f[1] === '-' ? -b : b) };
    },
    verifier: function (q, r) {
      const lu = MEP.sommesRelatifs.lire(r, { parentheses: true });
      return lu.code || (lu.valeur.egale(MEP.nb(q.a).plus(q.b)) ? 'juste' : 'faux');
    },
    solution: function (q) { return MEP.saisi(MEP.nb(q.a).plus(q.b)); },
    explication: function (q) { return MEP.sommesRelatifs.expliquerDeux(q.a, q.b); },
    consigne: function (q, champ) {
      const h = MEP.html, S = MEP.sommesRelatifs;
      return [h('p', {}, 'Effectue le calcul.'), h('p', { 'class': 'bilan' }, [S.ecrire(S.joindre([MEP.nb(q.a), MEP.nb(q.b)])) + ' = ', champ('reponse')])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(['+', '−', '(', ')']), max: 8 },
    exemples: function (q) {
      const s = MEP.nb(q.a).plus(q.b), t = exo.solution(q), e = [['(' + t + ')', 'juste'], [MEP.saisi(MEP.nb(q.a).moins(q.b)), 'faux'], ['−', 'ecriture'], ['+−' + t, 'ecriture']];
      if (s.signe()) e.push([MEP.saisi(s.oppose()), 'faux']);
      if (s.signe() > 0) e.push(['+' + t, 'juste'], ['(+' + t + ')', 'juste']);
      if (s.signe()) e.push([t.replace(/^(−?)/, '$10'), 'zeros']);
      return e;
    },
    aide: function (zone) { MEP.sommesRelatifs.aideDeux(zone, ['−40 − 30 = −70 : −40 et −30 sont négatifs, et 40 + 30 = 70.', '−40 + 30 = −10 : 40 est plus grand que 30, et 40 − 30 = 10.', '−40 + 40 = 0 : la somme de deux nombres opposés est nulle.']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
