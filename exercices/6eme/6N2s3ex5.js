/*
 * 6N2s3ex5.js — « Additions à trous (posées) »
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
    id: '6N2s3ex5',
    titre: 'Additions à trous (posées)',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      // c : un chiffre ; d : un chiffre non nul. Chiffres de droite à gauche ; trous : rangs des cases vides (0 à droite).
      const c = function () { return alea.entier(0, 9); }, d = function () { return alea.entier(1, 9); }, n = MEP.posees.nombre;
      let lignes = [
        function () { return [[n([c(), c(), d()]), []], [n([c(), d()]), 'tout']]; },
        function () { return [[n([c(), c(), d()]), [0]], [n([c(), c(), d()]), [2]]]; },
        function () { return [[n([c(), c(), c(), d()]), [1, 3]], [n([c(), c(), d()]), [0, 2]]]; },
        function () { return [[n([c(), c(), d()]), [0, 2]], [n([c(), c(), c(), d()]), [1, 3]]]; },
        function () { return [[n([c(), c(), c(), c(), d()]), [2, 4]], [n([c(), c(), c(), d()]), [1, 3]], [n([c(), c(), d()]), [0]]]; }
      ][numero - 1]();
      if (numero > 1) lignes = alea.melange(lignes);
      const trous = {};
      lignes.forEach(function (l, i) { trous[i] = l[1]; });
      if (numero === 2) trous.resultat = [1];
      const termes = lignes.map(function (l) { return l[0]; });
      return { genre: 'somme', termes: termes, op: MEP.additionPosee(termes, { retenues: true, trous: trous }) };
    },
    remarques: { vide: 'Complète l’addition !', incomplet: 'Réponse incomplète !', ecriture: 'Écris un seul chiffre par case !' },
    messages: {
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
    consigne: function () { return MEP.posees.p('Trouve les chiffres qui manquent dans cette addition. Les cases en pointillés servent aux retenues : tu n’es pas obligé de les remplir.'); },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('On commence par la colonne de droite. On cherche chaque fois le chiffre qui manque. Exemple :'),
        MEP.grille([{ cellules: ['', '3', '4', '8'] }, { cellules: ['+', '?', '6', '?'] }, { cellules: ['', '9', '1', '3'], classe: 'trait' }]),
        P.liste(['Unités : 8 + ? se termine par 3. 8 + 5 = 13. Le chiffre est 5 et je retiens 1.',
          'Dizaines : 1 + 4 + 6 = 11. On trouve bien 1 et je retiens 1.',
          'Centaines : avec la retenue, 1 + 3 = 4. 4 + ? = 9 : le chiffre est 5.']),
        P.p('On vérifie : 348 + 565 = 913.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
