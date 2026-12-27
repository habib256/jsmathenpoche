/*
 * 6G7s3ex5.js — « Correspondance entre les unités de volume et les unités de capacité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Écart entre l'unité de volume et celle qui correspond le mieux, selon le nombre de chiffres, le genre d'unité de capacité
  // (A : mL, L, kL ; B : cL, daL ; C : dL, hL) et la puissance de dix : [jusqu'à p, écart le plus petit, le plus grand].
  const ECARTS = {
    1: { A: [[-3,-2,0],[-1,-2,1],[0,-1,1],[2,-1,2],[3,0,2]], B: [[-2,-2,1],[-1,-1,1],[1,-1,2],[2,0,2],[3,0,3]], C: [[-3,-2,1],[-2,-1,1],[0,-1,2],[1,0,2],[3,0,3]] },
    2: { A: [[-3,-2,0],[-2,-2,1],[0,-1,1],[1,-1,2],[3,0,2]], B: [[-3,-1,2],[-1,-1,1],[0,-1,2],[2,0,2],[3,0,3]], C: [[-3,-1,1],[-1,-1,2],[1,0,2],[2,0,3],[3,1,3]] },
    3: { A: [[-3,-2,1],[-1,-1,1],[0,-1,2],[2,0,2],[3,0,3]], B: [[-1,-1,1],[1,0,2],[2,0,3],[3,1,3]], C: [[-3,-1,1],[-2,-1,2],[0,0,2],[1,0,3],[3,1,3]] },
    4: { A: [[-1,-1,1],[2,0,2],[3,1,3]], B: [[-2,-1,1],[1,0,2],[2,1,2],[3,1,3]], C: [[-3,-1,1],[0,0,2],[1,1,2],[3,1,3]] }
  };
  const GENRES = 'ABCABCA', BASES = [1, 1, 1, 2, 2, 2, 3]; // de mL à kL ; cm³, dm³ ou m³

  const exo = {
    id: '6G7s3ex5',
    titre: 'Correspondance entre les unités de volume et les unités de capacité',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    // Questions 1 à 5 : d'une capacité vers un volume ; 6 à 10 : l'inverse, avec les mêmes tirages.
    tirer: function (numero, alea) {
      const V = MEP.volumes, n = Math.min(4, (numero - 1) % 5 + 1);
      for (;;) {
        const c = alea.entier(0, 6), p = alea.entier(-3, 3), e = ECARTS[n][GENRES[c]].filter(function (l) { return p <= l[0]; })[0], v = BASES[c] + alea.entier(e[1], e[2]);
        if (v < 0 || v > 5) continue; // de mm³ à hm³
        const u = [V.CAPACITES[c], V.VOLUMES[v]];
        return V.question(V.chiffres(n, alea), p, u[numero < 6 ? 0 : 1], u[numero < 6 ? 1 : 0]);
      }
    },
    verifier: function (q, reponse) { return MEP.decimaux.conversion.verifier(q, reponse); },
    solution: function (q) { return MEP.decimaux.conversion.solution(q); },
    exemples: function (q) { return MEP.volumes.exemples(q); },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 24 },
    outils: ['conversion-volumes'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    explication: function (q) {
      const c = /L$/.test(q.de[0]) ? q.de : q.vers, egal = c[1] < -3 ? '1 mL = 1 cm³' : c[1] < 0 ? '1 L = 1 dm³' : '1 kL = 1 m³';
      return 'On sait que ' + egal + '. ' + MEP.volumes.explication(q);
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['L’égalité à retenir : ', h('strong', {}, '1 L = 1 dm³'), '. Un litre remplit exactement un cube de 1 dm d’arête. On en déduit 1 mL = 1 cm³ et 1 kL = 1 m³.']),
        h('p', {}, 'Exemple : convertir 53 cL en cm³.'),
        MEP.volumes.tableau([[['m³', 3], ['dm³', 3], ['cm³', 3]], [['', 1], ['', 1], ['kL', 1], ['hL', 1], ['daL', 1], ['L', 1], ['dL', 1], ['cL', 1], ['mL', 1]]], ['', '', '', '', '', '', '5', '3', '0'], 8),
        h('ol', {}, ['Place le chiffre des unités, 3, dans la colonne de l’unité de départ : cL. Pour une unité de volume, prends la colonne de droite des trois.', 'Écris les autres chiffres, un par colonne, et complète avec des zéros jusqu’à la colonne de l’unité demandée.', 'La virgule se place à droite de cette colonne ; elle est inutile après un nombre entier.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, ['On lit ', h('strong', {}, '53 cL = 530 cm³'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
