/*
 * 5G2s3ex2.js — « Écrire l’inégalité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COTES = ['12', '02', '01'];
  const nommer = function (q, s) { return q.lettres[s[0]] + q.lettres[s[1]]; };

  const exo = {
    id: '5G2s3ex2',
    titre: 'Écrire l’inégalité',
    questions: 5,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/5G2figures'],
    remarques: { vide: 'Il faut choisir un signe !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      let a, b;
      do { a = alea.entier(35, 110); b = alea.entier(35, 110); } while (a + b > 145);
      const c = alea.entier(0, 2), tourner = function (s) { return alea.un([s, s[1] + s[0]]); }, autres = COTES.filter(function (s, i) { return i !== c; });
      return { lettres: MEP.g3.lettres(alea, 3, 3), angles: [a, b, 180 - a - b], tour: alea.entier(-15, 15), miroir: alea.signe(), seul: tourner(COTES[c]), somme: alea.melange(autres).map(tourner), aGauche: alea.un([true, false]) };
    },
    saisie: { type: 'champs', champs: { reponse: { choix: [['inf', '≤'], ['sup', '≥']], etiquette: 'Signe', invite: '…' } } },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return q.aGauche ? 'inf' : 'sup'; },
    ecrire: function (q) { return [nommer(q, q.seul), nommer(q, q.somme[0]) + ' + ' + nommer(q, q.somme[1])]; },
    explication: function (q) { const e = exo.ecrire(q); return 'Pour aller d’un point à un autre, le plus court est la ligne droite. Un côté d’un triangle est donc plus petit que la somme des deux autres côtés : ' + e[0] + ' ≤ ' + e[1] + '.'; },
    consigne: function (q, champ) {
      const e = exo.ecrire(q), l = q.aGauche ? e : [e[1], e[0]];
      return [MEP.html('p', {}, q.lettres.join('') + ' est un triangle. Choisis le signe qui convient :'), MEP.g3.phrase(l[0] + ' {reponse} ' + l[1], champ)];
    },
    figure: function (q, zone) { MEP.t5.triangle(zone, { noms: q.lettres, angles: q.angles, tour: q.tour, miroir: q.miroir }, 'Triangle ' + q.lettres.join('')); },
    aide: function (zone) {
      MEP.t5.triangle(zone, { noms: ['R', 'S', 'T'], angles: [95, 50, 35] }, 'Triangle RST', 'schema');
      MEP.t5.phrases(zone, ['Pour aller de S à T, le chemin le plus court est le segment [ST]. Si tu passes par R, tu fais un détour : tu parcours SR + RT.', 'La longueur ST est donc plus petite que la somme SR + RT.', 'C’est vrai pour chacun des trois côtés d’un triangle.', 'Le signe ≤ se lit « inférieur ou égal à » et le signe ≥ se lit « supérieur ou égal à ».']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
