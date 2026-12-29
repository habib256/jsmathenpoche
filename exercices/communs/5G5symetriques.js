/*
 * exercices/communs/5G5symetriques.js — angles et symétrie centrale sur quadrillage : placer les symétriques, puis observer
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const S = MEP.symetriques5 = {};
  const COTE = 14, O = [7, 7]; // carreaux ; centre de symétrie
  const h = function (t) { return MEP.html('p', {}, t); };
  S.place = function (p) { return [O[0] + p[0], O[1] + p[1]]; };
  S.image = function (p) { return [O[0] - p[0], O[1] - p[1]]; };
  S.PROPOSITIONS = [['mesure', 'de même mesure'], ['nom', 'de même nom'], ['droits', 'droits'], ['complementaires', 'complémentaires'], ['supplementaires', 'supplémentaires']];

  /* ---------- Placer les symétriques. points : { M: [x, y], … } par rapport à O ; traits : [[point, point ou 'O'], …] ---------- */

  const champ = function (i) { return 'p' + i; };
  S.solution = function (points) { return Object.keys(points).reduce(function (r, n, i) { r[champ(i)] = MEP.ecrirePoints([S.image(points[n])]); return r; }, {}); };
  S.verifier = function (points, r) {
    const n = Object.keys(points), s = S.solution(points), poses = n.filter(function (x, i) { return r[champ(i)]; }).length;
    if (!poses) return 'vide';
    if (poses < n.length) return 'incomplet';
    const faux = n.filter(function (x, i) { return r[champ(i)] !== s[champ(i)]; }).length;
    return !faux ? 'juste' : faux === 1 ? 'un' : 'mal';
  };
  S.cas = function (points, juste) {
    const n = Object.keys(points).map(function (x, i) { return champ(i); }), voisin = function (t) { const p = t.split(';').map(Number); return p[0] - 1 + ';' + p[1]; };
    const a = Object.assign({}, juste, { p0: voisin(juste.p0) }), b = n.reduce(function (r, x) { r[x] = voisin(juste[x]); return r; }, {});
    return [[a, 'un'], [b, 'mal'], [Object.assign({}, juste, { p1: '' }), 'incomplet']];
  };
  S.fond = function (points, tout, traits, extra) { // tout : avec les symétriques
    const f = [];
    traits.forEach(function (t) {
      const bout = function (n, k) { return n === 'O' ? O.slice() : S.place([k * points[n][0], k * points[n][1]]); };
      f.push(['segment', bout(t[0], 1), bout(t[1], 1)]);
      if (tout) f.push(['segment', bout(t[0], -1), bout(t[1], -1)]);
    });
    // Le nom de chaque point s'écrit du côté opposé aux segments qui en partent.
    const P = Object.assign({ O: [0, 0] }, points), nommer = function (n, k) {
      let u = [0, 0];
      const vers = traits.filter(function (t) { return t.indexOf(n) >= 0; }).map(function (t) { return P[t[0] === n ? t[1] : t[0]]; });
      (vers.length ? vers : Object.keys(points).map(function (m) { return points[m]; })).forEach(function (q) { const d = [q[0] - P[n][0], q[1] - P[n][1]], l = Math.hypot(d[0], d[1]); u = [u[0] + d[0] / l, u[1] + d[1] / l]; });
      const l = Math.hypot(u[0], u[1]), p = [O[0] + k * P[n][0], O[1] + k * P[n][1]];
      f.push(['point', p, ''], ['texte', [p[0] - k * u[0] / l * .75, p[1] - k * u[1] / l * .75], n + (k < 0 ? '’' : '')]);
    };
    Object.keys(P).forEach(function (n) { nommer(n, 1); if (tout && n !== 'O') nommer(n, -1); });
    return MEP.formes(f.concat(extra || []));
  };
  S.saisiePlacer = function (points, traits) {
    return { type: 'quadrillage', colonnes: COTE, lignes: COTE, pasX: 34, pasY: 34, champs: Object.keys(points).reduce(function (c, n, i) { c[champ(i)] = { genre: 'point', etiquette: n + '’' }; return c; }, {}), fond: S.fond(points, false, traits) };
  };
  S.aidePlacer = function (zone) {
    zone.append(h('Pour placer le symétrique d’un point R par rapport à O, on peut s’aider du quadrillage : O est le milieu du segment [RR’].'));
    const d = MEP.html('div', { style: 'max-width:430px' });
    zone.append(d);
    MEP.dessinerQuadrillage(d, { colonnes: 10, lignes: 6, titre: 'R’ est le symétrique de R par rapport à O', fond: function (g, place) {
      MEP.formes([['ligne', [[1, 5], [5, 5], [5, 3]]], ['ligne', [[5, 3], [9, 3], [9, 1]]], ['point', [1, 5], ''], ['point', [5, 3], ''], ['point', [9, 1], ''], ['texte', [1, 4.3], 'R'], ['texte', [4.6, 2.4], 'O'], ['texte', [8.4, .6], 'R’']])(g, place);
    } });
    zone.append(h('Ici, on compte 4 carreaux vers la droite et 2 vers le haut pour aller de R à O. On recommence à partir de O pour arriver en R’.'));
  };

  /* ---------- Figure terminée : grille pâle, droites, angles à toucher ---------- */

  const U = 28, X0 = 360, Y0 = 210;
  S.ecran = function (p) { return [X0 + U * p[0], Y0 + U * p[1]]; };
  S.grille = function (g) {
    for (let i = -7; i <= 7; i++) {
      MEP.svg('path', { d: 'M' + (X0 - 7 * U) + ' ' + (Y0 + i * U) + 'h' + 14 * U + 'M' + (X0 + i * U) + ' ' + (Y0 - 7 * U) + 'v' + 14 * U, style: 'stroke:#d5dee6;stroke-width:1;fill:none' }, g);
    }
  };
  // droites : [[a, b], …] ; points : { nom: [x, y] } ; en coordonnées de la grille
  S.dessiner = function (g, droites, points) {
    droites.forEach(function (d, i) {
      const a = S.ecran(d[0]), b = S.ecran(d[1]), l = Math.hypot(a[0] - b[0], a[1] - b[1]);
      MEP.angles5.droite(g, a, MEP.angles5.cap(a, b), 26, l + 26).setAttribute('style', d[2] ? 'stroke:' + d[2] + ';stroke-width:3' : '');
    });
    Object.keys(points).forEach(function (n) { const p = S.ecran(points[n]); MEP.croix(p[0], p[1], g); });
  };
  // Le nom d'un point s'écarte des droites.
  S.nommer = function (g, droites, points, eviter) { // eviter : places déjà prises, à l'écran
    const l = droites.map(function (d) { return [S.ecran(d[0]), S.ecran(d[1])]; }), noms = Object.keys(points);
    const loin = function (p, d) { const u = [d[1][0] - d[0][0], d[1][1] - d[0][1]], n = Math.hypot(u[0], u[1]); return Math.abs((p[0] - d[0][0]) * u[1] - (p[1] - d[0][1]) * u[0]) / n; };
    noms.forEach(function (n) {
      const p = S.ecran(points[n]);
      let mieux = -1, choix = p;
      for (let a = 0; a < 360; a += 15) {
        const c = MEP.angles5.polaire(p, 24, a), d = Math.min.apply(null, l.map(function (x) { return loin(c, x); }).concat([22]));
        const e = Math.min.apply(null, noms.map(function (m) { const s = S.ecran(points[m]); return m === n ? 22 : Math.hypot(c[0] - s[0], c[1] - s[1]) - 4; }).concat([22])), v = Math.min(d, e, Math.min.apply(null, (eviter || []).map(function (x) { return Math.hypot(c[0] - x[0], c[1] - x[1]) - 20; }).concat([22]))) - (c[1] < 16 || c[1] > 404 ? 30 : 0);
        if (v > mieux + .01) { mieux = v; choix = c; }
      }
      MEP.angles5.texte(g, choix, n, 20);
    });
  };

  /* ---------- Mesure et propriété ---------- */

  S.saisieMesure = function () { return { type: 'champs', touches: '1234567890°'.split(''), champs: { mesure: { max: 5, etiquette: 'Mesure de l’angle, avec l’unité' } } }; };
  S.exemplesMesure = function (n) { return MEP.angles5.exemplesDegres(n).map(function (e) { return [{ mesure: e[0] }, e[1]]; }); };
  S.MESSAGES = {
    un: 'Un point est mal placé !', mal: 'Tes points sont mal placés !', angle: 'Ce n’est pas l’angle symétrique !', unite: 'Tu oublies l’unité !', fauxUnite: 'La mesure est fausse, et tu oublies l’unité !', faux: 'Faux !', propriete: 'Ce n’est pas la bonne propriété !'
  };
  S.REMARQUES = { vide: 'Il faut répondre avant de valider !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Écris un nombre entier, puis l’unité.' };
  S.demiTour = function (zone) { zone.append(h('L’angle symétrique d’un angle par rapport à O s’obtient en faisant un demi-tour autour de O. Le sommet et les deux côtés tournent ensemble.')); };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
