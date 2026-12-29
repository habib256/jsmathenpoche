/*
 * 5G1s1ex3.js — « Milieu d’un segment »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/5G1', 'exercices/communs/5G1construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const gc = MEP.gc;
    const exo = gc.unPoint({
      id: '5G1s1ex3',
      titre: 'Milieu d’un segment',
      modules: ['nombres', 'instruments', 'exercices/communs/6G5', 'exercices/communs/6G5placer', 'exercices/communs/5G1', 'exercices/communs/5G1construire'],
      messages: Object.assign({}, gc.MESSAGES, {
        precision: 'Presque ! Ton point n’est pas assez précis.',
        milieu: function (q) { return 'Faux, tu as placé le milieu de [' + q.noms[0] + q.noms[1] + '] !'; },
        centre: function (q) { return 'Attention à l’ordre des points : le point ' + q.nomBut + ' est le centre de la symétrie !'; },
        longueur: function (q) { return 'Ton point est bien sur le segment [' + q.noms[0] + q.noms[1] + '], mais pas en son milieu !'; }
      }),
      // Q1-4 : placer le centre O, milieu de [AS] (règle graduée) ; Q5-10 : placer le symétrique (compas)
      tirer: function (numero, alea) {
        const q = gc.tirerSymetrique(alea, numero < 5 ? 'regle' : 'compas', 99, 201, false);
        if (numero > 4) return q;
        // noms : [A, S, O]
        return Object.assign(q, { milieu: true, but: q.O, nomBut: q.noms[2], donnes: [{ p: q.A, nom: q.noms[0] }, { p: q.S, nom: q.noms[1] }] });
      },
      erreur: function (p, q) {
        if (!q.milieu) return gc.erreur(p, q, gc.TOL);
        if (gc.dist(p, gc.image(q.A, q.S)) <= gc.TOL || gc.dist(p, gc.image(q.S, q.A)) <= gc.TOL) return 'centre';
        return MEP.g5.versSegment(p, q.A, q.S) <= gc.TOL ? 'longueur' : 'faux';
      },
      consigne: function (q) {
        const n = q.noms, h = MEP.html;
        return [h('p', {}, 'Place le point ' + n[2] + ' sachant que :'), h('p', {}, q.milieu ? 'le point ' + n[0] + ' est le symétrique du point ' + n[1] + ' par rapport au point ' + n[2] + '.' : 'le point ' + n[2] + ' est le symétrique du point ' + n[0] + ' par rapport au point ' + n[1] + '.'), h('p', {}, gc.AVEC[q.methode])];
      },
      explication: function (q) { return q.milieu ? 'Le point ' + q.noms[2] + ' est le milieu du segment [' + q.noms[0] + q.noms[1] + '].' : gc.expliquer(q); },
      etapes: function (q) {
        const n = q.noms, d = gc.dist(q.A, q.S);
        if (!q.milieu) return gc.etapesPoint('compas', q.A, q.O, q.S, n[0], n[1], n[2]);
        return [{ texte: n[2] + ' est le milieu du segment [' + n[0] + n[1] + ']. On mesure : ' + n[0] + n[1] + ' = ' + gc.cm(d) + '.', instruments: { regle: gc.pose(q.A, q.S) } },
          { texte: 'La moitié de ' + gc.cm(d) + ' est ' + gc.cm(d / 2) + ' : on place ' + n[2] + ' à cette distance de ' + n[0] + '.', instruments: { regle: gc.pose(q.A, q.S) }, objets: [{ type: 'segment', a: q.A, b: q.S }, { type: 'point', p: q.O, nom: n[2] }] }];
      },
      aide: function (zone) {
        gc.dessinerMilieu(zone, 440, 130, [70, 95], [370, 35], [220, 65], ['H', 'S', 'M']);
        MEP.g5.puces(zone, ['Les points H et S sont symétriques par rapport au point M : le centre M est le milieu du segment [HS].', 'Si l’on cherche le centre M, on mesure HS, puis on prend la moitié. Par exemple, si HS = 6,6 cm, M est à 3,3 cm de H.', 'Si l’on cherche S, le symétrique de H par rapport à M, on trace la droite (HM) et on reporte la longueur HM de l’autre côté de M, avec le compas.', 'Relis bien la phrase : quel point est le centre ?']);
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
