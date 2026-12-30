/*
 * 4G1s3ex4.js — « La bonne relation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // f = [membre de gauche, membre de droite], chaque membre étant une liste de côtés, avec s le sommet de l'angle droit.
  const exo = {
    id: '4G1s3ex4',
    titre: 'La bonne relation',
    questions: 5,
    essais: 1,
    modules: ['nombres', 'figures', 'choix', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux ! Cherche d’abord l’hypoténuse.' },
    // Questions 1 et 2 : la somme est à gauche ; 3 et 4 : elle est à droite ; 5 : les deux formes sont mélangées.
    tirer: function (numero, alea) {
      const l = MEP.g3.lettres(alea, 3, 3), s = l[2], ecrire = function (n) { return alea.un([n, n[1] + n[0]]); };
      const formes = numero < 3 ? [0, 0, 0] : numero < 5 ? [1, 1, 1] : alea.melange(alea.un([[0, 0, 1], [0, 1, 1]]));
      const cotes = [ecrire(l[0] + l[1]), ecrire(l[0] + s), ecrire(s + l[1])]; // l'hypoténuse d'abord
      const relation = function (rang, forme) { // rang du côté pris comme hypoténuse
        const autres = alea.melange([0, 1, 2].filter(function (i) { return i !== rang; })).map(function (i) { return cotes[i] + '²'; }).join(' + ');
        return forme ? cotes[rang] + '² = ' + autres : autres + ' = ' + cotes[rang] + '²';
      };
      return { l: l, relations: [0, 1, 2].map(function (i) { return relation(i, formes[i]); }), ordre: alea.melange([0, 1, 2]), points: MEP.g41.triangleRectangle(alea, 2) };
    },
    verifier: function (q, r) { return !r ? 'vide' : r === 'r0' ? 'juste' : 'faux'; },
    solution: function () { return 'r0'; },
    explication: function (q) {
      const nom = q.l.join(''), svg = MEP.g3.feuille(MEP.html('div'), [40, 20, 640, 360], 'Triangle ' + nom + ' rectangle en ' + q.l[2], 'schema');
      svg.style.maxHeight = '30vh';
      MEP.g3.dessiner(svg, { points: MEP.g41.nommer(q.l, q.points), polygones: [nom], droits: [MEP.g41.angle(q.l, 2)] });
      return ['Le triangle ' + nom + ' est rectangle en ' + q.l[2] + ', donc [' + q.l[0] + q.l[1] + '] est l’hypoténuse. D’après le théorème de Pythagore, son carré est égal à la somme des carrés des deux autres côtés : ' + q.relations[0] + '.', svg];
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Le triangle ' + q.l.join('') + ' est rectangle en ' + q.l[2] + '. Quelle est la bonne égalité ?'), champ('reponse')];
    },
    saisie: { type: 'choix', choix: function (q) { return q.ordre.map(function (i) { return ['r' + i, q.relations[i]]; }); } },
    aide: function (zone) {
      MEP.g41.aideVocabulaire(zone);
      zone.append(MEP.html('p', {}, 'Théorème de Pythagore : dans un triangle rectangle, le carré de la longueur de l’hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés. Pour KLM : KM² = LK² + LM².'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
