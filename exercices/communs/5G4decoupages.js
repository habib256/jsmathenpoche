/*
 * 5G4decoupages.js — retrouver une formule d’aire par découpage : ce que partagent 5G4s2ex1 et 5G4s2ex2
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const p = function (t, c) { return MEP.aires.p(t, c); };

  MEP.decoupages5 = {
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', signes: 'Deux signes se suivent !', parenthese: 'Il manque une parenthèse !', implicite: 'Après « ÷ 2 », écris le signe × : sinon, on ne sait pas par quoi tu divises !' },
    // o : { consigne, attendue, justes, pieges, messages, exemples, explication, figure, aide }
    formule: function (o) {
      return {
        consigne: function (q, champ) { return [p(o.consigne), p('Écris une formule avec les lettres b et h.', 'mode'), p(['Aire = ', champ('reponse')])]; },
        saisie: { type: 'expressions', touches: 'bh2×÷+()'.split(''), max: 12, etiquette: 'Formule de l’aire' }, figure: o.figure, aide: o.aide, messages: o.messages, explication: o.explication,
        verifier: function (q, r) {
          const c = MEP.comparerExpressions(r, o.attendue, { pieges: o.pieges }).code;
          if (/÷\s*2\s*[bh(]/.test(r) && ['vide', 'ecriture', 'signes', 'parenthese'].indexOf(c) < 0) return 'implicite'; // « b ÷ 2h » peut se lire b ÷ (2 × h)
          return ['juste', 'vide', 'ecriture', 'parenthese', 'signes'].concat(Object.keys(o.pieges)).indexOf(c) < 0 ? 'faux' : c;
        },
        solution: function () { return o.attendue; }, autresJustes: function () { return o.justes; }, exemples: function () { return o.exemples.concat([['b×', 'ecriture'], ['b×÷2', 'signes'], ['(b×h', 'parenthese'], ['b÷2h', 'implicite'], ['b×b', 'faux']]); }
      };
    },
    // aire : fonction(q) entière ; pieges : fonction(q) -> [[nombre, code]]
    nombre: function (o) {
      return {
        consigne: function (q, champ) { return [p(o.consigne), p(['Aire = ', champ('reponse'), ' cm²'])]; },
        saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 5, etiquette: 'Aire en centimètres carrés' }, figure: o.figure, aide: o.aide, messages: o.messages, explication: o.explication,
        verifier: function (q, r) { return MEP.aires.verifier(r, MEP.nb(o.aire(q)), o.pieges(q)); },
        solution: function (q) { return MEP.saisi(MEP.nb(o.aire(q))); }, exemples: function (q) { return MEP.aires.exemples(MEP.nb(o.aire(q)), o.pieges(q)); }
      };
    },
    cm: function (P) { return P.map(function (x) { return [x[0] / 30, x[1] / 30]; }); } // des unités de la feuille aux centimètres
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
