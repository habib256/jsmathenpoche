/*
 * 6G2s2ex2.js — « Construction de la parallèle en 1 point (avec la règle et l’équerre) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2tracer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    const OUTILS = ['crayon', 'gomme', 'requerre'];
    const exo = {
      id: '6G2s2ex2',
      titre: 'Construction de la parallèle en 1 point (avec la règle et l’équerre)',
      questions: 5,
      modules: MODULES.concat('instruments'),
      messages: {
        outil: 'Tu dois utiliser l’outil « règle-équerre » !',
        sans: 'Ta parallèle est correcte, mais tu dois utiliser l’outil « règle-équerre » !',
        trace: 'Erreur de tracé, car l’équerre était bien placée !',
        mal: 'Ta parallèle est correcte, mais l’outil est mal utilisé !',
        faux: 'Faux !'
      },
      tirer: function (numero, alea) { // le point est à 100 unités de la droite : au-dessus, puis de chaque côté d'une oblique
        const geo = MEP.geo, cap = [0, 50, 50, -50, -50][numero - 1], cote = [-1, -1, 1, 1, -1][numero - 1];
        const A = [alea.entier(330, 390), numero === 1 ? 150 : 210], c = geo.polaire(A, 100, cap - 90 * cote), a = MEP.g2.arrondi(geo.polaire(c, 60, cap + 180)), b = MEP.g2.arrondi(geo.polaire(c, 60, cap));
        return { outils: OUTILS, demandes: [{ rel: 'par', P: A, a: a, b: b, point: 'A', droite: '(d)' }], lignes: [[a, b]], objets: MEP.g2.objetsPlan({ A: A }, [{ a: a, b: b, nom: '(d)' }]) };
      },
      aide: function (zone) {
        MEP.g2.schemaParallele(zone, false);
        zone.append(MEP.html('p', {}, 'La règle et l’équerre sont réunies en un seul outil. Fais glisser la règle pour déplacer tout l’outil ; fais glisser l’équerre pour qu’elle coulisse le long de la règle.'));
        exo.regles(zone);
      }
    };
    Object.assign(exo, MEP.g2.exerciceTracer('requerre', exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
