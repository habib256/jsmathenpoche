/*
 * tests/demos/demo44.js — égalité à deux lettres, inversion reconnue, égalités équivalentes acceptées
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
    id: 'demo44',
    titre: 'Traduire par une égalité',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut écrire une égalité !', relation: 'Il faut écrire une égalité, avec le signe = !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !' },
    messages: { inversion: 'Tu as inversé les deux personnes !', identite: 'Les deux membres de ton égalité sont toujours égaux : elle ne dit rien !' },
    tirer: function (numero, alea) {
      const n = alea.entier(2, 9);
      return numero % 2 ? { texte: 'Amina a ' + n + ' ans de plus que Boris.', but: 'a=b+' + n, inverse: 'b=a+' + n } : { texte: 'Amina a ' + n + ' fois l’âge de Boris.', but: 'a=' + n + 'b', inverse: 'b=' + n + 'a' };
    },
    verifier: function (q, r) { return MEP.comparerEgalites(r, q.but, { mode: 'equivalente', pieges: { inversion: q.inverse } }).code; },
    solution: function (q) { return q.but; },
    explication: function (q) { return ['Amina est la plus âgée : ', MEP.formule(q.but), '.']; },
    consigne: function (q) { return q.texte + ' On note a l’âge d’Amina et b l’âge de Boris. Écris une égalité entre a et b : {reponse}'; },
    saisie: { type: 'expressions', lettres: ['a', 'b'], avec: ['=', '/'], sans: ['²'] },
    exemples: function (q) { return [[q.inverse, 'inversion'], ['a+b', 'relation'], ['a=a', 'identite'], ['a=', 'ecriture'], ['a=b', 'faux']]; },
    autresJustes: function (q) { return [q.but.replace(/(.*)=(.*)/, '$2=$1')]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : « Chloé a 3 euros de moins que David » s’écrit ', MEP.formule('c=d−3'), ' ou ', MEP.formule('c+3=d'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
