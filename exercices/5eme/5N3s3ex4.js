/*
 * 5N3s3ex4.js — « Donner l’autre coordonnée du point »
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
    id: '5N3s3ex4',
    titre: 'Donner l’autre coordonnée du point',
    essais: 2,
    modules: ['champs', 'nombres', 'repere', 'exercices/communs/5N3repere'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) { return Object.assign(MEP.reperes5.tirer(numero, alea), { nom: 'ABCDEFGHIJ'[numero - 1], demande: numero % 2 ? 'y' : 'x' }); },
    verifier: function (q, r) { // l'autre coordonnée est connue : seule celle de l'élève peut être fausse
      if (!r) return 'vide';
      const code = MEP.fautesCoordonnees(q.demande === 'x' ? [r, '0'] : ['0', r], q.demande === 'x' ? [q.x, 0] : [0, q.y]);
      return code === 'juste' || code === 'ecriture' ? code : 'faux';
    },
    solution: function (q) { return MEP.nombreRepere(q[q.demande]); },
    explication: function (q) { return MEP.reperes5.lireSurAxes(q); },
    consigne: function (q, champ) {
      const h = MEP.html, x = q.demande === 'x', n = MEP.nombreRepere(x ? q.y : q.x);
      return [h('p', {}, (x ? 'L’ordonnée' : 'L’abscisse') + ' du point ' + q.nom + ' est : ' + n + '.'), h('p', {}, [x ? 'Son abscisse est : ' : 'Son ordonnée est : ', champ('reponse')])];
    },
    saisie: { type: 'champs', touches: '1234567890+−'.split(''), max: 3 },
    figure: function (q, zone) { return MEP.reperes5.figure(zone, q, 'tous'); },
    exemples: function (q) {
      const v = q[q.demande], n = MEP.nombreRepere, e = [[n(v + 1), 'faux'], ['−', 'ecriture'], [n(v, true), 'juste']];
      return v ? e.concat([[n(-v), 'faux']]) : e;
    },
    aide: function (zone, etat) { MEP.reperes5.aideLecture(zone, 'tous', etat); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
