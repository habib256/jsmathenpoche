/*
 * 4G2s1ex5.js — « Milieux »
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
    id: '4G2s1ex5',
    titre: 'Milieux',
    essais: 2,
    modules: ['demonstration', 'etiquettes', 'figures', 'nombres', 'exercices/communs/6G3figures', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves'],
    remarques: { vide: 'Il faut placer une étiquette !' },
    messages: { faux: 'Faux ! Ce n’est pas ce que dit l’énoncé !' },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
    tirer: function (numero, alea, partie) {
      const t = partie.serie[numero - 1], l = alea.parmi(4, 'ABCDEFGH'.split('')), q = { type: t, n: { A: l[0], B: l[1], C: l[2], D: l[3] }, ordre: alea.melange([0, 1, 2, 3, 4]) };
      const R = 130, X = [0, 0], cercle = function (d) { return MEP.polaire(0, 0, R, d); }, G = MEP.g3, s = alea.signe();
      let P;
      const seconde = function (C, E) { // deuxième point du cercle sur la droite (CE)
        const u = [E[0] - C[0], E[1] - C[1]], k = -2 * (C[0] * u[0] + C[1] * u[1]) / (u[0] * u[0] + u[1] * u[1]);
        return [C[0] + k * u[0], C[1] + k * u[1]];
      };
      if (t === 1) {
        const b = alea.entier(-80, 0), c = b + alea.entier(45, 135);
        let d = 0;
        do d = b - alea.entier(45, 135); while (Math.abs(c - d - 180) < 20);
        P = { A: cercle(b + 180), B: cercle(b), C: cercle(c), D: cercle(d), O: X };
      } else if (t <= 6) {
        const b = alea.entier(0, 359), e = alea.entier(105, 145), A = cercle(b + e), B = cercle(b), E = G.milieu(A, B);
        const c = t === 3 || t === 4 ? b + e / 2 + 180 : b + e / 2 + 180 + s * alea.entier(18, 60), C = cercle(c);
        P = { A: A, B: B, C: C, D: seconde(C, E), O: E };
      } else if (t === 7) {
        const C = [s * R, 0], D = [0, alea.signe() * R];
        P = { A: X, C: C, B: [C[0], D[1]], D: D, O: [C[0] / 2, D[1] / 2] };
      } else if (t === 8) {
        const h = alea.un([88, 94, 100, 106, 112, 118]);
        P = { A: [s * R, 0], B: X, C: [s * R / 2, -h], D: [s * R / 2, h], O: [s * R / 2, 0] };
      } else if (t === 9) {
        const y = s * R;
        P = { A: [-R, 0], C: [R, 0], B: [R, y], D: [-R, y], O: [0, y / 2] };
      } else {
        const x = -R - alea.signe() * alea.entier(30, 60), y = alea.signe() * alea.entier(105, 125);
        P = { A: [x, y], C: [x + 2 * R, y], B: [R, 0], D: [-R, 0], O: [(x + R) / 2, y / 2] };
        if (s < 0) Object.keys(P).forEach(function (n) { P[n] = [-P[n][0], P[n][1]]; });
      }
      Object.keys(P).forEach(function (n) { P[n] = [Math.round(P[n][0]), Math.round(P[n][1])]; });
      q.P = P;
      return q;
    },
    nom: function (q, t) { return t.replace(/[ABCD]/g, function (r) { return q.n[r]; }); },
    // Étiquettes : 0 centre du cercle, 1 médiatrice, 2 diagonales, 3 symétrie, 4 médiane.
    textes: function (q) {
      const t = q.type, forme = t < 7 ? 'quadrilatère' : ['carré', 'losange', 'rectangle', 'parallélogramme'][t - 7], m = t === 7 || t === 8 ? '[AC]' : '[AB]';
      const s = t <= 4 ? 'C en D' : t <= 6 ? 'A en B' : 'A en C';
      const mediane = t <= 2 ? ['[AB]', 'C', 'ABC'] : t <= 4 ? ['[CD]', 'A', 'ACD'] : t <= 6 ? ['[CD]', 'B', 'BCD'] : ['[AC]', 'B', 'ABC'];
      return ['le centre du cercle', 'le point d’intersection de #' + m + '# et de sa médiatrice', 'le point d’intersection des diagonales du ' + forme + ' #ACBD#', 'le centre de la symétrie centrale qui transforme #' + s.replace(' en ', '# en #') + '#',
        'le point d’intersection de #' + mediane[0] + '# et de la médiane issue de #' + mediane[1] + '# du triangle #' + mediane[2] + '#'].map(function (x) { return x.replace(/#([^#]*)#/g, function (_, n) { return exo.nom(q, n); }); });
    },
    bonne: function (q) { return [0, 0, 4, 1, 1, 3, 3, 2, 2, 2, 2][q.type]; },
    enonce: function (q) {
      const n = function (t) { return exo.nom(q, t); }, t = q.type, circonscrit = function (x) { return ' Le cercle est le cercle circonscrit au triangle ' + n(x) + '.'; };
      if (t === 1) return n('[AB]') + ' est un diamètre du cercle de centre O.';
      if (t === 2) return n('(CD)') + ' est la médiane issue de ' + n('C') + ' du triangle ' + n('ABC') + '. Elle coupe ' + n('[AB]') + ' en O.' + circonscrit('ABC');
      if (t === 3) return n('(CD)') + ' est la médiatrice du segment ' + n('[AB]') + '. Elle coupe ' + n('[AB]') + ' en O.' + circonscrit('ABD');
      if (t === 4) return n('A') + ' est l’image de ' + n('B') + ' par la symétrie d’axe ' + n('(CD)') + '. Les droites ' + n('(AB)') + ' et ' + n('(CD)') + ' se coupent en O.' + circonscrit('ABD');
      if (t === 5) return 'La symétrie de centre O transforme ' + n('A') + ' en ' + n('B') + '.' + circonscrit('ABD');
      if (t === 6) return n('A') + ' est le symétrique de ' + n('B') + ' par la symétrie de centre O.' + circonscrit('ABD');
      return n('ACBD') + ' est un ' + ['carré', 'losange', 'rectangle', 'parallélogramme'][t - 7] + '. Ses diagonales se coupent en O.' + (t === 10 ? ' ' + n('[BD]') + ' est un diamètre du cercle.' : t === 9 ? ' ' + n('[AC]') + ' est un diamètre du cercle.' : ' Le cercle a pour centre ' + n(t === 7 ? 'A' : 'B') + '.');
    },
    verifier: function (q, r) { return !r.etape ? 'vide' : r.etape === 'e' + exo.bonne(q) ? 'juste' : 'faux'; },
    solution: function (q) { return { etape: 'e' + exo.bonne(q) }; },
    exemples: function (q) { return [0, 1, 2, 3, 4].filter(function (i) { return i !== exo.bonne(q); }).map(function (i) { return [{ etape: 'e' + i }, 'faux']; }); },
    explication: function (q) {
      const n = function (t) { return exo.nom(q, t); };
      return ['Le centre d’un cercle est le milieu de ses diamètres, et ' + n('[AB]') + ' est un diamètre.',
        'La symétrie centrale dit tout : son centre est le milieu du segment qui joint un point et son image. Ici, ' + n('A') + ' et ' + n('B') + ' se correspondent.',
        'Les diagonales d’un parallélogramme se coupent en leur milieu (un rectangle, un losange et un carré sont des parallélogrammes). Ici, ' + n('[AB]') + ' et ' + n('[CD]') + ' sont les diagonales de ' + n('ACBD') + '.',
        (q.type === 4 ? 'L’axe d’une symétrie axiale est la médiatrice du segment qui joint un point et son image : ' + n('(CD)') + ' est donc la médiatrice de ' + n('[AB]') + '. ' : '') + 'La médiatrice d’un segment coupe ce segment en son milieu.',
        'La médiane issue de ' + n('C') + ' passe par le milieu du côté opposé, ' + n('[AB]') + '.'][{ 0: 0, 3: 1, 2: 2, 1: 3, 4: 4 }[exo.bonne(q)]];
    },
    consigne: function (q, champ) {
      const T = MEP.preuves4G2;
      return [T.p(exo.enonce(q)), T.p('Complète l’organigramme avec ce que dit l’énoncé.'), MEP.organigramme({
        boites: { a: { rang: 1, colonne: 1, genre: 'donnee', titre: 'On sait que le point O est', contenu: '{etape}' }, b: { rang: 2, colonne: 1, genre: 'conclusion', titre: 'Donc', contenu: 'O est le milieu du segment ' + exo.nom(q, '[AB]') + '.' } }, liens: [['a', 'b']]
      }, champ)];
    },
    saisie: function (q) { const t = exo.textes(q); return { type: 'etiquettes', cibles: { etape: { etiquette: 'Ce que l’on sait du point O' } }, etiquettes: q.ordre.map(function (i) { return ['e' + i, t[i]]; }) }; },
    figure: function (q, zone) {
      const P = {}, t = q.type;
      Object.keys(q.P).forEach(function (r) { P[q.n[r] || r] = q.P[r]; });
      const n = function (l) { return l.map(function (s) { return exo.nom(q, s); }); };
      MEP.preuves4G2.figure(zone, { points: P, cercle: { c: [0, 0], r: 130 }, segments: n(['AB', 'BC', 'CA', 'AD', 'DB', 'CD']), titre: 'Points ' + exo.nom(q, 'A, B, C, D') + ' et O, et un cercle' });
    },
    aide: function (zone) {
      const h = MEP.html, E = { R: [0, 60], S: [150, 0], T: [330, 40], U: [180, 100], I: [165, 50] };
      zone.append(h('p', {}, 'Lis l’énoncé et cherche le mot important : diamètre, médiane, médiatrice, symétrie, nom d’un quadrilatère…'), h('p', {}, 'Voici ce qui fait apparaître un milieu :'),
        h('ul', {}, ['le centre d’un cercle est le milieu de chaque diamètre ;', 'la médiatrice d’un segment coupe ce segment en son milieu ;', 'dans un triangle, une médiane passe par un sommet et par le milieu du côté opposé ;', 'le centre d’une symétrie centrale est le milieu du segment qui joint un point et son image ;', 'les diagonales d’un parallélogramme se coupent en leur milieu : c’est vrai aussi pour un rectangle, un losange ou un carré.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Exemple : RSTU est un parallélogramme. Ses diagonales [RT] et [SU] se coupent en I, donc I est le milieu de [RT] et de [SU].'));
      MEP.preuves4G2.figure(zone, { points: E, segments: ['RS', 'ST', 'TU', 'UR', 'RT', 'SU'], marques: { RI: 1, IT: 1, SI: 2, IU: 2 }, classe: 'schema', titre: 'Parallélogramme RSTU et ses diagonales' });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
