/*
 * 5G2s2ex2.js — « Triangles particuliers et angles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // x : mesure donnée ; noms des sommets par rang : 0 le sommet principal, ou celui de l'angle droit.
  const TYPES = [
    { angles: function (x) { return [180 - 2 * x, x, x]; }, marques: { '01': 1, '02': 1 }, donne: 1, cherche: 2, texte: 'Dans un triangle isocèle, un des angles adjacents à la base mesure {x}°. L’autre angle adjacent à la base mesure :',
      dit: function (x) { return 'Dans un triangle isocèle, les deux angles à la base ont la même mesure : ' + x + '°.'; } },
    { angles: function (x) { return [180 - 2 * x, x, x]; }, marques: { '01': 1, '02': 1 }, donne: 1, cherche: 0, texte: 'Dans un triangle isocèle, un des angles adjacents à la base mesure {x}°. L’angle au sommet principal mesure :',
      dit: function (x) { return 'Les deux angles à la base ont la même mesure. Ensemble, ils mesurent 2 × ' + x + '° = ' + 2 * x + '°. Il reste 180° − ' + 2 * x + '° = ' + (180 - 2 * x) + '°.'; } },
    { angles: function () { return [60, 60, 60]; }, marques: { '01': 1, '02': 1, '12': 1 }, cherche: 0, texte: 'Dans un triangle équilatéral, chacun des trois angles mesure :',
      dit: function () { return 'Un triangle équilatéral a trois angles de même mesure : 180° ÷ 3 = 60°.'; } },
    { angles: function (x) { return [90, x, 90 - x]; }, droit: true, donne: 1, cherche: 2, texte: 'Dans un triangle rectangle, un des angles adjacents à l’hypoténuse mesure {x}°. L’autre angle adjacent à l’hypoténuse mesure :',
      dit: function (x) { return 'Un des angles est droit : les deux autres mesurent ensemble 180° − 90° = 90°. Il reste 90° − ' + x + '° = ' + (90 - x) + '°.'; } },
    { angles: function () { return [90, 45, 45]; }, marques: { '01': 1, '02': 1 }, droit: true, cherche: 1, texte: 'Dans un triangle rectangle isocèle, chacun des angles adjacents à la base mesure :',
      dit: function () { return 'Un des angles est droit : les deux autres mesurent ensemble 90°. Ils ont la même mesure : 90° ÷ 2 = 45°.'; } }
  ];

  const exo = {
    id: '5G2s2ex2',
    titre: 'Triangles particuliers et angles',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/5G2figures'],
    get remarques() { return MEP.t5.remarques; },
    get messages() { return MEP.t5.messages; },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]).concat(alea.melange([0, 1, 2, 3, 4])); },
    tirer: function (numero, alea, partie) {
      const t = partie.serie[numero - 1], q = { type: t, lettres: MEP.g3.lettres(alea, 3, 3), figure: numero < 6, tour: alea.entier(-12, 12), miroir: alea.signe() };
      if (t < 2) do { q.x = alea.entier(10, 59); } while (q.x === 45); // 45° : le triangle serait aussi rectangle
      if (t === 3) do { q.x = alea.entier(10, 80); } while (q.x === 45);
      return q;
    },
    bon: function (q) { const t = TYPES[q.type]; return t.angles(q.x)[t.cherche]; },
    saisie: function () { return MEP.t5.saisie; },
    verifier: function (q, r) { return MEP.t5.juger(exo.bon(q), r); },
    solution: function (q) { return exo.bon(q) + '°'; },
    exemples: function (q) { return MEP.t5.exemples(exo.bon(q)); },
    dessin: function (q, tout) {
      const t = TYPES[q.type], textes = {};
      if (t.donne) textes[t.donne] = q.x + '°';
      textes[t.cherche] = tout ? exo.bon(q) + '°' : '?';
      return { noms: q.lettres, angles: t.angles(q.x), tour: q.tour, miroir: q.miroir, textes: textes, marques: t.marques, droits: t.droit ? [0] : [] };
    },
    explication: function (q) {
      const p = MEP.t5.dire(TYPES[q.type].dit(q.x));
      return q.figure ? p : [p, MEP.t5.schema(exo.dessin(q, true), 'Le triangle de la question, codé')];
    },
    consigne: function (q, champ) {
      return q.figure ? MEP.g3.phrase('La mesure de l’angle ' + MEP.t5.angle(q.lettres, TYPES[q.type].cherche) + ' est : {reponse}', champ) : MEP.g3.phrase(TYPES[q.type].texte.replace('{x}', q.x) + ' {reponse}', champ);
    },
    figure: function (q, zone) {
      if (!q.figure) { zone.hidden = true; return; }
      const nom = 'Triangle codé ' + q.lettres.join('');
      MEP.t5.triangle(zone, exo.dessin(q), nom);
      return { corriger: function () { MEP.vider(zone); MEP.t5.triangle(zone, exo.dessin(q, true), nom); } };
    },
    aide: function (zone) {
      MEP.t5.triangle(zone, { noms: ['M', 'N', 'P'], angles: [100, 40, 40], textes: { 0: '100°', 1: '40°', 2: '40°' }, marques: { '01': 1, '02': 1 } }, 'Triangle MNP isocèle en M', 'schema');
      MEP.t5.phrases(zone, ['Dans tout triangle, la somme des mesures des trois angles est égale à 180°.', 'Triangle isocèle : les deux angles adjacents à la base ont la même mesure. Ici, [NP] est la base : les angles ^MNP^ et ^MPN^ mesurent 40° chacun. L’angle au sommet principal mesure 180° − 2 × 40° = 100°.',
        'Triangle rectangle : un angle mesure 90°. L’hypoténuse est le côté opposé à l’angle droit : calcule combien mesurent ensemble les deux angles qui la touchent.', 'Triangle équilatéral : les trois angles ont la même mesure. Partage 180° en trois.', 'N’oublie pas l’unité : le degré (°).']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
