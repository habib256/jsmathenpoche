/*
 * 6G3s6ex1.js — « Constructions de losanges »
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
    const G = MEP.g3;
    const exo = G.placerTout({
      id: '6G3s6ex1',
      titre: 'Constructions de losanges',
      tirer: function (numero, alea) {
        const c = alea.entier(30, 69), a = alea.entier(50, 70), A = G.arrondi([360 - c * 3 * (1 + Math.cos(a * Math.PI / 180)) / 2, 325]), B = [A[0] + c * 3, 325];
        return { noms: ['A', 'B', 'C', 'D'], cote: c, P: { A: A, B: B, C: G.vers(B, c * 3, -a), D: G.vers(A, c * 3, -a) }, l: { AB: c, BC: c, CD: c, AD: c } };
      },
      etapes: function (q) {
        const P = q.P, arc = function (c, n, suite) { return { texte: 'Pointe en ' + n + ', on trace un arc' + suite, instruments: { compas: G.compas(c, P.D) }, objets: [G.arc(c, P.D)] }; };
        return [G.etapeSegment(P, 'A', 'B'),
          { texte: 'On trace un deuxième côté [BC], lui aussi de ' + G.cm(q.cote, 1) + '.', instruments: { regle: G.regle(P.B, P.C) }, objets: [G.point(P.C, 'C'), G.seg(P.B, P.C, 'regle')] },
          { texte: 'On prend l’écartement AB avec le compas.', instruments: { compas: G.compas(P.A, P.B) } }, arc(P.A, 'A', '.'), arc(P.C, 'C', ', avec le même écartement.'),
          { texte: 'Les deux arcs se coupent en D. On trace [CD] et [DA].', objets: [G.point(P.D, 'D'), G.seg(P.C, P.D), G.seg(P.D, P.A)] }];
      },
      explication: function (q) { return 'Les quatre côtés d’un losange ont la même longueur, ici ' + G.cm(q.cote, 1) + '.'; },
      consigne: function (q) { return ['Place les quatre sommets d’un losange ABCD de ' + G.cm(q.cote, 1) + ' de côté.', MEP.html('p', {}, G.ordre(q.noms))]; },
      aide: function (zone) {
        G.dessiner(G.feuille(zone, [0, -10, 360, 180], 'Croquis d’un losange EFGH, avec ses quatre côtés codés', 'schema'), { croquis: true, points: { E: [70, 85], F: [180, 25], G: [290, 85], H: [180, 145] }, polygones: ['EFGH'], marques: { EF: 1, FG: 1, GH: 1, HE: 1 } });
        G.liseAide(zone, 'Un losange est un quadrilatère qui a ses quatre côtés de la même longueur.', ['Trace un premier côté [EF] à la règle graduée.', 'Trace un deuxième côté [FG] de la même longueur, dans la direction que tu veux.', 'Le dernier sommet H est à cette même distance de E et de G : cherche-le avec le compas.'], G.PRATIQUE);
      }
    });
    exo.messages.quatre = exo.messages.une;
    return exo;
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js
