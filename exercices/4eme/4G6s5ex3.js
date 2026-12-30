/*
 * 4G6s5ex3.js — « Construction remarquable : médianes (Tracenpoche) »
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
    id: '4G6s5ex3',
    titre: 'Construction remarquable : médianes (Tracenpoche)',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'champs', 'deroulement', 'demonstration', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire', 'exercices/communs/4G6s3rediger'],
    tirer: function (numero) { return { numero: numero }; },
    // Points de la figure ; M est le symétrique de A par rapport à G. Question 5 : autres droites.
    places: function (q) {
      const F = MEP.fig4G6, k = q.numero === 5 ? [[2.2, 3.3], [.9, -2.9], [2.9, .1]] : [[-3, -2.6], [-.7, -2.5], [2.8, -2.5]], P = { G: [360, 210] };
      ['x', 'y', 'z'].forEach(function (n, i) { P[n] = [360 + 45 * k[i][0], 210 + 45 * k[i][1]]; });
      P.A = F.sur(P.x, P.G, .3); P.M = F.sur(P.A, P.G, 2);
      const vers = function (p, d) { return [P.M[0] + P[d][0] - P.G[0], P.M[1] + P[d][1] - P.G[1]]; };
      P.B = F.croise(P.M, vers(P.M, 'y'), P.G, P.z); P.C = F.croise(P.M, vers(P.M, 'z'), P.G, P.y); P.I = F.milieu(P.G, P.M);
      return P;
    },
    fiche: function (q) {
      if (q.numero !== 3 && q.numero !== 4) return null;
      const T = exo.places(q), P = {};
      'ABCGMI'.split('').forEach(function (n) { P[n] = T[n]; });
      const fig = { points: P, polygones: ['GBMC'], lignes: [['AG', '(d₁)'], ['GC', '(d₂)'], ['GB', '(d₃)']], titre: 'Droites (d₁), (d₂) et (d₃) concourantes en G, quadrilatère GBMC' };
      if (q.numero === 3) {
        fig.segments = ['BC', 'AB', 'AC'];
        return { lettres: 'ABCGIM', fig: fig, echanges: [['s3', 's4']], enonce: ['M est le symétrique de A par rapport à G. (MB) et (d₂) sont parallèles, (MC) et (d₃) sont parallèles.', 'Les droites (BC) et (GM) sont sécantes en I.'], demande: 'Montrer que la droite (AI) est une médiane du triangle ABC.',
          lignes: ['Si un quadrilatère a ses côtés opposés {m:parallèles|parallèle}, alors c’est un {m:parallélogramme}.', 'Le quadrilatère GBMC a ses côtés opposés [MB] et [{s:CG}] parallèles, ainsi que ses côtés opposés [MC] et [{s:BG}].', 'Donc le quadrilatère GBMC est un {m:parallélogramme}.', 'On sait que les diagonales d’un parallélogramme ont le même {m:milieu}.', 'Donc le point I est le milieu des diagonales [{s:BC}] et [{s:GM}].',
            'Dans le triangle ABC, la droite (AI) contient le {m:sommet} A et le milieu du côté [{s:BC}].', 'Donc la droite (AI) est une {m:médiane} du triangle ABC.'] };
      }
      fig.polygones = ['ABC']; fig.segments = ['BM', 'CM']; fig.marques = { GI: 1, IM: 1, BI: 2, IC: 2 };
      return { lettres: 'ABCGIM', fig: fig, enonce: ['M est le symétrique de A par rapport à G. I est le milieu des segments [GM] et [BC]. (AI) est une médiane du triangle ABC.'], demande: 'Démontrer que le point G est le centre de gravité du triangle ABC.',
        lignes: ['Le point M est le symétrique du point A par la symétrie de centre G, donc le point G est le {m:milieu} du segment [AM].', 'Donc AG = {s:GM}.', 'D’autre part, I est le milieu du segment [GM]. Donc GM = {n:2} GI.', 'On en déduit alors que AG = {n:2} GI.', 'Le point G appartient au segment [AI]. Donc AI = AG + {s:GI}.', 'Donc AI = {n:3} GI. Par suite, GI = [[{n:1}/{n:3}]] × AI.',
          'On sait que le centre de gravité d’un triangle est situé à 1/3 de chaque médiane en partant du milieu d’un côté.', 'Or le point G appartient à la {m:médiane} issue du sommet {p:A} et {s:GI} = [[1/3]] × {s:AI}.', 'Donc le point G est le {m:centre de gravité} du triangle ABC.', 'Remarque : la droite (d₂) est la médiane issue du sommet C et la droite (d₃) est la médiane issue du sommet B.'] };
    },

    /* ---------- Constructions : questions 1, 2 et 5 ---------- */

    depart: function (q) {
      const P = exo.places(q), k = MEP.tep4G6s3.CACHE, o = { G: ['point', P.G[0], P.G[1]] };
      ['x', 'y', 'z'].forEach(function (n, i) { o['u' + n] = ['point', P[n][0], P[n][1], k]; o['d' + (i + 1)] = ['droite', 'u' + n, 'G', { nom: ['(d₁)', '(d₂)', '(d₃)'][i], style: '1' }]; });
      o.A = ['sur', 'd1', .3];
      if (q.numero === 2) o.M = ['symetrique', 'A', 'G']; else o.but = ['symetrique', 'A', 'G', k];
      const m = q.numero === 2 ? 'M' : 'but';
      Object.assign(o, { p2: ['parallele', 'd2', m, k], p3: ['parallele', 'd3', m, k], butB: ['intersection', 'p2', 'd3', k], butC: ['intersection', 'p3', 'd2', k] });
      return { objets: o, mobiles: ['A'], deformer: ['A', 'ux', 'uy', 'uz'], accepte: function (g) { const T = MEP.tep4G6s3; return g.distance('A', 'G') > 45 && ['A', m, 'butB', 'butC'].every(function (n) { return T.dedans(g.point(n), 12); }) && ['uy', 'uz'].every(function (n) { return g.angleDroites('d1', n === 'uy' ? 'd2' : 'd3') > 8; }) && g.angleDroites('d2', 'd3') > 8; } };
    },
    condition: function (q) {
      return function (g) {
        const T = MEP.tep4G6s3;
        if (q.numero === 1) return !g.existe('M') ? 'absent' : g.confondus('M', 'but');
        const c = T.deuxPoints(g, ['B', 'C'], ['butB', 'butC'], ['b_faux', 'c_faux', 'faux']);
        if (q.numero === 2) return c === 'faux' ? false : c;
        return c === 'absent' ? c : c !== true && c !== 'echange' ? false : T.triangleTrace(g, ['A', 'B', 'C']) ? true : 'triangle';
      };
    },
    construction: function (q) {
      if (q.numero === 1) return { M: ['symetrique', 'A', 'G'] };
      if (q.numero === 2) return { d4: ['parallele', 'd2', 'M'], B: ['intersection', 'd4', 'd3'], d5: ['parallele', 'd3', 'M'], C: ['intersection', 'd5', 'd2'] };
      return { p1: ['symetrique', 'A', 'G'], d4: ['parallele', 'd2', 'p1'], B: ['intersection', 'd4', 'd3'], d5: ['parallele', 'd3', 'p1'], C: ['intersection', 'd5', 'd2'], t1: ['polygone', 'A', 'B', 'C'] };
    },
    outilsDe: function (q) { return { 1: ['symetrique'], 2: ['intersection', 'parallele'], 5: ['symetrique', 'parallele', 'intersection', 'milieu', 'segment', 'polygone'] }[q.numero].concat('nommer'); },
    nomsDe: function (q) { return q.numero === 1 ? ['M'] : ['B', 'C']; },
    enonce: function (q) {
      const d = 'Les droites (d₁), (d₂) et (d₃) sont concourantes en G. A est un point de la droite (d₁).';
      return { 1: [d, 'Construis le point M, symétrique du point A par la symétrie de centre G.'], 2: [d + ' M est le symétrique de A par rapport à G.', 'La droite passant par M et parallèle à la droite (d₂) coupe la droite (d₃) en B.', 'La droite passant par M et parallèle à la droite (d₃) coupe la droite (d₂) en C.', 'Place les points B et C.'],
        5: [d, 'Construis les points B et C sur les droites (d₂) et (d₃) pour que le point G soit le centre de gravité du triangle ABC.', 'N’oublie pas de tracer le triangle ABC.'] }[q.numero];
    },
    erreur: function (q) { return { 1: 'A et M ne sont pas symétriques par rapport à G !', 2: 'Les points B et C sont faux !', 5: 'Le point G n’est pas le centre de gravité du triangle ABC !' }[q.numero]; },
    remarques: { vide: function (q) { return exo.fiche(q) ? MEP.trous4G6.REMARQUES.vide : 'Il faut construire quelque chose !'; }, incomplet: function () { return MEP.trous4G6.REMARQUES.incomplet; }, ecriture: function () { return MEP.trous4G6.REMARQUES.ecriture; }, absent: function (q) { return q.numero === 1 ? 'Je ne vois pas le point M !' : 'Je ne vois pas les deux points B et C !'; }, triangle: 'Les points B et C sont très bien placés, mais il faut tracer le triangle ABC !' },
    messages: { faux: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.message(f, r) : exo.erreur(q); }, deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.', b_faux: 'Le point B est faux !', c_faux: 'Le point C est faux !', echange: 'Tu as inversé les points B et C !' },
    verifier: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.verifier(f, r) : MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)); },
    fautes: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.fautes(f, r) : ['figure']; },
    solution: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.solution(f) : { figure: MEP.ecrireConstruction(exo.construction(q)) }; },
    exemples: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.exemples(f) : []; },
    autresJustes: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.autres(f) : []; },
    consigne: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.consigne(f) : exo.enonce(q).map(function (t) { return MEP.html('p', {}, t); }); },
    saisie: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.saisie(f) : { type: 'figure-dynamique:outils', outils: exo.outilsDe(q), noms: exo.nomsDe(q), depart: exo.depart(q) }; },
    figure: function (q, zone, champ) { const f = exo.fiche(q); if (f) MEP.trous4G6.texte(f, zone, champ); else zone.append(champ('figure')); },
    explication: function (q) {
      return ['G est le milieu du segment [AM].', 'On trace les deux parallèles passant par M, puis leurs points d’intersection avec (d₃) et (d₂).', 'GBMC est un parallélogramme : I est le milieu de ses diagonales, donc le milieu de [BC].', 'G est sur la médiane (AI), à 1/3 en partant de I : c’est le centre de gravité.',
        'On construit le symétrique de A par rapport à G. La parallèle à (d₂) passant par ce point coupe (d₃) en B, la parallèle à (d₃) passant par ce point coupe (d₂) en C. Les droites (d₁), (d₂) et (d₃) sont alors les trois médianes du triangle ABC.'][q.numero - 1];
    },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1, R = MEP.trous4G6;
      R.aide(zone, [['symetrique'], [], ['opposes', 'diagonales', 'mediane'], ['symetrique', 'tiers'], ['mediane', 'tiers']][n - 1], n > 3 ? ['gravite'] : [], n === 5 ? ['Reprends dans le même ordre les constructions des questions 1 et 2.'] : []);
      if (n !== 3 && n !== 4) MEP.tep4G6s3.aideOutils(zone, exo.outilsDe({ numero: n }));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
