/*
 * 4G6s3ex6.js — « Triangles tronqués (Tracenpoche) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const DROITES = ['la médiatrice du côté [AC]', 'la hauteur issue du sommet C', 'la hauteur issue du sommet C', 'la médiane issue du sommet C', 'la médiane relative au côté [AB]'];

  const exo = {
    id: '4G6s3ex6',
    titre: 'Triangles tronqués (Tracenpoche)',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire'],
    remarques: { vide: 'Il faut construire quelque chose !', absent: 'Je ne vois pas la droite (d) ! Il suffit peut-être de nommer une droite !' },
    messages: {
      faux: function (q) { return 'La droite (d) n’est pas ' + DROITES[q.numero - 1] + ' !'; },
      deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.'
    },
    tirer: function (numero) { return { numero: numero }; },
    // Le sommet C est hors de la feuille : il sert au dessin, mais ne peut pas être touché.
    depart: function (q) {
      const k = MEP.tep4G6s3.CACHE, n = q.numero, nom = function (t) { return { nom: '(' + t + ')', style: '1' }; };
      const o = { A: ['point', 453, 48], B: ['point', 390, 361], C: ['point', -37, 110, k], ab: ['segment', 'A', 'B'], ac: ['segment', 'A', 'C'], bc: ['segment', 'B', 'C'] };
      if (n === 1) Object.assign(o, { d1: ['mediatrice', 'A', 'B', nom('d₁')], d2: ['mediatrice', 'B', 'C', nom('d₂')], but: ['mediatrice', 'A', 'C', k] });
      if (n === 2) Object.assign(o, { d1: ['perpendiculaire', 'bc', 'A', nom('d₁')], d2: ['perpendiculaire', 'ac', 'B', nom('d₂')] });
      if (n === 2 || n === 3) o.but = ['perpendiculaire', 'ab', 'C', k];
      if (n === 4) Object.assign(o, { I: ['milieu', 'A', 'C'], J: ['milieu', 'B', 'C'], d1: ['droite', 'B', 'I', nom('d₁')], d2: ['droite', 'A', 'J', nom('d₂')], m1: ['codage', 'A', 'I', 1], m2: ['codage', 'I', 'C', 1], m3: ['codage', 'B', 'J', 2], m4: ['codage', 'J', 'C', 2], milieu: ['milieu', 'A', 'B', k], but: ['droite', 'C', 'milieu', k] });
      if (n === 5) Object.assign(o, { K: ['milieu', 'A', 'B'], m1: ['codage', 'A', 'K', 1], m2: ['codage', 'K', 'B', 1], but: ['droite', 'C', 'K', k] });
      return { objets: o, mobiles: ['A', 'B'], accepte: exo.accepte };
    },
    accepte: function (g) {
      const T = MEP.tep4G6s3, P = ['A', 'B', 'C'].map(function (n) { return g.point(n); }), m = T.mesures(P[0], P[1], P[2]);
      return Math.min.apply(null, m.hauteurs) > 170 && ['circonscrit', 'gravite', 'orthocentre'].every(function (n) { return T.dedans(MEP.fig4G6.centre(n, P[0], P[1], P[2]), 20); });
    },
    condition: function () { return function (g) { return !g.existe('d') ? 'absent' : g.memeDroite('d', 'but'); }; },
    verifier: function (q, r) { return MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)); },
    solution: function (q) {
      const o = [{ p1: ['intersection', 'd1', 'd2'], d: ['perpendiculaire', 'ac', 'p1'] }, { p1: ['intersection', 'd1', 'd2'], d: ['perpendiculaire', 'ab', 'p1'] },
        { d3: ['perpendiculaire', 'bc', 'A'], d4: ['perpendiculaire', 'ac', 'B'], p1: ['intersection', 'd3', 'd4'], d: ['perpendiculaire', 'ab', 'p1'] },
        { p1: ['intersection', 'd1', 'd2'], p2: ['milieu', 'A', 'B'], d: ['droite', 'p1', 'p2'] },
        { d3: ['parallele', 'bc', 'K'], p1: ['intersection', 'd3', 'ac'], d4: ['parallele', 'ac', 'K'], p2: ['intersection', 'd4', 'bc'], d5: ['droite', 'B', 'p1'], d6: ['droite', 'A', 'p2'], p3: ['intersection', 'd5', 'd6'], d: ['droite', 'K', 'p3'] }][q.numero - 1];
      return { figure: MEP.ecrireConstruction(o) };
    },
    explication: function (q) {
      return ['Les médiatrices des côtés d’un triangle sont concourantes. La droite (d) passe donc par le point d’intersection de (d₁) et (d₂), et elle est perpendiculaire à (AC).',
        'Les hauteurs d’un triangle sont concourantes. La droite (d) passe donc par le point d’intersection de (d₁) et (d₂), et elle est perpendiculaire à (AB).',
        'On trace les hauteurs issues de A et de B. Elles se coupent en l’orthocentre du triangle. La hauteur issue de C passe par ce point et est perpendiculaire à (AB).',
        'Les médianes d’un triangle sont concourantes. La droite (d) passe donc par le point d’intersection de (d₁) et (d₂), et par le milieu de [AB].',
        'Les parallèles à (BC) et à (AC) passant par K coupent [AC] et [BC] en leurs milieux. On trace alors les médianes issues de B et de A. Elles se coupent au centre de gravité : (d) passe par ce point et par K.'][q.numero - 1];
    },
    consigne: function (q) {
      const p = function (t) { return MEP.html('p', {}, t); }, n = q.numero;
      return [p('ABC est un triangle dont on a caché le sommet C.' + ['La droite (d₁) est la médiatrice du côté [AB] et la droite (d₂) est la médiatrice du côté [BC].', 'La droite (d₁) est la hauteur issue du sommet A et la droite (d₂) est la hauteur issue du sommet B.', '', 'La droite (d₁) est la médiane relative au côté [AC] et la droite (d₂) est la médiane relative au côté [BC].', 'K est le milieu du côté [AB].'][n - 1].replace(/^./, ' $&')),
        n === 5 && p('Propriété : dans un triangle, si une droite passe par le milieu d’un côté et si elle est parallèle à un deuxième côté, alors elle passe par le milieu du troisième côté.'),
        p('Construis la droite (d), ' + DROITES[n - 1].replace(/^la /, '') + '.')].filter(Boolean);
    },
    saisie: function (q) { return { type: 'figure-dynamique:outils', outils: [['intersection', 'perpendiculaire'], ['intersection', 'perpendiculaire'], ['intersection', 'perpendiculaire'], ['intersection', 'droite', 'milieu'], ['intersection', 'droite', 'parallele']][q.numero - 1].concat('nommer'), noms: ['d'], depart: exo.depart(q) }; },
    figure: function (q, zone, champ) { zone.append(champ('figure')); },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1, T = MEP.tep4G6s3;
      MEP.fig4G6.aideCentres(zone, [['circonscrit'], ['orthocentre'], ['orthocentre'], ['gravite'], ['gravite']][n - 1]);
      zone.append(T.p('Les trois droites remarquables de même sorte passent par un même point. Si on connaît deux de ces droites, on connaît un point de la troisième, même si un sommet est caché.'));
      T.aideOutils(zone, exo.saisie({ numero: n }).outils);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
