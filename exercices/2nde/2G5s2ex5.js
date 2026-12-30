/*
 * 2G5s2ex5.js — « Construire le centre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s1rotations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rotations2G5, H = 60;
    const milieu = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
    const paires = function (q) { return [[q.A, q.I, q.a], [q.B, q.J, q.b]]; };
    // Les deux points de la médiatrice de [PQ] que donnent deux arcs de même rayon
    const croisements = function (P, Q) { const m = milieu(P, Q), c = MEP.geo.cap(P, Q) + 90; return [MEP.geo.polaire(m, H, c), MEP.geo.polaire(m, -H, c)]; };
    const exo = R.exercice({
      id: '2G5s2ex5',
      titre: 'Construire le centre',
      modules: R.MODULES.concat('instruments'), styles: ['instruments', 'transformations'],
      tirer: function (numero, alea) {
        return R.jusque(function () {
          const q = R.centreCache(alea), l = croisements(q.A, q.I).concat(croisements(q.B, q.J));
          return l.every(function (p) { return p[0] > 25 && p[0] < 695 && p[1] > 25 && p[1] < 395 && [q.A, q.I, q.B, q.J].every(function (r) { return R.distance(p, r) > 14; }); }) && Object.assign(q, { numero: numero });
        });
      },
      croisements: croisements, paires: paires,
      page: function (q) {
        return { texte: ['Les points ' + q.a + '’ et ' + q.b + '’ sont les images de ' + q.a + ' et ' + q.b + ' par une rotation de centre O.', 'Place, à l’aide des instruments, le centre O de cette rotation.', 'Seul le dernier point placé compte.'],
          exp: 'O' + q.a + ' = O' + q.a + '’ et O' + q.b + ' = O' + q.b + '’ : O est le point d’intersection des médiatrices de [' + q.a + q.a + '’] et de [' + q.b + q.b + '’].' };
      },
      saisie: [],
      verifier: function (q, plan) {
        const l = plan && plan.gestes ? plan.objets.filter(function (o) { return o.type === 'point'; }) : [], p = l.length && l[l.length - 1].p;
        if (!p) return 'vide';
        if (R.distance(p, q.O) < 6) return 'juste';
        return paires(q).some(function (c) { return Math.abs(R.distance(p, c[0]) - R.distance(p, c[1])) < 3; }) ? 'une' : 'faux';
      },
      fautes: function () { return []; }, solution: function () { return undefined; }, autresJustes: function () { return []; }, exemples: function () { return []; },
      etapes: function (q) {
        const l = [];
        paires(q).forEach(function (c) {
          const x = croisements(c[0], c[1]), r = R.distance(c[0], x[0]), nom = '[' + c[2] + c[2] + '’]';
          [0, 1].forEach(function (i) { l.push({ texte: 'Médiatrice de ' + nom + ' : ' + (i ? 'avec le même écartement, deux arcs de centre ' + c[2] + '’.' : 'deux arcs de centre ' + c[2] + '.'), instruments: { compas: { x: c[i][0], y: c[i][1], rotation: MEP.normaliser(MEP.geo.cap(c[i], x[1])), ecart: r } }, objets: x.map(function (p) { return { type: 'arc', centre: c[i], rayon: r, depart: MEP.normaliser(MEP.geo.cap(c[i], p) - 12), balayage: 24 }; }) }); });
          const d = MEP.geo.cap(x[0], x[1]), z = MEP.geo.polaire(x[0], -60, d);
          l.push({ texte: 'La médiatrice de ' + nom + ' passe par les points où les arcs se coupent.', instruments: { regle: { x: z[0], y: z[1], rotation: d } }, objets: [{ type: 'droite', a: x[0], b: x[1] }] });
        });
        l.push({ texte: 'O est le point d’intersection des deux médiatrices.', objets: [{ type: 'point', p: q.O, nom: 'O' }] });
        return l;
      },
      figure: function (q, zone) {
        const vers = function (p) { const c = MEP.geo.polaire([0, 0], 21, MEP.geo.cap(q.O, p)); return c.map(Math.round); };
        const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme', 'regle', 'equerre', 'compas'], modes: ['point', 'segment', 'droite'], objets: paires(q).reduce(function (l, c) { return l.concat([{ type: 'point', p: c[0], nom: c[2], lettre: vers(c[0]) }, { type: 'point', p: c[1], nom: c[2] + '’', lettre: vers(c[1]) }]); }, []) });
        return { lire: function () { return plan.lire(); }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
      },
      remarques: { vide: 'Il faut placer le point O !' },
      messages: { une: 'Le point O est sur une des médiatrices, mais pas sur l’autre !', faux: 'Le point O doit être déplacé !' },
      aide: function (zone) { R.aideCentre(zone); }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
