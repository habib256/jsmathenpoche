/*
 * demo13.js — point placé librement, avec une tolérance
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
    id: 'demo13',
    titre: 'Démonstration : placer un point au mieux',
    questions: 3,
    essais: 2,
    modules: ['instruments'],
    styles: ['instruments'],
    remarques: { vide: 'Place un point sur la feuille !' },
    messages: { cote: 'Le point doit être de l’autre côté de l’axe !', faux: 'Ce n’est pas assez précis !' },
    tirer: function (numero, alea) {
      const cap = numero === 1 ? 90 : numero === 2 ? 0 : alea.entier(25, 65), geo = MEP.geo, c = [360, 210];
      return { a: geo.polaire(c, 170, cap + 180), b: geo.polaire(c, 170, cap), M: geo.polaire(geo.polaire(c, alea.entier(-50, 50), cap), alea.signe() * alea.entier(70, 120), cap + 90) };
    },
    image: function (q) { return MEP.geo.symetrique(q.M, q.a, q.b); },
    verifier: function (q, plan) {
      const geo = MEP.geo, p = plan && geo.pointNomme(plan.objets, 'N');
      if (!p) return 'vide';
      if (geo.distance(p.p, exo.image(q)) <= 12) return 'juste'; // tolérance : 12 unités, soit 4 mm sur la feuille
      return geo.distance(p.p, exo.image(q)) > geo.distance(p.p, q.M) ? 'cote' : 'faux';
    },
    solution: function () { return ''; },
    etapes: function (q) {
      return [{ texte: 'N est de l’autre côté de l’axe, à la même distance, sur la perpendiculaire qui passe par M.', objets: [{ type: 'segment', a: q.M, b: exo.image(q) }, { type: 'point', p: exo.image(q), nom: 'N' }] }];
    },
    explication: function () { return 'L’axe coupe [MN] en son milieu, à angle droit.'; },
    consigne: function () { return 'Place au mieux, à l’œil, le point N symétrique de M par rapport à (d).'; },
    saisie: [],
    figure: function (q, zone) {
      const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme'], modes: ['point'], noms: ['N'], actif: 'crayon',
        objets: [{ type: 'droite', a: q.a, b: q.b, nom: '(d)' }, { type: 'point', p: q.M, nom: 'M' }] });
      return { lire: function () { return plan.lire(); }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Imagine que tu plies la feuille le long de l’axe : où arrive le point ?')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
