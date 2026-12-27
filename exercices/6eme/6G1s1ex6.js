/*
 * 6G1s1ex6.js — « Aligner un point avec 2 autres »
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
    id: '6G1s1ex6',
    titre: 'Aligner un point avec 2 autres',
    essais: 2,
    modules: ['instruments', 'exercices/communs/6G1'],
    styles: ['instruments'],
    remarques: { vide: 'Pose la règle, puis marque le point A au crayon !', trop: 'Marque un seul point ! La gomme efface les autres.', facile: 'Il faut placer le point A plus loin de B et C : ce serait trop facile !' },
    messages: { regle: 'Ta règle est mal placée !', faux: 'Faux ! Le point A n’est pas sur la droite (BC).' },
    tirer: function (numero, alea) {
      const x = MEP.g1.ecartes(alea, 2, 130, 590, 90), y = MEP.g1.ecartes(alea, 2, 90, 290, 10);
      return { B: [x[0], y[0]], C: [x[1], y[1]] };
    },
    contre: function (q, regle) { // le bord gradué passe par B et par C
      if (!regle || !regle.visible) return false;
      const geo = MEP.geo, o = [regle.x, regle.y], b = geo.polaire(o, 100, regle.rotation);
      return Math.abs(geo.ecartAngle(regle.rotation, geo.cap(q.B, q.C), 180)) <= 2 && MEP.g1.versDroite(q.B, o, b) <= 5 && MEP.g1.versDroite(q.C, o, b) <= 5;
    },
    verifier: function (q, r) {
      const geo = MEP.geo, l = r ? r.objets.filter(function (o) { return o.type === 'point'; }) : [];
      if (!l.length) return 'vide';
      if (l.length > 1) return 'trop';
      const A = l[0].p;
      if (geo.distance(A, q.B) < 20 || geo.distance(A, q.C) < 20) return 'facile';
      if (!exo.contre(q, r.instruments.regle) && !exo.contre(q, (l[0].poses || {}).regle)) return 'regle';
      return MEP.g1.versDroite(A, q.B, q.C) <= 3 ? 'juste' : 'faux';
    },
    solution: function () { return {}; },
    A: function (q) { // à 80 unités de B ou de C, vers l'extérieur ; sinon au milieu
      const geo = MEP.geo, dans = function (p) { return p[0] > 50 && p[0] < 670 && p[1] > 50 && p[1] < 330; };
      return [geo.polaire(q.C, 80, geo.cap(q.B, q.C)), geo.polaire(q.B, 80, geo.cap(q.C, q.B)), geo.milieu(q.B, q.C)].filter(dans)[0];
    },
    pose: function (q) { // la règle dépasse de part et d'autre, le corps sous les points
      const g = q.B[0] < q.C[0] ? [q.B, q.C] : [q.C, q.B], geo = MEP.geo, cap = geo.cap(g[0], g[1]), A = exo.A(q);
      const p = geo.polaire(g[0], A[0] < g[0][0] ? -100 : -30, cap);
      return { x: p[0], y: p[1], rotation: MEP.normaliser(cap) };
    },
    etapes: function (q) {
      return [{ texte: 'Le bord de la règle passe par B et par C.', instruments: { regle: exo.pose(q) } },
        { texte: 'On marque A contre ce bord : A, B et C sont alignés.', objets: [{ type: 'point', p: exo.A(q), nom: 'A', lettre: MEP.geo.polaire([0, 0], 26, exo.pose(q).rotation - 90) }] }];
    },
    explication: function () { return 'Tous les points de la droite (BC) conviennent.'; },
    consigne: function () { return 'Place le point A pour qu’il soit aligné avec les points B et C. Utilise la règle, puis marque A au crayon.'; },
    saisie: [],
    figure: function (q, zone) {
      const plan = MEP.creerPlan(zone, { outils: ['regle', 'crayon', 'gomme'], modes: ['point'], noms: ['A'], actif: 'regle', instruments: { regle: { x: 130, y: 345, rotation: 0 } },
        objets: [{ type: 'point', p: q.B, nom: 'B', lettre: [0, -22] }, { type: 'point', p: q.C, nom: 'C', lettre: [0, -22] }] });
      return { lire: plan.lire, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    },
    aide: function (zone) {
      const g1 = MEP.g1, h = MEP.html, svg = g1.feuille(zone, 520, 120, 'Règle posée contre les points E et F ; le point G est marqué contre le bord', 'schema');
      MEP.dessinerInstrument('regle', MEP.svg('g', { transform: 'translate(35 62)' }, svg));
      [['E', 90], ['F', 230], ['G', 400]].forEach(function (p) { MEP.croix(p[1], 62, svg); MEP.lettre(p[1], 36, p[0], svg); });
      zone.append(h('ol', {}, ['Pose le bord gradué de la règle contre les deux points. Tourne-la avec la poignée ronde ou les boutons.', 'Choisis le crayon et touche un endroit le long du bord, assez loin des deux points.', 'Si tu t’es trompé, utilise la gomme ou « Annuler ».'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Ici, G est contre le bord qui passe par E et F : les trois points sont alignés.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
