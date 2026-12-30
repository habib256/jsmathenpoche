/*
 * 2G4s3ex5.js — « Milieux des diagonales et parallélogramme »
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
      id: '2G4s3ex5',
      titre: 'Milieux des diagonales et parallélogramme',
      questions: 5,
      essais: 2,
      preparer: function (alea) { return { depart: alea.entier(0, 7), x: alea.parmi(5, [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), y: alea.parmi(5, [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6]) }; },
      tirer: function (numero, alea, partie) { const s = partie.serie, r = C.quatre(numero, alea, s.depart, s.x, s.y, false); return { l: C.lettres(alea, 4), P: [r.a, r.b, r.d, r.c], egaux: r.egaux }; },
      page: function (q) {
        const l = q.l, P = q.P, nom = l.join(''), F = {}, m = function (i) { return [C.demi(P[i][0] + P[i + 2][0]), C.demi(P[i][1] + P[i + 2][1])]; }, I = m(0), J = m(1), bout = function (i, j, o) { return ['segment', P[i][0], P[i][1], P[j][0], P[j][1]].concat(o || []); };
        P.forEach(function (p, i) { F[l[i]] = p; });
        const phrases = [['oui', nom + ' a ses diagonales qui ont le même milieu, donc c’est un parallélogramme.'], ['non', nom + ' a ses diagonales qui n’ont pas le même milieu, donc ce n’est pas un parallélogramme.']];
        const calc = function (i) { const a = P[i], b = P[i + 2], c = function (k) { return '$(' + C.n(a[k]) + '+' + C.par(b[k]) + ')/2 = ' + C.n(C.demi(a[k] + b[k])) + '$'; }; return 'Milieu de [' + l[i] + l[i + 2] + '] : ' + c(0) + ' et ' + c(1) + '.'; };
        return { texte: ['On a ' + C.pt(l[0], P[0][0], P[0][1]) + ', ' + C.pt(l[1], P[1][0], P[1][1]) + ', ' + C.pt(l[2], P[2][0], P[2][1]) + ' et ' + C.pt(l[3], P[3][0], P[3][1]) + '.', 'Les coordonnées du milieu de [' + l[0] + l[2] + '] sont [[({x} ; {y})]] et celles du milieu de [' + l[1] + l[3] + '] sont [[({z} ; {t})]], donc : {c}'],
          items: [C.nombres({ x: I[0], y: I[1], z: J[0], t: J[1] }, { virgule: true, max: 5 }), C.choix('c', q.egaux ? 'oui' : 'non', phrases, { colonnes: 1 })],
          apres: C.autour(F, [bout(0, 1), bout(1, 2), bout(2, 3), bout(3, 0), bout(0, 2, ['', { style: 'tirets' }]), bout(1, 3, ['', { style: 'tirets' }])]), exp: [calc(0), calc(1), phrases[q.egaux ? 0 : 1][1]] };
      },
      aide: function (zone) {
        C.aideMilieu(zone);
        C.dire(zone, 'Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme. Les diagonales du quadrilatère EFGH sont [EG] et [FH].');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
