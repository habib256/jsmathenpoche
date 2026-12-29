/*
 * 5G2s2ex3.js — « Angles et triangles particuliers »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = [['quelconque', 'quelconque'], ['isocele', 'isocèle'], ['equilateral', 'équilatéral'], ['rectangle', 'rectangle']];
  const BONNES = [['isocele'], ['isocele'], ['rectangle'], ['equilateral'], ['isocele', 'rectangle']];
  const cle = function (r) { return [].concat(r || []).slice().sort().join(); };

  const exo = {
    id: '5G2s2ex3',
    titre: 'Angles et triangles particuliers',
    essais: 2,
    modules: ['nombres', 'figures', 'choix', 'exercices/communs/6G3figures', 'exercices/communs/5G2figures'],
    remarques: { vide: 'Il faut cocher au moins une case !', precis: 'Il faut être plus précis !' },
    messages: { encore: 'Oui, mais tu peux être encore plus précis !', faux: 'Faux !' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]).concat(alea.melange([0, 1, 2, 3, 4])); },
    tirer: function (numero, alea, partie) { // les angles de rang 1 et 2 sont donnés
      const t = partie.serie[numero - 1], q = { type: t, lettres: MEP.g3.lettres(alea, 3, 3), figure: numero < 6, tour: alea.entier(-12, 12), miroir: alea.signe() };
      let x;
      if (t === 0) { do { x = alea.entier(10, q.figure ? 59 : 44); } while (x === 45); q.angles = [180 - 2 * x, x, x]; }
      if (t === 1) { do { x = alea.entier(10, q.figure ? 49 : 44); } while (x === 45); q.angles = alea.un([[x, x, 180 - 2 * x], [x, 180 - 2 * x, x]]); }
      if (t === 2) { do { x = q.figure ? alea.entier(20, 59) : alea.entier(10, 44); } while (x === 45); q.angles = [90, x, 90 - x]; }
      if (t === 3) q.angles = [60, 60, 60];
      if (t === 4) q.angles = [90, 45, 45];
      return q;
    },
    saisie: { type: 'cases', choix: NOMS },
    verifier: function (q, r) {
      const c = cle(r);
      if (!c) return 'vide';
      if (c === cle(BONNES[q.type]) || q.type === 3 && c === 'equilateral,isocele') return 'juste';
      if (q.type === 3 && c === 'isocele') return 'precis';
      return q.type === 4 && (c === 'isocele' || c === 'rectangle') ? 'encore' : 'faux';
    },
    solution: function (q) { return BONNES[q.type]; },
    autresJustes: function (q) { return q.type === 3 ? [['isocele', 'equilateral']] : []; },
    exemples: function (q) {
      const l = [[['quelconque'], 'faux']];
      if (q.type === 3) l.push([['isocele'], 'precis'], [['isocele', 'equilateral'], 'juste']);
      if (q.type === 4) l.push([['isocele'], 'encore'], [['rectangle'], 'encore']);
      return l;
    },
    dessin: function (q, tout) {
      const f = { noms: q.lettres, angles: q.angles, tour: q.tour, miroir: q.miroir, textes: { 1: q.angles[1] + '°', 2: q.angles[2] + '°' } };
      if (!tout) return f;
      if (q.angles[0] !== 90) f.textes[0] = q.angles[0] + '°'; else f.droits = [0];
      f.marques = {};
      [['01', 2], ['02', 1], ['12', 0]].forEach(function (c) { // un côté est codé si les angles de ses deux bouts montrent un triangle isocèle
        if (q.angles.some(function (a, i) { return i !== c[1] && a === q.angles[c[1]]; })) f.marques[c[0]] = 1;
      });
      return f;
    },
    explication: function (q) {
      const a = q.angles, s = a[1] + a[2], debut = a[1] + ' + ' + a[2] + ' = ' + s + ' et 180 − ' + s + ' = ' + a[0] + ' : le troisième angle mesure ' + a[0] + '°. ';
      const p = MEP.t5.dire([a[1] === a[2] ? 'Les deux angles donnés ont la même mesure : le triangle est isocèle.' : '', debut + 'Deux angles mesurent ' + a[0] + '° : le triangle est isocèle.', debut + 'Le triangle est rectangle.', debut + 'Les trois angles ont la même mesure : le triangle est équilatéral.', debut + 'Il a un angle droit et deux angles de même mesure : le triangle est rectangle et isocèle.'][q.type]);
      return q.figure ? p : [p, MEP.t5.schema(exo.dessin(q, true), 'Le triangle de la question, codé')];
    },
    consigne: function (q) {
      const f = MEP.t5.angle, n = q.lettres, p = MEP.html('p', {}, 'Coche la réponse la plus précise. Il peut y avoir plusieurs cases à cocher.');
      return [q.figure ? MEP.g3.phrase('Quelle est la nature du triangle ' + n.join('') + ' ?') : MEP.g3.phrase('Dans un triangle ' + n.join('') + ', l’angle ' + f(n, 1) + ' mesure ' + q.angles[1] + '° et l’angle ' + f(n, 2) + ' mesure ' + q.angles[2] + '°. Quelle est la nature de ce triangle ?'), p];
    },
    figure: function (q, zone) {
      if (!q.figure) { zone.hidden = true; return; }
      const nom = 'Triangle ' + q.lettres.join('');
      MEP.t5.triangle(zone, exo.dessin(q), nom);
      return { corriger: function () { MEP.vider(zone); MEP.t5.triangle(zone, exo.dessin(q, true), nom); } };
    },
    aide: function (zone) {
      MEP.t5.triangle(zone, { noms: ['M', 'N', 'P'], angles: [36, 72, 72], textes: { 0: '36°', 1: '72°', 2: '?' } }, 'Triangle MNP : 36 degrés en M, 72 degrés en N', 'schema');
      MEP.t5.phrases(zone, ['Calcule d’abord le troisième angle : la somme des trois angles d’un triangle est égale à 180°. Ici, 36 + 72 = 108 et 180 − 108 = 72.', 'Compare ensuite les trois mesures. Ici, deux angles mesurent 72° : MNP est isocèle en M.', 'Deux angles de même mesure : triangle isocèle. Trois angles de même mesure : triangle équilatéral. Un angle de 90° : triangle rectangle.', 'Un triangle peut avoir deux particularités : dans ce cas, coche deux cases.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
