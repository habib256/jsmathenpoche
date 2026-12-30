/*
 * 2G2s1ex1.js — « Découverte des cas d’isométries »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s1rotations', 'exercices/communs/2G2s1isometries']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rotations2G5, I = MEP.isometries2G2;
    // Figure de la question. Q1 et Q5 : F à déplacer ; Q3 : E et F sur les demi-droites ; Q2 et Q4 : figure terminée
    const fig = function (q) {
      const n = q.numero, p = q.p, o = Object.assign(I.objets('ABC', [p.A, p.B, p.C], n < 3 ? { AB: 2 } : n === 4 ? { AB: 2, AC: 1 } : n === 5 ? { AB: 2 } : {}), { D: ['point', p.D[0], p.D[1], { inerte: true }] }), m = [];
      const long = function (x, y) { m.push({ nom: x + y, valeur: function (g) { return g.distance(x, y); }, unite: 'cm', arrondi: 1 }); };
      const angle = function (a, s, b, option) { m.push(Object.assign({ nom: 'Angle ' + a + s + b, valeur: function (g) { return g.angle(a, s, b); }, unite: '°' }, option)); };
      const arc = function (nom, a, s, b, traits) { o[nom] = ['angle', a, s, b, { traits: traits, droit: false, rayon: 30 }]; };
      let mobiles = [], accepte;
      if (n < 3) {
        o.E = ['point', p.E[0], p.E[1]]; o.F = ['point', p.F[0], p.F[1]];
        Object.assign(o, { t2: ['polygone', 'D', 'E', 'F', { style: '2' }], k: ['codage', 'D', 'E', 2] });
        arc('a1', 'B', 'A', 'C', n - 1); arc('a2', 'A', 'B', 'C', 2 * (n - 1)); arc('a3', 'E', 'D', 'F', n - 1); arc('a4', 'F', 'E', 'D', 2 * (n - 1));
        if (n === 1) { angle('B', 'A', 'C'); angle('E', 'D', 'F'); angle('A', 'B', 'C'); angle('F', 'E', 'D'); mobiles = ['F']; }
        else { long('A', 'C'); long('D', 'F'); long('B', 'C'); long('E', 'F'); }
      } else if (n < 5) {
        Object.assign(o, { M: ['point', p.M[0], p.M[1], { cache: true, inerte: true }], N: ['point', p.N[0], p.N[1], { cache: true, inerte: true }], x: ['demi-droite', 'D', 'M', { nom: 'x' }], y: ['demi-droite', 'D', 'N', { nom: 'y' }] });
        arc('a1', 'B', 'A', 'C', 1); arc('a2', 'M', 'D', 'N', 1);
        if (n === 3) {
          Object.assign(o, { E: ['sur', 'x', p.e], F: ['sur', 'y', p.f] }); mobiles = ['E', 'F'];
          long('D', 'E'); long('A', 'B'); long('D', 'F'); long('A', 'C');
        } else {
          Object.assign(o, { E: ['point', p.E[0], p.E[1]], F: ['point', p.F[0], p.F[1]], t2: ['polygone', 'D', 'E', 'F', { style: '2' }], k1: ['codage', 'D', 'E', 2], k2: ['codage', 'D', 'F', 1] });
          long('B', 'C'); long('E', 'F');
        }
      } else {
        o.E = ['point', p.E[0], p.E[1]]; o.F = ['point', p.F[0], p.F[1]];
        Object.assign(o, { t2: ['polygone', 'D', 'E', 'F', { style: '2' }], k: ['codage', 'D', 'E', 2] }); mobiles = ['F'];
        long('D', 'F'); long('A', 'C'); long('E', 'F'); long('B', 'C');
        [['B', 'A', 'C'], ['E', 'D', 'F'], ['A', 'B', 'C'], ['D', 'E', 'F'], ['B', 'C', 'A'], ['E', 'F', 'D']].forEach(function (l) { angle(l[0], l[1], l[2], { si: placeF }); });
      }
      if (n === 1 || n === 5) accepte = function (g) { return g.distance('F', 'D') > 20 && g.distance('F', 'E') > 20; };
      if (n === 3) accepte = function (g) { return g.distance('D', 'E') > 15 && g.distance('D', 'F') > 15; };
      return { objets: o, mobiles: mobiles, garder: mobiles, mesures: m, pas: 3, accepte: accepte, titre: 'Les triangles ABC et DEF', conseil: n === 3 ? 'Déplace les points E et F.' : mobiles.length ? 'Déplace le point F.' : undefined };
    };
    const pres = function (g, a, b) { return Math.abs(g.distance(a[0], a[1]) - g.distance(b[0], b[1])) < 3; }; // moins d'un millimètre
    const placeF = function (g) { return pres(g, 'DF', 'AC') && pres(g, 'EF', 'BC'); };
    const degre = function (g, a) { return Math.round(g.angle(a[0], a[1], a[2])); };
    const bien = { // réponse faite sur la figure
      1: function (g) { return Math.abs(degre(g, 'BAC') - degre(g, 'EDF')) <= 1 && Math.abs(degre(g, 'ABC') - degre(g, 'FED')) <= 1; },
      3: function (g) { return pres(g, 'DE', 'AB') && pres(g, 'DF', 'AC'); },
      5: placeF
    };
    // Places de la grille (pas de 1 mm) où la réponse est juste, de la plus proche de la place exacte à la plus éloignée
    const places = function (q) {
      const d = fig(q), S = q.p.S, l = [];
      for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) l.push([3 * (Math.round(S[0] / 3) + i), 3 * (Math.round(S[1] / 3) + j)]);
      return l.filter(function (x) { return bien[q.numero](MEP.figureDe(d, MEP.ecrireFigure(d, { F: x }))); }).sort(function (a, b) { return R.distance(a, S) - R.distance(b, S); });
    };
    const pas = function (l, dm) { return 3 * Math.round(l / 3) / dm; };
    const solution = function (q) {
      const d = fig(q), p = q.p;
      if (q.numero !== 3) return MEP.ecrireFigure(d, { F: places(q)[0] });
      return MEP.ecrireFigure(d, { E: pas(R.distance(p.A, p.B), R.distance(p.D, p.M)), F: pas(R.distance(p.A, p.C), R.distance(p.D, p.N)) });
    };
    const PROPRIETES = {
      2: 'Si deux triangles ont un côté de même longueur, adjacent à deux angles respectivement de même mesure, alors les deux triangles sont isométriques.',
      4: 'Si deux triangles ont un angle de même mesure compris entre deux côtés respectivement de même longueur, alors les deux triangles sont isométriques.',
      5: 'Si deux triangles sont isométriques, alors les angles associés sont deux à deux de même mesure.'
    };
    const exo = R.exercice({
      id: '2G2s1ex1',
      titre: 'Découverte des cas d’isométries',
      tirer: function (numero, alea) {
        const n = numero, r = function (x, sx, y, sy, a, b) { return R.cm(x + sx * .1 * alea.entier(0, (a || 6) - 1), y + sy * .1 * alea.entier(0, (b || 6) - 1)).map(Math.round); };
        const angle = function (p) { const a = MEP.direction(p.A, p.B) - MEP.direction(p.A, p.C); return ((a % 360) + 540) % 360 - 180; };
        return R.jusque(function () {
          const p = {}, dist = R.distance;
          if (n < 3) Object.assign(p, { A: r(-4.5, -1, 3.1, 1), B: r(-.4, -1, 1.4, 1), C: r(-5, -1, .3, 1), D: r(-1.3, -1, -4, 1), F: r(2.9, -1, -.2, 1) });
          else if (n < 5) { Object.assign(p, { A: r(1.4, 1, -3.5, 1, 5), B: r(4.3, 1, .2, -1, 3), C: r(-.3, -1, -2, 1, 4, 4), D: r(-4.4, -1, 2.1, 1), M: r(.3, 1, 3.8, -1, 4) }); p.N = R.tourner(p.M, p.D, angle(p)); }
          else Object.assign(p, { A: r(4.3, 1, -1.5, 1), B: r(-1.3, -1, -3.4, -1), C: r(1.7, -1, .3, 1), D: r(-5.1, -1, 3.8, 1), F: r(-3.2, -1, -1.5, -1, 4) });
          const AB = dist(p.A, p.B), AC = dist(p.A, p.C), BC = dist(p.B, p.C), k = function (x) { return Math.round(x * 100) / 100; };
          if (n < 3 || n === 5) {
            const t = (n < 3 ? 1 : -4) * Math.PI / 180;
            p.E = [k(p.D[0] + AB * Math.cos(t)), k(p.D[1] - AB * Math.sin(t))];
            p.S = I.sommet(p.D, p.E, AC, BC, n < 3 ? -1 : 1).map(k);
            if (dist(p.S, p.F) < 30) return null;
          } else {
            const e = AB / dist(p.D, p.M), f = AC / dist(p.D, p.N);
            p.N = p.N.map(k); p.E = [k(p.D[0] + e * (p.M[0] - p.D[0])), k(p.D[1] + e * (p.M[1] - p.D[1]))]; p.F = [k(p.D[0] + f * (p.N[0] - p.D[0])), k(p.D[1] + f * (p.N[1] - p.D[1]))];
            p.e = pas(75, dist(p.D, p.M)); p.f = pas(36, dist(p.D, p.N));
          }
          if (n === 2) p.F = p.S;
          const bon = [p.E, p.F, p.S || p.F].every(function (x) { return x[0] > 25 && x[0] < 695 && x[1] > 25 && x[1] < 395; });
          const q = { numero: n, p: p };
        return bon && (n === 2 || n === 3 || n === 4 || places(q).length > 1) ? q : null;
        });
      },
      depart: fig,
      page: function (q) {
        const n = q.numero, d = fig(q);
        const tirer = { saisie: Object.assign({ type: 'figure-dynamique', nom: 'figure' }, d), solution: n % 2 ? solution(q) : '', verifier: function (r) {
          if (!r.figure) return 'vide';
          const g = MEP.figureDe(d, r.figure), g0 = MEP.figureDe(d, '');
          if (n === 3 && ['E', 'F'].some(function (x) { return R.distance(g.point(x), g0.point(x)) < .5; })) return 'deux';
          return bien[n](g) ? 'juste' : n === 5 ? 'place' : 'faux';
        } };
        const semblent = { a: R.liste('oui', R.OUI, { boutons: true }) };
        if (n === 1) return { figure: tirer, texte: ['On a tracé deux triangles ABC et DEF tels que DE = AB.', 'Déplace F de manière à ce que ^BAC^ = ^EDF^ et ^ABC^ = ^FED^ (valeurs approchées à un degré près).'], exp: 'La figure montre une position de F pour laquelle ^BAC^ = ^EDF^ et ^ABC^ = ^FED^.' };
        if (n === 2) return { fig: d, texte: ['On a placé F de manière à ce que ^BAC^ = ^EDF^ et ^ABC^ = ^FED^. De plus, DE = AB.', 'Compare les longueurs AC et DF, puis les longueurs BC et EF.', 'Les triangles semblent-ils isométriques ?', '{a}'], att: semblent, exp: 'AC = DF et BC = EF : les trois côtés ont deux à deux la même longueur. *Propriété :* ' + PROPRIETES[2] };
        if (n === 3) return { figure: tirer, texte: ['Les angles ^BAC^ et ^xDy^ ont la même mesure.', 'Déplace E sur [Dx) et F sur [Dy) de manière à ce que DE = AB et DF = AC.'], exp: 'La figure montre les positions de E et F pour lesquelles DE = AB et DF = AC.' };
        if (n === 4) return { fig: d, texte: ['On a placé E et F de manière à ce que DE = AB et DF = AC. De plus, ^BAC^ = ^EDF^.', 'Compare les longueurs BC et EF.', 'Les triangles semblent-ils isométriques ?', '{a}'], att: semblent, exp: 'BC = EF : les trois côtés ont deux à deux la même longueur. *Propriété :* ' + PROPRIETES[4] };
        return { figure: tirer, texte: ['On a tracé DE = AB. Déplace F de manière à ce que DF = AC et EF = BC. Les mesures des angles s’affichent alors.', 'Compare ^BAC^ et ^EDF^, ^ABC^ et ^DEF^, ^BCA^ et ^EFD^.', 'Ces angles semblent-ils de même mesure deux à deux ?', '{a}'], att: semblent, exp: 'Les angles associés ont la même mesure. Un petit écart peut venir de la position approchée de F. *Propriété :* ' + PROPRIETES[5] };
      },
      toujoursExpliquer: function (q) { return q.numero === 2 || q.numero > 3; },
      remarques: {
        vide: function (q) { const n = q.numero; return n === 3 ? 'Il faut déplacer les deux points !' : n % 2 ? 'Il faut déplacer le point F !' : 'Il faut comparer les longueurs, puis choisir « Oui » ou « Non » !'; },
        deux: 'Il faut déplacer les deux points !', incomplet: 'Il faut déplacer le point F, comparer tous les angles et répondre à la question !',
        place: 'Le point F n’est pas bien placé : compare DF et AC, puis EF et BC !'
      },
      aide: function (zone) {
        R.puces(zone, ['Deux triangles isométriques sont deux triangles superposables : leurs côtés sont deux à deux de même longueur.', 'Les mesures affichées au-dessus de la figure changent quand tu déplaces un point.', 'Déplace d’abord le point au doigt, puis règle sa position avec les flèches.', 'Un point sur une demi-droite ne se déplace que sur elle : règle une longueur, puis l’autre.']);
      }
    });
    return I.essaisParQuestion(exo, function (q) { return q.numero === 1 || q.numero === 3 ? 2 : 1; });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
