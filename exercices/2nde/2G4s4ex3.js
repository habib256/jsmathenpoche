/*
 * 2G4s4ex3.js — « Calcul à partir du vecteur »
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
      id: '2G4s4ex3',
      titre: 'Calcul à partir du vecteur',
      questions: 10,
      essais: 2,
      outils: ['calculatrice-scientifique'],
      messages: D.MESSAGES,
      preparer: function (alea) {
        const t = function () { return alea.entier(-7, 7); };
        for (;;) {
          const xa = D.serie(alea, 10, t, function (v) { return v === 0; }), ya = D.serie(alea, 10, t);
          const xb = D.serie(alea, 10, t, function (v, i) { return v === xa[i]; }), yb = D.serie(alea, 10, t, function (v, i) { return v === ya[i] || v === 0; });
          [xa, ya, xb, yb].forEach(function (l) { l[0] = Math.abs(l[0]); });
          if (xa[0] !== xb[0] && ya[0] !== yb[0]) return { xa: xa, ya: ya, xb: xb, yb: yb, l: C.lettres(alea, 10) };
        }
      },
      tirer: function (numero, alea, partie) { const s = partie.serie, i = numero - 1; return { numero: numero, l: numero < 6 ? s.l.slice(2 * i, 2 * i + 2) : [], a: [s.xa[i], s.ya[i]], b: [s.xb[i], s.yb[i]] }; },
      page: function (q) {
        const u = D.moins(q.b, q.a), n = D.d2(q.a, q.b), e = D.egal(n), calcul = '√(' + n + ')', points = q.numero < 6, s = points ? q.l.join('') : 'u', gauche = points ? s + ' = ' : '';
        const P = D.nommer(q.l, [q.a, q.b]), signes = function (v) { return [C.n(v), C.n(-v)]; }, co = '[[$vec(' + s + ')$(' + C.n(u[0]) + ' ; ' + C.n(u[1]) + ')]]';
        const dessin = D.dans(C.repere([-8, 8], [-8, 8]), [['vecteur', q.a[0], q.a[1], q.b[0], q.b[1], points ? '' : 'u']].concat(points ? D.croix(P) : []));
        return {
          texte: ['Le repère est orthonormé. On a ' + co + '. ' + (points ? 'On a alors :' : 'La longueur de ce vecteur est :'), '[[$' + gauche + '√({a}²+{b}²)$]]', '[[$' + gauche + '√({c})$]] [[$' + e[0] + ' {m}$]]' + e[1]],
          items: [D.groupes([{ champs: ['a', 'b'], ok: D.croise(signes(u[0]), signes(u[1])) }, D.nombre('c', n)], { parentheses: ['a', 'b'] }), D.arrondi('m', calcul)],
          special: D.precis('m', calcul), fig: dessin, apres: dessin,
          exp: ['La longueur de ' + co + ' est $√(' + C.par(u[0]) + '²+' + C.par(u[1]) + '²) = √(' + u[0] * u[0] + '+' + u[1] * u[1] + ') = ' + '√(' + n + ')' + (D.racine(n) ? ' = ' + D.racine(n) : '') + '$.'].concat(D.racine(n) ? [] : ['La calculatrice donne $√(' + n + ') ≈ ' + C.n(MEP.arrondiReel(calcul, 1)) + '$ au dixième.'])
        };
      },
      aide: function (zone) {
        const d = MEP.html('div', { style: 'max-width:400px;margin:0 auto' });
        zone.append(d);
        MEP.dessinerRepere(d, C.repere([-3, 5], [-2, 4], { objets: [['segment', -2, 3, 3, 3, '', { style: 'tirets' }], ['segment', 3, 3, 3, -1, '', { style: 'tirets' }], ['vecteur', -2, 3, 3, -1, 'v']] }));
        C.dire(zone, 'Dans un repère orthonormé, la longueur d’un vecteur de coordonnées [[($x$ ; $y$)]] est $√(x²+y²)$, d’après le théorème de Pythagore.', 'Exemple : [[$vec(v)$(5 ; −4)]] a pour longueur $√(5²+(−4)²) = √(25+16) = √(41) ≈ 6,4$.', 'On arrondit à la fin, avec la calculatrice : $√(41) ≈ 6,403$, soit 6,4 au dixième.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
