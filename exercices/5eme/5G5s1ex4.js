/*
 * 5G5s1ex4.js — « Perpendiculaires à une droite »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2codages', 'exercices/communs/6G2proprietes']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    const exo = {
      id: '5G5s1ex4',
      titre: 'Perpendiculaires à une droite',
      questions: 5,
      essais: 1,
      modules: MODULES.concat('choix'),
      remarques: { vide: 'Il faut saisir une réponse !' },
      messages: { faux: 'Faux !' },
      tirer: function (numero, alea, partie) { // sur cinq questions : trois fois la propriété 2, deux fois la propriété 3
        const g2 = MEP.g2, avant = partie && partie.precedentes || [], reste = [2, 2, 2, 3, 3];
        avant.forEach(function (q) { const i = reste.indexOf(q.propriete); if (i >= 0) reste.splice(i, 1); });
        const p = alea.un(reste.length ? reste : [2, 3]), vues = avant.filter(function (q) { return q.propriete === p; }).map(function (q) { return q.nom; });
        const nom = alea.un(g2.figuresDe(p).filter(function (f) { return vues.indexOf(f) < 0; }));
        return { propriete: p, nom: nom, variante: g2.variante(alea), ordre: alea.melange([1, 2, 3]) };
      },
      solution: function (q) { return 'p' + q.propriete; },
      verifier: function (q, r) { return !r ? 'vide' : r === 'p' + q.propriete ? 'juste' : 'faux'; },
      exemples: function (q) { return q.ordre.filter(function (n) { return n !== q.propriete; }).map(function (n) { return ['p' + n, 'faux']; }); },
      consigne: function (q, champ) { return [MEP.html('p', {}, 'Sélectionne la propriété qui correspond à la figure.'), champ('reponse')]; },
      explication: function (q) { return ['', 'Trois droites sont codées parallèles entre elles.', 'Deux droites sont perpendiculaires à la même troisième : il y a deux petits carrés sur une même droite.', 'Deux droites sont codées parallèles, et une troisième est perpendiculaire à l’une d’elles.'][q.propriete]; },
      saisie: { type: 'choix', choix: function (q) { return q.ordre.map(function (n) { return ['p' + n, MEP.html('span', {}, MEP.g2.propriete(n))]; }); } },
      figure: function (q, zone) {
        MEP.g2.grandeFigure(zone, { figure: MEP.g2.codee(q.nom, q.propriete, q.variante, { L: MEP.g2.LONGUEUR, H: MEP.g2.HAUTEUR, marge: 60 }) });
        zone.append(MEP.html('p', { style: 'margin:4px 8px' }, MEP.html('em', {}, MEP.g2.LEGENDE)));
      },
      aide: function (zone) { MEP.g2.aideProprietes(zone, [1, 2, 3]); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
