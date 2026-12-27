/*
 * 6N3s2ex4.js — « Effectuer une addition posée »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Chiffres au hasard, de droite à gauche. c : de 0 à 9 ; d : de 1 à 9 ; cz : c, ou 0 une fois sur deux ; dz : d, ou 0 une fois sur deux.
  const hasard = function (alea) {
    const c = function () { return alea.entier(0, 9); }, d = function () { return alea.entier(1, 9); };
    return { c: c, d: d, cz: function () { return c() * alea.entier(0, 1); }, dz: function () { return d() * alea.entier(0, 1); } };
  };

  // Pour chaque question : place possible du chiffre des unités (2 : un chiffre après la virgule), puis les termes.
  const TIRAGES = [
    [2, 2, function (h) { return [[h.c(), h.c(), h.d()], [h.d(), h.c()]]; }],
    [2, 3, function (h, p) { const t = p === 3 ? h.c : h.d; return [[h.d(), h.c(), t()], [h.dz(), h.d(), t()]]; }],
    [2, 4, function (h, p) { return [[h.d(), h.c(), p === 2 ? h.d() : h.c(), p === 4 ? h.c() : h.cz()], [h.dz(), h.d(), h.c(), p === 4 ? h.c() : h.d()]]; }],
    [2, 4, function (h, p) {
      const trois = p === 2 ? h.d : h.c, quatre = p === 4 ? h.c : h.cz;
      return [[h.d(), h.c(), trois(), quatre()], [h.d(), h.c(), trois(), quatre()], [h.dz(), h.d(), h.c(), p === 4 ? h.c() : h.d()]];
    }],
    [3, 4, function (h, p) {
      return [[h.d(), h.c(), h.c(), p === 3 ? h.d() : h.c(), h.cz()], [h.d(), h.c(), h.c(), p === 3 ? h.cz() : h.c()], [h.cz(), h.d(), h.c(), h.c(), h.d()]];
    }]
  ];

  const exo = {
    id: '6N3s2ex4',
    titre: 'Effectuer une addition posée',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], place = alea.entier(t[0], t[1]), virgule = numero < 3 ? 'imprimee' : 'saisie';
      const termes = alea.melange(t[2](hasard(alea), place).map(function (l) { return MEP.posees.nombre(l, place); }));
      return { genre: 'somme', termes: termes, virgule: virgule, op: MEP.additionPosee(termes, { retenues: true, virgule: virgule }) };
    },
    remarques: { vide: 'Effectue l’addition !', incomplet: 'Réponse incomplète !', ecriture: 'Écris un seul chiffre par case !', virgules: 'Il faut une seule virgule dans ta réponse !' },
    messages: {
      virgule_absente: 'Tu as oublié la virgule dans le résultat !',
      virgule: 'Ta virgule est mal placée !',
      retenues: function (q, reponse) { return MEP.posees.compter(q, reponse) + ' Attention aux retenues !'; },
      faux: function (q, reponse) { return MEP.posees.compter(q, reponse); }
    },
    verifier: function (q, reponse) { return MEP.posees.analyser(q, reponse).code; },
    fautes: function (q, reponse) { return MEP.posees.analyser(q, reponse).fautes; },
    solution: function (q) { return q.op.solution; },
    saisie: function (q) { return q.op.saisie; },
    figure: function (q, zone, champ) { zone.append(q.op.dessin(champ)); },
    exemples: function (q) { return MEP.posees.exemples(q); },
    explication: function (q) { return MEP.posees.addition(q.op, q.termes); },
    consigne: function (q) {
      const P = MEP.posees, l = [P.p('Effectue cette addition. Les cases en pointillés servent aux retenues : tu n’es pas obligé de les remplir.')];
      if (q.virgule === 'saisie') l.push(P.p('N’oublie pas la virgule du résultat : touche « , » juste après le chiffre des unités.'));
      return l;
    },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('On additionne colonne par colonne, en commençant par la droite. Une case sans chiffre compte pour 0.'),
        P.fixe(MEP.additionPosee(['27,85', '6,4'], { retenues: true })),
        P.liste(['Centièmes : 5 + 0 = 5.', 'Dixièmes : 8 + 4 = 12. J’écris 2 et je retiens 1.', 'Unités : 1 + 7 + 6 = 14. J’écris 4 et je retiens 1.', 'Dizaines : 1 + 2 = 3.',
          'La virgule du résultat est sous les autres virgules, juste après le chiffre des unités : 34,25.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
