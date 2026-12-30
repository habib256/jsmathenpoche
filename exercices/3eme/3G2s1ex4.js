/*
 * 3G2s1ex4.js — « Synthèse pour le vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Points numérotés comme dans le programme d'origine. t : triangle, angle droit au milieu ; s : sommet de l'angle ; r : côté demandé.
  const DEUX = [{ t: '143', s: '1', r: 'adjacent' }, { t: '143', s: '3', r: 'oppose' }, { t: '123', s: '3', r: 'oppose' }, { t: '123', s: '1', r: 'adjacent' }, { t: '143', s: '1', r: 'hypotenuse' }];
  const HAUTEUR = [{ t: '134', s: '4', r: 'adjacent' }, { t: '134', s: '1', r: 'oppose' }, { t: '132', s: '1', r: 'oppose' }, { t: '134', s: '1', r: 'hypotenuse' }, { t: '132', s: '1', r: 'hypotenuse' }];

  const exo = {
    id: '3G2s1ex4',
    titre: 'Synthèse pour le vocabulaire',
    essais: 1,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles', 'exercices/communs/3G2s1trigo'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Il faut écrire deux lettres !', double: 'Tu as écrit deux fois le même point !' },
    get messages() { return Object.assign({ dehors: function (q) { return 'Faux ! Ce segment n’est pas un côté du triangle ' + exo.dire(q, q.c.t) + '.'; } }, MEP.trigo3G2.messagesCote); },
    preparer: function (alea) { return { impaires: alea.melange([0, 1, 2, 3, 4]), paires: alea.melange([0, 1, 2, 3, 4]) }; },
    tirer: function (numero, alea, partie) {
      const paire = numero % 2 === 0, rang = Math.ceil(numero / 2) - 1, c = paire ? DEUX[partie.serie.paires[rang]] : HAUTEUR[partie.serie.impaires[rang]];
      return { scene: paire ? 'deux' : 'hauteur', c: c, cherche: c.r, l: MEP.g3.lettres(alea, 4, 4) };
    },
    dire: function (q, numeros) { return numeros.split('').map(function (c) { return q.l[c - 1]; }).join(''); },
    // Le triangle demandé, seul : la forme attendue par MEP.trigo3G2.
    seul: function (q) { return { l: q.c.t.split('').map(function (n) { return exo.dire(q, n); }), droit: 1, sommet: q.c.s === q.c.t[2] ? 2 : 0, cherche: q.cherche }; },
    verifier: function (q, r) { const c = MEP.trigo3G2.jugerCote(exo.seul(q), r); return c === 'faux' ? 'dehors' : c; },
    solution: function (q) { return MEP.trigo3G2.nomCote(exo.seul(q), q.cherche); },
    autresJustes: function (q) { return [MEP.g3.retourne(exo.solution(q))]; },
    exemples: function (q) { return MEP.trigo3G2.vocabulaire.exemples(exo.seul(q)).concat([[exo.dire(q, q.scene === 'deux' ? '24' : q.c.t.indexOf('2') < 0 ? '12' : '14'), 'dehors']]); },
    consigne: function (q, champ) {
      const t = MEP.trigo3G2.phraseCote(q.cherche, MEP.g44.nomAngle(exo.seul(q)));
      return [MEP.g3.phrase('Dans le triangle ' + exo.dire(q, q.c.t) + ' rectangle en ' + exo.dire(q, q.c.t[1]) + ', ' + t + ' est :'), MEP.g3.phrase('[ {reponse} ].', champ)];
    },
    saisie: { type: 'champs', touches: function (q) { return q.l.slice().sort(); }, max: 2, majuscules: true },
    figure: function (q, zone) { MEP.g44.dessinerScene(zone, q.scene, q.l); },
    explication: function (q) { return MEP.trigo3G2.expliquerCote(exo.seul(q)); },
    aide: function (zone) {
      zone.append(MEP.g44.texte('Quand la figure contient plusieurs triangles, repère d’abord celui de l’énoncé : tu peux suivre ses trois côtés avec le doigt. Puis cherche son angle droit.'));
      MEP.trigo3G2.aideCotes(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
