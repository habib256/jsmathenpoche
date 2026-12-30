/*
 * 3G2s1ex3.js — « Nommer dans le triangle rectangle (bis) »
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
    id: '3G2s1ex3',
    titre: 'Nommer dans le triangle rectangle (bis)',
    essais: 1,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles', 'exercices/communs/3G2s1trigo'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Il faut écrire deux lettres !', double: 'Tu as écrit deux fois le même point !' },
    get messages() { return MEP.trigo3G2.messagesCote; },
    consigne: function (q, champ) { const G = MEP.g44, t = MEP.trigo3G2.phraseCote(q.cherche, G.nomAngle(q)); return [MEP.g3.phrase('Le triangle ' + G.triangle(q) + ' est rectangle en ' + q.l[q.droit] + '. La figure apparaîtra après ta réponse.'), MEP.g3.phrase(t[0].toUpperCase() + t.slice(1) + ' est :'), MEP.g3.phrase('[ {reponse} ].', champ)]; },
    saisie: { type: 'champs', touches: function (q) { return q.l.slice().sort(); }, max: 2, majuscules: true },
    figure: function (q, zone) { // sans figure pendant la question ; elle apparaît une fois la question finie, réussie ou non
      zone.hidden = true;
      return { bloquer: function () { if (!zone.hidden) return; zone.hidden = false; MEP.g44.dessiner(zone, q, exo.solution(q)); } };
    }
  };
  // Les autres fonctions sont communes à plusieurs exercices : voir exercices/communs/3G2s1trigo.js.
  ['tirer', 'verifier', 'solution', 'autresJustes', 'exemples', 'explication', 'aide'].forEach(function (nom) {
    exo[nom] = function () { return MEP.trigo3G2.vocabulaire[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
