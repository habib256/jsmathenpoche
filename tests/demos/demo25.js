/*
 * tests/demos/demo25.js — temps sautés, temps à observer, figure qui change, aide par temps, un point par temps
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
    id: 'demo25',
    titre: 'Des temps qui dépendent des réponses',
    questions: 4,
    essais: 2,
    modules: ['figures'],
    pointParTemps: true,
    remarques: { vide: 'Il faut donner une réponse !' },
    tirer: function (numero, alea) { return { l: alea.entier(3, 9), h: alea.entier(2, 6), t: alea.entier(2, 5) }; },
    figure: function (q, zone) { // dessin du départ ; il reste tant qu'un temps n'en donne pas un autre
      const svg = MEP.svg('svg', { viewBox: '0 0 400 240', role: 'img', 'aria-label': 'Rectangle de ' + q.l + ' cm sur ' + q.h + ' cm' });
      svg.append(MEP.svg('rect', { x: 200 - 15 * q.l, y: 105 - 15 * q.h, width: 30 * q.l, height: 30 * q.h, 'class': 'forme' }));
      zone.append(svg);
      MEP.lettre(200, 130 + 15 * q.h, q.l + ' cm', svg);
    },
    consigne: function (q) { return 'Un rectangle mesure ' + q.l + ' cm sur ' + q.h + ' cm.'; },
    temps: function (q) {
      return [
        { titre: 'Choisis une méthode',
          consigne: 'Pour calculer son périmètre :',
          saisie: { type: 'choix', choix: [['somme', 'j’ajoute la longueur et la largeur, puis je double'], ['double', 'je double chaque dimension, puis j’ajoute'], ['aire', 'je multiplie la longueur par la largeur']] },
          verifier: function (q, r) { return !r ? 'vide' : r === 'aire' ? 'aire' : 'juste'; },
          messages: { aire: 'C’est le calcul de l’aire !' },
          solution: 'somme', autresJustes: function () { return ['double']; },
          exemples: function () { return [['aire', 'aire']]; },
          explication: 'Le périmètre est la longueur du tour.',
          aide: function (zone) { zone.append(MEP.html('p', {}, 'Le périmètre est la longueur du tour de la figure.')); } },
        { si: function (q, reponses) { return reponses[0] === 'somme'; }, // sauté si l'élève a choisi l'autre méthode
          consigne: q.l + ' + ' + q.h + ' = {s} cm', saisie: { type: 'champs', champs: { s: { max: 3 } } },
          verifier: function (q, r) { return !r.s ? 'vide' : Number(r.s) === q.l + q.h ? 'juste' : 'faux'; }, solution: { s: String(q.l + q.h) }, explication: 'C’est la moitié du tour.' },
        { si: function (q, reponses) { return reponses[0] === 'double'; },
          consigne: '2 × ' + q.l + ' = {a} cm et 2 × ' + q.h + ' = {b} cm', saisie: { type: 'champs', max: 3, champs: { a: {}, b: {} } },
          verifier: function (q, r) { return !r.a && !r.b ? 'vide' : Number(r.a) === 2 * q.l && Number(r.b) === 2 * q.h ? 'juste' : 'faux'; }, solution: { a: String(2 * q.l), b: String(2 * q.h) }, explication: 'On double chaque dimension.' },
        { titre: 'Observe', observer: true, ajouter: true,
          consigne: 'Le rectangle est maintenant agrandi : ses dimensions sont multipliées par ' + q.t + '.',
          figure: function (q, zone) { const svg = MEP.svg('svg', { viewBox: '0 0 400 60', role: 'img', 'aria-label': 'Flèche : multiplié par ' + q.t }); zone.append(svg); MEP.lettre(200, 35, '× ' + q.t, svg); } },
        { consigne: 'Périmètre du grand rectangle : {reponse} cm', saisie: { type: 'champs', max: 4 },
          verifier: function (q, r) { return !r ? 'vide' : Number(r) === 2 * (q.l + q.h) * q.t ? 'juste' : 'faux'; }, solution: String(2 * (q.l + q.h) * q.t),
          explication: function (q) { return '2 × (' + q.l + ' + ' + q.h + ') × ' + q.t + ' = ' + 2 * (q.l + q.h) * q.t + '.'; } }
      ];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Exemple : le périmètre d’un rectangle de 7 cm sur 3 cm est 2 × (7 + 3) = 20 cm.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);