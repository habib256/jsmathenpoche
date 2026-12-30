/*
 * 4G1s3ex9.js — « En deux étapes (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['nombres', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const PERPENDICULAIRES = ['perpendiculaires', 'parallèles', 'de même longueur'], DIAMETRE = ['rayon', 'diamètre', 'centre'];
  // Figures d'origine, points numérotés : 1, 2 et 3 forment le triangle rectangle en 3. L'angle droit n'est pas codé : il faut le démontrer.
  const FIGURES = {
    1: { points: { 5: [130, 200], 1: [360, 70], 2: [590, 200], 4: [360, 330], 3: [360, 200] }, polygones: ['1245'], segments: ['14', '25'], mesures: { 12: null }, lettres: { 3: [-18, -16] } },
    2: { points: { 1: [130, 320], 2: [610, 320], 3: [303, 90], 4: [370, 320] }, polygones: ['123'], segments: ['34'], angles: { 134: { texte: 'x', rayon: 44 }, 432: { texte: 'y', rayon: 58 } }, lettres: { 4: [0, 24] } },
    3: { cercle: [360, 200, 160], points: { 1: [215, 268], 2: [505, 132], 3: [391, 357] }, polygones: ['123'] },
    4: { demi: true, cercle: [360, 270, 190], points: { 1: [170, 270], 2: [550, 270], 3: [290, 93] }, polygones: ['132'] },
    5: { points: { 5: [170, 70], 4: [170, 310], 3: [340, 310], 2: [580, 310], 1: [340, 169] }, segments: ['52', '42', '54', '13'], droits: ['542'], lettres: { 5: [-18, -4], 4: [-14, 20], 3: [0, 24], 1: [12, -20], 2: [20, 14] } }
  };

  const definir = function () {
    const g = MEP.g41, g3 = MEP.g3;
    return g.exercicePythagore({
      id: '4G1s3ex9',
      titre: 'En deux étapes (bis)',
      preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]); },
      tirer: function (numero, alea, partie) {
        const t = partie.serie[numero - 1];
        for (;;) {
          const a = alea.entier(100, 198), b = alea.entier(30, a - 1), N = t === 5 ? a * a + b * b : a * a - b * b, T = g.racineArrondie(N, 1); // en dixièmes, a > b
          if (!T || T < 20 || T % 10 === 0) continue;
          const l = g3.lettres(alea, 5, 5), nom = g.nomsDe(l), x = 10 * alea.entier(5, 7);
          return { type: t, l: l.slice(0, t === 2 ? 4 : t === 3 || t === 4 ? 3 : 5), a: a, b: b, N: N, T: T, x: x, cas: [nom('123')], cherche: nom(t === 2 ? '13' : t === 5 ? '12' : '23'),
            avant: 'mot', autre: t === 2 ? 'complémentaires' : t === 3 || t === 4 ? 'diamètre' : 'perpendiculaires', mots: alea.melange(t === 2 ? ['complémentaires', 'supplémentaires', 'égaux'] : t === 3 || t === 4 ? DIAMETRE : PERPENDICULAIRES) };
        }
      },
      enonce: function (q) {
        const n = g.nomsDe(q.l), a = g.dixiemes(q.a), b = g.dixiemes(q.b), donnees = {
          1: n('1245 est un losange, 13 = ') + b + n(' et 12 = ') + a,
          2: 'x = ' + q.x + '°, y = ' + (90 - q.x) + '°' + n(', 12 = ') + a + n(' et 23 = ') + b,
          3: n('12 = ') + a + n(' et 13 = ') + b, 4: n('12 = ') + a + n(' et 13 = ') + b,
          5: n('les droites (54) et (13) sont parallèles, 23 = ') + a + n(' et 13 = ') + b
        };
        return ['Dans la figure ci-contre, on sait que : ' + donnees[q.type] + '. (La figure n’est pas en vraies grandeurs.)' + (q.type === 3 || q.type === 4 ? ' Une croix marque le centre du cercle.' : ''), 'Calcule ' + q.cherche + ', arrondi au dixième de centimètre.'];
      },
      dessiner: function (zone, q) {
        const f = FIGURES[q.type], svg = g3.feuille(zone, [0, 0, 720, 400], 'Figure de l’énoncé ; un point d’interrogation marque la longueur cherchée', 'schema'), c = f.cercle, d = Object.assign({}, f, { mesures: {} });
        delete d.cercle;
        delete d.demi;
        if (f.demi) MEP.svg('path', { 'class': 'trait', fill: 'none', d: 'M' + (c[0] - c[2]) + ' ' + c[1] + 'A' + c[2] + ' ' + c[2] + ' 0 0 1 ' + (c[0] + c[2]) + ' ' + c[1] }, svg);
        else if (c) MEP.svg('circle', { 'class': 'trait', fill: 'none', cx: c[0], cy: c[1], r: c[2] }, svg);
        if (c) MEP.svg('path', { 'class': 'trait', d: 'M' + (c[0] - 7) + ' ' + (c[1] - 7) + 'l14 14m0 -14l-14 14' }, svg);
        d.mesures[q.type === 2 ? '13' : q.type === 5 ? '12' : '23'] = '?';
        g.dessinerNumeros(svg, q.l, d);
      },
      phrases: function (q) {
        const n = g.nomsDe(q.l), p = g.phrasesPythagore(q), debut = {
          1: '1) Le quadrilatère 1245 est un losange, donc ses diagonales [14] et [25] sont {autre}. On en déduit que le triangle 123 est rectangle en 3.',
          2: '1) Les angles x et y sont {autre}. On en déduit que le triangle 123 est rectangle en 3.',
          3: '1) Le triangle 123 est inscrit dans un cercle dont le {autre} est l’un de ses côtés, donc il est rectangle.',
          4: '1) Le triangle 123 est inscrit dans un demi-cercle dont le {autre} est l’un de ses côtés, donc il est rectangle.',
          5: '1) La droite (54) est parallèle à la droite (13) et perpendiculaire à la droite (23). On en déduit que les droites (13) et (23) sont {autre}.'
        }[q.type];
        return ['1) ' + n(debut.slice(3)), '2) ' + p[0], p[1]];
      },
      explication: function (q) {
        const v = function (x) { return MEP.decimal(x, 1).texte() + '²'; };
        return q.cherche + '² = ' + v(q.a) + (q.type === 5 ? ' + ' : ' − ') + v(q.b) + ' = ' + MEP.decimal(q.N, 2).texte() + '. ' + (q.type === 5 ? q.cherche + ' est l’hypoténuse : on additionne.' : 'L’hypoténuse est [' + q.cas[0][0] + q.cas[0][1] + '] : on soustrait pour trouver un côté de l’angle droit.');
      },
      aide: function (zone) {
        g.aidePythagore(zone, ['Il faut d’abord prouver que le triangle est rectangle. Voici des propriétés utiles :',
          'Deux angles sont complémentaires quand la somme de leurs mesures est 90°, supplémentaires quand elle est 180°.',
          'Si deux droites sont parallèles, toute perpendiculaire à l’une est perpendiculaire à l’autre. Les diagonales d’un losange se coupent à angle droit. Le plus long côté d’un triangle rectangle passe par le centre de son cercle circonscrit.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
