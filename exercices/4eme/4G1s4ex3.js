/*
 * 4G1s4ex3.js — « Théorème ou réciproque ? »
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
      id: '4G1s4ex3',
      titre: 'Théorème ou réciproque ?',
      champs: ['sommet', 'c1', 'c2', 'c3', 'somme', 'raison', 'conclusion'],
      listes: function (q) { return q.rectangle ? { raison: 'reciproque', conclusion: 'oui' } : { raison: 'theoreme', conclusion: 'non' }; },
      choixListes: function (q) { return { raison: [['theoreme', 'le théorème'], ['reciproque', 'la réciproque du théorème']], conclusion: [['non', 'n’est pas rectangle'], ['oui', 'est rectangle']] }; },
      // Dans une partie, les deux cas sortent au moins deux fois chacun.
      preparer: function (alea) { return alea.melange([true, true, false, false, alea.un([true, false])]); },
      tirer: function (numero, alea, partie) { const oui = partie.serie[numero - 1]; return g.question(alea, oui ? g.tirerRectangle(alea) : g.tirerNonRectangle(alea), oui); },
      demande: function (q) { return 'On donne : ' + g.enonce(q) + '. Le triangle ' + q.l.join('') + ' est-il rectangle ? Complète.'; },
      phrases: function (q) {
        const c = g.cotes(q), somme = c[1] + '² + ' + c[2] + '²', nom = q.l.join('');
        return ['Si le triangle ' + nom + ' est rectangle, c’est en {sommet}, car [' + c[0] + '] est le plus long côté.',
          'On compare : ' + c[0] + '² = {c1} et ' + somme + ' = {c2} + {c3} = {somme}.',
          'D’après {raison} de Pythagore, le triangle ' + nom + ' {conclusion}.'];
      },
      explication: function (q) {
        return g.comparaison(q) + '. ' + (q.rectangle ? 'Les deux résultats sont égaux : la réciproque du théorème de Pythagore permet de dire que le triangle est rectangle en ' + q.l[2] + '.'
          : 'Les deux résultats sont différents. Si le triangle était rectangle, le théorème de Pythagore dit qu’ils seraient égaux : il n’est donc pas rectangle.');
      },
      aide: function (zone) {
        ['Repère le plus long côté : l’angle droit ne peut être qu’en face de lui. Calcule le carré de ce côté, puis la somme des carrés des deux autres.',
          'Théorème de Pythagore : si un triangle est rectangle, alors le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés. Si l’égalité n’est pas vérifiée, le triangle ne peut donc pas être rectangle.',
          'Réciproque : si le carré du plus long côté est égal à la somme des carrés des deux autres côtés, alors le triangle est rectangle.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
