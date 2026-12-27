/*
 * 6N3s3ex1.js — « Compléter une addition posée »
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

  // Pour chaque question : place possible du chiffre des unités, [chiffres, rangs des cases vides] de chaque terme, cases vides du résultat.
  const TIRAGES = [
    [2, 2, function (h) { return [[[h.c(), h.c(), h.d()], []], [[h.d(), h.c()], [0, 1]]]; }],
    [2, 3, function (h, p) { const t = p === 3 ? h.c : h.d; return [[[h.d(), h.c(), t()], [0, 2]], [[p === 3 ? h.cz() : h.d(), h.d(), t()], [1]]]; }],
    [2, 4, function (h, p) {
      return [[[h.d(), h.c(), p === 2 ? h.d() : h.c(), p === 4 ? h.c() : h.cz()], [0, 2]], [[p === 2 ? h.d() : h.cz(), h.d(), h.c(), p === 4 ? h.c() : h.d()], [1, 3]]];
    }],
    [2, 4, function (h, p) {
      const trois = p === 2 ? h.d : h.c, quatre = p === 4 ? h.c : h.cz;
      return [[[h.d(), h.c(), trois(), quatre()], [0]], [[h.d(), h.c(), trois(), quatre()], [1]], [[h.dz(), h.d(), h.c(), p === 4 ? h.c() : h.d()], [2]]];
    }, [3]],
    [3, 4, function (h, p) {
      return [[[h.d(), h.c(), h.c(), p === 3 ? h.d() : h.c(), h.cz()], [1, 3]], [[h.d(), h.c(), h.c(), p === 3 ? h.cz() : h.c()], [0]], [[h.cz(), h.d(), h.c(), h.c(), h.d()], [2, 4]]];
    }]
  ];

  const exo = {
    id: '6N3s3ex1',
    titre: 'Compléter une addition posée',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], virgule = numero < 3 ? 'imprimee' : 'saisie';
      return MEP.posees.sansZeroFinal(function () {
        const place = alea.entier(t[0], t[1]), trous = {};
        const lignes = alea.melange(t[2](hasard(alea), place)), termes = lignes.map(function (l) { return MEP.posees.nombre(l[0], place); });
        lignes.forEach(function (l, i) { trous[i] = l[1]; });
        if (t[3]) trous.resultat = t[3];
        return { genre: 'somme', termes: termes, place: place, virgule: virgule, op: MEP.additionPosee(termes, { retenues: true, virgule: virgule, trous: trous }) };
      });
    },
    remarques: { vide: 'Complète l’addition !', incomplet: 'Réponse incomplète !', ecriture: 'Écris un seul chiffre par case !', virgules: 'Il faut une seule virgule dans ta réponse !' },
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
      const P = MEP.posees, l = [P.p('Trouve les chiffres qui manquent dans cette addition. Les cases en pointillés servent aux retenues : tu n’es pas obligé de les remplir.')];
      if (q.virgule === 'saisie') l.push(P.p('Écris aussi les virgules qui manquent : touche « , » juste après le chiffre des unités.'));
      return l;
    },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('On commence par la colonne de droite. On cherche chaque fois le chiffre qui manque. Exemple :'),
        MEP.grille([{ cellules: ['', '3', '4,', '8'] }, { cellules: ['+', '?', '6,', '?'] }, { cellules: ['', '9', '1,', '3'], classe: 'trait' }]),
        P.liste(['Dixièmes : 8 + ? se termine par 3. 8 + 5 = 13. Le chiffre est 5 et je retiens 1.', 'Unités : 1 + 4 + 6 = 11. On trouve bien 1 et je retiens 1.', 'Dizaines : avec la retenue, 1 + 3 = 4. 4 + ? = 9 : le chiffre est 5.']),
        P.p('On vérifie : 34,8 + 56,5 = 91,3. Les virgules sont l’une sous l’autre.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
