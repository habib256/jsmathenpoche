/*
 * 2G4s1ex1.js — « Distance entre deux points sur un axe »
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
      id: '2G4s1ex1',
      titre: 'Distance entre deux points sur un axe',
      questions: 5,
      essais: 1,
      toujoursExpliquer: function (q) { return q.numero === 1; }, // l'original rappelle la règle, juste ou non, à la première question seulement
      remarques: { vide: 'Il faut donner une réponse !' },
      messages: { faux: 'Non !' },
      preparer: function (alea) { const n = []; for (let i = 1; i < 37; i++) n.push(i); return { a: alea.parmi(5, n), b: alea.parmi(5, n) }; },
      tirer: function (numero, alea, partie) {
        if (numero === 1) return { numero: 1, l: ['A', 'B'], ordre: alea.melange(['somme', 'xy', 'yx']) };
        const k = numero - 1, a = partie.serie.a[k];
        let b = partie.serie.b[k];
        if (a === b) b += alea.entier(3, 10);
        return { numero: numero, l: C.lettres(alea, 2), a: numero === 3 || numero === 5 ? -a : a, b: numero > 3 ? -b : b };
      },
      page: function (q) {
        const REGLE = 'On fait la différence entre l’abscisse la plus grande et l’abscisse la plus petite.';
        if (q.numero === 1) {
          const T = { somme: '$x+y$', xy: '$x−y$', yx: '$y−x$' };
          return { texte: ['Le point A a pour abscisse $x$ et B a pour abscisse $y$, avec $x > y$.', 'La longueur AB est : {reponse}'], items: [C.choix('reponse', 'xy', q.ordre.map(function (c) { return [c, T[c]]; }), { colonnes: 3 })],
            fig: C.axe(['B', 'y'], ['A', 'x']), apres: C.axe(['B', 'y'], ['A', 'x']), exp: [REGLE + ' Ici $x > y$ : $AB = x−y$.'] };
        }
        const nom = q.l.join(''), grand = Math.max(q.a, q.b), petit = Math.min(q.a, q.b), i = q.a > q.b ? 1 : 0;
        return { texte: ['Le point ' + q.l[0] + ' a pour abscisse ' + C.n(q.a) + ' et le point ' + q.l[1] + ' a pour abscisse ' + C.n(q.b) + '.', nom + ' = {d}'], items: [C.nombres({ d: grand - petit })],
          apres: C.axe([q.l[i], C.n(petit)], [q.l[1 - i], C.n(grand)]), exp: [REGLE, '$' + nom + ' = ' + C.n(grand) + '−' + C.par(petit) + (petit < 0 ? ' = ' + C.n(grand) + '+' + C.n(-petit) : '') + ' = ' + (grand - petit) + '$.'] };
      },
      aide: function (zone) {
        C.axe(['E', '−12'], ['F', '−9'])(zone);
        C.dire(zone, 'Pour calculer la distance entre deux points d’un axe, on effectue la différence entre l’abscisse la plus grande et l’abscisse la plus petite.', 'E a pour abscisse −12 et F a pour abscisse −9 : la plus grande est −9.', '$EF = −9−(−12) = −9+12 = 3$.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
