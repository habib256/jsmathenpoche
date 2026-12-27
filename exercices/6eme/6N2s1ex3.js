/*
 * 6N2s1ex3.js — « Additions de tête (paramétrable) »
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
    id: '6N2s1ex3',
    titre: 'Additions de tête (paramétrable)',
    essais: 1,
    duree: function (q, p) { return p.duree; },
    parametres: {
      intro: 'Tu vas calculer dix additions de tête, en temps limité. Choisis le niveau de difficulté.',
      niveaux: [
        { nom: 'facile', libelle: 'Niveau facile', valeurs: { termes: 3, max: 10, duree: 9 } },
        { nom: 'moyen', libelle: 'Niveau moyen', valeurs: { termes: 4, max: 10, duree: 12 } },
        { nom: 'difficile', libelle: 'Pour les « costauds »', valeurs: { termes: 5, max: 10, duree: 15 } }
      ],
      reglages: [
        { nom: 'termes', libelle: 'Nombre de termes', min: 2, max: 5 },
        { nom: 'max', libelle: 'Valeur maximale de chaque terme', min: 10, max: 100, pas: 10 }
      ],
      // Délai calculé par l'original pour un niveau personnalisé : au plus 30 secondes.
      completer: function (v) { return v.duree ? v : Object.assign({ duree: Math.min(30, Math.floor((v.termes * v.max + 30) / 20) * 3) }, v); },
      resume: function (v) { return v.termes + ' termes, chacun inférieur ou égal à ' + v.max + ' ; délai : ' + v.duree + ' s par addition.'; }
    },
    // Dans une même partie, un nombre ne revient pas deux fois à la même place.
    preparer: function (alea, p) {
      const valeurs = [], colonnes = [];
      for (let i = 1; i <= p.max; i++) valeurs.push(i);
      while (colonnes.length < p.termes) colonnes.push(alea.parmi(10, valeurs));
      return colonnes;
    },
    tirer: function (numero, alea, partie) { return { termes: partie.serie.map(function (c) { return c[numero - 1]; }) }; },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !' },
    somme: function (q) { return q.termes.reduce(function (s, t) { return s + t; }, 0); },
    verifier: function (q, reponse) {
      if (!reponse) return 'vide';
      if (/^0\d/.test(reponse)) return 'zeros';
      return Number(reponse) === exo.somme(q) ? 'juste' : 'faux';
    },
    solution: function (q) { return String(exo.somme(q)); },
    explication: function (q) { return q.termes.join(' + ') + ' = ' + exo.somme(q) + '.'; },
    consigne: function (q) { return q.termes.join(' + ') + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 4 },
    exemples: function (q) { return [['0' + exo.somme(q), 'zeros'], [String(exo.somme(q) + 1), 'faux']]; },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Tu peux additionner dans l’ordre que tu veux. Cherche d’abord les nombres qui font 10.'),
        h('p', {}, ['Exemple : ', h('strong', {}, '7 + 6 + 3 + 4')]),
        h('p', {}, '7 + 3 = 10 et 6 + 4 = 10. Le total est 20.'),
        h('p', {}, 'S’il n’y en a pas, ajoute les nombres un par un en passant par la dizaine.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
