/*
 * 5G3s2ex3.js — « Codages »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Les cinq questions de l'original portent sur le même parallélogramme ABCD.
  const COTES = ['AB', 'BC', 'CD', 'DA'], DEMIS = ['OA', 'OB', 'OC', 'OD'], TOUS = COTES.concat(DEMIS), SOMMETS = ['A', 'B', 'C', 'D'];
  const SYMBOLES = { simple: ['trait simple', 'M14 27L22 5'], double: ['trait double', 'M10 27L18 5M18 27L26 5'], triple: ['trait triple', 'M6 27L14 5M14 27L22 5M22 27L30 5'], rond: ['petit rond', 'M10 16A8 8 0 1 0 26 16A8 8 0 1 0 10 16Z'] };
  const ETAPES = [
    { genre: 'coder', bons: COTES, symboles: ['simple', 'double'], texte: 'Code les côtés de même longueur du parallélogramme ABCD.', dit: 'Si un quadrilatère est un parallélogramme, alors ses côtés opposés ont la même longueur : AB = CD et BC = DA.' },
    { genre: 'colorier', bons: COTES, autres: DEMIS, texte: 'Colorie maintenant ses côtés parallèles en utilisant la même couleur.', dit: 'Si un quadrilatère est un parallélogramme, alors ses côtés opposés sont parallèles : (AB) // (CD) et (BC) // (DA).' },
    { genre: 'colorier', bons: SOMMETS, autres: [], texte: 'Colorie maintenant ses angles de même mesure en utilisant la même couleur.', dit: 'Si un quadrilatère est un parallélogramme, alors ses angles opposés ont la même mesure.' },
    { genre: 'coder', bons: DEMIS, symboles: ['triple', 'rond'], texte: 'Code maintenant les longueurs égales sur les diagonales.', dit: 'Si un quadrilatère est un parallélogramme, alors ses diagonales ont le même milieu : OA = OC et OB = OD.' },
    { genre: 'centre', texte: 'Touche maintenant son centre de symétrie.', dit: 'Le point d’intersection des diagonales d’un parallélogramme est son centre de symétrie : c’est O.' }
  ];
  const deux = function (e, x, y) { // un symbole pour deux éléments opposés, l'autre pour les deux autres
    const r = {};
    if (e.symboles[0] === 'simple') TOUS.forEach(function (n) { r[n] = ''; });
    e.bons.forEach(function (n, i) { r[n] = i % 2 ? y : x; });
    return r;
  };
  const exo = {
    id: '5G3s2ex3',
    titre: 'Codages',
    questions: 5,
    essais: 2,
    modules: ['figures', 'zones', 'champs', 'etiquettes', 'exercices/communs/6G3figures', 'exercices/communs/5G3couleurs'],
    remarques: {
      vide: function (q) { return ['Tu dois coder les côtés du parallélogramme !', 'Tu dois colorier les côtés du parallélogramme !', 'Tu dois colorier les angles du parallélogramme !', 'Tu dois coder les longueurs égales sur les diagonales !', 'Tu dois toucher le centre de symétrie !'][q.numero - 1]; },
      incomplet: function (q) { return ['Tu dois coder les quatre côtés !', 'Tu dois colorier les quatre côtés !', 'Tu dois colorier les quatre angles !', 'Tu dois coder les deux moitiés de chaque diagonale !'][q.numero - 1]; }
    },
    messages: {
      memes: function (q) { return ['Les quatre côtés n’ont pas la même longueur !', 'Deux côtés consécutifs ne sont pas parallèles !', 'Les quatre angles n’ont pas la même mesure !', 'Les diagonales n’ont pas la même longueur !'][q.numero - 1]; },
      ailleurs: function (q) { return q.numero === 1 ? 'Tu dois coder uniquement les côtés !' : 'Tu confonds côtés et diagonales !'; },
      faux: 'Faux !'
    },
    preparer: function (alea) { return MEP.couleurs5.parallelogramme(alea); },
    tirer: function (numero, alea, partie) { return { numero: numero, f: partie.serie }; },
    verifier: function (q, r) {
      const e = ETAPES[q.numero - 1];
      if (e.genre === 'centre') return !r.zones ? 'vide' : r.zones === 'O' ? 'juste' : 'faux';
      const c = e.genre === 'coder' ? r : MEP.couleurs5.lire(r);
      // Il manque un côté ou un angle : ce n'est qu'une remarque, même si ce qui est fait est faux.
      const n = e.bons.filter(function (x) { return c[x]; }).length, code = MEP.couleurs5.juger(c, e.bons, e.genre === 'coder' ? (q.numero === 1 ? DEMIS : []) : e.autres, false);
      if (n < 4 && code !== 'vide' && (code !== 'ailleurs' || q.numero === 1)) return 'incomplet';
      if (code === 'ailleurs' && q.numero === 1 && MEP.couleurs5.juger(c, COTES, [], false) !== 'juste') return 'faux';
      return code === 'opposes' ? 'faux' : code;
    },
    solution: function (q) {
      const e = ETAPES[q.numero - 1];
      return e.genre === 'centre' ? { zones: 'O' } : e.genre === 'coder' ? deux(e, e.symboles[0], e.symboles[1]) : MEP.couleurs5.ecrire(e.bons, [1, 2, 1, 2]);
    },
    autresJustes: function (q) {
      const e = ETAPES[q.numero - 1];
      return e.genre === 'centre' ? [] : [e.genre === 'coder' ? deux(e, e.symboles[1], e.symboles[0]) : MEP.couleurs5.ecrire(e.bons, [2, 1, 2, 1])];
    },
    explication: function (q) { return ETAPES[q.numero - 1].dit; },
    consigne: function (q) {
      const e = ETAPES[q.numero - 1];
      return [MEP.html('p', {}, e.texte), e.genre === 'centre' ? '' : MEP.html('p', { 'class': 'mode' }, e.genre === 'coder' ? 'Choisis un codage, puis touche sa place. Il peut servir plusieurs fois.' : 'Choisis une couleur, puis touche les éléments à colorier.')];
    },
    saisie: function (q) {
      const e = ETAPES[q.numero - 1], P = MEP.couleurs5.points(q.f, 'O');
      if (e.genre === 'coder') {
        const cibles = {};
        (q.numero === 1 ? TOUS : DEMIS).forEach(function (n) { cibles[n] = { classe: 'petite', etiquette: 'Milieu de [' + n + ']' }; });
        return { type: 'etiquettes', plusieurs: true, cibles: cibles, etiquettes: e.symboles.map(function (n) {
          const s = MEP.svg('svg', { viewBox: '0 0 36 32', width: 36, height: 32, style: 'vertical-align:middle' });
          MEP.svg('title', {}, s).textContent = SYMBOLES[n][0];
          MEP.svg('path', { d: SYMBOLES[n][1], fill: 'none', stroke: 'currentColor', 'stroke-width': 3 }, s);
          return [n, s];
        }) };
      }
      const zones = e.genre === 'centre' ? SOMMETS.concat('O').map(function (n) { return { id: n, forme: ['point', P[n]], etiquette: 'point ' + n }; }) : q.numero === 3 ? MEP.couleurs5.angles(P) : MEP.couleurs5.zones(P, TOUS);
      const s = { type: 'zones', nombre: e.genre === 'centre' ? 1 : 'libre', zones: zones, fond: function (svg) { exo.dessin(q, svg); } };
      if (e.genre === 'colorier') s.couleurs = ['', ''];
      return s;
    },
    // Les codages déjà trouvés restent sur la figure.
    dessin: function (q, svg) {
      const m = {}, P = MEP.couleurs5.points(q.f, 'O');
      if (q.numero > 1) COTES.forEach(function (n, i) { m[n] = i % 2 ? 2 : 1; });
      if (q.numero > 4) DEMIS.forEach(function (n, i) { m[n] = i % 2 ? 'o' : 3; });
      MEP.g3.dessiner(svg, { points: P, polygones: ['ABCD'], segments: ['AC', 'BD'], marques: m, centre: q.f.o, lettres: { O: MEP.couleurs5.lettreCentre(q.f.o, q.f.p) } });
    },
    figure: function (q, zone, champ) {
      if (ETAPES[q.numero - 1].genre !== 'coder') { zone.append(champ('zones')); return; }
      const P = MEP.couleurs5.points(q.f, 'O'), svg = MEP.g3.feuille(zone, [30, 20, 660, 380], 'Parallélogramme ABCD de centre O');
      exo.dessin(q, svg);
      (q.numero === 1 ? TOUS : DEMIS).forEach(function (n) { const m = MEP.g3.milieu(P[n[0]], P[n[1]]); MEP.surFigure(svg, champ(n), m[0], m[1]); });
    },
    exemples: function (q) {
      const e = ETAPES[q.numero - 1];
      if (e.genre === 'centre') return [[{ zones: 'A' }, 'faux'], [{ zones: 'C' }, 'faux']];
      if (e.genre === 'coder') {
        const s = exo.solution(q), v = function (o) { return Object.assign({}, s, o); }, a = e.symboles, o = {};
        e.bons.forEach(function (n) { o[n] = a[0]; });
        const l = [[v(o), 'memes'], [v(q.numero === 1 ? { AB: a[1], BC: a[0] } : { OA: a[1], OB: a[0] }), 'faux'], [v(q.numero === 1 ? { AB: '' } : { OC: '' }), 'incomplet']];
        return q.numero === 1 ? l.concat([[v({ OA: a[0] }), 'ailleurs']]) : l;
      }
      const c = MEP.couleurs5.ecrire;
      return [[c(e.bons, [1, 1, 1, 1]), 'memes'], [c(e.bons, [1, 1, 2, 2]), 'faux'], [c(e.bons.slice(0, 2), [1, 2]), 'incomplet']].concat(q.numero === 2 ? [[c(['AB', 'OA'], [1, 1]), 'ailleurs']] : []);
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 420, 210], 'Parallélogramme RSTU et ses diagonales', 'schema');
      MEP.g3.dessiner(svg, { points: { R: [130, 35], S: [375, 35], T: [290, 175], U: [45, 175] }, polygones: ['RSTU'], tirets: ['RT', 'SU'] });
      zone.append(h('p', {}, 'Voici les propriétés d’un parallélogramme, par exemple RSTU :'),
        h('p', {}, '• ses côtés opposés sont parallèles : (RS) // (TU) et (ST) // (UR) ;'),
        h('p', {}, '• ses côtés opposés ont la même longueur : RS = TU et ST = UR ;'),
        h('p', {}, '• ses angles opposés ont la même mesure ; ses angles consécutifs sont supplémentaires ;'),
        h('p', {}, '• ses diagonales ont le même milieu ; ce point est le centre de symétrie du parallélogramme.'),
        h('p', {}, 'Deux longueurs égales portent le même codage. Deux longueurs différentes portent deux codages différents.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
