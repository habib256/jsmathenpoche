/*
 * 6N1s2ex2.js — « Quel est le chiffre des… ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : nombre de chiffres moins un, places possibles de la virgule, positions demandées (0 : dernier chiffre).
  const TIRAGES = [[1, 1, 1, 0, 1], [2, 1, 2, 0, 2], [3, 1, 3, 0, 3], [3, 2, 3, 0, 3], [3, 3, 3, 0, 3], [4, 1, 3, 0, 4], [4, 1, 3, 0, 4], [5, 2, 5, 1, 3], [5, 3, 5, 0, 3], [6, 3, 6, 0, 3]];

  const exo = {
    id: '6N1s2ex2',
    titre: 'Quel est le chiffre des… ?',
    outils: ['tableau-decimaux'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut écrire une réponse !' },
    messages: {
      symetrique: function (q) { return 'Faux ! Tu confonds ' + MEP.decimaux.rang(q.rang) + ' et ' + MEP.decimaux.rang(-q.rang) + ' !'; },
      faux: 'Faux !'
    },
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], fin = t[0], virgule = alea.entier(t[1], t[2]);
      // Des chiffres tous différents ; ni le dernier, ni le premier (sauf s'il est seul devant la virgule) n'est 0.
      let c;
      do c = alea.parmi(fin + 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); while (!c[0] || !c[fin] && fin !== virgule);
      return { chiffres: c, virgule: virgule, rang: alea.entier(t[3], t[4]) - virgule };
    },
    nombre: function (q) { return MEP.decimal(MEP.numeration.coller(q.chiffres), q.virgule).texte(); },
    verifier: function (q, reponse) {
      if (!reponse) return 'vide';
      if (Number(reponse) === q.chiffres[q.rang + q.virgule]) return 'juste';
      return Number(reponse) === q.chiffres[q.virgule - q.rang] ? 'symetrique' : 'faux';
    },
    solution: function (q) { return String(q.chiffres[q.rang + q.virgule]); },
    explication: function (q) { return 'Dans ' + exo.nombre(q) + ', le chiffre des ' + MEP.decimaux.rang(q.rang) + ' est ' + exo.solution(q) + '.'; },
    consigne: function (q) { return 'Dans le nombre ' + exo.nombre(q) + ', le chiffre des ' + MEP.decimaux.rang(q.rang) + ' est : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { reponse: { max: 1, classe: 'chiffre' } } },
    exemples: function (q) { const c = q.chiffres[q.virgule - q.rang]; return q.rang && c !== undefined ? [[String(c), 'symetrique']] : []; },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Repère la virgule : le chiffre des unités est juste avant. Exemple avec ', h('strong', {}, '305,276'), ' :']));
      MEP.decimaux.aideRangs(zone);
      zone.append(h('ul', {}, ['À gauche des unités : les dizaines, les centaines, les unités de mille…', 'À droite de la virgule : les dixièmes, les centièmes, les millièmes, les dix-millièmes…'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Ne confonds pas : ici, 0 est le chiffre des dizaines et 2 est le chiffre des dixièmes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
