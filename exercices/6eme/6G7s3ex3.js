/*
 * 6G7s3ex3.js — « Conversions des unités de volume »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Écarts possibles, en nombre d'unités, selon la puissance de dix p. Une question : nombre de chiffres, puis la règle.
  const paliers = function (liste) { return function (p) { return liste.filter(function (l) { return p <= l[0]; })[0][1]; }; };
  const REGLES = {
    1: [1, paliers([[-2, [-2, -1]], [-1, [-2, -1, 1]], [1, [-1, 1]], [2, [-1, 1, 2]], [3, [1, 2]]])],
    2: [2, paliers([[-3, [-1]], [1, [-1, 1]], [3, [1]]]), [-3, 1]],
    3: [2, paliers([[-2, [-2]], [0, []], [3, [2]]]), [-3, -2]],
    4: [2, paliers([[-3, [-2, -1]], [-2, [-2, -1, 1]], [0, [-1, 1]], [1, [-1, 1, 2]], [3, [1, 2]]])],
    5: [3, paliers([[-3, [-1]], [0, [-1, 1]], [3, [1]]]), [-3, 0]],
    6: [3, paliers([[-3, [-2, -1]], [-1, [-1, 1]], [0, [-1, 1, 2]], [3, [1, 2]]])],
    8: [4, paliers([[-4, [-2, -1]], [-1, [-1, 1]], [2, [1, 2]]]), [-4, -1], [0, 2], [-4, 2]]
  };
  REGLES[7] = REGLES[6];
  REGLES[9] = REGLES[10] = REGLES[8];

  const exo = {
    id: '6G7s3ex3',
    titre: 'Conversions des unités de volume',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) {
      const V = MEP.volumes, r = REGLES[numero];
      for (;;) { // unités de mm³ (0) à km³ (6)
        const i = alea.entier(0, 6), b = i === 6 ? r[2] || [-3, 2] : i === 0 ? r[3] || [0, 3] : r[4] || [-3, 3], p = alea.entier(b[0], b[1]);
        const d = r[1](p).filter(function (x) { return i + x >= 0 && i + x <= 6; });
        if (d.length) return V.question(V.chiffres(r[0], alea), p, V.VOLUMES[i], V.VOLUMES[i + alea.un(d)]);
      }
    },
    verifier: function (q, reponse) { return MEP.decimaux.conversion.verifier(q, reponse); },
    solution: function (q) { return MEP.decimaux.conversion.solution(q); },
    exemples: function (q) { return MEP.volumes.exemples(q); },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 24 },
    outils: ['conversion-volumes'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    explication: function (q) { return MEP.volumes.explication(q); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Une unité de volume vaut mille fois l’unité juste plus petite : un cube de 1 dm d’arête contient 10 × 10 × 10 = 1 000 cubes de 1 cm d’arête. Dans le tableau, chaque unité a donc trois colonnes.'),
        h('p', {}, 'Exemple : convertir 20,7 dm³ en cm³, puis en m³.'),
        MEP.volumes.tableau([[['m³', 3], ['dm³', 3], ['cm³', 3]]], ['', '', '', '', '2', '0', '7', '', ''], 5));
      zone.append(h('ol', {}, ['Place le chiffre des unités, 0, dans la colonne de droite de dm³, puis les autres chiffres, un par colonne.', 'Complète avec des zéros jusqu’à la colonne de droite de l’unité demandée.', 'La virgule se place à droite de cette colonne.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, ['On lit ', h('strong', {}, '20,7 dm³ = 20 700 cm³'), ' et ', h('strong', {}, '20,7 dm³ = 0,020 7 m³'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
