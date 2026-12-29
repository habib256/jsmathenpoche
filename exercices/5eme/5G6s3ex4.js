/*
 * 5G6s3ex4.js — « Aire latérale d’un pavé »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Ordre de l'original : cube, base carrée, pavé quelconque… T : énoncé en toutes lettres ; F : figure cotée.
  const SORTES = ['cube', 'carre', 'pave', 'cube', 'carre', 'pave', 'cube', 'carre', 'pave', 'pave'], MODES = ['TF', 'TF', 'TF', 'T', 'F', 'T', 'F', 'T', 'F', 'T'];

  const exo = {
    id: '5G6s3ex4',
    titre: 'Aire latérale d’un pavé',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/6G7solides', 'exercices/communs/5G6prismes'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', totale: 'Tu as compté les deux bases ! Pour l’aire latérale, on ne les compte pas.', volume: 'Tu as calculé le volume, pas l’aire latérale !' },
    // d : les deux côtés de la base puis la hauteur ; unite : rang (1 dam … 4 cm) ; vue : position du solide.
    tirer: function (numero, alea) {
      const s = SORTES[numero - 1], e = function () { return alea.entier(2, 10); };
      let d = [e(), e(), e()];
      if (s === 'cube') d = [d[0], d[0], d[0]];
      else if (s === 'carre') { while (d[0] === d[2]) d[2] = e(); d[1] = d[0]; } else while (!(d[0] > d[1] && d[1] > d[2])) d = [e(), e(), e()];
      return { sorte: s, mode: MODES[numero - 1], d: d, unite: alea.entier(1, 4), debout: alea.entier(0, 1) === 1, angle: alea.un([45, 135]) };
    },
    base: function (q) { return q.d[0] * q.d[1]; },
    perimetre: function (q) { return 2 * (q.d[0] + q.d[1]); },
    attendu: function (q) { return exo.perimetre(q) * q.d[2]; },
    pieges: function (q) { return [[exo.perimetre(q) * q.d[2] + 2 * exo.base(q), 'totale'], [exo.base(q) * q.d[2], 'volume']]; },
    verifier: function (q, r) { return MEP.prismes5.verifier(r, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.attendu(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)); },
    explication: function (q) {
      const d = q.d, r = MEP.prismes5.t(exo.attendu(q)), u = MEP.prismes5.UNITES[q.unite];
      return 'Le périmètre de la base est ' + (d[0] === d[1] ? '4 × ' + d[0] : '2 × (' + d[0] + ' + ' + d[1] + ')') + ' = ' + exo.perimetre(q) + ', donc ' + exo.perimetre(q) + ' ' + u + '. Aire latérale = périmètre de la base × hauteur = ' + exo.perimetre(q) + ' × ' + d[2] + ' = ' + r + '. L’aire latérale est ' + r + ' ' + u + '².';
    },
    enonce: function (q) {
      const u = ' ' + MEP.prismes5.UNITES[q.unite], d = q.d;
      if (q.mode === 'F') return { cube: 'Ce prisme droit est un cube.', carre: 'Ce prisme droit est un pavé droit à base carrée.', pave: 'Ce prisme droit est un pavé droit.' }[q.sorte] + ' Calcule son aire latérale.';
      return 'Calcule l’aire latérale d’un ' + (q.sorte === 'cube' ? 'cube d’arête ' + d[0] + u : q.sorte === 'carre' ? 'pavé droit à base carrée de côté ' + d[0] + u + ' et de hauteur ' + d[2] + u
        : 'pavé droit dont les dimensions de la base sont ' + d[0] + u + ' et ' + d[1] + u + ', et de hauteur ' + d[2] + u) + '.';
    },
    consigne: function (q, champ) {
      const P = MEP.prismes5, quoi = q.sorte === 'cube' ? 'ce cube' : 'ce pavé droit';
      return [P.p(exo.enonce(q)), P.p(['L’aire latérale de ' + quoi + ' est : ', champ('reponse'), ' ' + P.UNITES[q.unite] + '²'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 9 },
    outils: ['calculatrice'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    figure: function (q, zone) {
      if (q.mode === 'T') { zone.hidden = true; return; }
      const P = MEP.prismes5, d = q.d, u = ' ' + P.UNITES[q.unite], cube = q.sorte === 'cube';
      P.dessiner(zone, { base: [[0, 0], [d[0], 0], [d[0], d[1]], [0, d[1]]], hauteur: d[2], debout: q.debout, angle: q.angle, titre: cube ? 'Cube en perspective cavalière' : 'Pavé droit en perspective cavalière',
        cotes: [[0, d[0] + u]].concat(q.sorte === 'pave' ? [[1, d[1] + u]] : []), haut: cube ? '' : d[2] + u, codes: q.sorte === 'carre' ? { 0: 1, 1: 1, 2: 1, 3: 1 } : {}, hachures: !cube });
      if (!cube) zone.append(P.p('La face hachurée est une base.', 'mode'));
    },
    aide: function (zone) {
      const P = MEP.prismes5;
      P.aideLaterale(zone);
      P.puces(zone, ['C’est la même chose pour un pavé droit : sa base est un rectangle ou un carré. Exemple : base de 7 cm sur 4 cm et hauteur 3 cm. Périmètre : 2 × (7 + 4) = 22. Aire latérale : 22 × 3 = 66, soit 66 cm².']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
