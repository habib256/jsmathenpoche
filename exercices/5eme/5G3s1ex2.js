/*
 * 5G3s1ex2.js — « Noms possibles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Nombre de noms proposés, puis nombre de noms corrects parmi eux.
  const NOMBRES = [[3, 1], [6, 2], [6, 2], [12, 4], [24, 8]];
  const GENRES = ['convexe', 'rentrant', 'croise', 'convexe', 'rentrant'];
  const COMPTES = ['Aucune réponse n’est correcte !', 'Une seule réponse est correcte !', 'Deux réponses sont correctes !', 'Trois réponses sont correctes !', 'Quatre réponses sont correctes !',
    'Cinq réponses sont correctes !', 'Six réponses sont correctes !', 'Sept réponses sont correctes !', 'Huit réponses sont correctes !'];
  const bonnes = function (q, r) { return r.filter(function (m) { return MEP.g3.memePolygone(q.nom, m); }).length; };

  const exo = {
    id: '5G3s1ex2',
    titre: 'Noms possibles',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3s1figures'],
    remarques: { vide: 'Il faut répondre à la question !' },
    messages: {
      toutes: 'Toutes les propositions ne sont pas correctes !',
      incomplet: 'C’est bien, mais ta réponse est incomplète !',
      une: 'Ta réponse est incorrecte !',
      melange: function (q, r) { return COMPTES[bonnes(q, r)]; }
    },
    tirer: function (numero, alea) {
      const q = MEP.g5q.tirer(alea, GENRES[numero - 1]), n = NOMBRES[numero - 1];
      q.propositions = alea.melange(alea.parmi(n[1], MEP.g5q.noms(q.nom)).concat(alea.parmi(n[0] - n[1], MEP.g5q.autres(q.nom))));
      q.corrects = n[1];
      return q;
    },
    verifier: function (q, r) {
      const b = bonnes(q, r), f = r.length - b;
      if (!r.length) return 'vide';
      if (r.length === q.propositions.length) return 'toutes';
      if (!f) return b === q.corrects ? 'juste' : 'incomplet';
      return !b && f === 1 ? 'une' : 'melange';
    },
    solution: function (q) { return q.propositions.filter(function (m) { return MEP.g3.memePolygone(q.nom, m); }); },
    explication: function (q) { return MEP.g5q.expliquer(q.nom); },
    consigne: function (q) { return q.corrects === 1 ? 'Touche le nom correct de ce quadrilatère.' : 'Touche tous les noms corrects de ce quadrilatère.'; },
    saisie: { type: 'cases', colonnes: 3, choix: function (q) { return q.propositions.map(function (m) { return [m, m]; }); } },
    exemples: function (q) {
      const ok = exo.solution(q), non = q.propositions.filter(function (m) { return ok.indexOf(m) < 0; }), l = [[q.propositions.slice(), 'toutes'], [[non[0]], 'une'], [[non[0], non[1]], 'melange']];
      if (ok.length > 1) l.push([ok.slice(1), 'incomplet'], [ok.concat(non[0]), 'melange']);
      return l;
    },
    figure: function (q, zone) { MEP.g5q.dessiner(zone, q); },
    aide: function (zone) {
      MEP.g5q.aide(zone);
      zone.append(MEP.html('p', {}, 'Pour tester un nom, lis-le lettre par lettre : deux lettres qui se suivent, et aussi la dernière avec la première, doivent être les extrémités d’un même côté.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
