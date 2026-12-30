/*
 * 4G6s5ex4.js — « Construction remarquable : hauteurs (Tracenpoche) »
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
    id: '4G6s5ex4',
    titre: 'Construction remarquable : hauteurs (Tracenpoche)',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'champs', 'deroulement', 'demonstration', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire', 'exercices/communs/4G6s3rediger'],
    styles: ['exercices/4eme/4G6lettres'],
    tirer: function (numero) { return { numero: numero }; },
    // Points de la figure. Question 5 : autres droites.
    places: function (q) {
      const F = MEP.fig4G6, cinq = q.numero === 5, P = {};
      const k = cinq ? { H: [0, .8], x: [1.7, -2.5], y: [-3.4, .7], z: [.7, 2.4] } : { H: [1.7, -1.6], x: [-2.7, 2], y: [-3.9, -.5], z: [-1.2, 2.7] };
      Object.keys(k).forEach(function (n) { P[n] = cinq ? [360 + 55 * k[n][0], 225 - 55 * k[n][1]] : [430 + 64 * k[n][0], 245 - 64 * k[n][1]]; });
      P.A = F.sur(P.x, P.H, .3); P.I = F.pied(P.A, P.H, P.y); P.J = F.pied(P.A, P.H, P.z);
      P.B = F.croise(P.A, P.J, P.H, P.y); P.C = F.croise(P.A, P.I, P.H, P.z);
      return P;
    },
    fiche: function (q) {
      if (q.numero !== 2 && q.numero !== 4) return null;
      const T = exo.places(q), P = {}, l = 'ABCHIJ', m = MEP.fig4G6.milieu(T.A, T.H);
      (q.numero === 2 ? 'AHIJ' : l).split('').forEach(function (n) { P[n] = T[n]; });
      const fig = { points: P, lignes: [['HA', '(d₁)'], ['IH', '(d₂)'], ['HJ', '(d₃)']], titre: 'Droites (d₁), (d₂) et (d₃) concourantes en H' };
      if (q.numero === 2) {
        const r = MEP.fig4G6.dist(m, T.A);
        P.a = m; fig.segments = ['AI', 'AJ']; fig.arcs = [['a', 'A'], ['a', 'H']];
        P.b = [m[0] - r, m[1]]; P.c = [m[0] + r, m[1]]; P.d = [m[0], m[1] - r]; P.e = [m[0], m[1] + r]; // le cercle entier reste dans le cadre
        return { lettres: 'AHIJ', fig: fig, enonce: ['I est un point de (d₂) et J un point de (d₃). Les points I et J appartiennent au cercle de diamètre [AH].'], demande: 'Montrer que les droites (HI) et (AI) sont perpendiculaires, ainsi que les droites (HJ) et (AJ).',
          lignes: [].concat.apply([], ['I', 'J'].map(function (n) { return ['Le triangle A' + n + 'H est {m:inscrit} dans le cercle de {m:diamètre} [AH], donc le triangle A' + n + 'H est {m:rectangle} en ' + n + '.', 'Donc les droites (A' + n + ') et (' + n + 'H) sont {m:perpendiculaires|perpendiculaire} en ' + n + '.']; })) };
      }
      fig.polygones = ['ABC']; fig.segments = ['BJ', 'CI', 'AI', 'AJ']; fig.droits = ['AIH', 'AJH'];
      return { lettres: l, fig: fig, enonce: ['Les droites (d₂) et (AI) sont perpendiculaires, ainsi que les droites (d₃) et (AJ). (AJ) coupe (d₂) en B et (AI) coupe (d₃) en C.'], demande: 'Démontrer que le point H est l’orthocentre du triangle ABC.',
        lignes: ['Dans le triangle ABC, la droite (HI) passe par le {m:sommet} B et est {m:perpendiculaire} au côté [AC].', 'Donc la droite (HI) est la {m:hauteur} issue du sommet B.', 'La droite (HJ) passe par le {m:sommet} C et est {m:perpendiculaire} au côté [AB].', 'Donc la droite (HJ) est la {m:hauteur} issue du sommet C.', 'Donc le point H est {m:l’orthocentre} du triangle ABC.', 'Remarque : la droite (d₁) est la troisième hauteur du triangle ABC.'] };
    },

    /* ---------- Constructions : questions 1, 3 et 5 ---------- */

    depart: function (q) {
      const P = exo.places(q), k = MEP.tep4G6s3.CACHE, o = { H: ['point', P.H[0], P.H[1]] }, n = q.numero;
      ['x', 'y', 'z'].forEach(function (c, i) { o['u' + c] = ['point', P[c][0], P[c][1], k]; o['d' + (i + 1)] = ['droite', 'u' + c, 'H', { nom: ['(d₁)', '(d₂)', '(d₃)'][i], style: '1' }]; });
      o.A = ['sur', 'd1', .3];
      const u = n === 3 ? 'I' : 'butI', v = n === 3 ? 'J' : 'butJ';
      o.k2 = ['perpendiculaire', 'd2', 'A', k]; o.k3 = ['perpendiculaire', 'd3', 'A', k];
      if (n === 3) { o.k1 = ['milieu', 'A', 'H', k]; o.rond = ['cercle', 'k1', 'A', { style: 'fin', inerte: true }]; }
      o[u] = ['intersection', 'k2', 'd2'].concat(n === 3 ? [] : k); o[v] = ['intersection', 'k3', 'd3'].concat(n === 3 ? [] : k);
      if (n > 1) Object.assign(o, { butB: ['intersection', 'k3', 'd2', k], butC: ['intersection', 'k2', 'd3', k] });
      return { objets: o, mobiles: ['A'], deformer: ['A', 'ux', 'uy', 'uz'], accepte: function (g) {
        const T = MEP.tep4G6s3, H = g.point('H');
        // I et J restent du même côté de H sur leurs droites, loin de H et de A.
        return ['y', 'z'].every(function (c, i) { const f = g.point(i ? v : u), w = g.point('u' + c), e = (f[0] - H[0]) * (w[0] - H[0]) + (f[1] - H[1]) * (w[1] - H[1]); return (n === 5 ? e < 0 : e > 0) && MEP.fig4G6.dist(f, H) > 25 && MEP.fig4G6.dist(f, g.point('A')) > 25; }) &&
          ['A', u, v].concat(n > 1 ? ['butB', 'butC'] : []).every(function (p) { return T.dedans(g.point(p), 12); }) && g.angleDroites('d2', 'd3') > 8;
      } };
    },
    condition: function (q) {
      return function (g) {
        const T = MEP.tep4G6s3, n = q.numero;
        if (n === 1) return T.deuxPoints(g, ['I', 'J'], ['butI', 'butJ'], ['i_faux', 'j_faux', false]);
        const c = T.deuxPoints(g, ['B', 'C'], ['butB', 'butC'], ['b_faux', 'c_faux', false]);
        if (n === 3 || c === 'absent') return c;
        return c !== true && c !== 'echange' ? false : T.triangleTrace(g, ['A', 'B', 'C']) ? true : 'triangle';
      };
    },
    construction: function (q) {
      const n = q.numero === 5 ? 1 : 2, cercle = { p1: ['milieu', 'A', 'H'], c1: ['cercle', 'p1', 'A'] };
      if (q.numero === 1) return Object.assign(cercle, { I: ['intersection', 'd2', 'c1', n], J: ['intersection', 'd3', 'c1', n] });
      if (q.numero === 3) return { d4: ['droite', 'A', 'J'], B: ['intersection', 'd4', 'd2'], d5: ['droite', 'A', 'I'], C: ['intersection', 'd5', 'd3'] };
      return Object.assign(cercle, { p2: ['intersection', 'd2', 'c1', n], p3: ['intersection', 'd3', 'c1', n], d4: ['droite', 'A', 'p3'], B: ['intersection', 'd4', 'd2'], d5: ['droite', 'A', 'p2'], C: ['intersection', 'd5', 'd3'], t1: ['polygone', 'A', 'B', 'C'] });
    },
    outilsDe: function (q) { return { 1: ['milieu', 'cercle', 'intersection'], 3: ['droite', 'intersection'], 5: ['milieu', 'cercle', 'droite', 'intersection', 'segment', 'polygone'] }[q.numero].concat('nommer'); },
    nomsDe: function (q) { return q.numero === 1 ? ['I', 'J'] : ['B', 'C']; },
    enonce: function (q) {
      const d = 'Les droites (d₁), (d₂) et (d₃) sont concourantes en H. A est un point de la droite (d₁).';
      return { 1: [d, 'Le cercle de diamètre [AH] recoupe la droite (d₂) en I et la droite (d₃) en J. Construis les points I et J.'], 3: ['Les points I et J appartiennent au cercle de diamètre [AH].', 'Les droites (AJ) et (d₂) sont sécantes en B, les droites (AI) et (d₃) sont sécantes en C. Construis les points B et C.'],
        5: ['(d₁), (d₂) et (d₃) sont trois droites concourantes en H, non perpendiculaires deux à deux. A est un point de (d₁).', 'Construis les points B et C sur les droites (d₂) et (d₃) pour que le point H soit l’orthocentre du triangle ABC.', 'N’oublie pas de tracer le triangle ABC.'] }[q.numero];
    },
    erreur: function (q) { return { 1: 'Les points I et J sont faux !', 3: 'Les points B et C sont faux !', 5: 'Le point H n’est pas l’orthocentre du triangle ABC !' }[q.numero]; },
    remarques: { vide: function (q) { return exo.fiche(q) ? MEP.trous4G6.REMARQUES.vide : 'Il faut construire quelque chose !'; }, incomplet: function () { return MEP.trous4G6.REMARQUES.incomplet; }, ecriture: function () { return MEP.trous4G6.REMARQUES.ecriture; }, absent: function (q) { return 'Je ne vois pas les deux points ' + exo.nomsDe(q).join(' et ') + ' !'; }, triangle: 'Les points B et C sont très bien placés, mais il faut tracer le triangle ABC !' },
    messages: { faux: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.message(f, r) : exo.erreur(q); }, deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.', i_faux: 'Le point I est faux !', j_faux: 'Le point J est faux !', b_faux: 'Le point B est faux !', c_faux: 'Le point C est faux !', echange: function (q) { return 'Tu as inversé les points ' + exo.nomsDe(q).join(' et ') + ' !'; } },
    verifier: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.verifier(f, r) : MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)); },
    fautes: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.fautes(f, r) : ['figure']; },
    solution: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.solution(f) : { figure: MEP.ecrireConstruction(exo.construction(q)) }; },
    exemples: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.exemples(f) : []; },
    autresJustes: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.autres(f) : []; },
    consigne: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.consigne(f) : exo.enonce(q).map(function (t) { return MEP.html('p', {}, t); }); },
    saisie: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.saisie(f) : { type: 'figure-dynamique:outils', outils: exo.outilsDe(q), noms: exo.nomsDe(q), depart: exo.depart(q) }; },
    figure: function (q, zone, champ) { const f = exo.fiche(q); if (f) MEP.trous4G6.texte(f, zone, champ); else zone.append(champ('figure')); },
    explication: function (q) {
      return ['Le centre du cercle de diamètre [AH] est le milieu du segment [AH].', 'Un triangle inscrit dans un cercle, dont un côté est un diamètre, est rectangle.', 'On trace les droites (AJ) et (AI), puis leurs points d’intersection avec (d₂) et (d₃).', 'H est le point de concours de deux hauteurs : c’est l’orthocentre du triangle ABC.',
        'Le cercle de diamètre [AH] recoupe (d₂) en un point I et (d₃) en un point J. La droite (AJ) coupe (d₂) en B et la droite (AI) coupe (d₃) en C. Les droites (d₁), (d₂) et (d₃) sont alors les trois hauteurs du triangle ABC.'][q.numero - 1];
    },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1, R = MEP.trous4G6;
      R.aide(zone, [[], ['diametre'], [], ['hauteur'], ['hauteur', 'diametre']][n - 1], n > 3 ? ['orthocentre'] : [], [['Le centre d’un cercle est le milieu de chacun de ses diamètres.'], [], [], [], ['Reprends dans le même ordre les constructions des questions 1 et 3.']][n - 1]);
      if (n % 2) MEP.tep4G6s3.aideOutils(zone, exo.outilsDe({ numero: n }));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
