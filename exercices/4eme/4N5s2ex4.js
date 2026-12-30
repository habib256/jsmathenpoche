/*
 * 4N5s2ex4.js — « Solutions particulières »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Questions 1 et 2 : ax + b = ax + c avec b différent de c. Questions 3 et 4 : b = c. Question 5 : conclusion.
  const exo = {
    id: '4N5s2ex4',
    titre: 'Solutions particulières',
    questions: 5,
    essais: 1,
    modules: ['champs', 'choix', 'exercices/communs/4N5ecriture'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !' },
    preparer: function (alea) {
      const e = [1, 2].map(function () { return { a: alea.entier(2, 9), b: alea.entier(2, 9), x: MEP.eq.lettre(alea) }; });
      do e[0].c = alea.entier(2, 9); while (e[0].c === e[0].b);
      e[1].c = e[1].b;
      return e;
    },
    tirer: function (numero, alea, partie) {
      return Object.assign({ genre: numero, ordre: alea.melange(['1', '2', '3']) }, numero < 5 ? partie.serie[numero < 3 ? 0 : 1] : {});
    },
    equation: function (q) { return '$' + q.a + q.x + ' + ' + q.b + ' = ' + q.a + q.x + ' + ' + q.c + '$'; },
    propositions: function (q) {
      const e = exo.equation(q), x = '$' + q.x + '$';
      if (q.genre === 5) return ['l’équation ne possède pas de solution (aucun nombre n’est solution).', 'l’équation possède une infinité de solutions (tous les nombres sont solutions).', 'l’équation n’a qu’une solution, mais on ne sait pas la déterminer.'];
      return [
        q.genre === 2 ? 'Autrement dit, pour certaines valeurs de ' + x + ' (' + q.b + ' ou ' + q.c + '), l’égalité ' + e + ' est vérifiée.' : 'Autrement dit, la solution de l’équation est ' + q.b + '.',
        q.genre === 2 ? 'Autrement dit, il n’existe aucune valeur du nombre ' + x + ' pour laquelle l’égalité ' + e + ' est vérifiée.' : 'Autrement dit, quelle que soit la valeur du nombre ' + x + ', l’égalité ' + e + ' est vérifiée.',
        'Autrement dit, cette équation ne comporte pas de terme en ' + x + ' : c’est donc que ' + x + ' vaut 0.'
      ];
    },
    verifier: function (q, r) {
      if (q.genre % 2 === 0) return !r ? 'vide' : r === '2' ? 'juste' : 'faux';
      if (!r.un && !r.deux) return 'vide';
      if (!r.un || !r.deux) return 'incomplet';
      if (q.genre === 5) return r.un === '1' && r.deux === '2' ? 'juste' : 'faux';
      const u = MEP.eq.entier(r.un), d = MEP.eq.entier(r.deux);
      return u === q.b && d === q.c || u === q.c && d === q.b ? 'juste' : 'faux';
    },
    solution: function (q) { return q.genre === 5 ? { un: '1', deux: '2' } : q.genre % 2 ? { un: String(q.b), deux: String(q.c) } : '2'; },
    autresJustes: function (q) { return q.genre === 1 ? [{ un: String(q.c), deux: String(q.b) }] : []; },
    explication: function (q) {
      const t = q.a + q.x;
      if (q.genre % 2 === 0) {
        return MEP.eq.m('L’égalité $' + q.b + ' = ' + q.c + '$ est ' + (q.genre === 2 ? 'toujours fausse' : 'toujours vraie') + '. La valeur de $' + q.x + '$ n’y change rien : ' +
          (q.genre === 2 ? 'aucun nombre n’est solution.' : 'tous les nombres sont solutions.'));
      }
      if (q.genre === 5) return 'Égalité impossible : aucun nombre n’est solution. Égalité toujours vraie : tous les nombres sont solutions.';
      return MEP.eq.m('$' + t + ' + ' + q.b + ' − ' + t + ' = ' + t + ' + ' + q.c + ' − ' + t + '$, d’où $' + q.b + ' = ' + q.c + '$.');
    },
    consigne: function (q, champ) {
      const E = MEP.eq, e = q.genre < 5 && exo.equation(q);
      if (q.genre === 5) {
        return [E.para('Coche pour chaque phrase la bonne proposition.'), E.para('1. Si la résolution d’une équation conduit à une égalité impossible, alors…'), champ('un'),
          E.para('2. Si la résolution d’une équation conduit à une égalité toujours vraie, alors…'), champ('deux')];
      }
      if (q.genre % 2 === 0) return [E.para('Quelle que soit la valeur du nombre $' + q.x + '$, l’égalité ' + e + ' conduit à l’égalité $' + q.b + ' = ' + q.c + '$.'), E.para('Coche la bonne proposition :')];
      return [E.para('On résout l’équation d’inconnue $' + q.x + '$ :'), E.para(e, null, 'bilan'), E.para('En soustrayant $' + q.a + q.x + '$ à chaque membre, on obtient l’égalité suivante :'), E.para('{un} = {deux}', champ)];
    },
    saisie: function (q) {
      if (q.genre === 1 || q.genre === 3) return { type: 'champs', touches: '1234567890'.split(''), max: 3, champs: { un: { etiquette: 'Membre de gauche' }, deux: { etiquette: 'Membre de droite' } } };
      const p = exo.propositions(q), choix = function () { return q.ordre.map(function (c) { return [c, MEP.eq.libelle(p[c - 1])]; }); };
      return q.genre === 5 ? { type: 'choix', groupes: { un: { etiquette: 'Égalité impossible', choix: choix }, deux: { etiquette: 'Égalité toujours vraie', choix: choix } } } : { type: 'choix', choix: choix };
    },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(E.para('Deux exemples d’équations où l’inconnue disparaît :'), E.liste([
        '$t + 1 = t + 12$. On soustrait $t$ à chaque membre : il reste $1 = 12$. Essaie avec $t = 0$, puis $t = 10$ : l’égalité est-elle parfois vraie ?',
        '$t + 13 = t + 13$. On soustrait $t$ à chaque membre : il reste $13 = 13$. Essaie avec $t = 0$, puis $t = 10$ : l’égalité est-elle parfois fausse ?'
      ]), E.para('Ce sont les nombres restants qui décident, pas la valeur de $t$. Un nombre est solution si l’égalité est vraie quand on remplace $t$ par ce nombre.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
