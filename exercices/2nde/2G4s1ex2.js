/*
 * 2G4s1ex2.js — « Abscisse du milieu sur un axe »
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
    return V.essaisSelon(C.exercice({
      id: '2G4s1ex2',
      titre: 'Abscisse du milieu sur un axe',
      questions: 10,
      essais: 2,
      remarques: { incomplet: 'Il faut tout compléter !' },
      preparer: function (alea) { const n = []; for (let i = 1; i < 17; i++) n.push(i); return { a: alea.parmi(10, n), b: alea.parmi(10, n) }; },
      tirer: function (numero, alea, partie) {
        if (numero === 1) { const a = 5 + 2 * alea.entier(0, 2); return { numero: 1, a: a, b: a + 4 + 2 * alea.entier(0, 2) }; }
        if (numero === 2) return { numero: 2 };
        const k = numero - 1, a = partie.serie.a[k], sa = [4, 6, 8, 10].indexOf(numero) >= 0 ? -1 : 1, sb = [5, 6, 7, 8].indexOf(numero) >= 0 ? -1 : 1;
        let b = partie.serie.b[k];
        if (sa === sb && a === b) b = b < 16 ? b + 1 : 1;
        return { numero: numero, a: sa * a, b: sb * b };
      },
      page: function (q) {
        const lettres = q.numero === 2, a = lettres ? 'a' : C.n(q.a), b = lettres ? 'b' : C.n(q.b), A = lettres ? 'a' : C.par(q.a), B = lettres ? 'b' : C.par(q.b);
        const texte = 'Le point A a pour abscisse ' + (lettres ? '$a$' : a) + ' et le point B a pour abscisse ' + (lettres ? '$b$' : b) + '. Le point M est le milieu du segment [AB].';
        const m = lettres ? '' : C.n(C.demi(q.a + q.b)), i = !lettres && q.a > q.b, avant = C.axe([i ? 'B' : 'A', i ? b : a], [i ? 'A' : 'B', i ? a : b], ['M', '']);
        const apres = C.axe([i ? 'B' : 'A', i ? b : a], [i ? 'A' : 'B', i ? a : b], ['M', m]);
        const calcul = lettres ? 'L’abscisse du milieu est la moyenne des abscisses des extrémités : $(a+b)/2$.' : 'L’abscisse du milieu est la moyenne des abscisses des extrémités : $(' + a + '+' + B + ')/2 = ' + C.n(q.a + q.b) + '/2' + (m === C.n(q.a + q.b) + '/2' ? '' : ' = ' + m) + '$.';
        const formules = { diff: '$(' + b + '−' + A + ')/2$', som: '$(' + a + '+' + B + ')/2$', quo: '$' + b + '÷' + A + '×2$' }, liste = function (o) { return o.map(function (c) { return [c, formules[c]]; }); };
        if (q.numero === 1) return { texte: [texte, 'Le point M a pour abscisse {m}', 'Sélectionne aussi le calcul donnant la réponse :', '{c}'], items: [C.nombres({ m: C.demi(q.a + q.b) }), C.choix('c', 'som', liste(['diff', 'som', 'quo']), { colonnes: 3 })], fig: avant, apres: apres, exp: [calcul] };
        if (lettres) return { texte: [texte, 'Sélectionne la formule permettant de trouver l’abscisse du point M :', '{reponse}'], items: [C.choix('reponse', 'som', liste(['som', 'diff', 'quo']), { colonnes: 3 })], fig: avant, apres: avant, exp: [calcul] };
        if (q.numero < 7) return { texte: [texte, 'Le point M a pour abscisse $({a}+{b})/2 = {m}$'], items: [C.nombres({ a: q.a, b: q.b, m: C.demi(q.a + q.b) }, { virgule: true, echangeables: [['a', 'b']], parentheses: ['a', 'b'], max: 5 })], apres: apres, exp: [calcul] };
        return { texte: [texte, 'Le point M a pour abscisse {m}'], items: [C.nombres({ m: C.demi(q.a + q.b) }, { virgule: true, max: 5 })], apres: apres, exp: [calcul] };
      },
      aide: function (zone) {
        C.axe(['E', '−3'], ['F', '20'], ['K', '8,5'])(zone);
        C.dire(zone, 'L’abscisse du milieu d’un segment est la moyenne des abscisses de ses extrémités : on les ajoute, puis on divise la somme par 2.', 'E a pour abscisse −3 et F a pour abscisse 20. Leur milieu K a pour abscisse $(−3+20)/2 = 17/2 = 8,5$.');
      }
    }), function (q) { return q.numero === 2 ? 1 : 2; }); // question 2 : un seul essai, comme dans l'original
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
