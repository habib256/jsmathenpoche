/*
 * 6N1s2ex3.js — « 9 est le chiffre des… »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : nombre de chiffres moins un, places possibles de la virgule, position la plus à gauche possible du 9.
  const TIRAGES = [[1, 1, 1, 1], [2, 1, 2, 2], [3, 1, 3, 3], [3, 1, 3, 3], [4, 1, 3, 3], [4, 1, 3, 3], [5, 1, 3, 4], [5, 2, 5, 2], [6, 3, 5, 4], [7, 3, 6, 4]];
  const NB_CHOIX = 6;

  const exo = {
    id: '6N1s2ex3',
    titre: '9 est le chiffre des…',
    outils: ['tableau-decimaux'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut choisir une réponse dans la liste !' },
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], fin = t[0], virgule = alea.entier(t[1], t[2]), neuf = alea.entier(0, t[3]), chiffres = [];
      for (let i = 0; i <= fin; i++) chiffres.push(i === neuf ? 9 : alea.entier(i === 0 || i === fin && numero > 1 ? 1 : 0, 8));
      const haut = alea.entier(Math.max(3, neuf), 5) - virgule, choix = []; // six rangs qui se suivent, dont celui du 9
      for (let r = haut; r > haut - NB_CHOIX; r--) choix.push(r);
      return { chiffres: chiffres, virgule: virgule, rang: neuf - virgule, choix: choix };
    },
    nombre: function (q) { return MEP.decimal(MEP.numeration.coller(q.chiffres), q.virgule).texte(); },
    verifier: function (q, reponse) { return !reponse ? 'vide' : Number(reponse) === q.rang ? 'juste' : 'faux'; },
    solution: function (q) { return String(q.rang); },
    explication: function (q) { return 'Dans ' + exo.nombre(q) + ', 9 est le chiffre des ' + MEP.decimaux.rang(q.rang) + '.'; },
    consigne: function (q) { return 'Dans le nombre ' + exo.nombre(q) + ', le chiffre 9 est le chiffre des {reponse}'; },
    saisie: function (q) {
      return { type: 'champs', champs: { reponse: { choix: q.choix.map(function (r) { return [String(r), MEP.decimaux.rang(r)]; }) } } };
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Pars de la virgule. Exemple avec ', h('strong', {}, '305,276'), ' :']));
      MEP.decimaux.aideRangs(zone);
      zone.append(h('ul', {}, ['Vers la gauche : unités, dizaines, centaines, unités de mille…', 'Vers la droite : dixièmes, centièmes, millièmes, dix-millièmes, cent-millièmes…'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Ici, 7 est le deuxième chiffre après la virgule : c’est le chiffre des centièmes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
