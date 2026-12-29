/*
 * tests/demos/demo129.js — chercher un mot dans un dictionnaire
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOTS = [
    { mot: 'abscisse', definition: 'premier des deux nombres qui repèrent un point dans un plan' }, { mot: 'aigu', definition: 'se dit d’un angle dont la mesure est comprise entre 0° et 90°' },
    { mot: 'médiane', definition: 'droite qui passe par un sommet d’un triangle et par le milieu du côté opposé' }, { mot: 'médiatrice', definition: 'droite perpendiculaire à un segment en son milieu' }, { mot: 'milieu', definition: 'point d’un segment situé à la même distance des deux extrémités' },
    { mot: 'équidistant', definition: 'situé à la même distance' }, { mot: 'sécantes', definition: 'se dit de deux droites qui ont un seul point commun' }, { mot: 'sommet', definition: 'point commun à deux côtés d’un polygone' }
  ];
  const exo = {
    id: 'demo129',
    titre: 'Se servir d’un dictionnaire',
    questions: 5,
    essais: 2,
    modules: ['demonstration'],
    remarques: { vide: 'Il faut choisir un mot !' },
    messages: { faux: 'Ce n’est pas le mot qui correspond !' },
    tirer: (numero, alea, partie) => ({ mot: alea.un(MOTS.map(m => m.mot).filter(m => !partie.precedentes.some(p => p.mot === m))) }),
    verifier: (q, r) => !r ? 'vide' : r === q.mot ? 'juste' : 'faux',
    solution: q => q.mot,
    explication: q => 'Le mot est « ' + q.mot + ' ».',
    consigne: q => 'Quel mot commence par « ' + q.mot.slice(0, 2) + ' » et finit par « ' + q.mot.slice(-3) + ' » ? {reponse}',
    saisie: { type: 'demonstration:dictionnaire', mots: MOTS },
    aide: zone => { zone.append(MEP.html('p', {}, 'Ouvre la page de la première lettre, puis compare la fin des mots.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
