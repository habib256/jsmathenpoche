/*
 * 6N1s1ex2.js — « Quel est le chiffre des… ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : longueurs possibles, plus petit rang demandé, chiffres de droite tirés librement
  // (tous les autres sont différents). Relevé dans le programme d'origine.
  const TIRAGES = [[2, 2, 0, 0], [3, 3, 0, 0], [4, 5, 1, 0], [4, 5, 2, 0], [6, 6, 2, 0], [7, 8, 0, 0], [7, 8, 4, 0], [10, 10, 4, 1], [10, 11, 4, 2], [12, 12, 6, 3]];

  const exo = {
    id: '6N1s1ex2',
    titre: 'Quel est le chiffre des… ?',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration'],
    outils: ['tableau'],
    messages: { absent: 'Ce chiffre n’est pas dans le nombre !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], longueur = alea.entier(t[0], t[1]), libres = t[3];
      const tete = alea.entier(1, 9);
      const milieu = alea.parmi(longueur - libres - 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (c) { return c !== tete; }));
      const chiffres = [];
      while (chiffres.length < libres) chiffres.push(alea.entier(0, 9));
      return { chiffres: chiffres.concat(milieu, tete), rang: alea.entier(t[2], longueur - 1) };
    },
    nombre: function (q) { return MEP.nb(MEP.numeration.coller(q.chiffres)).texte(); },
    verifier: function (q, reponse) {
      if (!reponse) return 'vide';
      if (Number(reponse) === q.chiffres[q.rang]) return 'juste';
      return q.chiffres.indexOf(Number(reponse)) < 0 ? 'absent' : 'faux';
    },
    solution: function (q) { return String(q.chiffres[q.rang]); },
    explication: function (q) { return 'Dans ' + exo.nombre(q) + ', le chiffre des ' + MEP.numeration.RANGS[q.rang] + ' est ' + q.chiffres[q.rang] + '.'; },
    consigne: function (q) { return 'Dans le nombre ' + exo.nombre(q) + ', le chiffre des ' + MEP.numeration.RANGS[q.rang] + ' est : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { reponse: { max: 1, classe: 'chiffre' } } },
    aide: function (zone) {
      const h = MEP.html, ligne = function (b, l) { return h('tr', {}, l.map(function (c, i) { return h(b, { 'class': i % 3 === 2 ? 'fin-classe' : '' }, c); })); };
      zone.append(h('p', {}, ['Place le nombre dans un tableau, un chiffre par colonne, en partant de la droite. Exemple avec ', h('strong', {}, MEP.nb(4508267).texte()), ' :']),
        h('table', { 'class': 'numeration' }, [
          h('tr', {}, ['millions', 'mille', 'unités'].map(function (c) { return h('th', { colspan: 3, 'class': 'fin-classe' }, c); })),
          ligne('th', ['c', 'd', 'u', 'c', 'd', 'u', 'c', 'd', 'u']), ligne('td', ['', '', '4', '5', '0', '8', '2', '6', '7'])]),
        h('p', {}, 'c : centaines, d : dizaines, u : unités.'),
        h('p', {}, 'On lit : 6 est le chiffre des dizaines, 8 celui des unités de mille, 5 celui des centaines de mille.'),
        h('p', {}, 'Le bouton « Tableau de numération » te donne un tableau vide pour ton nombre.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
