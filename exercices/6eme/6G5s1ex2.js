/*
 * 6G5s1ex2.js — « La fleur (niveau 1) »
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
          id: '6G5s1ex2',
          titre: 'La fleur (niveau 1)',
          remarques: { vide: 'Il faut placer une fleur !' },
          messages: { sens: 'Tu n’as pas choisi la bonne fleur !', place: 'Tu as choisi la bonne fleur, mais elle n’est pas bien placée !' },
          // Q1-2 : axe horizontal et axe vertical ; Q3 : l'un des deux ; Q4-6 : oblique ; Q7-10 : horizontal, vertical et deux obliques, mélangés
          preparer: function (alea) {
            const d = ['horizontal', 'vertical'];
            return { axes: alea.melange(d).concat(alea.un(d), ['oblique', 'oblique', 'oblique'], alea.melange(d.concat('oblique', 'oblique'))), sens: alea.signe() };
          },
          tirer: function (numero, alea, partie) {
            const s = partie.serie, q = g5.tirerFleur(alea, s.axes[numero - 1], s.sens * (s.axes.slice(0, numero).filter(function (a) { return a === 'oblique'; }).length % 2 ? 1 : -1));
            const b = MEP.lirePose(q.bonne), m = MEP.lirePose(q.modele);
            // La bonne fleur, la fleur 1 seulement déplacée, et ces deux fleurs tournées d'un demi-tour.
            q.fleurs = alea.melange([[b.tour, b.miroir], [m.tour, m.miroir], [(b.tour + 4) % 8, b.miroir], [(m.tour + 4) % 8, m.miroir]]);
            return q;
          },
          solution: function (q) { const r = {}; q.fleurs.forEach(function (f, i) { r['f' + (i + 1)] = q.bonne.split(';').slice(2).join(';') === f.join(';') ? q.bonne : ''; }); return r; },
          consigne: function () { return 'Parmi les quatre fleurs proposées à droite, choisis celle qui est la symétrique de la fleur 1 par rapport à la droite (d), et place-la sur le quadrillage.'; },
          saisie: function (q) {
            const pieces = {};
            q.fleurs.forEach(function (f, i) { pieces['f' + (i + 1)] = { dessin: g5.fleur, prise: g5.PRISE, depart: MEP.poseCentree([13.6 + 2.7 * (i % 2), 2 + 4 * (i > 1 ? 1 : 0)], g5.PRISE, f[0], f[1]), etiquette: 'fleur proposée ' + (i + 1) }; });
            return { type: 'pieces', colonnes: 12, lignes: 8, pas: 40, droite: 5.7, une: true, boutons: [], pieces: pieces, fond: g5.fondFleur(q) };
          }
        });
        return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
