/*
 * 6N1s2ex9.js — « Devinettes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Questions 2 à 5 : les devinettes de l'original, [réponse, phrases].
  const SOMME = function (s) { return 'La somme de tous mes chiffres est ' + s + '.'; };
  const C = function (rang) { return 'Mon chiffre des ' + rang + ' est '; };
  const ENTIERE = function (n, d) { return ['Ma partie entière est ' + n + '.', 'Ma partie décimale a ' + d + ' chiffres.']; };
  const MILLE = function (d) { return ['Je suis un nombre inférieur à 1\u00a0000.', 'Ma partie décimale a ' + d + ' chiffres.']; };
  const DEVINETTES = {
    2: [
      ['24,248', ENTIERE(24, 'trois').concat(C('centièmes') + '4.', C('millièmes') + 'le double de celui des centièmes.', C('dixièmes') + 'la moitié de celui des centièmes.')],
      ['45,421', ENTIERE(45, 'trois').concat(C('centièmes') + '2.', C('dixièmes') + 'le double de celui des centièmes.', C('millièmes') + 'la moitié de celui des centièmes.')],
      ['124,412', ENTIERE(124, 'trois').concat(C('millièmes') + '2.', C('dixièmes') + 'le double de celui des millièmes.', C('centièmes') + 'la moitié de celui des millièmes.')],
      ['65,284', ENTIERE(65, 'trois').concat(C('millièmes') + '4.', C('centièmes') + 'le double de celui des millièmes.', C('dixièmes') + 'la moitié de celui des millièmes.')],
      ['87,482', ENTIERE(87, 'trois').concat(C('dixièmes') + '4.', C('centièmes') + 'le double de celui des dixièmes.', C('millièmes') + 'la moitié de celui des dixièmes.')]
    ],
    3: [
      ['54,6372', ENTIERE(54, 'quatre').concat(C('dix-millièmes') + '2.', C('dixièmes') + 'le triple de celui des dix-millièmes.', C('centièmes') + 'la moitié de celui des dixièmes.', SOMME(27))],
      ['212,9183', ENTIERE(212, 'quatre').concat(C('dix-millièmes') + '3.', C('dixièmes') + 'le triple de celui des dix-millièmes.', C('centièmes') + 'le tiers de celui des dix-millièmes.', SOMME(26))],
      ['8,9634', ENTIERE(8, 'quatre').concat(C('dixièmes') + '9.', C('millièmes') + 'le tiers de celui des dixièmes.', C('centièmes') + 'le double de celui des millièmes.', SOMME(30))],
      ['91,3211', ENTIERE(91, 'quatre').concat(C('dixièmes') + '3.', C('millièmes') + 'le tiers de celui des dixièmes.', C('centièmes') + 'le double de celui des millièmes.', SOMME(17))],
      ['333,0421', ENTIERE(333, 'quatre').concat(C('centièmes') + '4.', C('dix-millièmes') + 'le quart de celui des centièmes.', C('millièmes') + 'la moitié de celui des centièmes.', SOMME(16))]
    ],
    4: [
      ['851,94', MILLE('deux').concat(C('centaines') + '8.', C('centièmes') + 'la moitié de celui des centaines.', C('unités') + '1.', C('dixièmes') + 'la somme de celui des centaines et de celui des unités.', SOMME(27))],
      ['405,92', MILLE('deux').concat(C('centaines') + '4.', C('centièmes') + 'la moitié de celui des centaines.', C('unités') + '5.', C('dixièmes') + 'la somme de celui des centaines et de celui des unités.', SOMME(20))],
      ['154,52', MILLE('deux').concat(C('centièmes') + '2.', C('centaines') + 'la moitié de celui des centièmes.', C('unités') + '4.', C('dizaines') + 'la somme de celui des centaines et de celui des unités.', SOMME(17))],
      ['451,28', MILLE('deux').concat(C('centièmes') + '8.', C('centaines') + 'la moitié de celui des centièmes.', C('unités') + '1.', C('dizaines') + 'la somme de celui des centaines et de celui des unités.', SOMME(20))],
      ['385,06', MILLE('deux').concat(C('centièmes') + '6.', C('centaines') + 'la moitié de celui des centièmes.', C('unités') + '5.', C('dizaines') + 'la somme de celui des centaines et de celui des unités.', SOMME(22))]
    ],
    5: [
      ['235,616', MILLE('trois').concat(C('centièmes') + '1.', C('centaines') + 'le double de celui des centièmes.', C('dizaines') + '3.', C('unités') + 'la somme de celui des centaines et de celui des dizaines.', 'Mon chiffre des millièmes et celui des dixièmes sont égaux.', SOMME(23))],
      ['459,002', MILLE('trois').concat(C('millièmes') + '2.', C('centaines') + 'le double de celui des millièmes.', C('dizaines') + '5.', C('unités') + 'la somme de celui des centaines et de celui des dizaines.', SOMME(20))],
      ['404,282', MILLE('trois').concat(C('centaines') + '4.', C('centièmes') + 'le double de celui des centaines.', C('dizaines') + '0.', C('unités') + 'la somme de celui des centaines et de celui des dizaines.', 'Mon chiffre des millièmes et celui des dixièmes sont égaux.', SOMME(20))],
      ['235,655', MILLE('trois').concat(C('dixièmes') + '6.', C('centaines') + 'le tiers de celui des dixièmes.', C('dizaines') + '3.', C('millièmes') + 'la somme de celui des centaines et de celui des dizaines.', 'Mon chiffre des unités et celui des centièmes sont égaux.', SOMME(26))],
      ['313,934', MILLE('trois').concat(C('dixièmes') + '9.', C('centaines') + 'le tiers de celui des dixièmes.', C('dizaines') + '1.', C('millièmes') + 'la somme de celui des centaines et de celui des dizaines.', 'Mon chiffre des unités et celui des centièmes sont égaux.', SOMME(23))]
    ]
  };

  const exo = {
    id: '6N1s2ex9',
    titre: 'Devinettes',
    outils: ['tableau-decimaux'],
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) {
      if (numero > 1) { const d = alea.un(DEVINETTES[numero]); return { nombre: d[0], phrases: d[1] }; }
      let c; // trois chiffres différents ; celui des millièmes n'est pas 0
      do c = alea.parmi(3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); while (!c[2]);
      const entier = Number(MEP.decimaux.tirer('zzn', alea));
      const ordre = alea.un([[0, 1, 2], [1, 0, 2], [1, 2, 0], [2, 1, 0], [0, 2, 1]]);
      return { nombre: entier + ',' + c.join(''), phrases: ENTIERE(entier, 'trois').concat(ordre.map(function (i) { return C(MEP.decimaux.rang(-i - 1)) + c[i] + '.'; })) };
    },
    verifier: function (q, reponse) { return MEP.decimaux.verifier(reponse, q.nombre); },
    solution: function (q) { return MEP.saisi(q.nombre); },
    explication: function (q) {
      const p = q.nombre.split(','), chiffres = (p[0] + p[1]).split('').map(Number);
      const liste = p[1].split('').map(function (c, i) { return c + ' pour les ' + MEP.decimaux.rang(-i - 1); });
      const s = q.phrases.some(function (t) { return /tous mes chiffres/.test(t); });
      return 'Je suis ' + MEP.nb(q.nombre).texte() + '. Partie entière : ' + p[0] + '. Partie décimale : ' + liste.join(', ') + '.' +
        (s ? ' On vérifie : ' + chiffres.join(' + ') + ' = ' + chiffres.reduce(function (a, b) { return a + b; }, 0) + '.' : '');
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('ul', {}, q.phrases.map(function (t) { return h('li', {}, t); })), h('p', {}, ['Je suis le nombre ', champ('reponse')])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 12 },
    exemples: function (q) { return MEP.decimaux.malEcrits(q.nombre); },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Dessine une case par chiffre, avec la virgule, puis remplis d’abord les chiffres donnés.'),
        h('p', {}, 'Exemple : « Ma partie entière est 30. Ma partie décimale a trois chiffres. Mon chiffre des dixièmes est 2. Mon chiffre des millièmes est le triple de celui des dixièmes. La somme de tous mes chiffres est 18. »'),
        h('ol', {}, ['Les dixièmes : 2.', 'Les millièmes : 3 × 2 = 6.', 'Les chiffres connus donnent 3 + 0 + 2 + 6 = 11. Il manque 18 − 11 = 7 : c’est le chiffre des centièmes.'].map(function (t) { return h('li', {}, t); })),
        MEP.decimaux.tableau([['dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes']], ['3', '0', '2', '7', '6'], 1),
        h('p', {}, ['Le nombre est ', h('strong', {}, '30,276'), '.']),
        h('p', {}, 'Le double : 2 fois plus. Le triple : 3 fois plus. La moitié : on divise par 2. Le tiers : on divise par 3. Le quart : on divise par 4.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
