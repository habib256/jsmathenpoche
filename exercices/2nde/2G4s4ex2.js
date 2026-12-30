/*
 * 2G4s4ex2.js — « Calcul (assisté) »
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
      id: '2G4s4ex2',
      titre: 'Calcul (assisté)',
      questions: 5,
      essais: 2,
      outils: ['calculatrice-scientifique'],
      messages: D.MESSAGES,
      preparer: function (alea) {
        const t = function (a, b, c, d) { return function (i) { return i < 2 ? alea.entier(a, b) : alea.entier(c, d); }; };
        const xa = D.serie(alea, 5, t(1, 7, -6, 5), function (v) { return v === 0; }), ya = D.serie(alea, 5, t(1, 6, -5, 6));
        return { xa: xa, ya: ya, xb: D.serie(alea, 5, t(1, 7, -6, 6), function (v, i) { return v === xa[i]; }), yb: D.serie(alea, 5, t(1, 6, -5, 6), function (v, i) { return v === ya[i] || v === 0; }), l: C.lettres(alea, 10) };
      },
      tirer: function (numero, alea, partie) { const s = partie.serie, i = numero - 1; return { l: s.l.slice(2 * i, 2 * i + 2), a: [s.xa[i], s.ya[i]], b: [s.xb[i], s.yb[i]] }; },
      page: function (q) {
        const P = D.nommer(q.l, [q.a, q.b]), s = q.l.join(''), n = D.d2(q.a, q.b), u = D.moins(q.b, q.a).map(Math.abs), e = D.egal(n), calcul = '√(' + n + ')', A = q.l[0], B = q.l[1];
        const x = [C.n(q.b[0]), C.n(q.a[0])], y = [C.n(q.b[1]), C.n(q.a[1])], signes = function (v) { return [C.n(v), C.n(-v)]; };
        const dessin = D.dans(C.repere([-8, 8], [-7, 7]), D.segments([s], P).concat(D.croix(P)));
        return {
          consigne: function (champ) {
            return C.ps(['Le repère est orthonormé. On a ' + D.points(P) + '. Complète :']).concat(D.indices(s + '² = ({xa}−{xb})²+({yc}−{yd})²', champ),
              C.ps(['$' + s + '² = ({e}−{f})²+({g}−{h})²$', '[[$' + s + '² = {i}²+{j}² = {k}$]]', '[[$' + s + ' = √({l})$]] [[$' + e[0] + ' {m}$]]' + e[1]], champ));
          },
          items: [D.groupes([D.paire(['a', 'b'], B, A), D.paire(['c', 'd'], B, A)], { touches: q.l.slice().sort(), majuscules: true, max: 1, etiquette: 'Point' }),
            D.groupes([{ champs: ['e', 'f', 'g', 'h'], ok: D.croise([x, x.slice().reverse()], [y, y.slice().reverse()]).map(function (c) { return c[0].concat(c[1]); }) },
              { champs: ['i', 'j'], ok: D.croise(signes(u[0]), signes(u[1])) }, D.nombre('k', n), D.nombre('l', n)], { parentheses: ['f', 'h', 'i', 'j'] }), D.arrondi('m', calcul)],
          special: D.precis('m', calcul), fig: dessin, apres: dessin,
          exp: [D.calcul(s, P)].concat(D.racine(n) ? [] : ['La calculatrice donne [[$' + s + ' ≈ ' + C.n(MEP.arrondiReel(calcul, 1)) + '$]] au dixième.'])
        };
      },
      aide: function (zone) { D.aideDistance(zone, ['Un nombre négatif que l’on soustrait se met entre parenthèses.', 'Si la racine carrée n’est pas un nombre entier, on l’arrondit avec la calculatrice : $√(41) ≈ 6,403$, soit 6,4 au dixième.']); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
