/*
 * tests/demos/demo95.js — figure dynamique : les autres outils de construction
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const depart = function (q) { return { objets: { A: ['point', q.xa, 100], B: ['point', 180, 300], C: ['point', 400, 290 + q.dy], t: ['polygone', 'A', 'B', 'C'] } }; };
  const image = function (transformer) { // un triangle tracé dont les sommets sont les images de A, B et C
    return function (g) { const p = ['A', 'B', 'C'].map(function (n) { return g.point(transformer(n)); }); return g.unTrace(function (n) { const o = g.objet(n); return o.type === 'polygone' && p.every(function (a) { return o.points.some(function (b) { return g.confondus(a, b); }); }); }); };
  };
  const MODELES = {
    compas: {
      consigne: 'Avec le compas, construis et nomme D pour que ABCD soit un parallélogramme.', outils: ['compas', 'segment', 'intersection', 'nommer'], noms: ['D', 'E', 'F'],
      condition: function (g) { return !g.existe('D') ? 'absent' : g.estMilieu(['milieu', 'A', 'C'], 'B', 'D'); },
      solution: { c1: ['cercle', 'A', 'B', 'C'], c2: ['cercle', 'C', 'A', 'B'], D: ['intersection', 'c1', 'c2', 2], s1: ['segment', 'A', 'D'], s2: ['segment', 'C', 'D'] }, explication: 'AD = BC et CD = AB.'
    },
    inscrit: {
      consigne: 'Construis et nomme I, le centre du cercle inscrit dans le triangle ABC, puis trace ce cercle.', outils: ['demi-droite', 'bissectrice', 'perpendiculaire', 'intersection', 'cercle', 'nommer'], noms: ['I', 'H', 'K'],
      condition: function (g) {
        if (!g.existe('I')) return 'absent';
        return g.sur('I', ['bissectrice', 'B', 'A', 'C']) && g.sur('I', ['bissectrice', 'A', 'B', 'C']) && (g.unTrace(function (n) { const c = g.objet(n); return c.type === 'cercle' && g.confondus('I', c.centre) && g.egal(c.rayon, g.distance('I', 'AB')); }) || 'cercle');
      },
      solution: { d1: ['bissectrice', 'A', 'B', 'C'], d2: ['bissectrice', 'B', 'C', 'A'], I: ['intersection', 'd1', 'd2'], d3: ['perpendiculaire', 'BC', 'I'], H: ['intersection', 'd3', 'BC'], c1: ['cercle', 'I', 'H'], d4: ['demi-droite', 'A', 'I'] }, explication: 'I est le point commun des bissectrices.'
    },
    vecteur: {
      consigne: 'Construis et nomme A’, B’ et C’, les images de A, B et C par la translation de vecteur BC, puis trace le triangle A’B’C’.', outils: ['vecteur', 'translation', 'polygone', 'nommer'], noms: ['A’', 'B’', 'C’'],
      condition: image(function (n) { return ['image', n, 'translation', 'B', 'C']; }),
      solution: { v1: ['vecteur', 'B', 'C'], 'A’': ['image', 'A', 'translation', 'B', 'C'], 'B’': ['image', 'B', 'translation', 'B', 'C'], 'C’': ['image', 'C', 'translation', 'B', 'C'], t1: ['polygone', 'A’', 'B’', 'C’'] }, explication: 'Tous les points se déplacent comme B vers C. L’image de B est C.'
    },
    axe: {
      consigne: 'Trace la droite (AC), puis le symétrique du triangle ABC par rapport à cette droite.', outils: ['droite', 'symetrique'],
      condition: image(function (n) { return ['symetrique', n, 'A', 'C']; }),
      solution: { d1: ['droite', 'A', 'C'], e1: ['symetrique', 't', 'd1'] }, explication: 'A et C sont sur l’axe : ils ne bougent pas.'
    }
  };
  const exo = {
    id: 'demo95',
    titre: 'Figure dynamique : compas, bissectrice, translation, symétrie',
    questions: 4,
    essais: 2,
    modules: ['figure-dynamique'],
    remarques: { vide: 'Il faut construire quelque chose !', absent: 'Je ne vois pas le point demandé : construis-le et nomme-le.' },
    messages: { faux: 'Faux !', deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.', cercle: 'Le centre est juste, mais pas le cercle !' },
    depart: depart,
    tirer: function (numero, alea) { return { genre: ['compas', 'inscrit', 'vecteur', 'axe'][numero - 1], xa: alea.entier(210, 260), dy: alea.entier(-10, 30) }; },
    figure: function (q, zone, champ) { zone.append(champ('figure')); },
    saisie: function (q) { const m = MODELES[q.genre]; return { type: 'figure-dynamique:outils', outils: m.outils, noms: m.noms, depart: depart(q) }; },
    verifier: function (q, r) { return MEP.verifierConstruction(depart(q), r.figure, MODELES[q.genre].condition); },
    solution: function (q) { return { figure: MEP.ecrireConstruction(MODELES[q.genre].solution) }; },
    explication: function (q) { return MODELES[q.genre].explication; },
    consigne: function (q) { return MODELES[q.genre].consigne; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Choisis un outil, puis touche les objets demandés. Avec « Compas », touche le centre, puis les deux extrémités de l’écartement.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
