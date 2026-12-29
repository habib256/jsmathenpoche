/*
 * 5G4s4ex2.js — « Hauteurs dans un quadrillage »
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
    id: '5G4s4ex2',
    titre: 'Hauteurs dans un quadrillage',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { base: 'C’est la longueur d’une base ! On cherche une hauteur.' },
    // Losange : deux côtés suivent les lignes du quadrillage ; le côté a pour longueur h ÷ sin(angle), pour le dessin.
    tirer: function (numero, alea) {
      const g = MEP.aires5.genre(numero, alea);
      if (g % 3) return MEP.aires5.tirerQuadrilatere(g, alea);
      let h, a, c, d;
      do { h = alea.entier(2, g === 3 ? 5 : 3); a = g === 3 ? alea.entier(10, 69) : alea.entier(60, 84); c = h / Math.sin(a * Math.PI / 180); d = c * Math.cos(a * Math.PI / 180); } while (c + d > (g === 3 ? 19 : 6));
      return { forme: 'losange', debout: g === 6, h: h, g: c, p: c, a: 0, b: d };
    },
    // Un parallélogramme a deux hauteurs : l'autre, quand elle tombe juste, est acceptée aussi.
    autre: function (q) {
      if (q.forme !== 'parallelogramme') return null;
      const n = q.h * q.h + (q.a - q.b) * (q.a - q.b), c = Math.round(Math.sqrt(n));
      return c * c === n ? MEP.nb(q.g * q.h).divise(c) : null;
    },
    autresJustes: function (q) { const a = exo.autre(q); return a ? [MEP.saisi(a)] : []; },
    pieges: function (q) { return q.forme === 'losange' ? [] : [[q.g, 'base'], [q.p, 'base']]; },
    verifier: function (q, r) {
      const c = MEP.aires.verifier(r, q.h, []), a = exo.autre(q);
      return c !== 'faux' ? c : a && a.egale(r) ? 'juste' : MEP.aires.verifier(r, q.h, exo.pieges(q));
    },
    solution: function (q) { return String(q.h); },
    exemples: function (q) { const a = exo.autre(q); return MEP.aires.exemples(q.h, exo.pieges(q).filter(function (p) { return !a || !a.egale(p[0]); })).concat(a ? [[MEP.saisi(a), 'juste']] : []); },
    explication: function (q) {
      return 'Une hauteur est perpendiculaire à deux côtés parallèles. Ici, les deux côtés ' + (q.debout ? 'verticaux' : 'horizontaux') + ' sont parallèles, à ' + q.h + ' carreaux l’un de l’autre : la hauteur mesure ' + MEP.aires.cm(q.h) + '.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p({ trapeze: 'Quelle est la longueur de la hauteur de ce trapèze ?', parallelogramme: 'Donne la longueur d’une hauteur de ce parallélogramme.', losange: 'Quelle est la longueur de la hauteur de ce losange ?' }[q.forme]), p(['Hauteur : ', champ('reponse'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 5, etiquette: 'Hauteur en centimètres' },
    figure: function (q, zone) { return MEP.aires5.dessinerQuadrilatere(zone, q); },
    aide: function (zone) {
      const A = MEP.aires, P = MEP.aires5;
      zone.append(A.p('Une hauteur est un segment perpendiculaire à deux côtés parallèles. Il va d’un côté à l’autre, ou à son prolongement.'));
      P.schema(zone, 'Trapèze et sa hauteur h', { contour: [[0, 4], [10, 4], [7, 0], [2, 0]], hauteurs: [{ s: [2, 0], u: [0, 4], v: [10, 4], texte: 'h' }] });
      zone.append(A.liste(['Dans un trapèze, la hauteur est perpendiculaire aux deux bases.', 'Dans un parallélogramme ou un losange, on peut choisir comme base n’importe quel côté. Prends un côté qui suit une ligne du quadrillage.', 'Un côté penché n’est pas une hauteur.', 'Le côté d’un carreau mesure 1 cm.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
