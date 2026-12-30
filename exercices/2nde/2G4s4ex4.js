/*
 * 2G4s4ex4.js — « Calcul »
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
      id: '2G4s4ex4',
      titre: 'Calcul',
      questions: 10,
      essais: 2,
      toujoursExpliquer: true, // l'original montre aussi le calcul après une réponse juste
      outils: ['calculatrice-scientifique'],
      remarques: { vide: 'Il faut donner une réponse !' },
      messages: D.MESSAGES,
      preparer: function (alea) {
        const t = function () { return alea.entier(-7, 7); }, xa = D.serie(alea, 10, t, function (v) { return v === 0; }), ya = D.serie(alea, 10, t);
        return { xa: xa, ya: ya, xb: D.serie(alea, 10, t, function (v, i) { return v === xa[i]; }), yb: D.serie(alea, 10, t, function (v, i) { return v === ya[i] || v === 0; }), l: C.lettres(alea, 20) };
      },
      tirer: function (numero, alea, partie) {
        const s = partie.serie, i = numero - 1;
        let a = [s.xa[i], s.ya[i]], b = [s.xb[i], s.yb[i]];
        if (numero < 5) { a = a.map(Math.abs); b = b.map(Math.abs); if (a[0] === b[0]) b[0]++; }
        if (numero === 5) a = [0, 0];
        if (numero === 8) b = [0, 0];
        const l = s.l.slice(2 * i, 2 * i + 2);
        if (numero === 5) l[0] = 'O'; // l'origine du repère garde son nom
        if (numero === 8) l[1] = 'O';
        return { l: l, a: a, b: b };
      },
      page: function (q) {
        const P = D.nommer(q.l, [q.a, q.b]), s = q.l.join(''), n = D.d2(q.a, q.b), e = D.egal(n), calcul = '√(' + n + ')';
        const dessin = D.dans(C.repere([-9, 9], [-8, 8]), D.segments([s], P).concat(D.croix(P, q.l.filter(function (x) { return x !== 'O'; }))));
        return { texte: ['Le repère est orthonormé. Avec ' + D.points(P) + ', calcule :', '[[$' + s + ' ' + e[0] + ' {m}$]]' + e[1]], items: [D.arrondi('m', calcul)], special: D.precis('m', calcul), fig: dessin, apres: dessin,
          exp: [D.calcul(s, P)].concat(D.racine(n) ? [] : ['La calculatrice donne [[$' + s + ' ≈ ' + C.n(MEP.arrondiReel(calcul, 1)) + '$]] au dixième.']) };
      },
      aide: function (zone) { D.aideDistance(zone, ['Si la racine carrée n’est pas un nombre entier, on l’arrondit avec la calculatrice : $√(41) ≈ 6,403$, soit 6,4 au dixième.']); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
