/*
 * 2G4s2ex8.js — « Coordonnées de symétrique ou de translaté »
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
      id: '2G4s2ex8',
      titre: 'Coordonnées de symétrique ou de translaté',
      questions: 10,
      essais: 2,
      toujoursExpliquer: function (q) { return [3, 4, 5, 8, 9, 10].indexOf(q.numero) >= 0; }, // l'original montre l'identification aussi après une réponse juste
      preparer: function (alea) {
        const suite = function (a, b, sauf) { const l = []; for (let i = a; i <= b; i++) if (i !== sauf) l.push(i); return l; }, s = {};
        do { s.xa = alea.parmi(6, suite(-6, 5, 0)); s.ya = alea.parmi(6, suite(-5, 6)); s.xb = alea.parmi(6, suite(3, 14)); s.yb = alea.parmi(6, suite(2, 13)); } while (s.xa.some(function (x, i) { return x === s.xb[i] && s.ya[i] === s.yb[i]; }));
        s.xd = alea.parmi(3, suite(3, 14)); s.yd = alea.parmi(3, suite(6, 17));
        return s;
      },
      tirer: function (numero, alea, partie) {
        const s = partie.serie, i = [0, 0, 0, 1, 2, 0, 3, 3, 4, 5][numero - 1], trans = numero > 5, q = { numero: numero, trans: trans };
        if (numero === 1 || numero === 6) { q.cas = alea.entier(0, 2); return q; }
        q.a = [s.xa[i], s.ya[i]]; q.b = [s.xb[i], s.yb[i]];
        q.d = trans ? [s.xd[i - 3], s.yd[i - 3]] : q.b; // C est l'image de d dans la translation de vecteur AB
        return q;
      },
      page: function (q) {
        const k = q.numero, t = q.trans, o = t ? 'D' : 'B', egal = t ? 'vec(DC) = vec(AB)' : 'vec(AB) = vec(BC)', si = t ? 'Si le point C est l’image de D par la translation qui transforme A en B, on a l’égalité vectorielle' : 'Si le point C est le symétrique de A par rapport à B, on a l’égalité vectorielle';
        const phrase = t ? 'La translation qui transforme A en B transforme aussi D en C : $vec(DC) = vec(AB)$.' : 'C est le symétrique de A par rapport à B, donc B est le milieu de [AC] : $vec(AB) = vec(BC)$.';
        if (!q.a) {
          const l = (t ? [['DC=BA', 'DC=AB', 'DB=CA'], ['DC=AB', 'DC=BA', 'DB=AC'], ['DC=AC', 'DC=BA', 'DC=AB']] : [['BA=BC', 'AB=BC', 'CB=AC'], ['AB=BC', 'BA=BC', 'AB=AC'], ['AC=BC', 'AB=AC', 'AB=BC']])[q.cas], P = t ? { A: [0, 0], B: [5, 2], D: [2, -3], C: [7, -1] } : { A: [0, 0], B: [5, 1.5], C: [10, 3] };
          return { texte: [si + ' :', '{reponse}'], items: [C.choix('reponse', t ? 'DC=AB' : 'AB=BC', l.map(function (e) { return [e, '$vec(' + e.replace('=', ') = vec(') + ')$']; }), { colonnes: 3 })], apres: C.schema(P, { fleches: t ? ['AB', 'DC'] : ['AB', 'BC'] }), exp: [phrase] };
        }
        const a = q.a, b = q.b, d = q.d, v = [b[0] - a[0], b[1] - a[1]], c = [d[0] + v[0], d[1] + v[1]], n = C.n, P = { A: a, B: b, C: c };
        if (t) P.D = d;
        const f = [['vecteur', a[0], a[1], b[0], b[1], ''], ['vecteur', d[0], d[1], c[0], c[1], '']], donnees = 'On a ' + C.pt('A', a[0], a[1]) + (t ? ', ' + C.pt('B', b[0], b[1]) + ' et ' + C.pt('D', d[0], d[1]) : ' et ' + C.pt('B', b[0], b[1])) + '.', nom = o + 'C', AB = '[[$vec(AB)$(' + n(v[0]) + ' ; ' + n(v[1]) + ')]]', OC = '[[$vec(' + nom + ')$($x−' + d[0] + '$ ; $y−' + d[1] + '$)]]';
        const items = [C.nombres({ x: c[0], y: c[1] })], apres = C.autour(P, f), identifier = ['$x−' + d[0] + ' = ' + n(v[0]) + '$ et $y−' + d[1] + ' = ' + n(v[1]) + '$, donc $x = ' + n(v[0]) + '+' + d[0] + ' = ' + n(c[0]) + '$ et $y = ' + n(v[1]) + '+' + d[1] + ' = ' + n(c[1]) + '$.'];
        if (k === 2 || k === 7) return { texte: [si + ' $' + egal + '$.', donnees + ' On note [[C($x$ ; $y$)]]. Complète :', '[[$vec(AB)$({a} ; {b})]] et [[$vec(' + nom + ')$({r} − {s} ; {t} − {u})]].'], items: [C.nombres({ a: v[0], b: v[1], r: 'x', s: d[0], t: 'y', u: d[1] })], apres: apres,
          exp: C.calculVecteur('AB', a, b).concat('$x_C−x_' + o + ' = x−' + d[0] + '$ et $y_C−y_' + o + ' = y−' + d[1] + '$, donc ' + OC + '.') };
        if (k === 3 || k === 8) return { texte: [si + ' $' + egal + '$.', donnees + ' On note [[C($x$ ; $y$)]].', 'On a ' + AB + ' et ' + OC + '. Ces deux vecteurs sont égaux, donc leurs coordonnées sont égales. On obtient par identification :', '[[C({x} ; {y})]]'], items: items, apres: apres, exp: ['Par identification :'].concat(identifier) };
        return { texte: [t ? 'Trouve les coordonnées du point C, image de D par la translation qui transforme A en B.' : 'Trouve les coordonnées du point C, symétrique de A par rapport à B.', donnees, '[[C({x} ; {y})]]'], items: items, apres: apres, exp: [phrase, 'En notant [[C($x$ ; $y$)]] : ' + AB + ' et ' + OC + '. Par identification :'].concat(identifier) };
      },
      aide: function (zone) {
        C.schema({ E: [0, 0], F: [5, 1.5], G: [10, 3] }, { fleches: ['EF', 'FG'] })(zone);
        C.dire(zone, 'G est le symétrique de E par rapport à F : F est le milieu de [EG], donc $vec(EF) = vec(FG)$. Ces deux vecteurs ont les mêmes coordonnées.', 'Exemple avec ' + C.pt('E', -2, -3) + ' et ' + C.pt('F', 1, -1) + ', en notant [[G($x$ ; $y$)]] :', '[[$vec(EF)$(3 ; 2)]] et [[$vec(FG)$($x−1$ ; $y+1$)]], donc $x−1 = 3$ et $y+1 = 2$.', 'On trouve $x = 4$ et $y = 1$ : G(4 ; 1).',
          'De même, si L est l’image de K par la translation qui transforme E en F, alors $vec(KL) = vec(EF)$ : les coordonnées de L se trouvent avec le même calcul.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
