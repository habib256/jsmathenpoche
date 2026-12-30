/*
 * 2G5s4ex5.js — « Retrouver les éléments caractéristiques (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s3rotations', 'exercices/communs/2G5s3transformations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rot2G5, T = MEP.transfo2G5, U = 130, DX = 60, DY = 50;
    // Points 1 à 15 de l'original, en carreaux
    const P = [null, [0, 0], [0, 1], [0, 2], [1, 2], [1, 1], [1, 0], [2, 0], [2, 1], [2, 2], [3, 2], [3, 1], [3, 0], [4, 0], [4, 1], [4, 2]];
    // Départ, arrivée (rangs des sommets, dans l'ordre), puis centre et angle (positif : sens direct)
    const LISTES = {
      translation: [[[1, 6, 5], [11, 14, 15]], [[1, 7, 5], [5, 11, 9]], [[5, 3, 9], [7, 5, 11]], [[7, 12, 11], [5, 8, 9]], [[7, 13, 11], [5, 11, 9]], [[9, 11, 15], [5, 7, 11]], [[11, 10, 15], [1, 2, 5]]],
      axiale: [[1, 2, 5], [2, 5, 3], [5, 3, 4], [1, 6, 5]].map(function (t, i) { return [t, [[13, 14, 11], [14, 11, 15], [11, 15, 10], [13, 12, 11]][i]]; }).reduce(function (l, c) { return l.concat([c, [c[1], c[0]]]); }, []),
      centrale: [[[1, 6, 5], [9, 4, 5], 5], [[1, 6, 5], [15, 10, 11], 8], [[1, 2, 5], [15, 14, 11], 8], [[3, 2, 5], [13, 14, 11], 8], [[3, 2, 5], [7, 8, 5], 5], [[7, 12, 11], [15, 10, 11], 11], [[11, 9, 10], [11, 13, 12], 11], [[1, 5, 7], [15, 11, 9], 8], [[11, 13, 7], [5, 3, 9], 8]].reduce(function (l, c) { return l.concat([c, [c[1], c[0], c[2]]]); }, []),
      rotation: [[[4, 5, 3], [12, 7, 11], 6, 90], [[1, 5, 3], [9, 11, 15], 7, 90], [[1, 5, 6], [9, 11, 8], 7, 90], [[15, 14, 11], [5, 8, 7], 12, -90], [[15, 11, 9], [7, 5, 9], 9, 90], [[9, 8, 11], [5, 2, 1], 4, 90], [[9, 5, 11], [11, 13, 15], 10, -90], [[9, 3, 5], [13, 15, 11], 7, 90],
        [[1, 2, 5], [9, 10, 11], 7, 90], [[5, 6, 7], [15, 10, 11], 12, 90], [[1, 3, 5], [13, 7, 11], 9, -90], [[9, 10, 11], [5, 6, 1], 4, 90], [[5, 8, 7], [11, 10, 15], 9, -90]]
    };
    const place = function (p) { return [DX + p[0] * U, DY + p[1] * U]; };
    const nommer = function (q, l) { return l.map(function (n) { return q.lettres[n - 1]; }).join(''); };
    const exo = {
      id: '2G5s4ex5',
      titre: 'Retrouver les éléments caractéristiques (bis)',
      questions: 5,
      essais: function (q, r) { return r && r.t !== q.t[0] ? 1 : 2; }, // comme dans l'original, une erreur sur la transformation elle-même ferme la question
      toujoursExpliquer: true, // la transformation est montrée aussi après une réponse juste
      LISTES: LISTES,
      modules: ['nombres', 'champs', 'formules', 'transformations'].concat(T.COMMUNS),
      remarques: T.REMARQUES,
      messages: T.MESSAGES,
      preparer: function (alea) { return { genres: alea.melange(T.GENRES.concat('rotation')), rotations: alea.parmi(2, LISTES.rotation.map(function (c, i) { return i; })), lettres: alea.melange('ABCDEFGHIJKLMNO'.split('')) }; },
      tirer: function (numero, alea, partie) {
        const s = partie.serie, g = s.genres[numero - 1], c = g === 'rotation' ? LISTES.rotation[s.rotations[s.genres.slice(0, numero - 1).indexOf('rotation') < 0 ? 0 : 1]] : alea.un(LISTES[g]), q = { lettres: s.lettres, points: {}, depart: c[0], arrivee: c[1] };
        s.lettres.forEach(function (l, i) { q.points[l] = P[i + 1]; });
        const r = { t: g };
        if (g === 'axiale') r.d = nommer(q, [7, 9]);
        if (g === 'centrale') r.c = nommer(q, [c[2]]);
        if (g === 'rotation') { r.r = nommer(q, [c[2]]); r.a = '90'; r.s = c[3] > 0 ? 'direct' : 'indirect'; }
        if (g === 'translation') r.v = nommer(q, [c[0][0], c[1][0]]);
        q.solution = T.reponse(r);
        q.t = T.lue(q, q.solution);
        q.paires = c[0].map(function (n, i) { return [P[n], P[c[1][i]]]; });
        return q;
      },
      verifier: T.juger,
      solution: function (q) { return q.solution; },
      exemples: T.exemples,
      // Tout vecteur égal est accepté, et les autres noms de l'axe
      autresJustes: function (q) {
        const l = T.autresJustes(q), n = Object.keys(q.points);
        if (q.t[0] === 'translation') n.forEach(function (a) { n.forEach(function (b) { if (a !== b && R.dist(MEP.image(q.points[a], q.t), q.points[b]) < 0.01) l.push(Object.assign({}, q.solution, { v: a + b })); }); });
        if (q.t[0] === 'axiale') l.push(Object.assign({}, q.solution, { d: nommer(q, [8, 7]) }), Object.assign({}, q.solution, { d: nommer(q, [9, 8]) }));
        return l;
      },
      explication: function (q) { return [T.p(T.INDICES[q.t[0]]), T.p(T.phrase(q)), T.p('Les sommets se correspondent dans l’ordre des lettres : ' + nommer(q, q.depart) + ' et ' + nommer(q, q.arrivee) + '.')]; },
      consigne: function (q, champ) { return [T.p('Le triangle ' + nommer(q, q.arrivee) + ' est l’image du triangle ' + nommer(q, q.depart) + ' par une :'), champ('t'), champ('zone:selon')]; },
      saisie: T.saisie,
      figure: function (q, zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 640 360', 'class': 'figure', style: 'width:100%;display:block', role: 'img', 'aria-label': 'Deux grands carrés partagés en quatre petits carrés, avec leurs diagonales ; les nœuds portent les lettres de A à O' }, zone);
        let d = '';
        [[1, 13], [2, 14], [3, 15], [1, 3], [6, 4], [7, 9], [12, 10], [13, 15], [1, 9], [3, 7], [7, 15], [9, 13]].forEach(function (s) { d += 'M' + place(P[s[0]]).join(' ') + 'L' + place(P[s[1]]).join(' '); });
        MEP.svg('path', { d: d, stroke: '#1c2733', 'stroke-width': 1.8, fill: 'none' }, svg);
        MEP.tracerFormes(svg, q.lettres.map(function (l, i) { const p = P[i + 1], y = p[1] === 0 ? -24 : p[1] === 2 ? 26 : -20, x = p[1] !== 1 ? 0 : p[0] === 0 ? -24 : p[0] === 4 ? 24 : p[0] % 2 ? -11 : -16; return ['texte', [place(p)[0] + x - (p[1] === 1 && p[0] % 2 ? 22 : 0), place(p)[1] + (p[1] === 1 && (p[0] === 0 || p[0] === 4) ? 0 : p[1] === 1 && p[0] % 2 ? -14 : y)], l]; }));
        let vu = false;
        const montrer = function () {
          if (vu) return;
          vu = true;
          const f = function (l) { return l.map(function (n) { return place(P[n]); }); };
          MEP.tracerFormes(svg, [['polygone', f(q.depart)]], { classe: 'tr-bleu' }); MEP.tracerFormes(svg, [['polygone', f(q.arrivee)]], { classe: 'tr-cible' });
          const t = [q.t[0], place(q.t[1])].concat(q.t[0] === 'translation' || q.t[0] === 'axiale' ? [place(q.t[2])] : q.t.slice(2)), centre = R.cap(t[1], f(q.depart).reduce(function (s, p) { return [s[0] + p[0] / 3, s[1] + p[1] / 3]; }, [0, 0]));
          T.dessiner(svg, t, { L: 640, H: 360, A: R.pol(t[1], 40, centre), rayon: 42, noms: false, nomO: '' });
          T.animer(svg, [['polygone', f(q.depart)]], t);
        };
        return { corriger: montrer, bloquer: montrer };
      },
      aide: function (zone) { T.aide(zone, ['Trace dans ta tête les deux triangles et associe leurs sommets dans l’ordre des lettres.', 'Un vecteur, un axe se nomment avec deux points de la figure : plusieurs réponses sont possibles.', 'Pour une rotation, le centre est à la même distance d’un point et de son image.']); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
