/*
 * 5G3s7ex1.js — « Déduire d’un parallélogramme particulier »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Choix : 1 diagonales de même longueur (ou demi-diagonales, questions 4 et 5), 2 côtés de même longueur, 3 côtés perpendiculaires (ou parallèles), 4 diagonales perpendiculaires.
  const PROP = { rectangle: { 1: 'r5', 3: 'r1' }, losange: { 2: 'l1', 4: 'l4' }, 'carré': { 1: 'c6', 2: 'c2', 3: 'c1', 4: 'c5' } };
  const FIN = { rectangle: { 1: 'r6', 3: 'r2' }, losange: { 1: 'l5', 3: 'l2' }, 'carré': { 1: 'c7', 3: 'c3' } };
  const CENTRE = { rectangle: 'r8', losange: 'l7', 'carré': 'c9' };
  const fiche = function (q) {
    const R = MEP.rediger5, P5 = MEP.prouver5, n = q.n, nom = n.slice(0, 4).join(''), type = P5.NOMS[q.genre], fin = q.numero > 3, k = q.k, s = function (i) { return n[i % 4]; };
    const longueur = q.choix < 3, j = { m1: type }, livre = P5.livre(), fig = R.trace(n, R.points(n, q.m), true, {});
    const f = { nom: nom, lettres: n.join(''), juste: j, livre: livre, fig: fig, variantes: {}, egaux: [] };
    j.p = '5G3-' + (fin ? FIN : PROP)[type][q.choix];
    let donnees = nom + ' est un {m1}', question, donc;
    if (longueur) {
      const a = q.choix === 2 ? s(k) + s(k + 1) : fin ? n[4] + s(k) : s(k) + s(k + 2), b = q.choix === 2 ? s(k + q.saut) + s(k + q.saut + 1) : fin ? n[4] + s(k + 2) : s(k + 1) + s(k + 3);
      if (fin) f.variantes.p = ['5G3-' + CENTRE[type]];
      fig.mesures = {};
      if (q.choix === 2 || fin) fig.mesures[a] = q.v + ' cm'; // une diagonale entière est coupée par le centre : sa longueur reste dans le texte
      f.enonce = [nom + ' est un ' + type + ' de centre ' + n[4] + '. On donne ' + a + ' = ' + q.v + ' cm.', 'Calcule ' + b + '.'];
      j.g1 = a; j.v1 = String(q.v); j.g2 = b; j.v2 = String(q.v);
      donnees += ' et {g1} = {v1} cm.';
      donc = 'Donc {g2} = {v2} cm.';
      f.dire = b + ' = ' + a + ' = ' + q.v + ' cm.';
    } else {
      const a = q.choix === 4 ? s(k) + s(k + 2) : s(k) + s(k + 1), b = q.choix === 4 ? s(k + 1) + s(k + 3) : fin ? s(k + 3) + s(k + 2) : s(k + 1) + s(k + 2);
      j.g1 = a; j.g2 = b; j.m2 = q.choix === 3 && fin ? 'parallèles' : 'perpendiculaires';
      f.egaux = [['g1', 'g2']];
      f.enonce = [nom + ' est un ' + type + ' de centre ' + n[4] + '.', 'Montre que les droites (' + a + ') et (' + b + ') sont ' + j.m2 + '.'];
      donnees += '.';
      donc = 'Donc les droites ({g1}) et ({g2}) sont {m2}.';
      f.dire = 'La propriété à utiliser parle ' + (q.choix === 4 ? 'des diagonales' : fin ? 'du parallélisme des côtés opposés' : 'des angles') + ' du ' + type + '.';
    }
    f.blocs = [{ titre: 'Données', partie: 'd', lignes: [donnees] }, { titre: 'Propriété', partie: 'p', lignes: ['{p}'] }, { titre: 'Conclusion', partie: 'c', lignes: [donc] }];
    return f;
  };
  const exo = {
    id: '5G3s7ex1',
    titre: 'Déduire d’un parallélogramme particulier',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'demonstration', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler', 'exercices/communs/5G3rediger', 'exercices/communs/5G3prouver'],
    preparer: function (alea) {
      const l = alea.melange([1, 2, 3]).map(function (g) { return [g, g === 1 ? alea.un([1, 3]) : g === 2 ? alea.un([2, 4]) : alea.entier(1, 4)]; }), g = alea.melange([1, 2, 3]), c = alea.un([1, 3]);
      return l.concat([[g[0], c], [g[1], 4 - c]]);
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1], cote = s[1] === 2, v = alea.entier(4, 7), P5 = MEP.prouver5;
      const m = cote ? { a: v, b: v, angle: s[0] === 3 ? 90 : alea.un([alea.entier(60, 78), alea.entier(102, 120)]), t: alea.entier(-15, 15) } : P5.tirerForme(alea, s[0], v), k = alea.entier(0, 3);
      return { numero: numero, genre: s[0], choix: s[1], n: MEP.rediger5.lettres(alea), m: m, k: k, saut: alea.entier(1, 3), v: cote ? v : numero > 3 ? (k % 2 ? m.b : m.a) : 2 * v };
    },
    remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', orthographe: 'Attention à l’orthographe !' },
    messages: { faux: function (q, r) { return MEP.rediger5.message(fiche(q), r); } },
    verifier: function (q, r) { return MEP.rediger5.juger(fiche(q), r).code; },
    fautes: function (q, r) { return MEP.rediger5.juger(fiche(q), r).fautes; },
    solution: function (q) { return Object.assign({}, fiche(q).juste); },
    autresJustes: function (q) { return MEP.rediger5.autres(fiche(q)); },
    exemples: function (q) { return MEP.rediger5.exemples(fiche(q)); },
    explication: function (q) { return fiche(q).dire; },
    consigne: function (q) { return MEP.rediger5.consigne(fiche(q), 'Complète les données, la propriété et la conclusion.'); },
    saisie: function (q) { return MEP.rediger5.saisie(fiche(q)); },
    figure: function (q, zone, champ) { MEP.rediger5.figure(fiche(q), zone, champ); },
    aide: function (zone) { MEP.prouver5.aide(zone, ['Les données sont dans l’énoncé : la nature du quadrilatère, et parfois une longueur.', 'On sait que c’est un rectangle, un losange ou un carré : cherche dans la partie « On sait que c’est… » du livre.', 'Exemple : EFGH est un losange et EF = 3 cm. Si un quadrilatère est un losange, alors ses quatre côtés sont de même longueur. Donc FG = 3 cm.']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
