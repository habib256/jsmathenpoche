/*
 * 2G4s2ex7.js — « Égalité, parallélogramme »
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
      id: '2G4s2ex7',
      titre: 'Égalité, parallélogramme',
      questions: 10,
      essais: 2,
      preparer: function (alea) { return { depart: alea.entier(0, 7), x: alea.parmi(10, [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), y: alea.parmi(10, [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6]) }; },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, C.quatre(numero, alea, partie.serie.depart, partie.serie.x, partie.serie.y, true)); },
      page: function (q) {
        const P = { A: q.a, B: q.b, C: q.c, D: q.d }, a = q.a, b = q.b, c = q.c, d = q.d, para = q.numero > 5;
        const phrases = para ? [['oui', 'ABDC est un parallélogramme car ces deux vecteurs sont égaux.'], ['non', 'ABDC n’est pas un parallélogramme car ces deux vecteurs ne sont pas égaux.']] : [['oui', 'Les deux vecteurs sont égaux car ils ont les mêmes coordonnées.'], ['non', 'Les deux vecteurs ne sont pas égaux car ils n’ont pas les mêmes coordonnées.']];
        const bout = function (p, r) { return ['segment', p[0], p[1], r[0], r[1]]; }, f = [['vecteur', a[0], a[1], b[0], b[1], ''], ['vecteur', c[0], c[1], d[0], d[1], '']];
        return { texte: ['On a ' + C.pt('A', a[0], a[1]) + ', ' + C.pt('B', b[0], b[1]) + ', ' + C.pt('C', c[0], c[1]) + ' et ' + C.pt('D', d[0], d[1]) + '. Après calculs, on obtient :', '[[$vec(AB)$({x} ; {y})]] et [[$vec(CD)$({z} ; {t})]], donc : {c}'],
          items: [C.nombres({ x: b[0] - a[0], y: b[1] - a[1], z: d[0] - c[0], t: d[1] - c[1] }), C.choix('c', q.egaux ? 'oui' : 'non', phrases, { colonnes: 1 })],
          apres: C.autour(P, f.concat(para ? [bout(a, c), bout(b, d)] : [])), exp: C.calculVecteur('AB', a, b).concat(C.calculVecteur('CD', c, d), phrases[q.egaux ? 0 : 1][1]) };
      },
      aide: function (zone) {
        C.aideVecteur(zone);
        C.dire(zone, 'Deux vecteurs sont égaux quand ils ont la même abscisse et la même ordonnée. Le quadrilatère EFHG est un parallélogramme quand $vec(EF) = vec(GH)$ : attention à l’ordre des lettres.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
