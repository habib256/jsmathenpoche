/*
 * 5G1s4ex2.js — « Symétrique d’une droite »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G2figures', 'exercices/communs/6G2tracer', 'exercices/communs/5G1', 'exercices/communs/5G1construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const gc = MEP.gc, g2 = MEP.g2, g5 = MEP.g5;
    const exo = {
      id: '5G1s4ex2',
      titre: 'Symétrique d’une droite',
      questions: 5,
      modules: ['figures', 'nombres', 'exercices/communs/6G5', 'exercices/communs/6G2figures', 'exercices/communs/6G2tracer', 'exercices/communs/5G1', 'exercices/communs/5G1construire', 'instruments'],
      remarques: { vide: 'Il faut tracer la droite (d’) !', aucune: 'Il faut tracer la droite (d’) !', trop: 'Tu as tracé trop de droites : efface celles qui ne servent pas !' },
      messages: {
        point: function (q) { return 'Ta droite a la bonne direction, mais elle ne passe pas par le point ' + q.noms[2] + ' !'; },
        confusion: 'Tu confonds parallèle et perpendiculaire !', faux: 'Faux !'
      },
      // noms : [M sur (d), centre, symétrique de M]. Q1-2 : la symétrie de M est dite ; Q3-5 : elle est codée sur la figure.
      tirer: function (numero, alea) {
        const geo = MEP.geo;
        for (;;) {
          const O = [alea.entier(260, 460), alea.entier(150, 270)], M = gc.autour(O, alea.entier(80, 150), gc.oblique(alea)), S = gc.image(M, O), c = alea.entier(0, 179), b = gc.autour(M, 100, c);
          const ecart = Math.abs(geo.ecartAngle(c, geo.cap(M, S), 180)), pied = geo.projete(S, M, b);
          if (![M, S, pied].every(gc.surFeuille) || ecart < 25 || ecart > 75 || geo.distance(S, pied) > 190 || geo.distance(S, pied) < 60) continue;
          if (Math.abs(geo.ecartAngle(c, 0, 90)) < 5) continue;
          const noms = alea.lettres(3), code = numero > 2, traits = code ? [[M, S]] : [];
          const u = geo.cap(M, S), tirets = !code ? [] : [gc.milieu(M, O), gc.milieu(O, S)].reduce(function (l, m) { return l.concat([-3, 3].map(function (k) { const x = geo.polaire(m, k, u); return { type: 'libre', points: [gc.autour(x, 8, u + 65), gc.autour(x, -8, u + 65)] }; })); }, []);
          return {
            code: code, noms: noms, M: M, O: O, S: S, outils: ['crayon', 'gomme', 'equerre', 'requerre'], lignes: [[M, b]].concat(traits),
            objets: gc.objets({ points: [{ p: M, nom: noms[0] }, { p: O, nom: noms[1] }, { p: S, nom: noms[2] }], segments: traits, droites: [{ a: M, b: b, nom: '(d)' }] }).concat(tirets),
            demandes: [{ rel: 'par', P: S, a: M, b: b, point: noms[2], droite: '(d)' }]
          };
        }
      },
      consigne: function (q) {
        const n = q.noms, h = MEP.html;
        return [h('p', {}, 'Trace la droite (d’), symétrique de la droite (d) par rapport au point ' + n[1] + (q.code ? '.' : ', sachant que les points ' + n[0] + ' et ' + n[2] + ' sont symétriques par rapport au point ' + n[1] + '.'))].concat(q.code ? [h('p', {}, 'Observe bien le codage de la figure.')] : []);
      },
      explication: function (q) { return 'Le symétrique d’une droite est une droite parallèle. ' + q.noms[0] + ' est sur (d), donc son symétrique ' + q.noms[2] + ' est sur (d’).'; },
      aide: function (zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 440 180', 'class': 'schema', role: 'img', 'aria-label': 'Deux droites parallèles, symétriques par rapport au point K, et deux points symétriques E et F' }, zone);
        MEP.trait([20, 80], [250, 20], svg); MEP.trait([190, 160], [420, 100], svg);
        const E = [135, 50], F = [305, 130], M = [220, 90];
        MEP.trait(E, F, svg).setAttribute('style', 'stroke-dasharray:6 5');
        [[E, 'E', 0, -20], [F, 'F', 0, 24], [M, 'K', 14, -16]].forEach(function (p) { MEP.croix(p[0][0], p[0][1], svg); MEP.lettre(p[0][0] + p[2], p[0][1] + p[3], p[1], svg); });
        MEP.lettre(32, 58, '(r)', svg); MEP.lettre(404, 84, '(r’)', svg);
        g5.puces(zone, ['Le symétrique d’une droite par rapport à un point est une droite parallèle à la première.', 'Ici, E est sur (r), donc son symétrique F est sur (r’).', 'Pour tracer (r’), il suffit donc d’un point et d’une direction : la parallèle à (r) qui passe par F.', 'Sur une figure, deux longueurs qui portent le même codage sont égales.']);
      }
    };
    return Object.assign(exo, g2.exerciceTracer('libre', exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
