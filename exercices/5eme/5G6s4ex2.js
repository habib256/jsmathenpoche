/*
 * 5G6s4ex2.js — « Volume d’un cylindre »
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
  const commun = function () { return partage || (partage = MEP.cylindres5.uneReponse(true)); };

  const exo = {
    id: '5G6s4ex2',
    titre: 'Volume d’un cylindre',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'figures', 'solides', 'exercices/communs/numeration', 'exercices/communs/5G6cylindres'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'C’est juste, mais effectue le calcul devant π !' },
    messages: {
      faux: 'Faux !', confusion: 'Tu confonds arrondi et troncature !', approche: 'On ne demande pas la valeur exacte !', rang: 'Regarde bien le rang demandé : le dixième !',
      trois14: 'Avec 3,14, le résultat n’est pas assez précis : utilise la touche π de la calculatrice !', diametre: 'As-tu bien utilisé le rayon ?',
      exacte: 'La valeur exacte s’écrit avec π !', unite: 'Attention aux unités !', autre: 'Tu as calculé l’aire latérale, pas le volume !'
    },
    preparer: function (alea) { return MEP.cylindres5.tirerFormes(alea); },
    // r, h : rayon et hauteur ; ur, uh, u : rangs de leurs unités et de celle du résultat (1 dam … 4 cm) ; mode : valeur demandée.
    tirer: function (numero, alea, partie) {
      const e = alea.entier, C = MEP.cylindres5, d = C.dixiemes;
      let m, ur, uh, u;
      // Un résultat qui vaudrait 0,0 au dixième est écarté.
      do {
        m = numero === 1 ? [e(1, 3), e(2, 10)] : numero === 2 ? [10, d(e(10, 100))] : numero === 4 || numero === 7 || numero === 9 ? [e(2, 10), e(2, 10)]
          : numero === 5 ? [d(e(10, 100)), alea.un([5, 50])] : numero === 6 ? [d(e(10, 100)), alea.un(['0,01', '0,1', 1])] : [d(e(10, 100)), d(e(10, 100))];
        do { uh = e(1, 4); ur = e(1, 4); } while (ur === uh || Math.abs(ur - uh) > 2);
        if (numero < 7) ur = uh;
        // La plus grande des deux unités, sauf si le volume devenait trop petit.
        u = Math.min(ur, uh);
        if (ur - uh === 2 && C.coefficient(true, C.convertir(m[0], ur, u), m[1]).compare(MEP.nb('0,04')) < 0) u = ur;
      } while (!C.visible(C.coefficient(true, C.convertir(m[0], ur, u), C.convertir(m[1], uh, u))));
      return { r: String(m[0]), h: String(m[1]), ur: ur, uh: uh, u: u, diametre: [4, 5, 6, 9, 10].indexOf(numero) >= 0, mode: alea.un(['arrondie', 'tronquee', 'exacte']), forme: partie.serie[numero] || 0 };
    },
    verifier: function (q, r) { return commun().verifier(q, r); },
    solution: function (q) { return commun().solution(q); },
    autresJustes: function (q) { return commun().autresJustes(q); },
    exemples: function (q) { return commun().exemples(q); },
    explication: function (q) { return commun().explication(q); },
    consigne: function (q, champ) { return commun().consigne(q, champ); },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',×π '); }, max: 16, etiquette: 'Résultat' },
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²'] },
    figure: function (q, zone) { commun().figure(q, zone); },
    aide: function (zone) { commun().aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
