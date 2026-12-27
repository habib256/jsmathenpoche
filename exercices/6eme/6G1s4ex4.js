/*
 * 6G1s4ex4.js — « Tracer des cercles »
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
    id: '6G1s4ex4',
    titre: 'Tracer des cercles',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'instruments', 'exercices/communs/6G1'],
    styles: ['instruments'],
    remarques: { vide: 'Trace le cercle au compas !', incomplet: 'Oui, mais ton tracé n’est pas terminé !' },
    messages: {
      centre: 'Faux ! Ce n’est pas le bon centre.', rayon: 'Faux ! L’écartement du compas n’est pas le bon.',
      double: 'Faux ! Tu as confondu le rayon et le diamètre.', trop: 'Faux ! Il y a un tracé en trop : la gomme peut l’effacer.'
    },
    // Q1 : passant par B ; Q2 : rayon en cm ; Q3 : diamètre en cm ; Q4 : rayon BC ; Q5 : diamètre BC
    tirer: function (numero, alea) {
      const p = [];
      while (p.length < 3) { const c = [alea.entier(310, 410), alea.entier(160, 260)]; if (p.every(function (o) { return Math.hypot(o[0] - c[0], o[1] - c[1]) >= 50; })) p.push(c); else if (alea.entier(0, 30) === 0) p.length = 0; }
      return { numero: numero, noms: alea.lettres(3), points: p, cm: numero === 2 ? alea.entier(1, 3) : numero === 3 ? alea.entier(2, 7) : 0 };
    },
    rayon: function (q) { // en unités de la feuille
      const d = MEP.geo.distance, p = q.points;
      return q.numero === 1 ? d(p[0], p[1]) : q.numero === 2 ? 30 * q.cm : q.numero === 3 ? 15 * q.cm : q.numero === 4 ? d(p[1], p[2]) : d(p[1], p[2]) / 2;
    },
    verifier: function (q, r) {
      const geo = MEP.geo, A = q.points[0], R = exo.rayon(q), arcs = r ? r.objets.filter(function (o) { return o.type === 'arc' || o.type === 'cercle'; }) : [];
      if (!arcs.length) return 'vide';
      const bons = arcs.filter(function (o) { return geo.estArc(o, A, R, 5); });
      if (bons.length) {
        if (bons.length < arcs.length) return 'trop';
        return geo.couverture(arcs, A, R, 5) >= 355 ? 'juste' : 'incomplet';
      }
      const memeCentre = arcs.filter(function (o) { return geo.distance(o.centre, A) <= 2; });
      if (!memeCentre.length) return 'centre';
      return q.numero !== 1 && q.numero !== 4 && memeCentre.some(function (o) { return Math.abs(o.rayon - 2 * R) <= 5; }) || q.numero === 2 && memeCentre.some(function (o) { return Math.abs(o.rayon - R / 2) <= 5; }) ? 'double' : 'rayon';
    },
    solution: function () { return {}; },
    etapes: function (q) {
      const geo = MEP.geo, p = q.points, n = q.noms, R = exo.rayon(q), l = [], poser = function (centre, ecart, rotation) { return { compas: { x: centre[0], y: centre[1], ecart: ecart, rotation: rotation } }; };
      const cm = function (mm10) { return MEP.decimal(mm10, 1).texte(); };
      let cap = 0;
      if (q.numero === 1) { cap = geo.cap(p[0], p[1]); l.push({ texte: 'La pointe est au centre ' + n[0] + ' ; on écarte la mine jusqu’à ' + n[1] + '.', instruments: poser(p[0], R, cap) }); }
      else if (q.numero === 4) l.push({ texte: 'On prend l’écartement ' + n[1] + n[2] + ' sur la figure.', instruments: poser(p[1], R, geo.cap(p[1], p[2])) });
      else if (q.numero === 5) {
        const bon = p[1][0] < p[2][0] ? [p[1], p[2]] : [p[2], p[1]], c = geo.cap(bon[0], bon[1]);
        l.push({ texte: 'Le rayon est la moitié du diamètre ' + n[1] + n[2] + ' : le milieu du segment est à égale distance de ' + n[1] + ' et de ' + n[2] + '.', instruments: { regle: { x: bon[0][0], y: bon[0][1], rotation: MEP.normaliser(c) } }, objets: [{ type: 'point', p: geo.milieu(p[1], p[2]) }] },
          { texte: 'On écarte le compas de cette moitié.', instruments: poser(bon[0], R, c) });
      } else {
        const a = [60, 350];
        l.push({ texte: (q.numero === 3 ? 'Le rayon est la moitié du diamètre : ' + cm(5 * q.cm) + ' cm. ' : '') + 'On règle l’écartement sur la règle : de 0 à ' + (q.numero === 3 ? cm(5 * q.cm) : q.cm) + '.', instruments: Object.assign({ regle: { x: a[0], y: a[1], rotation: 0 } }, poser(a, R, 0)) });
      }
      l.push({ texte: 'La pointe reste au centre ' + n[0] + ' et le compas fait un tour complet.', instruments: poser(p[0], R, cap), objets: [{ type: 'arc', centre: p[0], rayon: R, depart: cap, balayage: 360 }] });
      return l;
    },
    explication: function (q) { return q.numero === 3 || q.numero === 5 ? 'Le compas s’ouvre de la longueur du rayon, c’est-à-dire de la moitié du diamètre.' : 'Le compas s’ouvre de la longueur du rayon.'; },
    consigne: function (q) {
      const n = q.noms;
      return 'Trace le cercle de centre ' + n[0] + ['', ' passant par ' + n[1], ' et de rayon ' + q.cm + ' cm', ' et de diamètre ' + q.cm + ' cm', ' et de rayon ' + n[1] + n[2], ' et de diamètre ' + n[1] + n[2]][q.numero] + '.';
    },
    saisie: [],
    figure: function (q, zone) {
      const g1 = MEP.g1, obstacles = q.points.map(function (p) { return { p: p }; }), objets = q.points.map(function (p, i) {
        const l = g1.placer(g1.autour(p, 22), obstacles, null, 21);
        obstacles.push({ p: l });
        return { type: 'point', p: p, nom: q.noms[i], lettre: [l[0] - p[0], l[1] - p[1]] };
      });
      const plan = MEP.creerPlan(zone, { outils: ['compas', 'regle', 'gomme'], modes: [], actif: 'compas', objets: objets, instruments: { compas: { x: 110, y: 350, rotation: 0, ecart: 60 } } });
      return { lire: plan.lire, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    },
    aide: function (zone) {
      const h = MEP.html, g1 = MEP.g1, svg = g1.feuille(zone, 460, 170, 'Cercle de centre E passant par F ; [EF] est un rayon, [GF] un diamètre', 'schema');
      g1.cercle(svg, [230, 85], 70);
      MEP.trait([230, 85], [300, 85], svg);
      MEP.svg('line', { x1: 160, y1: 85, x2: 230, y2: 85, 'class': 'trait', 'stroke-dasharray': '5 5' }, svg);
      MEP.croix(230, 85, svg);
      MEP.lettre(230, 62, 'E', svg); MEP.lettre(318, 85, 'F', svg); MEP.lettre(142, 85, 'G', svg);
      zone.append(h('ol', {}, ['Règle l’écartement du compas : c’est toujours le rayon. Tu peux l’ouvrir d’un point à un autre, ou le long de la règle à partir du zéro.', 'Si on te donne le diamètre, prends-en la moitié : un cercle de diamètre 8 cm a un rayon de 4 cm.', 'Pose la pointe sur le centre du cercle : c’est le point nommé après « de centre ».', 'Fais tourner le compas avec la poignée « tracer », jusqu’à fermer le cercle.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Le cercle de centre E passant par F a pour rayon EF et pour diamètre GF.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
