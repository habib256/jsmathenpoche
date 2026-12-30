/*
 * 3G4s3ex1.js — « Définition et vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const NOMS = ['triangle équilatéral', 'carré', 'pentagone', 'hexagone', 'heptagone', 'octogone', 'ennéagone', 'décagone'].map(function (n, i) { return [String(i + 3), n]; });
    return C.exercice({
      id: '3G4s3ex1',
      titre: 'Définition et vocabulaire',
      questions: 10,
      preparer: function (alea) { return alea.melange([3, 4, 5, 6, 7, 8, 9, 10]); },
      tirer: function (numero, alea, partie) { return { numero: numero, n: numero < 9 ? ((partie && partie.serie) || [3, 4, 5, 6, 7, 8, 9, 10])[numero - 1] : alea.entier(3, 14) }; },
      page: function (q) {
        const i = q.numero;
        if (i < 9) return { fig: function (zone) { C.dessinPolygone(zone, q.n, { titre: 'Polygone régulier' }); }, texte: ['Ce polygone est régulier : tous ses côtés ont la même longueur et tous ses angles ont la même mesure.', 'Quel est son nom ?', '{a}'], att: { a: Object.assign(C.liste(String(q.n), NOMS), { boutons: true }) },
          exp: 'Ce polygone régulier a ' + q.n + ' côtés : c’est un ' + NOMS[q.n - 3][1] + '.' };
        const fig = function (zone) { C.dessinPolygone(zone, q.n, { cercle: true, centre: 'O' }); };
        if (i === 9) return { fig: function (zone) { C.dessinPolygone(zone, q.n); return { corriger: function () { zone.replaceChildren ? zone.replaceChildren() : zone.textContent = ''; fig(zone); } }; }, texte: ['Complète la propriété :', 'Si un polygone est régulier, alors il est inscrit dans un {a}.'], att: { a: C.mot('cercle') }, exp: 'Si un polygone est régulier, alors il est inscrit dans un cercle : tous ses sommets sont sur ce cercle.' };
        return { fig: fig, texte: ['Complète la propriété :', 'Si un polygone est {a} dans un cercle et si les longueurs de ses côtés sont {b},', 'alors ce polygone est régulier.'], att: { a: C.motPresque(['inscrit'], ['inscri', 'inscrits', 'inscris']), b: C.motPresque(['égales', 'identiques'], ['égale', 'égaux', 'identique']) }, exp: 'Si un polygone est inscrit dans un cercle et si les longueurs de ses côtés sont égales, alors ce polygone est régulier.' };
      },
      remarques: { vide: function (q) { return q.numero < 9 ? 'Il faut choisir le nom de ce polygone !' : 'Il faut donner une réponse !'; } },
      aide: function (zone, c) {
        const i = c && c.question ? c.question.numero : 1;
        C.puces(zone, ['Un polygone régulier est un polygone dont tous les côtés ont la même longueur et dont tous les angles ont la même mesure.'].concat(i < 9 ? ['Compte les côtés, puis pense au début du mot, qui vient du grec : « penta » veut dire cinq, « hexa » six, « hepta » sept, « octo » huit, « ennéa » neuf, « déca » dix.', 'Exemple : un dodécagone a douze côtés, car « dodéca » veut dire douze.'] : ['Observe la position des sommets : existe-t-il une ligne qui passe par tous les sommets à la fois ?', 'Un polygone dont tous les sommets sont sur une même courbe est « inscr… » dans cette courbe.']));
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
