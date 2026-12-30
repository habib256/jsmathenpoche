/*
 * 4G6s3ex3.js — « Points remarquables (Tracenpoche) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const POINTS = [['circonscrit', 'O', 'le centre du cercle circonscrit'], ['gravite', 'G', 'le centre de gravité'], ['orthocentre', 'H', 'l’orthocentre'], ['inscrit', 'I', 'le centre du cercle inscrit'], ['orthocentre', 'H', 'l’orthocentre']];

  const exo = {
    id: '4G6s3ex3',
    titre: 'Points remarquables (Tracenpoche)',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire'],
    remarques: { vide: 'Il faut construire quelque chose !', absent: function (q) { return 'Je ne vois pas le point ' + POINTS[q.numero - 1][1] + ' ! Donne-lui son nom avec l’outil « Nommer ».'; } },
    messages: {
      faux: function (q) { return 'Le point ' + POINTS[q.numero - 1][1] + ' n’est pas ' + POINTS[q.numero - 1][2] + (POINTS[q.numero - 1][0] === 'circonscrit' ? ' au' : ' du') + ' triangle ABC !'; },
      deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les sommets.'
    },
    // Q1, Q2, Q5 : angle obtus en C ; Q3, Q4 : trois angles aigus. Le point cherché est toujours sur la feuille.
    tirer: function (numero, alea) {
      const nom = POINTS[numero - 1][0], obtus = numero !== 3 && numero !== 4;
      return Object.assign({ numero: numero }, MEP.tep4G6s3.triangle(alea, {
        cote: numero < 3 ? 135 : 110, hauteur: numero === 5 ? 100 : 130, centres: [nom],
        bon: function (m) { return obtus ? m.angles[2] >= 95 && m.angles[2] <= 150 : Math.max.apply(null, m.angles) <= 80; }
      }));
    },
    depart: function (q) {
      return { objets: Object.assign(MEP.tep4G6s3.points(q), { t: ['polygone', 'A', 'B', 'C', { style: 'vide' }], but: MEP.tep4G6s3.cible(POINTS[q.numero - 1][0]) }), mobiles: ['A', 'B', 'C'], accepte: MEP.tep4G6s3.accepte };
    },
    condition: function (q) { const p = POINTS[q.numero - 1][1]; return function (g) { return !g.existe(p) ? 'absent' : g.confondus(p, 'but'); }; },
    verifier: function (q, r) { return MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)); },
    solution: function (q) { return { figure: MEP.ecrireConstruction(MEP.tep4G6s3.construire(POINTS[q.numero - 1][0], POINTS[q.numero - 1][1])) }; },
    explication: function (q) { return MEP.tep4G6s3.EXPLIQUER[POINTS[q.numero - 1][0]]; },
    consigne: function (q) { const p = POINTS[q.numero - 1]; return MEP.html('p', {}, 'Construis le point ' + p[1] + ', ' + p[2].replace(/^le |^l’/, '') + (p[0] === 'circonscrit' ? ' au' : ' du') + ' triangle ABC.'); },
    saisie: function (q) { return { type: 'figure-dynamique:outils', outils: ['droite', 'intersection', 'milieu', 'perpendiculaire', 'bissectrice', 'mediatrice', 'nommer'], noms: ['O', 'G', 'H', 'I'], depart: exo.depart(q) }; },
    figure: function (q, zone, champ) { zone.append(champ('figure')); },
    aide: function (zone, c) {
      const nom = POINTS[(c && c.question ? c.question.numero : 1) - 1][0];
      MEP.fig4G6.aideCentres(zone, [nom]);
      MEP.tep4G6s3.aideOutils(zone, { circonscrit: ['mediatrice'], gravite: ['milieu', 'droite'], orthocentre: ['perpendiculaire'], inscrit: ['bissectrice'] }[nom].concat('intersection', 'nommer'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
