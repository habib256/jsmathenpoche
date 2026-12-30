/*
 * 4N4s5resultat.js — une ligne de calcul libre, puis un résultat développé et réduit (4N4 séries 5 et 6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };

  const R = MEP.resultat4N4s5 = {
    F: function (t) { return MEP.formule(t); },
    p: function (c) { return h('p', {}, c); },
    liste: function (l) { return h('ul', {}, l.map(function (t) { return h('li', {}, t); })); },
    // Terme ajouté : +3x ou −3x.
    plus: function (n, l) { return (n < 0 ? '−' : '+') + R.mono(Math.abs(n), l); },
    // Monôme : 3x, x, −x, 5.
    mono: function (n, l) { return (n < 0 ? '−' : '') + (Math.abs(n) === 1 && l ? '' : Math.abs(n)) + (l || ''); },
    // Lignes « nom = calcul », dans une correction ou dans l'aide.
    lignes: function (nom, l) { return MEP.lignesFormules(l.map(function (t, i) { return [i ? '' : nom, t]; })); },

    // Équations écrites l'une sous l'autre, chacune avec ses deux membres.
    equations: function (l) { return h('div', {}, l.map(function (t) { return R.p(R.F(t)); })); },

    // Résultat final : écriture développée et réduite.
    juger: function (t, attendu, lettres) {
      if (!t) return 'vide';
      return MEP.comparerExpressions(t, attendu, { forme: 'reduite', lettres: lettres }).code;
    },
    // Consigne : ligne libre (jamais évaluée) et ligne du résultat.
    champs: function (nom, champ) {
      return [R.p('Tu peux te servir de cette ligne de calcul, qui ne sera pas évaluée :'), R.p([nom + ' = ', champ('ligne')]),
        R.p('Écris ici le résultat final, développé et réduit :'), R.p([nom + ' = ', champ('fin')])];
    },
    saisie: function (lettres, avec, max) {
      return { type: 'expressions', lettres: lettres, avec: avec || [], max: max || 24,
        champs: { ligne: { max: 40, facultatif: true, etiquette: 'Ligne de calcul libre, non évaluée' }, fin: { etiquette: 'Résultat final' } } };
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
