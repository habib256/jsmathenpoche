/*
 * 5G3s6ex4.js — « En deux étapes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PREUVE = { 1: 1, 2: 3, 3: 4, 4: 2 }; // ordre de l'original vers les genres de preuve
  const mode = function (n) { return n < 3 ? 'cadre' : n < 5 ? 'livre' : 'tout'; };
  const fiche = function (q) { return MEP.rediger5.ficheDouble(q.n, q.m, PREUVE[q.a], q.b, q.k, mode(q.numero)); };
  const exo = {
    id: '5G3s6ex4',
    titre: 'En deux étapes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'demonstration', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler', 'exercices/communs/5G3rediger'],
    preparer: function (alea) {
      const suite = function (a) { return a === 1 ? alea.entier(1, 4) : a === 4 ? 1 : alea.entier(2, 4); }, l = alea.melange([1, 2, 3, 4]).map(function (a) { return [a, suite(a)]; });
      while (l[0][1] === l[1][1]) { l[0][1] = suite(l[0][0]); l[1][1] = suite(l[1][0]); }
      return l.concat([l[0]]);
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1];
      return { numero: numero, a: s[0], b: s[1], n: MEP.rediger5.lettres(alea), m: MEP.rediger5.tirerMesures(alea, s[1]), k: alea.entier(0, 3) };
    },
    remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', orthographe: 'Attention à l’orthographe !' },
    messages: { faux: function (q, r) { return MEP.rediger5.message(fiche(q), r); } },
    verifier: function (q, r) { return MEP.rediger5.juger(fiche(q), r).code; },
    fautes: function (q, r) { return MEP.rediger5.juger(fiche(q), r).fautes; },
    solution: function (q) { return Object.assign({}, fiche(q).juste); },
    autresJustes: function (q) { return MEP.rediger5.autres(fiche(q)); },
    exemples: function (q) { return MEP.rediger5.exemples(fiche(q)); },
    explication: function (q) { return fiche(q).dire; },
    consigne: function (q) { return MEP.rediger5.consigne(fiche(q), q.numero < 3 ? 'Complète les données 1 et la conclusion 2.' : q.numero < 5 ? 'Choisis les deux propriétés.' : 'Complète la démonstration.'); },
    saisie: function (q) { return MEP.rediger5.saisie(fiche(q)); },
    figure: function (q, zone, champ) { MEP.rediger5.figure(fiche(q), zone, champ); },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, 'Première partie : on prouve que le quadrilatère est un parallélogramme. Deuxième partie : comme on le sait maintenant, on utilise une propriété des parallélogrammes pour calculer.'));
      MEP.rediger5.aide(zone, MEP.rediger5.LIVRE());
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
