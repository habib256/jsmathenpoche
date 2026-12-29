/*
 * tests/demos/demo19.js — composant témoin : chargement par le type, style, gestes et cas fournis par le composant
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
    id: 'demo19',
    titre: 'Composant témoin',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut choisir un nombre !' },
    tirer: function (numero, alea) { return { a: alea.entier(1, 4), b: alea.entier(1, 4) }; },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === q.a + q.b ? 'juste' : 'faux'; },
    solution: function (q) { return String(q.a + q.b); },
    explication: function (q) { return q.a + ' + ' + q.b + ' = ' + (q.a + q.b) + '.'; },
    consigne: function (q) { return 'Règle le compteur sur ' + q.a + ' + ' + q.b + ' : {reponse}'; },
    saisie: { type: 'tests/paquets/temoin:compteur' },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Appuie sur + ou − jusqu’au nombre voulu.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
