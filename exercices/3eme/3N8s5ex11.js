/*
 * 3N8s5ex11.js — « Équations et fonctions affines »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N8s5ex11',
    titre: 'Équations et fonctions affines',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['faux', 'signe', 'arrondi', 'image']); },
    // Questions 1 à 5 : nombre dont on connaît l'image ; questions 6 à 10 : intersection de deux droites
    tirer: function (numero, alea) {
      const s = S(), e = function (n) { return alea.entier(1, n); }, g = function (n) { return alea.signe() * e(n); };
      if (numero < 6) return A().antecedent(A().tirerAntecedent(numero, alea, true), 'Calcule le nombre qui a pour image K par $f$.');
      const t = A().jusqua(function () {
        const a = numero === 6 || numero === 9 ? e(6) : g(6), c = numero === 6 ? e(6) : g(6), b = g(9);
        return { a: a, b: b, c: c, d: numero < 8 ? b + (a - c) * g(6) : numero === 8 ? g(6) : numero === 9 ? e(9) : g(9) };
      }, function (u) {
        const k = u.a - u.c, m = u.d - u.b;
        return k && (numero < 8 || (numero === 8 ? m % k && 10 * m % k === 0 : /\//.test(s.ecrit(m, k))));
      });
      const f = s.l([[t.a, 'x'], [t.b, '']]), h = s.l([[t.c, 'x'], [t.d, '']]);
      return { nombres: true, avec: [',', '/'], champs: [{ n: 'r', g: 'q', v: [t.d - t.b, t.a - t.c], e: 'Abscisse x', f: 'faux', max: 7 }],
        bas: ['Soit $f$ et $g$ les fonctions affines définies par $f(x) = ' + f + '$ et $g(x) = ' + h + '$.', 'Calcule l’abscisse $x$ du point d’intersection des droites représentatives de $f$ et de $g$.', '$x =$ {r}', 'Donne un nombre entier, un nombre décimal ou une fraction simplifiée.'],
        corr: ['On cherche le nombre $x$ tel que $f(x) = g(x)$ :', A().resoudre(t.a, t.b, t.c, t.d)] };
    },
    aide: function (zone) {
      A().aide(zone, ['Exemple 1 : chercher le nombre qui a pour image 12 par la fonction $h$ définie par $h(x) = −4x+20$, c’est résoudre l’équation $h(x) = 12$ :', A().resoudre(-4, 20, 0, 12),
        'Exemple 2 : au point d’intersection des droites représentatives de deux fonctions, le même nombre $x$ a la même image par les deux fonctions. Pour $h(x) = 4x+15$ et $k(x) = 7x−6$, on résout $h(x) = k(x)$ :', A().resoudre(4, 15, 7, -6), 'Si le quotient n’est pas un nombre décimal, on donne une fraction simplifiée.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
