/*
 * 6G5s1ex1.js — « La cible »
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
    const g5 = MEP.g5, CAPS = [90, 0, 45, 90, 0, 45, 90, 0, 45, 45];
        const rayon = function (q) { return q.rayon; };
        const exo = g5.placerLibre({
          id: '6G5s1ex1',
          titre: 'La cible',
          messages: Object.assign({}, { cote: g5.MESSAGES.cote, presque: 'Tu es tout près : la cible ne recouvre pas encore le point !', faux: 'Tu es bien trop loin !', distance: 'La cible est dans la bonne direction, mais pas à la bonne distance de l’axe !', perp: 'La cible est à la bonne distance de l’axe, mais pas sur la perpendiculaire à l’axe !' }),
          // Axes vertical, horizontal, oblique (45°) ; la cible rétrécit : rayon 40, puis 27,5, puis 15.
          tirer: function (numero, alea) {
            const c = CAPS[numero - 1], q = g5.tirerPlacer(alea, c === 45 ? 45 * alea.signe() : c, 0, 0);
            q.noms = alea.lettres(2);
            q.rayon = numero < 4 ? 40 : numero < 7 ? 27.5 : 15;
            return q;
          },
          consigne: function (q) {
            return [MEP.html('p', {}, 'Le point ' + q.noms[1] + ' est le symétrique du point ' + q.noms[0] + ' par rapport à l’axe (d). Il est caché : pose la cible sur l’endroit où il se trouve.'),
              MEP.html('p', { 'class': 'mode' }, 'Touche la feuille pour poser la cible. Pour la changer de place, touche ailleurs : seule la dernière compte.')];
          },
          aide: function (zone) { g5.aidePlacer(zone, false); }
        }, rayon, rayon);
        return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
