/*
 * 2G4s2ex2.js — « Lire les coordonnées »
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
      id: '2G4s2ex2',
      titre: 'Lire les coordonnées',
      questions: 10,
      essais: 2,
      tirer: function (numero, alea) { // position de l'origine et déplacement, en carreaux
        const e = function (a, b) { return alea.entier(a, b); }, k = (numero - 1) % 5;
        const q = [
          function () { return { a: [e(-10, 3), e(-7, 4)], v: [e(5, 6), e(4, 5)] }; },
          function () { return { a: [e(2, 11), e(-7, 4)], v: [-e(8, 11), e(4, 5)] }; },
          function () { return { a: [e(-13, -4), e(6, 9)], v: [numero === 8 ? 0 : e(3, 6), -e(8, 9)] }; },
          function () { return { a: [e(-10, -8), -e(4, 7)], v: [e(13, 16), numero === 4 ? 0 : e(4, 5)] }; },
          function () { return { a: [e(11, 13), e(7, 10)], v: [-e(6, 9), -e(7, 9)] }; }
        ][k]();
        q.u = numero < 6 ? [1, 1] : [[2, 1], [5, 1], [2, 1], [10, 1], [1, 2]][k]; // valeur d'un carreau : fraction
        return q;
      },
      page: function (q) {
        const u = function (n) { return MEP.quotient(n * q.u[0], q.u[1]); }, b = [q.a[0] + q.v[0], q.a[1] + q.v[1]], v = q.v, un = C.n(u(1));
        const dessin = function (traits) {
          return function (zone) {
            const axe = function (m, nom) { return { min: u(-m), max: u(m), pas: u(1), ecrire: [u(1)], nom: nom }; }, P = function (x, y) { return [u(x), u(y)]; };
            const s = [P(q.a[0], q.a[1]), P(b[0], q.a[1]), P(b[0], b[1])], l = traits ? [[s[0], s[1]], [s[1], s[2]]].filter(function (t, i) { return v[i]; }).map(function (t) { return ['segment', t[0][0], t[0][1], t[1][0], t[1][1], '', { style: 'tirets' }]; }) : [];
            MEP.dessinerRepere(zone, { x: axe(14, 'x'), y: axe(12, 'y'), origine: 'O', norme: true, objets: l.concat([['vecteur', s[0][0], s[0][1], s[2][0], s[2][1], 'u']]) });
          };
        };
        const sens = function (n, p, m) { return n ? Math.abs(n) + ' ' + (Math.abs(n) > 1 ? 'carreaux' : 'carreau') + ' vers ' + (n > 0 ? p : m) : 'aucun déplacement'; };
        return { texte: ['Donne les coordonnées de ce vecteur :', '[[$vec(u)$({x} ; {y})]]'], items: [C.nombres({ x: u(v[0]), y: u(v[1]) }, { virgule: true, max: 5 })], fig: dessin(), apres: dessin(true),
          exp: ['De l’origine du vecteur à son extrémité : ' + sens(v[0], 'la droite', 'la gauche') + (v[0] ? '' : ' horizontalement') + ', puis ' + sens(v[1], 'le haut', 'le bas') + (v[1] ? '' : ' verticalement') + (un === '1' ? '.' : '. Un carreau vaut ' + un + '.'), 'Donc [[$vec(u)$(' + C.n(u(v[0])) + ' ; ' + C.n(u(v[1])) + ')]].'] };
      },
      aide: function (zone) {
        const d = MEP.html('div', { style: 'max-width:440px;margin:0 auto' });
        zone.append(d);
        MEP.dessinerRepere(d, { x: { min: -15, max: 15, pas: 3, ecrire: [3], nom: 'x' }, y: { min: -6, max: 12, pas: 3, ecrire: [3], nom: 'y' }, origine: 'O', norme: true, objets: [['segment', 12, 3, 3, 3, '', { style: 'tirets' }], ['segment', 3, 3, 3, 9, '', { style: 'tirets' }], ['vecteur', 12, 3, 3, 9, 'w']] });
        C.dire(zone, 'Va de l’origine à l’extrémité du vecteur : d’abord horizontalement (positif vers la droite, négatif vers la gauche), puis verticalement (positif vers le haut, négatif vers le bas).', 'Regarde aussi ce que vaut un carreau. Ici, un carreau vaut 3 : 3 carreaux vers la gauche, puis 2 carreaux vers le haut, donc [[$vec(w)$(−9 ; 6)]].');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
