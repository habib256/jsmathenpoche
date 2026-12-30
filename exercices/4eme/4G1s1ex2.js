/*
 * 4G1s1ex2.js — « Vocabulaire du triangle rectangle (bis) »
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
    id: '4G1s1ex2',
    titre: 'Vocabulaire du triangle rectangle (bis)',
    essais: 1,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun'],
    remarques: { vide: function (q) { return q.toucher ? 'Touche un côté du triangle !' : 'Il faut écrire une réponse !'; }, ecriture: 'Ta réponse est mal écrite : pense aux crochets !', double: 'Tu as écrit deux fois le même point !' },
    messages: { hyp: 'Faux ! C’est l’hypoténuse.', droit: 'Faux ! C’est un côté de l’angle droit.' },
    // Questions 1 à 5 : toucher le côté ; 6 à 10 : écrire son nom.
    tirer: function (numero, alea) {
      const droit = numero % 3, l = MEP.g3.lettres(alea, 3, 3);
      return { l: l, droit: droit, points: MEP.g41.triangleRectangle(alea, droit), hyp: numero % 2 === 1, toucher: numero < 6 };
    },
    bons: function (q) { // côtés acceptés
      const s = q.l[q.droit], a = q.l.filter(function (n) { return n !== s; });
      return q.hyp ? [a.join('')] : a.map(function (n) { return q.l.indexOf(s) < q.l.indexOf(n) ? s + n : n + s; });
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      const code = MEP.g3.jugerNom(exo.bons(q), q.toucher ? '[' + r + ']' : r);
      return code === 'faux' ? q.hyp ? 'droit' : 'hyp' : code;
    },
    solution: function (q) { const s = exo.bons(q)[0]; return q.toucher ? s : '[' + s + ']'; },
    autresJustes: function (q) { return MEP.g3.autresNoms(exo.bons(q)).map(function (n) { return q.toucher ? n.slice(1, 3) : n; }); },
    explication: function (q) {
      const s = q.l[q.droit], a = q.l.filter(function (n) { return n !== s; });
      return 'L’angle droit a pour sommet ' + s + '. L’hypoténuse est le côté opposé, [' + a.join('') + '] ; les côtés de l’angle droit sont [' + s + a[0] + '] et [' + s + a[1] + '].';
    },
    consigne: function (q) {
      return (q.toucher ? 'Touche ' : 'Nomme ') + (q.hyp ? 'l’hypoténuse' : 'un côté de l’angle droit') + ' du triangle rectangle ' + q.l.join('') + (q.toucher ? '.' : ' : {reponse}');
    },
    saisie: function (q) { return q.toucher ? [] : { type: 'champs', touches: q.l.slice().sort().concat('[', ']'), max: 4, majuscules: true }; },
    figure: function (q, zone) {
      const l = q.l, f = { points: MEP.g41.nommer(l, q.points), polygones: [l.join('')], droits: [MEP.g41.angle(l, q.droit)] }, titre = 'Triangle ' + l.join('') + ' rectangle en ' + l[q.droit];
      if (!q.toucher) { MEP.g3.dessiner(MEP.g3.feuille(zone, [0, 0, 720, 400], titre), f); return; }
      const t = MEP.g41.toucher(zone, { titre: titre, figure: f, segments: [l[0] + l[1], l[1] + l[2], l[0] + l[2]], invite: 'Touche un côté du triangle.' });
      return { lire: t.lire, bloquer: t.bloquer, corriger: function () { t.corriger(exo.bons(q).slice(0, 1)); } };
    },
    exemples: function (q) {
      const s = q.l[q.droit], a = q.l.filter(function (n) { return n !== s; }), k = function (n) { return q.toucher ? n : '[' + n + ']'; };
      const l = [q.hyp ? [k(s + a[1]), 'droit'] : [k(a[0] + a[1]), 'hyp']];
      if (!q.toucher) l.push([s + a[0], 'ecriture'], ['[' + s + s + ']', 'double']);
      return l;
    },
    aide: function (zone) {
      MEP.g41.aideVocabulaire(zone);
      zone.append(MEP.html('p', {}, 'Un côté est un segment : son nom s’écrit entre crochets, par exemple [LK] ou [KL].'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
