/*
 * chrono.js — durée limitée d'une question
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// exo.duree : nombre de secondes, ou fonction(question, parametres). Le temps s'arrête quand l'aide est ouverte.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};

  MEP.creerChrono = function (zone, secondes, fini) {
    const h = MEP.html, plein = h('div', { 'class': 'temps' }), reste = h('span', { 'class': 'reste' });
    let ecoule = 0, depart = performance.now(), pause = false, arrete = false;
    zone.append(h('div', { 'class': 'jauge', role: 'timer', 'aria-label': 'Temps limité à ' + secondes + ' secondes' }, plein), reste);
    const temps = function () { return Math.min(secondes * 1000, ecoule + (pause || arrete ? 0 : performance.now() - depart)); };
    const afficher = function () {
      const t = temps();
      plein.style.transform = 'scaleX(' + (1 - t / (secondes * 1000)) + ')';
      reste.textContent = Math.ceil(secondes - t / 1000) + ' s';
      if (t >= secondes * 1000 && !arrete) { arreter(); fini(); }
    };
    const horloge = setInterval(afficher, 100);
    function arreter() { ecoule = temps(); arrete = true; clearInterval(horloge); }
    afficher();
    return {
      dixiemes: function () { return Math.round(temps() / 100); },
      pause: function (oui) {
        if (arrete || oui === pause) return;
        if (oui) ecoule = temps(); else depart = performance.now();
        pause = oui;
      },
      arreter: function () { if (!arrete) arreter(); }
    };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
