/*
 * exercices/communs/5G3prouver.js — démonstrations sur les parallélogrammes particuliers
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const P5 = MEP.prouver5 = {};
  // Le livre de l'original : ce que l'on sait, puis comment prouver. Chaque ligne : [id, hypothèse, conclusion].
  const SAIT = {
    'On sait que c’est un parallélogramme': ['parallélogramme', [['p1', 'ses côtés opposés sont parallèles deux à deux'], ['p2', 'ses côtés opposés sont deux à deux de même longueur'], ['p3', 'le point d’intersection de ses diagonales est son centre de symétrie'], ['p4', 'ses diagonales se coupent en leur milieu'], ['p5', 'ses angles opposés sont deux à deux de même mesure'], ['p6', 'deux angles consécutifs sont supplémentaires']]],
    'On sait que c’est un rectangle': ['rectangle', [['r1', 'il a quatre angles droits'], ['r2', 'ses côtés opposés sont parallèles deux à deux'], ['r3', 'ses côtés opposés sont deux à deux de même longueur'], ['r4', 'c’est un parallélogramme'], ['r5', 'ses diagonales ont la même longueur'], ['r6', 'ses diagonales se coupent en leur milieu'], ['r7', 'il a deux axes de symétrie, les médiatrices de ses côtés'], ['r8', 'le point d’intersection de ses diagonales est son centre de symétrie']]],
    'On sait que c’est un losange': ['losange', [['l1', 'ses quatre côtés sont de même longueur'], ['l2', 'ses côtés opposés sont parallèles deux à deux'], ['l3', 'c’est un parallélogramme'], ['l4', 'ses diagonales sont perpendiculaires'], ['l5', 'ses diagonales se coupent en leur milieu'], ['l6', 'il a deux axes de symétrie, ses diagonales'], ['l7', 'le point d’intersection de ses diagonales est son centre de symétrie'], ['l8', 'ses angles opposés ont la même mesure et ses angles consécutifs sont supplémentaires']]],
    'On sait que c’est un carré': ['carré', [['c1', 'il a quatre angles droits'], ['c2', 'ses quatre côtés sont de même longueur'], ['c3', 'ses côtés opposés sont parallèles deux à deux'], ['c4', 'c’est un parallélogramme'], ['c5', 'ses diagonales sont perpendiculaires'], ['c6', 'ses diagonales ont la même longueur'], ['c7', 'ses diagonales se coupent en leur milieu'], ['c8', 'il a quatre axes de symétrie, les médiatrices de ses côtés et ses diagonales'], ['c9', 'le point d’intersection de ses diagonales est son centre de symétrie']]]
  };
  const PROUVE = {
    'Prouver que c’est un parallélogramme': ['parallélogramme', [['pp1', 'un quadrilatère a ses côtés opposés parallèles deux à deux'], ['pp2', 'un quadrilatère non croisé a ses côtés opposés deux à deux de même longueur'], ['pp3', 'un quadrilatère non croisé a deux de ses côtés opposés parallèles et de même longueur'], ['pp4', 'un quadrilatère non croisé a un centre de symétrie'], ['pp5', 'un quadrilatère a ses diagonales qui se coupent en leur milieu'], ['pp6', 'un quadrilatère non croisé a ses angles opposés deux à deux de même mesure']]],
    'Prouver que c’est un rectangle': ['rectangle', [['pr1', 'un parallélogramme a un angle droit'], ['pr2', 'un parallélogramme a ses diagonales de même longueur'], ['pr3', 'un quadrilatère a trois angles droits']]],
    'Prouver que c’est un losange': ['losange', [['pl1', 'un parallélogramme a deux côtés consécutifs de même longueur'], ['pl2', 'un parallélogramme a ses diagonales perpendiculaires'], ['pl3', 'un quadrilatère a ses quatre côtés de même longueur']]],
    'Prouver que c’est un carré': ['carré', [['pc1', 'un parallélogramme a un angle droit et ses diagonales perpendiculaires'], ['pc2', 'un parallélogramme a un angle droit et deux côtés consécutifs de même longueur'], ['pc3', 'un parallélogramme a ses diagonales de même longueur et deux côtés consécutifs de même longueur'], ['pc4', 'un parallélogramme a ses diagonales de même longueur et perpendiculaires'], ['pc5', 'un rectangle a deux côtés consécutifs de même longueur'], ['pc6', 'un rectangle a ses diagonales perpendiculaires'], ['pc7', 'un losange a un angle droit'], ['pc8', 'un losange a ses diagonales de même longueur']]]
  };
  P5.livre = function () {
    if (!MEP.famillesProprietes['On sait que c’est un carré']) {
      Object.keys(SAIT).forEach(function (f) { MEP.ajouterProprietes(f, SAIT[f][1].map(function (l) { return ['5G3-' + l[0], 'un quadrilatère est un ' + SAIT[f][0], l[1]]; })); });
      Object.keys(PROUVE).forEach(function (f) { MEP.ajouterProprietes(f, PROUVE[f][1].map(function (l) { return ['5G3-' + l[0], l[1], 'c’est un ' + PROUVE[f][0]]; })); });
    }
    return Object.keys(SAIT).concat(Object.keys(PROUVE)).reduce(function (l, f) { return l.concat(MEP.famillesProprietes[f]); }, []);
  };

  /* ---------- Figures ---------- */

  // Mesures d'un parallélogramme particulier : genre 1 rectangle, 2 losange, 3 carré. d : demi-diagonale entière.
  P5.tirerForme = function (alea, genre, d) {
    const t = alea.entier(-15, 15) + (genre === 1 ? 0 : 20);
    if (genre === 1) return { diag: true, a: d, b: d, angle: alea.un([alea.entier(55, 75), alea.entier(105, 125)]), t: t + 25 };
    if (genre === 3) return { diag: true, a: d, b: d, angle: 90, t: t };
    return { diag: true, a: d, b: alea.un([d - 2, d + 2]), angle: 90, t: t };
  };
  P5.LETTRES = 'n : quatre sommets puis le centre';
  // Particularités : angle droit, diagonales égales, côtés consécutifs égaux, diagonales perpendiculaires. k : sommet concerné.
  P5.fait = function (n, quoi, k) {
    const s = function (i) { return n[i % 4]; }, ac = n[0] + n[2], bd = n[1] + n[3], x = s(k) + s(k + 1), y = s(k + 1) + s(k + 2);
    if (quoi === 'angle') return { texte: '(' + x + ') et (' + y + ') sont perpendiculaires', a: x, b: y, m: 'perpendiculaires', trou: function (a, b, m) { return 'les droites (' + a + ') et (' + b + ') sont ' + m; } };
    if (quoi === 'egales') return { texte: ac + ' = ' + bd, a: ac, b: bd, m: 'longueur', trou: function (a, b, m) { return 'les diagonales [' + a + '] et [' + b + '] ont la même ' + m; } };
    if (quoi === 'cotes') return { texte: x + ' = ' + y, a: x, b: y, m: 'longueur', trou: function (a, b, m) { return 'les côtés [' + a + '] et [' + b + '] ont la même ' + m; } };
    return { texte: '(' + ac + ') et (' + bd + ') sont perpendiculaires', a: ac, b: bd, m: 'perpendiculaires', trou: function (a, b, m) { return 'les diagonales (' + a + ') et (' + b + ') sont ' + m; } };
  };
  // Codage d'une particularité, ajouté à la figure.
  P5.coder = function (fig, n, quoi, k) {
    fig.marques = fig.marques || {};
    fig.droits = fig.droits || [];
    if (quoi === 'angle') fig.droits.push(n[k % 4] + n[(k + 1) % 4] + n[(k + 2) % 4]);
    if (quoi === 'perp') fig.droits.push(n[0] + n[4] + n[1]);
    if (quoi === 'cotes') { // si l'un des deux côtés est déjà codé, l'autre prend la même marque
      const u = n[k % 4] + n[(k + 1) % 4], v = n[(k + 1) % 4] + n[(k + 2) % 4], m = fig.marques[u] || fig.marques[v] || 3;
      fig.marques[u] = m; fig.marques[v] = m;
    }
    if (quoi === 'egales' && fig.marques[n[4] + n[0]]) n.slice(0, 4).forEach(function (s) { fig.marques[n[4] + s] = 1; }); // moitiés de diagonales égales : quatre longueurs égales
    return fig;
  };
  // Le parallélogramme est prouvé par : 1 côtés parallèles, 2 diagonales, 3 deux côtés, 4 côtés de même longueur.
  P5.preuve = function (n, g) {
    const ab = n[0] + n[1], cd = n[3] + n[2], bc = n[1] + n[2], ad = n[0] + n[3];
    return {
      1: { texte: '(' + ab + ') // (' + cd + ') et (' + bc + ') // (' + ad + ')', p: '5G3-pp1', dit: 'Les côtés opposés de ' + n.slice(0, 4).join('') + ' sont parallèles deux à deux' },
      2: { texte: n[4] + n[0] + ' = ' + n[4] + n[2] + ' et ' + n[4] + n[1] + ' = ' + n[4] + n[3], p: '5G3-pp5', dit: 'Les diagonales de ' + n.slice(0, 4).join('') + ' ont le même milieu ' + n[4] },
      3: { texte: '(' + ab + ') // (' + cd + ') et ' + ab + ' = ' + cd, p: '5G3-pp3', dit: 'Les côtés opposés [' + ab + '] et [' + cd + '] sont parallèles et de même longueur' },
      4: { texte: ab + ' = ' + cd + ' et ' + bc + ' = ' + ad, p: '5G3-pp2', dit: 'Les côtés opposés de ' + n.slice(0, 4).join('') + ' sont deux à deux de même longueur' }
    }[g];
  };
  P5.coderPreuve = function (fig, n, g) {
    const m = fig.marques = fig.marques || {};
    if (g === 2) { m[n[4] + n[0]] = 1; m[n[4] + n[2]] = 1; m[n[4] + n[1]] = 2; m[n[4] + n[3]] = 2; }
    if (g === 3 || g === 4) { m[n[0] + n[1]] = 1; m[n[2] + n[3]] = 1; }
    if (g === 4) { m[n[1] + n[2]] = 2; m[n[3] + n[0]] = 2; }
    return fig;
  };
  P5.NOMS = { 1: 'rectangle', 2: 'losange', 3: 'carré' };
  P5.PROP = { angle: '5G3-pr1', egales: '5G3-pr2', cotes: '5G3-pl1', perp: '5G3-pl2' }; // depuis un parallélogramme
  P5.centre = function (n) { return n[4] + ' est le point d’intersection de [' + n[0] + n[2] + '] et de [' + n[1] + n[3] + ']'; };
  P5.aide = function (zone, conseils) {
    conseils.forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
    MEP.livre(zone, P5.livre(), { ferme: true });
  };

  /* ---------- Organigrammes avec des étiquettes ---------- */

  P5.DONNEES = [['d0', 'ses côtés opposés deux à deux parallèles'], ['d1', 'ses côtés opposés deux à deux de même longueur'], ['d2', 'deux de ses côtés opposés parallèles et de même longueur'], ['d3', 'ses diagonales qui se coupent en leur milieu'], ['d4', 'un angle droit'], ['d5', 'ses diagonales de même longueur'], ['d6', 'deux côtés consécutifs de même longueur'], ['d7', 'des diagonales perpendiculaires']];
  P5.CONCLUSIONS = [['d8', 'donc c’est un parallélogramme'], ['d9', 'donc c’est un rectangle'], ['d10', 'donc c’est un losange'], ['d11', 'donc c’est un carré'], ['d12', 'donc il a quatre angles droits'], ['d13', 'donc ses diagonales ont la même longueur'], ['d14', 'donc ses quatre côtés ont la même longueur'], ['d15', 'donc ses diagonales sont perpendiculaires']];
  P5.PREUVE = [1, 4, 3, 2]; // données 0 à 3 vers P5.preuve
  P5.FAIT = { 4: 'angle', 5: 'egales', 6: 'cotes', 7: 'perp' };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
