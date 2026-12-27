/*
 * 6G5s5ex3.js — « La fleur (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G5fleur']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5;
        const exo = g5.exerciceFleur({
          id: '6G5s5ex3',
          titre: 'La fleur (niveau 2)',
          questions: 5,
          remarques: { vide: 'Il faut déplacer la fleur !' },
          messages: { sens: 'La fleur n’est pas tournée ou retournée comme il faut !', place: 'La fleur est bien tournée, mais elle n’est pas bien placée !' },
          preparer: function (alea) { return { axes: alea.melange(['horizontal', 'vertical', 'oblique', 'oblique', 'oblique']), sens: alea.signe() }; },
          tirer: function (numero, alea, partie) {
            const s = partie.serie;
            for (;;) {
              const q = g5.tirerFleur(alea, s.axes[numero - 1], s.sens * (s.axes.slice(0, numero).filter(function (a) { return a === 'oblique'; }).length % 2 ? 1 : -1));
              if (q.bonne.slice(-4) !== ';0;0') return q; // la fleur proposée est toujours à tourner ou à retourner
            }
          },
          solution: function (q) { return { fleur: q.bonne }; },
          consigne: function () { return 'À l’aide des boutons, tourne ou retourne la fleur, puis place-la : elle doit être la symétrique de la fleur 1 par rapport à la droite (d).'; },
          saisie: function (q) {
            return { type: 'pieces', colonnes: 12, lignes: 8, pas: 40, droite: 3.4, une: true, boutons: ['gauche', 'droite', 'retourner', 'basculer'], fond: g5.fondFleur(q),
              pieces: { fleur: { dessin: g5.fleur, prise: g5.PRISE, depart: MEP.poseCentree([13.8, 4], g5.PRISE, 0, 0), etiquette: 'fleur à placer' } } };
          }
        });
        return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
