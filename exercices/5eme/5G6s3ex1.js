/*
 * 5G6s3ex1.js — « Formule pour le cylindre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Énoncés, vérification et figures : exercices/communs/5G6cylindres.js.
  let partage = null;
  const commun = function () { return partage || (partage = MEP.cylindres5.deuxTemps(false)); };

  const exo = {
    id: '5G6s3ex1',
    titre: 'Formule pour le cylindre',
    essais: 2,
    echec: 'clore',
    modules: ['champs', 'nombres', 'nombres-reels', 'figures', 'solides', 'exercices/communs/numeration', 'exercices/communs/5G6cylindres'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      faux: 'Faux !', confusion: 'Tu confonds arrondi et troncature !', approche: 'On ne demande pas la valeur exacte !', rang: 'Regarde bien le rang demandé : le dixième !',
      trois14: 'Avec 3,14, le résultat n’est pas assez précis : utilise la touche π de la calculatrice !', diametre: 'As-tu bien utilisé le rayon ?',
      double: 'Et le 2 de la formule ?', autre: 'Tu as calculé r × r × h : c’est la formule du volume !'
    },
    preparer: function (alea) { return MEP.cylindres5.tirerFormes(alea); },
    // r, h : rayon et hauteur en cm ; diametre : c’est le diamètre qui est donné ; forme : dessin (0 : énoncé seul).
    tirer: function (numero, alea, partie) {
      const e = alea.entier, C = MEP.cylindres5, d = C.dixiemes;
      const m = numero === 1 || numero === 7 ? [e(2, 10), e(2, 10)] : numero === 2 ? [5, d(e(10, 100))] : numero < 5 ? [d(e(10, 100)), d(e(10, 100))]
        : numero < 7 ? [C.centiemes(e(100, 1000)), alea.un([5, 50])] : numero === 8 ? [alea.un([5, 50]), d(e(10, 100))] : [d(e(100, 1000)), alea.un(['0,01', '0,1', 1])];
      return { numero: numero, r: String(m[0]), h: String(m[1]), diametre: numero > 6, tronquee: e(0, 1) === 1, forme: partie.serie[numero] || 0 };
    },
    consigne: function (q) { return commun().consigne(q); },
    temps: function (q) { return commun().temps(q); },
    outils: ['calculatrice-scientifique'],
    outilsPour: function (q, rang) { return rang || [3, 4].indexOf(q.numero) >= 0 ? ['calculatrice-scientifique'] : []; }, // valeur exacte : questions 3 et 4 seulement, comme dans l’original
    calculatrice: { avec: ['π', '²'] },
    figure: function (q, zone) { commun().figure(q, zone); },
    aide: function (zone) { commun().aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
