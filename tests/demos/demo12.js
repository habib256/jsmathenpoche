/*
 * demo12.js — pièces à placer : fleur et tangram
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const PRISE = [-.8, -2.2, 1.7, 2.3];
  // Une fleur en pot, vue de côté : la feuille n'est que d'un côté, donc les huit positions sont différentes.
  const fleur = function (g, pas) {
    const d = function (t) { return t.replace(/-?[\d.]+/g, function (n) { return Number(n) * pas; }); };
    MEP.svg('path', { d: d('M0 0L0 -1.3'), fill: 'none', stroke: '#1d6b32', 'stroke-width': 4 }, g);
    MEP.svg('path', { d: d('M0 -0.35L0.7 -0.95L0.55 -0.3Z'), fill: '#bfe3c9', stroke: '#1d6b32', 'stroke-width': 2 }, g);
    MEP.svg('path', { d: d('M0 -1.2L-0.6 -1.6L-0.55 -2.1L-0.2 -1.75L0 -2.15L0.2 -1.75L0.55 -2.1L0.6 -1.6Z'), fill: '#f7d9a0', stroke: '#8a4b00', 'stroke-width': 2 }, g);
    MEP.svg('circle', { cx: 0, cy: 0, r: 5, fill: '#1c2733' }, g);
  };
  const AXES = { vertical: [[6, 0], [6, 8]], horizontal: [[0, 4], [12, 4]], oblique: [[2, 0], [10, 8]] };

  const exo = {
    id: 'demo12',
    titre: 'Démonstration : pièces à placer',
    questions: 5,
    essais: 2,
    modules: ['pieces', 'quadrillage'],
    remarques: { vide: 'Il faut placer une pièce !', incomplet: 'Il faut utiliser toutes les pièces !' },
    messages: { sens: 'La fleur n’est pas tournée dans le bon sens !', place: 'La fleur est bien tournée, mais elle n’est pas au bon endroit !', dehors: 'Une pièce dépasse de la silhouette !', dessus: 'Deux pièces se recouvrent !' },
    tirer: function (numero, alea) {
      if (numero > 3) return { genre: 'tangram', figure: MEP.tangram.figure(numero === 4 ? 'carre' : alea.un(['fleche', 'voilier', 'fusee', 'sablier'])) };
      const nom = ['vertical', 'horizontal', 'oblique'][numero - 1], axe = AXES[nom];
      const modele = nom === 'oblique' ? [alea.entier(8, 9), alea.entier(3, 4), 2 * alea.entier(0, 3), 0].join(';') : [3, numero === 1 ? alea.entier(3, 5) : 2, numero === 1 ? 2 * alea.entier(0, 3) : 2 + 4 * alea.entier(0, 1), 0].join(';');
      const bonne = MEP.symetriquePose(modele, MEP.ecrireDroite(axe[0], axe[1])), q = { genre: 'fleur', axe: axe, modele: modele, bonne: bonne, choix: numero === 1 };
      if (q.choix) { // quatre fleurs : la bonne position, et trois autres
        const b = bonne.split(';').map(Number);
        q.fleurs = alea.melange([[b[2], b[3]], [(b[2] + 4) % 8, b[3]], [b[2], 1 - b[3]], [(b[2] + 4) % 8, 1 - b[3]]]);
      }
      return q;
    },
    verifier: function (q, r) {
      if (q.genre === 'tangram') return MEP.tangram.analyser(q.figure, r).code;
      const posee = Object.keys(r).map(function (n) { return r[n]; }).filter(Boolean)[0];
      if (!posee) return 'vide';
      return posee === q.bonne ? 'juste' : posee.slice(-3) === q.bonne.slice(-3) ? 'place' : 'sens';
    },
    fautes: function (q, r) { return q.genre === 'tangram' ? MEP.tangram.analyser(q.figure, r).fautes : Object.keys(r).filter(function (n) { return r[n]; }); },
    solution: function (q) {
      if (q.genre === 'tangram') return q.figure.solution;
      if (!q.choix) return { fleur: q.bonne };
      const r = {};
      q.fleurs.forEach(function (f, i) { r['f' + (i + 1)] = f.join(';') === q.bonne.slice(-3) ? q.bonne : ''; });
      return r;
    },
    explication: function (q) { return q.genre === 'tangram' ? 'Voici une façon de faire. Il y en a souvent d’autres.' : 'La fleur est retournée, comme dans un miroir posé sur l’axe.'; },
    consigne: function (q) { return q.genre === 'tangram' ? 'Recouvre la silhouette (' + q.figure.nom + ') avec les sept pièces du tangram.' : q.choix ? 'Choisis la fleur symétrique et place-la.' : 'Tourne la fleur et place-la pour obtenir la symétrique.'; },
    saisie: function (q) {
      if (q.genre === 'tangram') return MEP.tangram.saisie(q.figure);
      const pieces = {}, m = MEP.lirePose(q.modele), piece = function (c, tour, miroir, nom) { return { dessin: fleur, prise: PRISE, depart: MEP.poseCentree(c, PRISE, tour, miroir), etiquette: nom }; };
      if (q.choix) q.fleurs.forEach(function (f, i) { pieces['f' + (i + 1)] = piece([13.6 + 2.6 * (i % 2), 2 + 4 * (i > 1 ? 1 : 0)], f[0], f[1], 'fleur ' + (i + 1)); });
      else pieces.fleur = piece([13.6, 4], 0, 0, 'fleur');
      const axe = MEP.formes([['axe', q.axe[0], q.axe[1], '(d)']]);
      return { type: 'pieces', colonnes: 12, lignes: 8, pas: 40, droite: q.choix ? 5.6 : 3, une: true, boutons: q.choix ? [] : ['droite', 'retourner'], demiTour: 90, pieces: pieces,
        fond: function (g, place) {
          const p = place(m.x, m.y);
          axe(g, place);
          fleur(MEP.svg('g', { transform: 'translate(' + p.join(' ') + ') rotate(' + 45 * m.tour + ')' }, g), 40);
        } };
    },
    figure: function (q, zone, champ) { zone.append(champ('pieces')); },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Compte les carreaux entre le pied de la fleur et l’axe : il y en a autant de l’autre côté. La feuille change de côté.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
