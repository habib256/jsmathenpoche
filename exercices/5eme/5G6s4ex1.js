/*
 * 5G6s4ex1.js — « Formule pour le cylindre »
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
  const commun = function () { return partage || (partage = MEP.cylindres5.deuxTemps(true)); };

  const exo = {
    id: '5G6s4ex1',
    titre: 'Formule pour le cylindre',
    essais: 2,
    echec: 'clore',
    modules: ['champs', 'nombres', 'nombres-reels', 'figures', 'solides', 'exercices/communs/numeration', 'exercices/communs/5G6cylindres'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      faux: 'Faux !', confusion: 'Tu confonds arrondi et troncature !', approche: 'On ne demande pas la valeur exacte !', rang: 'Regarde bien le rang demandé : le dixième !',
      trois14: 'Avec 3,14, le résultat n’est pas assez précis : utilise la touche π de la calculatrice !', diametre: 'As-tu bien utilisé le rayon ?',
      autre: 'Tu as calculé 2 × r × h : c’est la formule de l’aire latérale !'
    },
    preparer: function (alea) { return MEP.cylindres5.tirerFormes(alea); },
    // r, h : rayon et hauteur en cm ; diametre : c’est le diamètre qui est donné ; forme : dessin (0 : énoncé seul).
    tirer: function (numero, alea, partie) {
      const e = alea.entier, C = MEP.cylindres5, d = C.dixiemes;
      let m;
      // Un résultat qui vaudrait 0,0 au dixième est écarté.
      do {
        m = numero === 1 ? [e(1, 3), e(2, 10)] : numero === 2 ? [10, d(e(10, 100))] : numero < 5 ? [d(e(10, 100)), d(e(10, 100))] : numero === 5 ? [e(1, 3), d(e(10, 20))]
          : numero === 6 ? [alea.un(['0,1', 1, 10]), alea.un([10, 100])] : numero === 7 ? [e(1, 4), e(2, 10)] : numero === 8 ? [alea.un([10, 100]), d(e(10, 100))] : [d(e(10, 100)), alea.un(['0,01', '0,1', 1])];
      } while (!C.visible(C.coefficient(true, String(m[0]), String(m[1]))));
      return { numero: numero, r: String(m[0]), h: String(m[1]), diametre: numero > 6, tronquee: e(0, 1) === 1, forme: partie.serie[numero] || 0 };
    },
    consigne: function (q) { return commun().consigne(q); },
    temps: function (q) { return commun().temps(q); },
    outils: ['calculatrice-scientifique'],
    outilsPour: function (q, rang) { return rang || [3, 4, 9, 10].indexOf(q.numero) >= 0 ? ['calculatrice-scientifique'] : []; }, // valeur exacte : questions 3, 4, 9 et 10 seulement, comme dans l’original
    calculatrice: { avec: ['π', '²'] },
    figure: function (q, zone) { commun().figure(q, zone); },
    aide: function (zone) { commun().aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
