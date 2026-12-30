/*
 * 2G4s4ex5.js — « Autour du segment »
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
    const C = MEP.coordonnees2G4, D = MEP.distances2G4;
    return D.exercice({
      id: '2G4s4ex5',
      titre: 'Autour du segment',
      questions: 10,
      essais: 2,
      toujoursExpliquer: true, // les trois longueurs justifient la propriété choisie
      outils: ['calculatrice-scientifique'],
      messages: { precis: 'C’est vrai, mais une autre proposition est plus précise !' },
      preparer: function (alea) {
        const t = function () { return alea.entier(-11, 11); }, xa = D.serie(alea, 5, t, function (v) { return v === 0; }), ya = D.serie(alea, 5, t);
        const xb = D.serie(alea, 5, t, function (v, i) { return v === xa[i]; }), yb = D.serie(alea, 5, t, function (v, i) { return v === ya[i]; });
        const suite = [0, 0, 1, 1, 2, 2, 1, 1, 0, 0, 2, 2, 0, 0, 1, 1, 2, 2, 0, 0], depart = alea.entier(0, 9), lettres = C.lettres(alea, 15);
        return xa.map(function (x, i) {
          const genre = ['milieu', 'alignes', 'mediatrice'][suite[depart + 2 * i + 1]], a = [x, ya[i]], m = [xb[i], yb[i]], u = D.moins(m, a), k = genre === 'alignes' ? alea.entier(3, 4) : alea.entier(2, 4);
          const c = genre === 'alignes' ? D.plus(a, [k * u[0], k * u[1]]) : D.plus(m, u);
          return { genre: genre, l: lettres.slice(3 * i, 3 * i + 3), P: [a, genre === 'mediatrice' ? D.plus(m, [-k * u[1], k * u[0]]) : m, c] };
        });
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie[Math.floor((numero - 1) / 2)]); },
      page: function (q) {
        const P = D.nommer(q.l, q.P), A = q.l[0], B = q.l[1], K = q.l[2], noms = [A + B, A + K, B + K], d = [D.d2(q.P[0], q.P[1]), D.d2(q.P[0], q.P[2]), D.d2(q.P[1], q.P[2])], L = D.longueurs(noms.map(function (s, i) { return [s, d[i]]; }));
        const avec = 'Le repère est orthonormé. Avec ' + D.points(P);
        if (q.numero % 2) return { texte: [avec + ', calcule :'].concat(L.lignes), items: [L.item], exp: D.calculs(noms, P) };
        const g = Math.max(1, Math.round(Math.sqrt(d[1] / d[0]))), v = function (n) { return '√(' + n + ')'; };
        const milieu = 'Le point ' + B + ' est le milieu du segment [' + A + K + '].', alignes = 'Les points ' + A + ', ' + B + ' et ' + K + ' sont alignés.', mediatrice = 'Le point ' + B + ' est sur la médiatrice du segment [' + A + K + '].';
        const egales = '$' + A + B + ' = ' + B + K + '$', C0 = C.choix('reponse', q.genre, [['milieu', milieu], ['alignes', alignes], ['mediatrice', mediatrice]], { colonnes: 1 }), juger = C0.juger;
        if (q.genre === 'milieu') C0.juger = function (l) { return juger(l) === 'juste' ? 'juste' : 'precis'; };
        return { texte: [avec + ', on a obtenu ' + L.bilan + '.', 'Sélectionne la proposition la plus précise que l’on peut en déduire :'], items: [C0],
          exp: q.genre === 'milieu' ? [egales + ' et $' + v(d[1]) + ' = 2' + v(d[0]) + '$, donc $' + A + B + '+' + B + K + ' = ' + A + K + '$ : le point ' + B + ' est sur le segment [' + A + K + '], à égale distance de ses extrémités. C’est son milieu.']
            : q.genre === 'alignes' ? ['$' + v(d[1]) + ' = ' + g + v(d[0]) + '$ et $' + v(d[2]) + ' = ' + (g === 3 ? '2' : '3') + v(d[0]) + '$, donc $' + A + B + '+' + B + K + ' = ' + A + K + '$ : les points sont alignés. Mais $' + A + B + ' ≠ ' + B + K + '$ : ' + B + ' n’est ni le milieu de [' + A + K + '], ni sur sa médiatrice.']
              : [egales + ' : le point ' + B + ' est à égale distance de ' + A + ' et de ' + K + ', donc il est sur la médiatrice de [' + A + K + ']. Mais $' + A + B + '+' + B + K + ' > ' + A + K + '$ : les points ne sont pas alignés.'] };
      },
      aide: function (zone) {
        D.aideDistance(zone);
        C.dire(zone, 'Pour conclure sur trois points R, S et T :');
        D.puces(zone, ['si $RS = ST$, alors S est sur la médiatrice du segment [RT] ;', 'si $RS+ST = RT$, alors S est sur le segment [RT] : les trois points sont alignés ;', 'si les deux sont vrais, alors S est le milieu du segment [RT].']);
        C.dire(zone, 'Pour comparer des racines carrées, sers-toi de la calculatrice.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
