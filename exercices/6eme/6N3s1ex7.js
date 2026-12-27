/*
 * 6N3s1ex7.js — « Soustractions de tête (paramétrable) »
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
    id: '6N3s1ex7',
    titre: 'Soustractions de tête (paramétrable)',
    essais: 1,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N2calcul', 'exercices/communs/6N3mental'],
    duree: function (q, p) { return p.duree; },
    parametres: {
      intro: 'Tu vas calculer dix soustractions de tête, en temps limité. Choisis le niveau de difficulté.',
      niveaux: [
        { nom: 'facile', libelle: 'Niveau facile', valeurs: { entiers: 1, decimales: 1, retenues: -1, duree: 12 } },
        { nom: 'moyen', libelle: 'Niveau moyen', valeurs: { entiers: 2, decimales: 1, retenues: -1, duree: 15 } },
        { nom: 'difficile', libelle: 'Pour les « costauds »', valeurs: { entiers: 1, decimales: 2, retenues: -1, duree: 18 } }
      ],
      reglages: [
        { nom: 'entiers', libelle: 'Nombre de chiffres de la partie entière', min: 1, max: 2 },
        { nom: 'decimales', libelle: 'Nombre de chiffres de la partie décimale', min: 1, max: 2 },
        { nom: 'retenues', libelle: 'Retenues (0 : aucune, 1 : peu, 2 : beaucoup)', min: 0, max: 2 }
      ],
      completer: function (v) { return v.duree ? v : Object.assign({}, v, { duree: Math.min(30, 3 * (v.entiers + v.decimales + v.retenues) + 6) }); },
      resume: function (v) {
        const c = function (n) { return n + (n > 1 ? ' chiffres' : ' chiffre'); };
        return 'Partie entière : ' + c(v.entiers) + ' ; partie décimale : ' + c(v.decimales) + (v.retenues < 0 ? '' : ' ; retenues : ' + ['aucune', 'peu', 'beaucoup'][v.retenues]) + ' ; délai : ' + v.duree + ' s par calcul.';
      }
    },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea, partie) { return MEP.mental.tirerReglee('−', partie.parametres, alea); },
    verifier: function (q, reponse) { return MEP.mental.verifier(q, reponse); },
    solution: function (q) { return MEP.mental.solution(q); },
    explication: function (q) { return MEP.mental.expliquer(q); },
    consigne: function (q) { return MEP.mental.ecrire(q) + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10 },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    exemples: function (q) { return MEP.mental.exemples(q); },
    aide: function (zone) { MEP.mental.aideDifference(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
