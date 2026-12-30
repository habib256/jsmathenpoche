/*
 * 4G1s4ex2.js — « Utilisation de la réciproque »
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
    const g = MEP.g41;
    return g.exerciceCarres({
      id: '4G1s4ex2',
      titre: 'Utilisation de la réciproque',
      champs: ['sommet', 'c1', 'c2', 'c3', 'somme', 'sommet2'],
      tirer: function (numero, alea) { return g.question(alea, g.tirerRectangle(alea), true); },
      demande: function (q) { return 'On donne : ' + g.enonce(q) + '. Complète pour démontrer que le triangle ' + q.l.join('') + ' est rectangle.'; },
      phrases: function (q) {
        const c = g.cotes(q), somme = c[1] + '² + ' + c[2] + '²', nom = q.l.join('');
        return ['Si le triangle ' + nom + ' est rectangle, c’est en {sommet}, car [' + c[0] + '] est le plus long côté.',
          'On compare : ' + c[0] + '² = {c1} et ' + somme + ' = {c2} + {c3} = {somme}.',
          'On a donc : ' + c[0] + '² = ' + somme + '.',
          'Ainsi, d’après la réciproque du théorème de Pythagore, le triangle ' + nom + ' est rectangle en {sommet2}.'];
      },
      explication: function (q) { return 'L’angle droit est en face du plus long côté, [' + g.cotes(q)[0] + '] : son sommet est ' + q.l[2] + '. ' + g.comparaison(q) + '.'; },
      aide: function (zone) {
        ['Dans un triangle rectangle, l’hypoténuse est le plus long côté. L’angle droit est en face d’elle.',
          'Réciproque du théorème de Pythagore : si, dans un triangle, le carré de la longueur du plus long côté est égal à la somme des carrés des longueurs des deux autres côtés, alors ce triangle est rectangle, et ce plus long côté est son hypoténuse.',
          'Exemple : KL = 5 cm, KM = 4 cm et ML = 3 cm. KL² = 25 et KM² + ML² = 16 + 9 = 25. Le triangle KLM est rectangle en M.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
