/*
 * 6N3s2ex5.js — « Effectuer une soustraction posée »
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

  // Le chiffre de tête du premier terme est plus grand que celui du second (fonction b).
  const tete = function (h, b) {
    let x, y;
    do { x = h.d(); y = b(); } while (x <= y);
    return [x, y];
  };
  // Pour chaque question : place possible du chiffre des unités, puis les deux termes.
  const TIRAGES = [
    [2, 3, function (h) { const t = tete(h, h.d); return [[h.d(), h.c(), t[0]], [h.cz(), h.c(), t[1]]]; }],
    [2, 3, function (h) { const t = tete(h, h.d); return [[h.cz(), h.c(), t[0]], [h.d(), h.c(), t[1]]]; }],
    [2, 3, function (h) { const t = tete(h, h.dz); return [[h.cz(), h.d(), h.c(), t[0]], [h.d(), h.c(), h.d(), t[1]]]; }],
    [2, 4, function (h) { const t = tete(h, h.cz); return [[h.cz(), h.d(), h.c(), t[1] ? h.c() : 0, t[0]], [h.d(), h.c(), h.d(), h.c(), t[1]]]; }],
    [3, 5, function (h) { const t = tete(h, h.cz); return [[0, 0, h.c(), h.c(), t[0]], [h.d(), h.c(), h.c(), h.d(), t[1]]]; }]
  ];

  const exo = {
    id: '6N3s2ex5',
    titre: 'Effectuer une soustraction posée',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], place = alea.entier(t[0], t[1]), virgule = numero < 3 ? 'imprimee' : 'saisie';
      const n = t[2](hasard(alea)).map(function (l) { return MEP.posees.nombre(l, place); });
      return { genre: 'difference', partiel: true, a: n[0], b: n[1], virgule: virgule, op: MEP.soustractionPosee(n[0], n[1], { retenues: true, virgule: virgule }) };
    },
    remarques: { vide: 'Effectue la soustraction !', incomplet: 'Réponse incomplète !', ecriture: 'Écris un seul chiffre par case !', virgules: 'Il faut une seule virgule dans ta réponse !' },
    messages: {
      virgule_absente: 'Tu as oublié la virgule dans le résultat !',
      virgule: 'Ta virgule est mal placée !',
      retenues: 'Tu as oublié de prendre en compte les retenues dans le deuxième terme !',
      envers: 'Il faut soustraire les chiffres du deuxième terme à ceux du premier, et pas le contraire !',
      partiel: function (q, reponse) { return MEP.posees.compter(q, reponse) + ' Attention aux retenues !'; },
      faux: function (q, reponse) { return MEP.posees.compter(q, reponse); }
    },
    verifier: function (q, reponse) { return MEP.posees.analyser(q, reponse).code; },
    fautes: function (q, reponse) { return MEP.posees.analyser(q, reponse).fautes; },
    solution: function (q) { return q.op.solution; },
    saisie: function (q) { return q.op.saisie; },
    figure: function (q, zone, champ) { zone.append(q.op.dessin(champ)); },
    exemples: function (q) { return MEP.posees.exemples(q); },
    explication: function (q) {
      const t = MEP.posees.texte;
      return t(q.a) + ' − ' + t(q.b) + ' = ' + q.op.resultat.texte() + ', car ' + q.op.resultat.texte() + ' + ' + t(q.b) + ' = ' + t(q.a) + '.';
    },
    consigne: function (q) {
      const P = MEP.posees, l = [P.p('Effectue cette soustraction. Les cases en pointillés servent aux retenues : tu n’es pas obligé de les remplir.')];
      if (q.virgule === 'saisie') l.push(P.p('N’oublie pas la virgule du résultat : touche « , » juste après le chiffre des unités.'));
      return l;
    },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('On soustrait colonne par colonne, en commençant par la droite. Une case sans chiffre compte pour 0.'),
        P.fixe(MEP.soustractionPosee('64,2', '5,23', { retenues: true })),
        P.liste(['Centièmes : 0 est plus petit que 3. J’ajoute 10 en haut : 10 − 3 = 7. Je retiens 1 en bas, dans la colonne des dixièmes.',
          'Dixièmes : en bas, 2 + 1 = 3. 2 est plus petit que 3 : 12 − 3 = 9. Je retiens 1.', 'Unités : en bas, 5 + 1 = 6. 4 est plus petit que 6 : 14 − 6 = 8. Je retiens 1.', 'Dizaines : 6 − 1 = 5.',
          'La virgule du résultat est sous les autres virgules : 58,97.']),
        P.p('Pour vérifier : 58,97 + 5,23 = 64,2.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
