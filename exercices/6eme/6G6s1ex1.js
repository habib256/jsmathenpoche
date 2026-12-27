/*
 * 6G6s1ex1.js — « Reconnaître les axes de symétrie »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6axes']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const exo = {
      id: '6G6s1ex1',
      titre: 'Reconnaître les axes de symétrie',
      // Les dix figures 14 à 23 de l'original, une fois chacune.
      preparer: function (alea) { return alea.melange([14, 15, 16, 17, 18, 19, 20, 21, 22, 23]); },
      tirer: function (numero, alea, partie) { return { figure: partie.serie[numero - 1] }; },
      modele: function (q) { return { figure: MEP.g6.FIGURES[q.figure], echelle: 1.2, droites: [0, 90, 45, 135] }; },
      explication: function (q) {
        const g6 = MEP.g6, n = exo.solution(q).split(''), noms = g6.enListe(n.map(g6.nomAxe));
        return (n.length > 1 ? 'Les axes de symétrie sont ' + noms : 'L’axe de symétrie est ' + noms) + ' : si l’on plie la figure le long de ' + (n.length > 1 ? 'l’une de ces droites' : 'cette droite') + ', les deux parties se superposent.' + (n.length < 4 ? ' Ce n’est pas le cas pour les autres droites.' : '');
      },
      aide: function (zone) {
        const h = MEP.html;
        MEP.g6.schemaPliage(zone, [{ figure: [[[-20, -60], [60, 0], [-20, 60], [-20, 25], [-70, 25], [-70, -25], [-20, -25]]], cap: 0, texte: 'C’est un axe.' },
          { figure: [[[-20, -60], [60, 0], [-20, 60], [-20, 25], [-70, 25], [-70, -25], [-20, -25]]], cap: 90, texte: 'Ce n’est pas un axe.' }]);
        zone.append(h('p', {}, 'Une droite est un axe de symétrie d’une figure si, en pliant le long de cette droite, les deux parties se superposent exactement.'),
          h('p', {}, 'À droite, les pointillés rouges montrent la flèche une fois retournée : elle ne retombe pas sur elle-même.'),
          h('p', {}, 'Essaie les quatre droites l’une après l’autre : une figure peut avoir un seul axe, ou plusieurs.'));
      }
    };
    return Object.assign(exo, MEP.g6.exerciceAxes(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
