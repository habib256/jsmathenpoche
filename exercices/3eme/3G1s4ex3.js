/*
 * 3G1s4ex3.js — « Dans l’espace (pyramide ou cône) - bis »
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
    id: '3G1s4ex3',
    titre: 'Dans l’espace (pyramide ou cône) - bis',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'solides', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs', 'exercices/communs/3G1s3espace'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux ! Vérifie l’égalité des rapports, puis tes calculs.', moitie: 'Faux ! Tu confonds la diagonale du carré et sa moitié.', reste: 'Faux ! Relis bien le nom de la longueur demandée.' },
    // D'abord une demi-diagonale ou une arête, puis des hauteurs partagées ou ajoutées ; un cône de chaque sorte.
    preparer: function (alea) {
      const cone = alea.entier(0, 1);
      let i = 0;
      return [[alea.entier(1, 2), alea.entier(3, 4)]].concat(alea.melange([1, 2, 4, 4]).map(function (t) { return [t, t === 4 ? 3 + (cone + i++) % 2 : alea.entier(5, 6)]; }));
    },
    tirer: function (numero, alea, partie) { return MEP.espace3G1s3.tirer(alea, partie.serie[numero - 1][0], partie.serie[numero - 1][1]); },
    solution: function (q) { const E = MEP.espace3G1s3; return MEP.saisi(MEP.decimal(q.L[E.cas(q).c], 2)); },
    verifier: function (q, r) { return MEP.espace3G1s3.comparer(q, r); },
    exemples: function (q) { return MEP.espace3G1s3.exemples(q); },
    explication: function (q) { return MEP.espace3G1s3.explication(q); },
    consigne: function (q, champ) { return MEP.espace3G1s3.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 6, etiquette: 'Longueur' },
    figure: function (q, zone) { MEP.espace3G1s3.figure(q, zone); },
    aide: function (zone) { MEP.espace3G1s3.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
