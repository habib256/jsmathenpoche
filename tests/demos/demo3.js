/*
 * demo3.js — opérations posées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: 'demo3',
    titre: 'Démonstration : opérations posées',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'operation'],
    remarques: { vide: 'Effectue l’opération !', incomplet: 'Réponse incomplète !' },
    tirer: function (numero, alea) {
      const a = alea.entier(1200, 9999), b = alea.entier(201, 999);
      return { op: [
        function () { return MEP.addition([MEP.decimal(a, 2), MEP.decimal(b, 1)], { retenues: true }); },
        function () { return MEP.soustraction(MEP.decimal(a, 1), MEP.decimal(b, 2)); },
        function () { return MEP.multiplication(String(b), String(alea.entier(12, 99))); },
        function () { return MEP.division(String(a), String(alea.entier(3, 9))); },
        function () { return MEP.addition([String(a), String(b)]); }
      ][numero - 1]() };
    },
    verifier: function (q, r) {
      const vides = MEP.vides(q.op, r).length;
      return vides ? vides === MEP.vides(q.op, {}).length ? 'vide' : 'incomplet' : MEP.fautesOperation(q.op, r).length ? 'faux' : 'juste';
    },
    fautes: function (q, r) { return MEP.fautesOperation(q.op, r); },
    solution: function (q) { return q.op.solution; },
    explication: function (q) { return 'Résultat : ' + q.op.resultat.texte() + '.'; },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Effectue l’opération.'), q.op.dessin(champ)]; },
    saisie: function (q) { return { type: 'champs', touches: '1234567890'.split(''), champs: q.op.champs, ordre: q.op.ordre, avance: true }; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Commence par la colonne de droite.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
