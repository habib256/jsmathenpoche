/*
 * 4G1s3ex10.js — « Démontrer qu’un triangle n’est pas rectangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['nombres', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g = MEP.g41, LISTE = [['=', '='], ['≠', '≠']];
    return g.exerciceCarres({
      id: '4G1s3ex10',
      titre: 'Démontrer qu’un triangle n’est pas rectangle',
      champs: ['sommet', 'cote', 'c1', 'c2', 'c3', 'somme', 'theoreme', 'constat'],
      listes: function () { return { theoreme: '=', constat: '≠' }; },
      choixListes: function () { return { theoreme: LISTE, constat: LISTE }; },
      tirer: function (numero, alea) { return g.question(alea, g.tirerNonRectangle(alea), false); },
      demande: function (q) { return 'On donne : ' + g.enonce(q) + '. Complète pour démontrer que le triangle ' + q.l.join('') + ' n’est pas rectangle.'; },
      phrases: function (q) {
        const c = g.cotes(q), somme = c[1] + '² + ' + c[2] + '²', nom = q.l.join('');
        return ['Si le triangle ' + nom + ' est rectangle, c’est en {sommet}, car [ {cote} ] est le plus long côté.',
          'On compare : ' + c[0] + '² = {c1} et ' + somme + ' = {c2} + {c3} = {somme}.',
          'Si le triangle ' + nom + ' était rectangle, d’après le théorème de Pythagore, on aurait : ' + c[0] + '² {theoreme} ' + somme + '.',
          'Or ici, on a : ' + c[0] + '² {constat} ' + somme + '. Donc le triangle ' + nom + ' n’est pas rectangle.'];
      },
      explication: function (q) { return 'Le plus long côté est [' + g.cotes(q)[0] + '] : seul l’angle de sommet ' + q.l[2] + ' pourrait être droit. ' + g.comparaison(q) + '. L’égalité de Pythagore n’est pas vérifiée.'; },
      aide: function (zone) {
        ['Dans un triangle rectangle, l’hypoténuse est le plus long côté. L’angle droit ne peut donc être qu’en face du plus long côté.',
          'Calcule séparément le carré du plus long côté, puis la somme des carrés des deux autres côtés.',
          'Exemple : KL = 5 cm, KM = 4 cm et ML = 2 cm. KL² = 25 et KM² + ML² = 16 + 4 = 20. Les résultats sont différents : KLM n’est pas rectangle.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
