/*
 * exercices/4eme/4G6s3ex2.js — tracer aux instruments les trois droites remarquables d’un triangle
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['6G3figures', '6G3construire', '6G6construire', '5G2figures', '5G2droites', '4G6s3instruments']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const T = MEP.t5, I = MEP.inst4G6;
    const D = T.exerciceDroites({
      id: '4G6s3ex2',
      titre: 'Tracé des droites',
      nature: 'toutes',
      outilsPlan: I.OUTILS,
      modesPlan: ['point', 'droite'],
      // Médiatrices, bissectrices, hauteurs, médianes, puis hauteurs d'un triangle obtusangle.
      tirer: function (numero, alea) {
        const n = ['mediatrice', 'bissectrice', 'hauteur', 'mediane', 'hauteur'][numero - 1], d = [[n, 0], [n, 1], [n, 2]];
        return numero === 5 ? I.tirerObtus(alea, d) : T.tirerDroites(alea, d);
      },
      consigne: function (q) { return 'Trace les trois ' + { mediatrice: 'médiatrices', bissectrice: 'bissectrices', hauteur: 'hauteurs', mediane: 'médianes' }[q.demandes[0][0]] + ' du triangle ' + q.noms.join('') + '.'; },
      enPlus: function (q) { return q.demandes[0][0] === 'hauteur' ? 'Les trois droites sont concourantes, parfois en dehors du triangle ou de la feuille.' : 'Les trois droites sont concourantes.'; },
      aide: function (zone, c) { I.aide(zone, c && c.question ? c.question.demandes[0][0] : 'mediatrice'); }
    });
    // Correction des hauteurs : un côté prolongé n'est pas une hauteur. Il est dessiné fin et en tirets, et le texte le dit.
    const etapes = D.etapes, figure = D.figure;
    D.etapes = function (q) {
      return etapes(q).map(function (e) {
        const long = function (o) { return o.type === 'droite' && q.pts.filter(function (p) { return MEP.geo.passePar(o, p); }).length > 1; };
        if (q.demandes[0][0] !== 'hauteur' || !(e.objets || []).some(long)) return e;
        return Object.assign({}, e, { texte: e.texte.replace(' prolongé', ' prolongé (en tirets)'), objets: e.objets.map(function (o) { return long(o) ? Object.assign({}, o, { classe: 'prolonge-4G6s3ex2' }) : o; }) });
      });
    };
    D.figure = function (q, zone, champ) {
      zone.append(MEP.html('style', {}, '.calque-correction .prolonge-4G6s3ex2 .trace { stroke: #5d6b78; stroke-width: 2; stroke-dasharray: 9 6; }'));
      return figure(q, zone, champ);
    };
    return D;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G6construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2droites.js, exercices/communs/4G6s3instruments.js
