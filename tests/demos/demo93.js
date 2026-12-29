/*
 * tests/demos/demo93.js — figure dynamique : construire avec des outils
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const depart = function (q) {
    const o = { A: ['point', q.xa, 80], B: ['point', 130, 330], C: ['point', 590, 300 + q.dy], t: ['polygone', 'A', 'B', 'C'] };
    if (q.genre === 'reduction') o.M = ['sur', 'AB', .4];
    if (q.genre === 'image') { delete o.t; delete o.C; o.O = ['point', 360, 210]; o.s = ['segment', 'A', 'B']; }
    return { objets: o };
  };
  const MODELES = {
    centre: {
      consigne: 'Construis et nomme O, le centre du cercle circonscrit au triangle ABC.', outils: ['point', 'droite', 'milieu', 'mediatrice', 'intersection', 'cercle', 'nommer'], noms: ['O', 'I', 'J'],
      condition: function (g) { return !g.existe('O') ? 'absent' : g.egal('OA', 'OB') && g.egal('OA', 'OC'); },
      solution: { d1: ['mediatrice', 'AB'], d2: ['mediatrice', 'BC'], O: ['intersection', 'd1', 'd2'] }, explication: 'O est le point commun des médiatrices des côtés.'
    },
    parallele: {
      consigne: 'Trace la parallèle à (BC) qui passe par A.', outils: ['point', 'droite', 'parallele', 'perpendiculaire'],
      condition: function (g) { return g.unTrace(function (n) { return g.parallele(n, 'BC') && g.sur('A', n); }); },
      solution: { d1: ['parallele', 'BC', 'A'] }, explication: 'Une seule parallèle à (BC) passe par A.'
    },
    reduction: {
      consigne: 'Construis et nomme N sur [AC] pour que AMN soit une réduction de ABC, même quand la figure bouge.', outils: ['point', 'segment', 'droite', 'parallele', 'intersection', 'nommer'], noms: ['N', 'P'],
      condition: function (g) { return !g.existe('N') ? 'absent' : g.sur('N', 'AC') && g.parallele('MN', 'BC'); },
      solution: { d1: ['parallele', 'BC', 'M'], N: ['intersection', 'd1', 'AC'] }, explication: 'La parallèle à (BC) passant par M coupe [AC] en N.'
    },
    milieux: {
      consigne: 'Construis et nomme I, le milieu de [AB], et J, le milieu de [AC].', outils: ['milieu', 'segment', 'nommer'], noms: ['I', 'J', 'K'],
      condition: function (g) {
        if (!g.existe('I') || !g.existe('J')) return 'absent';
        return g.estMilieu('I', 'A', 'B') && g.estMilieu('J', 'A', 'C') || (g.estMilieu('J', 'A', 'B') && g.estMilieu('I', 'A', 'C') ? 'echange' : false);
      },
      solution: { I: ['milieu', 'AB'], J: ['milieu', 'AC'] }, explication: 'I est sur [AB] et J est sur [AC].'
    },
    image: {
      consigne: 'Construis l’image du segment [AB] par la rotation de centre O et d’angle 60°, dans le sens direct.', outils: ['symetrique', 'rotation'],
      condition: function (g) { return g.unTrace(function (n) { const s = g.objet(n), i = g.objet(['image', 's', 'rotation', 'O', 60]); return s.type === 'segment' && g.confondus(s.a, i.a) && g.confondus(s.b, i.b); }); },
      solution: { e1: ['image', 's', 'rotation', 'O', 60, 'direct'] }, explication: 'Chaque point tourne de 60° autour de O.'
    }
  };
  const exo = {
    id: 'demo93',
    titre: 'Figure dynamique : construire',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique'],
    remarques: { vide: 'Il faut construire quelque chose !', absent: 'Je ne vois pas tous les points demandés : construis-les et nomme-les.' },
    messages: { faux: 'Faux !', deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.', echange: 'Tu as échangé les noms !' },
    modele: function (q) { return MODELES[q.genre]; },
    depart: depart,
    tirer: function (numero, alea) { return { genre: ['centre', 'parallele', 'reduction', 'milieux', 'image'][numero - 1], xa: alea.entier(230, 330), dy: alea.entier(-20, 30) }; },
    figure: function (q, zone, champ) { zone.append(champ('figure')); },
    saisie: function (q) { const m = MODELES[q.genre]; return { type: 'figure-dynamique:outils', outils: m.outils, noms: m.noms, rotation: { angle: 60, sens: 'direct' }, depart: depart(q) }; },
    verifier: function (q, r) { return MEP.verifierConstruction(depart(q), r.figure, MODELES[q.genre].condition); },
    solution: function (q) { return { figure: MEP.ecrireConstruction(MODELES[q.genre].solution) }; },
    explication: function (q) { return MODELES[q.genre].explication; },
    consigne: function (q) { return MODELES[q.genre].consigne; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Choisis un outil, puis touche les objets demandés. Avec « Déplacer », vérifie que ta figure reste juste.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
