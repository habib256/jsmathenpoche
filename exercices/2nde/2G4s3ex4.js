/*
 * 2G4s3ex4.js — « Applications »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
    return C.exercice({
      id: '2G4s3ex4',
      titre: 'Applications',
      questions: 5,
      essais: 1,
      toujoursExpliquer: true, // l'original montre le calcul aussi après une réponse juste
      messages: { faux: 'Non !' },
      preparer: function (alea) {
        const suite = function (a, b) { const l = []; for (let i = a; i <= b; i++) l.push(i); return l; }, bon = alea.entier(1, 2);
        let s;
        do s = { bon: bon, e: alea.parmi(10, suite(20, 100)), f: alea.parmi(8, suite(30, 70)), c: alea.entier(7, 18) };
        while (s.e[1] === s.f[0] || (function (e, f) { // parallélogramme trop aplati pour être lisible
          const u = [f[4] - e[4], -f[5] - e[5]], v = [-e[6] - e[4], e[7] - e[5]];
          return Math.abs(u[0] * v[1] - u[1] * v[0]) < .35 * Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]);
        })(s.e, s.f));
        return s;
      },
      tirer: function (numero, alea, partie) {
        const s = partie.serie, e = s.e, f = s.f, q = { numero: numero };
        if (numero < 3) { // coordonnées en dixièmes ; l'une des deux questions, et une seule, montre le vrai milieu
          q.l = C.lettres(alea, 3); q.vrai = numero === s.bon;
          q.a = numero === 1 ? [-e[0], e[1]] : [e[0], -e[1]]; q.b = numero === 1 ? [f[0], f[1]] : [f[0], -f[1]];
        } else if (numero === 3) { q.a = [e[2], -e[3]]; q.b = [-f[2], f[3]]; } else if (numero === 4) {
          q.l = C.lettres(alea, 4); q.P = [[e[4], e[5]], [f[4], -f[5]], null, [-e[6], e[7]]];
          q.P[2] = [0, 1].map(function (k) { return q.P[1][k] + q.P[3][k] - q.P[0][k]; });
        } else { q.l = C.lettres(alea, 4); q.P = [[e[8], -e[9]], [e[8] + s.c, -e[9]], [e[8] + s.c, -e[9] - s.c], [e[8], -e[9] - s.c]]; }
        return q;
      },
      page: function (q) {
        const k = q.numero, l = q.l, n = C.n, dix = function (v) { return MEP.quotient(v, 10); }, vingt = function (v) { return MEP.quotient(v, 20); };
        if (k < 3) {
          const a = q.a, b = q.b, m = k === 1 ? 1 : 0, u = k === 1 ? 0 : 1, noms = l[u] + l[2], milieu = [a[0] + b[0], a[1] + b[1]], donne = q.vrai ? milieu : [a[0] + a[1], b[0] + b[1]]; // piège de l'original : moyenne de l'abscisse et de l'ordonnée d'un même point
          const pts = {}, T = function (p, f) { return C.pt(p[0], f(p[1][0]), f(p[1][1])); };
          pts[l[u]] = [a, dix]; pts[l[m]] = [donne, vingt]; pts[l[2]] = [b, dix];
          const calc = function (c, i) { return '$(' + c + '_' + noms[0] + '+' + c + '_' + noms[1] + ')/2 = (' + n(dix(a[i])) + '+' + C.par(dix(b[i])) + ')/2 = ' + n(vingt(milieu[i])) + '$'; };
          return { texte: ['On a ' + l.map(function (x) { return T([x, pts[x][0]], pts[x][1]); }).join(', ').replace(/, ([^,]*\([^)]*\))$/, ' et $1') + '. Donc : {c}'],
            items: [C.choix('c', q.vrai ? 'oui' : 'non', [['oui', 'Le point ' + l[m] + ' est le milieu du segment [' + noms + '].'], ['non', 'Le point ' + l[m] + ' n’est pas le milieu du segment [' + noms + '].']], { colonnes: 1 })],
            exp: ['Le milieu du segment [' + noms + '] a pour coordonnées [[(' + n(vingt(milieu[0])) + ' ; ' + n(vingt(milieu[1])) + ')]] car :', calc('x', 0) + ' et ' + calc('y', 1) + '.', q.vrai ? 'Ce sont les coordonnées de ' + l[m] + ' : ' + l[m] + ' est bien ce milieu.' : 'Ce ne sont pas les coordonnées de ' + l[m] + ' : ' + l[m] + ' n’est pas ce milieu.'] };
        }
        const centre = function (nom, a, b, noms) { // calcul du milieu de la diagonale (ou du diamètre) noms
          const c = function (i) { return '$(' + 'xy'[i] + '_' + noms[0] + '+' + 'xy'[i] + '_' + noms[1] + ')/2 = (' + n(a[i]) + '+' + C.par(b[i]) + ')/2 = ' + n(C.demi(a[i] + b[i])) + '$'; };
          return [c(0) + ' et ' + c(1) + '.', 'Le centre a pour coordonnées [[(' + n(C.demi(a[0] + b[0])) + ' ; ' + n(C.demi(a[1] + b[1])) + ')]].'];
        };
        const item = function (a, b) { return [C.nombres({ x: C.demi(a[0] + b[0]), y: C.demi(a[1] + b[1]) }, { virgule: true, max: 6 })]; };
        if (k === 3) {
          const a = q.a, b = q.b, O = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], fig = C.schema({ A: a, B: b, O: O }, { traits: ['AB'] }, [O[0], O[1], Math.hypot(a[0] - b[0], a[1] - b[1]) / 2]);
          return { texte: ['Un cercle de centre O a pour diamètre [AB] avec ' + C.pt('A', a[0], a[1]) + ' et ' + C.pt('B', b[0], b[1]) + '.', 'Le centre du cercle a pour coordonnées [[({x} ; {y})]].'], items: item(a, b), fig: fig, apres: fig, exp: ['Le centre de ce cercle est le milieu du diamètre [AB].'].concat(centre('O', a, b, 'AB')) };
        }
        const P = q.P, F = {}, nom = l.join(''), i = k === 4 ? 1 : 0, a = P[i], b = P[i + 2], dia = l[i] + l[i + 2], quoi = k === 4 ? 'parallélogramme' : 'carré';
        P.forEach(function (p, j) { F[l[j]] = p; });
        const cotes = l.map(function (x, j) { return x + l[(j + 1) % 4]; });
        return { texte: ['Le ' + quoi + ' ' + nom + ' est tel que ' + l.map(function (x, j) { return C.pt(x, P[j][0], P[j][1]); }).join(', ') + '.', 'Le centre du ' + quoi + ' a pour coordonnées [[({x} ; {y})]].'], items: item(a, b), fig: C.schema(F, { traits: cotes }), apres: C.schema(F, { traits: cotes.concat(l[0] + l[2], l[1] + l[3]) }),
          exp: [(k === 5 ? 'Le carré est un parallélogramme particulier : son centre' : 'Le centre du parallélogramme') + ' est le milieu de ses diagonales. Avec la diagonale [' + dia + '] :'].concat(centre('', a, b, dia)) };
      },
      aide: function (zone) {
        C.aideMilieu(zone);
        C.dire(zone, 'Le centre d’un cercle est le milieu de chacun de ses diamètres. Le centre d’un parallélogramme est le milieu de chacune de ses diagonales.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
