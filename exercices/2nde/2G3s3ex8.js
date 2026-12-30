/*
 * 2G3s3ex8.js — « Synthèse (niveau 3) »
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
    const V = MEP.vecteurs2G3;
    // somme, résultat, étapes, égalités utilisées
    const CAS = [null, ['15+16', '14', '15+54 = 14', '$vec(16) = vec(54)$'], ['43+46', '45', '43+35 = 45', '$vec(46) = vec(35)$'], ['65+62', '64', '65+54 = 64', '$vec(62) = vec(54)$'], ['15+42', '16', '15+56 = 16', '$vec(42) = vec(56)$'], ['46+51', '31', '35+51 = 31', '$vec(46) = vec(35)$'], ['16+54', '12', '16+62 = 12', '$vec(54) = vec(62)$'],
      ['16+15+45', '15', '16+64+45 = 15', '$vec(15) = vec(64)$'], ['26+34+15', '0', '45+56+64 = 44 = 0', '$vec(26) = vec(45)$, $vec(34) = vec(56)$ et $vec(15) = vec(64)$'], ['45+61+53', '25', '26+61+15 = 25', '$vec(45) = vec(26)$ et $vec(53) = vec(15)$'], ['62+51+43', '0', '54+46+65 = 55 = 0', '$vec(62) = vec(54)$, $vec(51) = vec(46)$ et $vec(43) = vec(65)$']];
    return V.exercice({
      id: '2G3s3ex8',
      titre: 'Synthèse (niveau 3)',
      questions: 10,
      toujoursExpliquer: true, // l'original montre les flèches aussi après une réponse juste
      preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5, 6]).concat([7, 8, 9, 10]); },
      tirer: function (numero, alea, partie) {
        const A = [alea.entier(110, 240), alea.entier(150, 200)], B = [alea.entier(480, 620), alea.entier(140, 205)], C = [alea.entier(270, 450), 35], m = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
        return { l: alea.parmi(6, 'ABCDEFGHIJ'.split('')), P: [A, B, C, m(B, C), m(A, C), m(A, B)], cas: partie.serie[numero - 1] };
      },
      page: function (q) { return V.somme(q, V.milieux(q), 'Complète, sachant que 4, 5 et 6 sont les milieux respectifs des côtés [32], [13] et [12] :', CAS[q.cas], { taille: [740, 235], tour: '123', tirets: ['45', '56', '64'], codes: { 16: 1, 62: 1, 24: 2, 43: 2, 35: 3, 51: 3 } }); },
      remarques: { vide: 'Il faut compléter l’égalité !' },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [40, 140], S: [350, 140], T: [140, 25], U: [90, 82.5], K: [245, 82.5], L: [195, 140] }, taille: [390, 170], tour: 'RST', tirets: ['UK', 'KL', 'LU'], fleches: ['RL', 'UK', 'LS'], titre: 'Triangle RST et les milieux U de [RT], K de [ST], L de [RS]' });
        V.dire(zone, 'U, K et L sont les milieux de [RT], [ST] et [RS]. D’après le théorème des milieux, (UK) est parallèle à (RS) et UK est la moitié de RS. On lit donc : $vec(RL) = vec(LS) = vec(UK)$. Les autres côtés donnent des égalités du même genre.');
        V.puces(zone, ['Remplace un vecteur par un vecteur égal qui part de l’extrémité d’un autre.', 'Applique alors la relation de Chasles : $vec(RL)+vec(LK) = vec(RK)$.', 'Le vecteur nul se note $vec(0)$ (touche 0).']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
