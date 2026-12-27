/*
 * 6G5s1ex4.js — « Placer le symétrique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G5placer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5;
        const exo = g5.placerLibre({
          id: '6G5s1ex4',
          titre: 'Placer le symétrique',
          messages: Object.assign({}, g5.MESSAGES, { presque: 'Tu es tout près, mais ce n’est pas assez précis !', faux: 'Tu es trop loin !' }),
          // Q1-2 : axe vertical ; Q3-5 : horizontal ; Q6-7 : oblique ; Q8-9 : (d’), avec un axe en trop ; Q10 : (d’’), avec deux axes en trop
          tirer: function (numero, alea) {
            const q = g5.tirerPlacer(alea, numero < 3 ? 90 : numero < 6 ? 0 : g5.angleAxe(alea), numero < 8 ? 0 : numero < 10 ? 1 : 2, 75);
            q.noms = alea.lettres(2);
            q.tolerance = 20; // l'original passait à 30 à partir de la question 6
            return q;
          },
          consigne: function (q) { return 'Place à l’œil, le plus précisément possible, le point ' + q.noms[1] + ', symétrique du point ' + q.noms[0] + ' par rapport à la droite ' + q.axes[q.cible].nom + '.'; }
        }, function (q) { return q.tolerance; });
        return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
