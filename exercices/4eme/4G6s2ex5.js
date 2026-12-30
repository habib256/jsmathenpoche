/*
 * 4G6s2ex5.js — « Orthocentre : démonstration »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = [360, 72], B = [542, 210], C = [350, 244];
  const DEPART = { objets: { A: ['point', 360, 72], B: ['point', 542, 210], C: ['point', 350, 244], t: ['polygone', 'A', 'B', 'C'] } };
  const L = ['A', 'B', 'C', 'A’', 'B’', 'C’'];
  const NOMS = { D: 'A’', E: 'B’', F: 'C’' };
  const points = function () { const s = function (p, q, r) { return [p[0] + q[0] - r[0], p[1] + q[1] - r[1]]; }; return { A: A, B: B, C: C, D: s(B, C, A), E: s(A, C, B), F: s(A, B, C) }; };
  const dessiner = function (zone, f) { MEP.fig4G6.figure(zone, Object.assign({ points: points(), noms: NOMS, polygones: ['ABC', 'DEF'], L: 640, H: 440, titre: 'Triangle ABC et triangle A’B’C’' }, f)); };
  const MILIEUX = { AE: 1, AF: 1, BD: 2, BF: 2, CD: 3, CE: 3 };
  const hauteurs = function (zone, toutes) { // les hauteurs de ABC, et les milieux trouvés à la question 2
    const F = MEP.fig4G6, P = points();
    P.x = F.pied(A, B, C); P.y = F.pied(B, A, C); P.z = F.pied(C, A, B);
    dessiner(zone, toutes ? { points: P, lignes: [['Ax'], ['By'], ['Cz']], droits: ['AxB', 'ByA', 'CzA'], marques: MILIEUX } : { points: P, forte: 'Ax', forteNom: '(d)', droits: ['AxB'], marques: { AE: 1, AF: 1 } });
  };
  const exo = {
    id: '4G6s2ex5',
    titre: 'Orthocentre : démonstration',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'champs', 'deroulement', 'nombres', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s1preuve'],
    styles: ['exercices/4eme/4G6lettres'],
    tirer: function (numero) { return { rang: numero }; },
    temps: function (q) {
      const P = MEP.preuve4G6;
      if (q.rang === 1) {
        const bien = function (g, a, b, c) { return g.estMilieu(['milieu', 'B', 'C'], 'A', a) && g.estMilieu(['milieu', 'A', 'C'], 'B', b) && g.estMilieu(['milieu', 'A', 'B'], 'C', c); };
        return [P.construction({
          titre: '1. La figure', depart: DEPART, outils: ['droite', 'parallele', 'intersection', 'nommer'], noms: ['A’', 'B’', 'C’'],
          consigne: 'Dans le triangle ABC, trace les droites parallèles aux côtés et qui contiennent un sommet. Nomme A’, B’ et C’ leurs points d’intersection, pour que A soit sur [B’C’], B sur [A’C’] et C sur [A’B’].',
          condition: function (g) {
            if (!g.existe('A’') || !g.existe('B’') || !g.existe('C’')) return 'absent';
            const n = ['A’', 'B’', 'C’'];
            if (bien(g, n[0], n[1], n[2])) return true;
            return n.some(function (a) { return n.some(function (b) { return n.some(function (c) { return a !== b && b !== c && a !== c && bien(g, a, b, c); }); }); }) ? 'noms' : false;
          },
          solution: { d1: ['parallele', 'BC', 'A'], d2: ['parallele', 'AC', 'B'], d3: ['parallele', 'AB', 'C'], 'A’': ['intersection', 'd2', 'd3'], 'B’': ['intersection', 'd1', 'd3'], 'C’': ['intersection', 'd1', 'd2'] },
          remarques: { absent: 'Je ne vois pas les trois points A’, B’ et C’ !' }, messages: { faux: 'Les points A’, B’ et C’ sont mal placés !', noms: 'Les points sont bien placés, mais tu as échangé des noms !' },
          explication: 'La parallèle à (BC) passe par A, la parallèle à (AC) passe par B, la parallèle à (AB) passe par C. A’ est en face de A, B’ en face de B et C’ en face de C.'
        })];
      }
      if (q.rang === 2) return [P.temps({
        phrases: ['Par construction, le quadrilatère BCAC’ a ses côtés opposés parallèles deux à deux, donc c’est un {a}. De même pour BCB’A.', 'Donc BC = {l} = {m}.', 'Or B’, A et C’ sont alignés, donc A est le {b} du segment [{s}].'],
        mots: { a: 'parallelogramme', b: 'milieu' }, noms: { l: ['AC’'], m: ['AB’'], s: ['B’C’'] }, echange: ['l', 'm'], lettres: L
      }, '2. Le côté qui contient A', function (q, zone) { dessiner(zone, { paralleles: [['BC', 'FA'], ['AC', 'FB'], ['AB', 'EC']] }); }, 'Les côtés opposés d’un parallélogramme ont la même longueur : BC = AC’ et BC = AB’. A est donc à égale distance de B’ et de C’, sur le segment [B’C’].')];
      if (q.rang === 3) return [P.temps({
        phrases: ['La droite (d) est la hauteur issue de A du triangle ABC.', 'Les droites (BC) et (B’C’) sont {a}. Or (d) et (BC) sont {b}. Donc (B’C’) et (d) sont {c}.', 'Or A est le milieu de [B’C’], donc (d) est la {e} du segment [B’C’].'],
        mots: { a: 'paralleles', b: 'perpendiculaires', c: 'perpendiculaires', e: 'mediatrice' }
      }, '3. La hauteur issue de A', function (q, zone) { hauteurs(zone, false); }, 'Si deux droites sont parallèles, toute droite perpendiculaire à l’une est perpendiculaire à l’autre. (d) est perpendiculaire à [B’C’] en son milieu : c’est sa médiatrice.')];
      if (q.rang === 4) return [P.temps({
        phrases: ['De même, B est le milieu de [A’C’] et C est le milieu de [A’B’].', 'Dans le triangle A’B’C’, la hauteur issue de B du triangle ABC est aussi la {a} du côté [{s}].', 'La hauteur issue de C du triangle ABC est aussi la {b} du côté [{t}].'],
        mots: { a: 'mediatrice', b: 'mediatrice' }, noms: { s: ['A’C’'], t: ['A’B’'] }, lettres: L
      }, '4. Les deux autres hauteurs', function (q, zone) { hauteurs(zone, true); }, 'La hauteur issue de B est perpendiculaire à (AC), donc à (A’C’), et passe par B, milieu de [A’C’]. Celle issue de C est perpendiculaire à (AB), donc à (A’B’), et passe par C, milieu de [A’B’].')];
      return [P.temps({
        phrases: ['On sait que les trois médiatrices du triangle A’B’C’ se coupent en un même point : le centre de son cercle circonscrit.', 'Or ces trois droites sont aussi les trois hauteurs du triangle ABC. Donc les trois hauteurs du triangle ABC sont {a}.'],
        mots: { a: 'concourantes' }
      }, '5. Conclusion', function (q, zone) { hauteurs(zone, true); }, 'Des droites qui passent toutes par un même point sont concourantes. Le point commun des trois hauteurs est l’orthocentre du triangle.')];
    },
    aide: function (zone) {
      const p = MEP.fig4G6.p;
      zone.append(p('On veut démontrer que les trois hauteurs d’un triangle passent par un même point. Propriétés utiles :'),
        p('• Si un quadrilatère a ses côtés opposés parallèles deux à deux, alors c’est un parallélogramme ; ses côtés opposés ont alors la même longueur.'),
        p('• Si deux droites sont parallèles, alors toute perpendiculaire à l’une est perpendiculaire à l’autre.'),
        p('• La médiatrice d’un segment est la perpendiculaire à ce segment qui passe par son milieu.'),
        p('• Dans un triangle, les trois médiatrices passent par un même point. Des droites qui passent toutes par un même point sont dites concourantes ; des droites confondues sont une seule et même droite.'));
      zone.append(p('Pour la figure : touche l’outil « Parallèle », puis une droite, puis le point par lequel passe la parallèle. Avec « Nommer », donne leur nom aux points d’intersection.'));
      MEP.fig4G6.modele(zone, 'hauteur'); zone.lastChild.style.maxWidth = '300px';
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
