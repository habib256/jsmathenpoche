/*
 * 5G3s2ex1.js — « Par symétrie »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOTS = ['angle', 'carré', 'centre', 'consécutifs', 'côté', 'diagonale', 'longueur', 'losange', 'mesure', 'milieu', 'opposé', 'parallèle', 'parallélogramme', 'perpendiculaire', 'rectangle', 'sécante', 'symétrie', 'symétrique'];
  const O = [8, 5], N = 'ABCD', FIN = { 1: 2, 2: 3 }; // points déjà placés aux questions 1 et 2
  const sym = function (p) { return [2 * O[0] - p[0], 2 * O[1] - p[1]]; };
  const s = function (i) { return N[i % 4]; };
  const noeuds = function (q) { return { A: q.A, B: q.B, C: sym(q.A), D: sym(q.B) }; };
  const pixels = function (q) { const P = noeuds(q), o = { O: [360, 210] }; Object.keys(P).forEach(function (n) { o[n] = [360 + 42 * (P[n][0] - O[0]), 210 + 42 * (P[n][1] - O[1])]; }); return o; };
  const cote = function (i) { return s(i) + s(i + 1); }, angle = function (i) { return s(i + 3) + s(i) + s(i + 1); };
  // Texte à trous et solution de chaque question, sauf les deux premières.
  const fiche = function (q) {
    const k = q.k, c = cote(k), d = cote(k + 2), a = angle(k), b = angle(k + 2);
    return {
      3: { texte: 'Les droites (AB) et ({g1}) sont symétriques par rapport au point O, donc elles sont {m1}.', juste: { g1: 'CD', m1: 'parallèles' }, dire: 'Le symétrique de A est C et celui de B est D. Une droite et sa symétrique par rapport à un point sont parallèles.' },
      4: { texte: 'Les droites (AD) et ({g1}) sont symétriques par rapport au point O, donc elles sont {m1}.', juste: { g1: 'BC', m1: 'parallèles' }, dire: 'Le symétrique de A est C et celui de D est B. Une droite et sa symétrique par rapport à un point sont parallèles.' },
      5: { texte: 'Le quadrilatère {n} a ses côtés opposés parallèles deux à deux, donc, par définition, c’est un {m1} de centre O.', juste: { n: N, m1: 'parallélogramme' }, dire: 'On vient de voir que (AB) // (CD) et (AD) // (BC).' },
      6: { texte: 'Fais tourner le calque du segment [' + c + '] autour de O pour le superposer à son symétrique. On obtient : ' + c + ' = {g1}.', juste: { calque: '180', g1: d }, dire: 'Après un demi-tour autour de O, [' + c + '] arrive sur [' + d + '].' },
      7: { texte: 'Fais tourner le calque de l’angle ^' + a + '^ autour de O pour le superposer à son symétrique. Il a la même mesure que l’angle {a1}.', juste: { calque: '180', a1: b }, dire: 'Après un demi-tour autour de O, le sommet ' + a[1] + ' arrive sur ' + b[1] + '.' },
      8: { texte: 'Les segments [' + c + '] et [{g1}] sont {m1} par rapport au point O, donc [' + c + '] et [{g2}] ont la même {m2}.', juste: { g1: d, m1: 'symétriques', g2: d, m2: 'longueur' }, dire: 'La symétrie centrale conserve les longueurs.' },
      9: { texte: 'Les angles ^' + a + '^ et {a1} sont {m1} par rapport au point O, donc les angles ^' + a + '^ et {a2} ont la même {m2}.', juste: { a1: b, m1: 'symétriques', a2: b, m2: 'mesure' }, dire: 'La symétrie centrale conserve les mesures des angles.' },
      10: { texte: 'Les extrémités des diagonales [{g1}] et [{g2}] sont symétriques par rapport au point O, donc le point O est le {m1} des diagonales [{g3}] et [{g4}].', juste: { g1: 'AC', g2: 'BD', m1: 'milieu', g3: 'AC', g4: 'BD' }, egaux: [['g1', 'g2'], ['g3', 'g4']], dire: 'A et C sont symétriques par rapport à O, B et D aussi : O est le milieu de [AC] et de [BD].' }
    }[q.numero];
  };
  const complete = function (q) { // fiche, avec toutes les solutions quand il y en a plusieurs
    const f = fiche(q);
    if (q.numero === 5) f.solutions = ['ABCD', 'BCDA', 'CDAB', 'DABC', 'DCBA', 'CBAD', 'BADC', 'ADCB'].map(function (n) { return { n: n, m1: 'parallélogramme' }; });
    if (q.numero === 8) f.solutions = ['longueur', 'mesure'].map(function (m) { return Object.assign({}, f.juste, { m2: m }); });
    return f;
  };
  const juger = function (q, r) { return MEP.rediger5.juger(complete(q), r); };
  const exo = {
    id: '5G3s2ex1',
    titre: 'Par symétrie',
    essais: 2,
    modules: ['quadrillage', 'transformations', 'champs', 'deroulement', 'demonstration', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler', 'exercices/communs/5G3rediger', 'exercices/communs/5G3couleurs'],
    remarques: { vide: function (q) { return q.numero < 3 ? 'Il faut placer le point ' + s(FIN[q.numero]) + ' !' : 'Il faut compléter la phrase !'; }, incomplet: 'Ta réponse est incomplète !', orthographe: 'Il faut corriger l’orthographe !' },
    messages: {
      faux: 'Faux !', calque: 'La position du calque est incorrecte !',
      place: function (q) { return 'Le point O doit être le milieu du segment [' + s(q.numero - 1) + s(FIN[q.numero]) + '] !'; }
    },
    // Le même parallélogramme pour les dix questions, ni rectangle ni losange.
    preparer: function (alea) {
      for (;;) {
        const a = [-alea.entier(3, 7), -alea.entier(1, 4)], b = [alea.entier(3, 7), -alea.entier(1, 4)], tour = alea.un([1, -1]);
        const l = a[0] * a[0] + a[1] * a[1], m = b[0] * b[0] + b[1] * b[1], ab = Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2), bc = Math.pow(a[0] + b[0], 2) + Math.pow(a[1] + b[1], 2);
        if (Math.abs(l - m) < 5 || Math.abs(ab - bc) < 8 || bc < 9 || Math.abs(a[0] * b[1] - a[1] * b[0]) < 14) continue;
        const A = [O[0] + a[0] * tour, O[1] + a[1] * tour], B = [O[0] + b[0] * tour, O[1] + b[1] * tour], k = alea.entier(0, 3), i = alea.entier(0, 3);
        return { A: A, B: B, k: { 6: k, 7: i, 8: k + alea.un([1, 3]), 9: i + alea.un([1, 3]) } };
      }
    },
    tirer: function (numero, alea, partie) { return { numero: numero, A: partie.serie.A, B: partie.serie.B, k: (partie.serie.k[numero] || 0) % 4 }; },
    verifier: function (q, r) {
      if (q.numero < 3) { const n = s(FIN[q.numero]); return !r[n] ? 'vide' : r[n] === exo.solution(q)[n] ? 'juste' : 'place'; }
      const c = juger(q, r);
      return c.code === 'faux' && c.fautes.indexOf('calque') >= 0 ? 'calque' : c.code;
    },
    fautes: function (q, r) { return q.numero < 3 ? [s(FIN[q.numero])] : juger(q, r).fautes; },
    solution: function (q) {
      if (q.numero > 2) return Object.assign({}, fiche(q).juste);
      const o = {}, n = s(FIN[q.numero]);
      o[n] = MEP.ecrirePoints([noeuds(q)[n]]);
      return o;
    },
    autresJustes: function (q) { return q.numero < 3 ? [] : MEP.rediger5.autres(complete(q)); },
    exemples: function (q) {
      if (q.numero < 3) { const n = s(FIN[q.numero]), p = noeuds(q)[n], o = {}, u = {}; o[n] = MEP.ecrirePoints([[p[0], 2 * O[1] - p[1]]]); u[n] = MEP.ecrirePoints([[p[0] + (p[0] > 8 ? -1 : 1), p[1]]]); return [[o, 'place'], [u, 'place']]; }
      const f = complete(q), l = MEP.rediger5.exemples(Object.assign({ livre: [], blocs: [] }, f));
      if (f.juste.calque) l.push([Object.assign({}, f.juste, { calque: '90' }), 'calque']);
      if (q.numero === 5) l.push([{ n: 'ACBD', m1: 'parallélogramme' }, 'faux']);
      return l;
    },
    explication: function (q) { return q.numero < 3 ? 'Le point O est le milieu de [' + s(q.numero - 1) + s(FIN[q.numero]) + '] : on refait le même déplacement de l’autre côté de O.' : fiche(q).dire; },
    consigne: function (q, champ) {
      const h = MEP.html;
      if (q.numero < 3) return 'Place le point ' + s(FIN[q.numero]) + ', symétrique du point ' + s(q.numero - 1) + ' par rapport au point O.';
      return [h('p', {}, q.numero === 6 || q.numero === 7 ? 'Tourne le calque, puis complète.' : 'Complète la phrase.'), MEP.g3.phrase(fiche(q).texte, champ), MEP.regler5.liste(MOTS)];
    },
    saisie: function (q) {
      if (q.numero < 3) {
        const P = noeuds(q), o = {}, f = [['point', O, 'O']];
        o[s(FIN[q.numero])] = { genre: 'point' };
        N.slice(0, FIN[q.numero]).split('').forEach(function (n) { f.push(['point', P[n], n]); });
        return { type: 'quadrillage', colonnes: 16, lignes: 10, champs: o, fond: MEP.formes(f) };
      }
      const j = fiche(q).juste, l = [], noms = {}, mots = {};
      Object.keys(j).forEach(function (p) {
        if (p[0] === 'm') mots[p] = { max: 17, etiquette: 'Mot à écrire' };
        else if (p !== 'calque') noms[p] = { max: p[0] === 'n' ? 4 : p[0] === 'a' ? 3 : 2, etiquette: p[0] === 'n' ? 'Quatre lettres' : p[0] === 'a' ? 'Trois lettres' : 'Deux lettres' };
      });
      if (j.calque) {
        const P = pixels(q), k = q.k, traces = q.numero === 6 ? [['segment', P[s(k)], P[s(k + 1)]]] : [['ligne', [P[s(k + 3)], P[s(k)], P[s(k + 1)]]]];
        l.push({ type: 'transformations:calque', figure: traces, centre: P.O, pas: 5, nomCentre: 'O', fond: function (g) {
          MEP.tracerFormes(g, [['polygone', N.split('').map(function (n) { return P[n]; })]].concat(N.split('').map(function (n) { return ['point', P[n], n]; })), { loin: P.O });
        } });
      }
      l.push({ type: 'champs', majuscules: true, touches: ['A', 'B', 'C', 'D', 'O'], champs: noms });
      if (Object.keys(mots).length) l.push({ type: 'deroulement:mot', champs: mots });
      return l;
    },
    figure: function (q, zone, champ) {
      if (q.numero < 3) { zone.append(champ('quadrillage')); return; }
      if (q.numero === 6 || q.numero === 7) { zone.append(champ('calque')); return; }
      const P = pixels(q), d = { points: P, polygones: [N], centre: P.O, marques: {}, lettres: { O: [18, 22] } }, k = q.k;
      if (q.numero === 8) { d.marques[cote(k)] = 1; d.marques[cote(k + 2)] = 1; }
      if (q.numero === 9) { d.angles = {}; d.angles[angle(k)] = { traits: 1 }; d.angles[angle(k + 2)] = { traits: 1 }; }
      if (q.numero === 10) { d.segments = ['AC', 'BD']; d.marques = { OA: 1, OC: 1, OB: 2, OD: 2 }; d.lettres.O = MEP.couleurs5.lettreCentre(P.O, [P.A, P.B, P.C, P.D]); }
      const svg = MEP.g3.feuille(zone, [0, 0, 720, 420], 'Quadrilatère ABCD et le point O, son centre de symétrie');
      MEP.g3.dessiner(svg, d);
      if (!d.segments) MEP.croix(P.O[0], P.O[1], svg);
    },
    aide: function (zone) {
      const h = MEP.html, p = function (t) { zone.append(h('p', {}, t)); }, svg = MEP.g3.feuille(zone, [0, 0, 420, 170], 'Un segment [EF], son symétrique [GH] et le centre I', 'schema');
      MEP.g3.dessiner(svg, { points: { E: [50, 60], F: [150, 30], I: [210, 85], G: [370, 110], H: [270, 140] }, segments: ['EF', 'GH'], tirets: ['EG', 'FH'], lettres: { I: [-16, 30] } });
      MEP.croix(210, 85, svg);
      p('G est le symétrique de E par rapport à I : I est le milieu de [EG]. De même, I est le milieu de [FH].');
      p('Pour superposer une figure et sa symétrique par rapport à un point, on fait un demi-tour (180°) autour de ce point.');
      p('Une droite et sa symétrique par rapport à un point sont parallèles.');
      p('Un segment et son symétrique ont la même longueur. Un angle et son symétrique ont la même mesure.');
      p('Définition : un parallélogramme est un quadrilatère qui a ses côtés opposés parallèles deux à deux.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
