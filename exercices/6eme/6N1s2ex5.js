/*
 * 6N1s2ex5.js — « Écrire un décimal en chiffres »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les nombres de l'original, six par question.
  const NOMBRES = [
    ['4,9', '5,8', '8,7', '1,6', '2,5', '9,4'],
    ['3,23', '4,47', '5,51', '6,72', '9,65', '10,17'],
    ['11,724', '12,803', '13,192', '14,214', '15,935', '16,718'],
    ['0,437', '0,987', '0,7615', '0,6783', '0,8224', '0,792'],
    ['22,8003', '70,1007', '99,8014', '72,1009', '44,1001', '49,4003'],
    ['603,0005', '209,00034', '715,00004', '185,000017', '314,000075', '853,00007'],
    ['35717,045', '417883,53', '500843,09', '585800,012', '814743,015', '74074,011'],
    ['3817400,05', '5537614,04', '4414002,03', '9008341,09', '2700743,07', '1234767,08'],
    ['30005817,0004', '518500083,0005', '500074843,0008', '3589008,0009', '813000749,0002', '75074074,0003'],
    ['715000000,00037', '53000717000,00047', '79000000814,00003', '140003320005,00212', '72800080007,00009', '50004230009,00005']
  ];

  const exo = {
    id: '6N1s2ex5',
    titre: 'Écrire un décimal en chiffres',
    outils: ['tableau-decimaux'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) { return { nombre: alea.un(NOMBRES[numero - 1]) }; },
    verifier: function (q, reponse) { return MEP.decimaux.verifier(reponse, q.nombre); },
    solution: function (q) { return MEP.saisi(q.nombre); },
    explication: function (q) {
      const d = MEP.decimaux.decouper(q.nombre);
      return '« ' + MEP.decimaux.enLettres(q.nombre) + ' » s’écrit ' + MEP.nb(q.nombre).texte() + '. Les ' + MEP.decimaux.rang(d[2]) + ' sont au rang ' + -d[2] + ' après la virgule : il faut ' + MEP.decimaux.apresVirgule(-d[2]) + ' après la virgule.';
    },
    consigne: function (q) { return 'Le nombre « ' + MEP.decimaux.enLettres(q.nombre) + ' » s’écrit en chiffres : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 26 },
    exemples: function (q) { return MEP.decimaux.malEcrits(q.nombre).concat([[MEP.saisi(q.nombre).replace(/,0*/, ',').replace(/,(\d{3})(?=\d)/, ',$1 '), undefined]]).filter(function (e) { return e[1]; }); },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Exemple : « vingt unités et trente-quatre millièmes ».'), h('ol', {}, [
        'Écris la partie entière : 20, puis la virgule.',
        'Les millièmes sont au troisième rang après la virgule : il faut trois chiffres.',
        'Le dernier chiffre de 34 se place au rang des millièmes. On complète avec un zéro : 034.'
      ].map(function (t) { return h('li', {}, t); })),
      MEP.decimaux.tableau([['dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes']], ['2', '0', '0', '3', '4'], 1),
      h('p', {}, ['On écrit ', h('strong', {}, '20,034'), '. Ensuite viennent les dix-millièmes (4 chiffres), les cent-millièmes (5 chiffres) et les millionièmes (6 chiffres).']),
      h('p', {}, 'Sans partie entière, on commence par « 0, ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
