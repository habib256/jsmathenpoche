/*
 * 6N1s1ex3.js — « 9 est le chiffre des… »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : longueurs possibles, plus petit rang possible du chiffre 9.
  const TIRAGES = [[2, 2, 0], [3, 3, 0], [4, 5, 0], [4, 5, 1], [6, 6, 0], [7, 8, 0], [8, 8, 0], [9, 9, 3], [10, 11, 0], [12, 12, 7]];
  const NB_CHOIX = 6;

  const exo = {
    id: '6N1s1ex3',
    titre: '9 est le chiffre des…',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration'],
    outils: ['tableau'],
    messages: { classe: 'Le 9 n’est pas dans cette classe !', faux: 'Faux !' },
    remarques: { vide: 'Il faut choisir une réponse dans la liste !' },
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], longueur = alea.entier(t[0], t[1]);
      // Le rang est toujours dans la liste proposée (les six rangs les plus hauts).
      const rang = alea.entier(Math.max(t[2], longueur - NB_CHOIX), longueur - 1), chiffres = [];
      for (let i = 0; i < longueur; i++) chiffres.push(i === rang ? 9 : alea.entier(i === longueur - 1 ? 1 : 0, 8));
      const haut = Math.max(NB_CHOIX, longueur) - 1, choix = [];
      for (let r = haut; r > haut - NB_CHOIX; r--) choix.push(r);
      return { chiffres: chiffres, rang: rang, choix: choix };
    },
    nombre: function (q) { return MEP.nb(MEP.numeration.coller(q.chiffres)).texte(); },
    verifier: function (q, reponse) {
      if (!reponse) return 'vide';
      const r = Number(reponse);
      return r === q.rang ? 'juste' : Math.floor(r / 3) !== Math.floor(q.rang / 3) ? 'classe' : 'faux';
    },
    solution: function (q) { return String(q.rang); },
    explication: function (q) { return 'Dans ' + exo.nombre(q) + ', 9 est le chiffre des ' + MEP.numeration.RANGS[q.rang] + '.'; },
    consigne: function (q) { return 'Dans le nombre ' + exo.nombre(q) + ', le chiffre 9 est le chiffre des {reponse}'; },
    saisie: function (q) {
      return { type: 'champs', champs: { reponse: { choix: q.choix.map(function (r) { return [String(r), MEP.numeration.RANGS[r]]; }) } } };
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('ol', {}, [
        'Repère la classe du 9 : en partant de la droite, on trouve les unités, puis les mille, les millions, les milliards.',
        'Dans cette classe de trois chiffres, regarde sa place : à droite l’unité, au milieu la dizaine, à gauche la centaine.'
      ].map(function (t) { return h('li', {}, t); })),
      h('p', {}, ['Exemple : dans ', h('strong', {}, MEP.nb(1493205).texte()), ', le 9 est dans la classe des mille, au milieu. C’est le chiffre des dizaines de mille.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
