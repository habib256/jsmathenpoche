/*
 * 5G1s1ex6.js — « Vocabulaire (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6textes', 'exercices/communs/6G5', 'exercices/communs/6G5placer', 'exercices/communs/5G1']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g6 = MEP.g6, gc = MEP.gc;
    const MOTS = { centrale: 'symétrie centrale', symetrie: 'symétrie', symetrique: 'symétrique', demitour: 'demi-tour', pliage: 'pliage', milieu: 'milieu', angle: 'angle', longueur: 'longueur', parallele: 'parallèle', aire: 'aire', perimetre: 'périmètre' };
    const debut = ['centrale', 'symetrique', 'demitour', 'milieu', 'angle', 'longueur', 'parallele'];
    const LISTES = { 1: debut, 2: debut, 3: debut, 4: ['centrale', 'symetrie', 'symetrique', 'demitour', 'pliage', 'angle', 'longueur'], 5: ['centrale', 'symetrique', 'demitour', 'milieu', 'aire', 'perimetre', 'parallele'] };
    // Une étiquette posée prend l'article ou la marque du pluriel dont la phrase a besoin.
    const FEMININ = ['centrale', 'symetrie', 'longueur', 'parallele', 'aire'], ELISION = ['angle', 'aire'];
    const le = function (id) { return (ELISION.indexOf(id) >= 0 ? 'l’' : FEMININ.indexOf(id) >= 0 ? 'la ' : 'le ') + MOTS[id]; };
    const un = function (id) { return (FEMININ.indexOf(id) >= 0 ? 'une ' : 'un ') + MOTS[id]; };
    const pluriel = function (id) { return id === 'centrale' ? 'symétries centrales' : id === 'milieu' ? 'milieux' : id === 'demitour' ? 'demi-tours' : MOTS[id] + 's'; };
    const simple = function (id) { return MOTS[id]; };
    const PHRASES = {
      1: { texte: 'Si le point A’ est {a} du point A par rapport au point O, alors O est {b} du segment [AA’].', attendu: { a: 'symetrique', b: 'milieu' }, forme: { a: le, b: le } },
      2: { texte: 'Construire {a} d’une figure par rapport au point O revient à lui faire faire {b} autour du point O.', attendu: { a: 'symetrique', b: 'demitour' }, forme: { a: le, b: un } },
      3: { texte: 'La {a} transforme une droite en une droite qui lui est {b}.', attendu: { a: 'centrale', b: 'parallele' }, forme: { a: simple, b: simple } },
      4: { texte: 'La {a} conserve les {b} et les {c}.', attendu: { a: 'centrale', b: 'angle', c: 'longueur' }, forme: { a: simple, b: pluriel, c: pluriel },
        justes: [{ a: 'centrale', b: 'longueur', c: 'angle' }, { a: 'symetrie', b: 'angle', c: 'longueur' }, { a: 'symetrie', b: 'longueur', c: 'angle' }] },
      5: { texte: 'La {a} transforme une figure en une figure de même {b} et de même {c}.', attendu: { a: 'centrale', b: 'perimetre', c: 'aire' }, forme: { a: simple, b: simple, c: simple }, justes: [{ a: 'centrale', b: 'aire', c: 'perimetre' }] }
    };
    // Erreurs comptées par rapport à la réponse juste la plus proche.
    const fautes = function (q, r) {
      const p = PHRASES[q.phrase];
      return [p.attendu].concat(p.justes || []).map(function (a) { return Object.keys(a).filter(function (n) { return r[n] !== a[n]; }); }).sort(function (x, y) { return x.length - y.length; })[0];
    };
    const exo = {
      id: '5G1s1ex6',
      titre: 'Vocabulaire (bis)',
      modules: ['figures', 'champs', 'etiquettes', 'exercices/communs/6G6textes', 'exercices/communs/6G5', 'exercices/communs/6G5placer', 'exercices/communs/5G1'],
      phrases: PHRASES,
      remarques: { vide: 'Place une étiquette dans chaque espace vide !', incomplet: 'Ta réponse est incomplète !', autour: 'On dit « symétrie de centre O ». Ici, on cherche le mouvement que l’on fait « autour » d’un point : quel autre mot convient ?' },
      messages: { erreur1: 'Une erreur !', erreur2: 'Deux erreurs !', erreur3: 'Trois erreurs !' },
      tirer: function (numero, alea) { return { phrase: numero, lettres: alea.lettres(2), ordre: alea.melange(LISTES[numero]) }; },
      nommer: function (q, t) { const A = q.lettres[0], O = q.lettres[1]; return t.replace(/\bAA’|\bA(?![A-Za-zà-ÿ])|\bO\b/g, function (m) { return m === 'O' ? O : m === 'A' ? A : A + A + '’'; }); },
      verifier: function (q, r) {
        const n = Object.keys(PHRASES[q.phrase].attendu), vides = n.filter(function (p) { return !r[p]; }).length;
        if (vides) return vides === n.length ? 'vide' : 'incomplet';
        if (q.phrase === 2 && r.a === 'symetrique' && r.b === 'centrale') return 'autour';
        const f = fautes(q, r).length;
        return f ? 'erreur' + f : 'juste';
      },
      fautes: fautes,
      saisie: function (q) {
        const p = PHRASES[q.phrase];
        return { type: 'etiquettes', plusieurs: true, cibles: Object.keys(p.attendu), etiquettes: q.ordre.map(function (id) { return [id, MOTS[id]]; }), libelle: function (id, place) { return p.forme[place](id); } };
      },
      explication: function (q) {
        const p = PHRASES[q.phrase];
        return 'La phrase complète : ' + exo.nommer(q, p.texte.replace(/\{(\w)\}/g, function (m, n) { return p.forme[n](p.attendu[n]); }));
      },
      exemples: function (q) {
        const a = PHRASES[q.phrase].attendu, avec = function (r) { return Object.assign({}, a, r); }, tout = {};
        Object.keys(a).forEach(function (n) { tout[n] = 'demitour'; });
        if (q.phrase === 2) tout.b = 'angle';
        return [[avec({ a: 'demitour' }), 'erreur1'], [avec({ b: 'symetrique' }), 'erreur1'], [avec({ a: 'demitour', b: 'symetrique' }), 'erreur2'], [tout, 'erreur' + Object.keys(a).length], [avec({ b: '' }), 'incomplet']]
          .concat(q.phrase === 2 ? [[avec({ b: 'centrale' }), 'autour']] : a.c ? [[avec({ b: a.c }), 'erreur1']] : []);
      },
      aide: function (zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 440 170', 'class': 'schema', role: 'img', 'aria-label': 'Un triangle EFG et son image par la symétrie de centre T' }, zone), T = [220, 85], p = [[60, 120], [170, 130], [100, 30]], i = p.map(function (x) { return gc.image(x, T); });
        const cotes = function (t) { return [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]]; };
        MEP.trait(p[0], i[0], svg).setAttribute('style', 'stroke-dasharray:5 4;stroke-width:1.6');
        MEP.g5.dessinerFeuille(svg, 440, 170, [], p.concat(i, [T]).map(function (x, k) { return { p: x, nom: ['E', 'F', 'G', 'E’', 'F’', 'G’', 'T'][k] }; }), cotes(p).concat(cotes(i)));
        MEP.g5.puces(zone, ['On fait tourner la figure de 180° autour du point T : elle fait la moitié d’un tour. On obtient une figure symétrique de la première.', 'La symétrie est la transformation. La figure obtenue est l’image, ou le symétrique, de la première.', 'Regarde le segment [EE’] : où le point T est-il placé ?', 'Compare les côtés [EF] et [E’F’] : leur direction, leur longueur. Compare aussi les angles des deux triangles.', 'Une même étiquette peut servir plusieurs fois. L’article et le pluriel s’ajoutent tout seuls.']);
      }
    };
    return Object.assign({}, g6.exercicePhrases(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
