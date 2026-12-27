/*
 * 6G4s1ex1.js — « Vocabulaire sur les angles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = { sommet: 'sommet', angle: 'angle', demidroite: 'demi-droite', cote: 'côté', segment: 'segment', point: 'point' };
  // Figures : S sommet, A sur un côté, B et D sur l'autre ; T : second sommet, C : point de son côté.
  const S = [40, 170], HAUT = -26.7, BAS = 3.6;
  const sur = function (d, r) { return MEP.polaire(S[0], S[1], r, d); };

  // Phrases à compléter. {a}, {b}, {c} : places ; attendu : étiquettes justes ; pluriel : places au pluriel ;
  // « l’ » : place où « angle » devient « l’angle ».
  const PHRASES = {
    1: { figure: 'simple', texte: 'Le point [S] est le {a} de {b}.', attendu: { a: 'sommet', b: 'angle' }, article: 'b' },
    2: { figure: 'simple', texte: 'Cet {a} a pour {b} le point [S].', attendu: { a: 'angle', b: 'sommet' } },
    3: { figure: 'simple', texte: 'La {a} [SA) est un {b} de {c}.', attendu: { a: 'demidroite', b: 'cote', c: 'angle' }, article: 'c' },
    4: { figure: 'simple', texte: 'Cet {a} a pour {b} les {c} [SA) et [SB).', attendu: { a: 'angle', b: 'cote', c: 'demidroite' }, pluriel: 'bc' },
    5: { figure: 'simple', texte: 'Les {a} [SA) et [SB) sont les {b} de cet {c}.', attendu: { a: 'demidroite', b: 'cote', c: 'angle' }, pluriel: 'ab' },
    6: { figure: 'trois', texte: 'L’angle de {a} [S] a pour côtés les {b} [SA) et [SD). La {c} [SD) peut aussi se nommer [SB).', attendu: { a: 'sommet', b: 'demidroite', c: 'demidroite' }, pluriel: 'b' },
    7: { figure: 'double', texte: 'Il y a deux {a} marqués. Ils ont pour {b} les points [S] et [T].', attendu: { a: 'angle', b: 'sommet' }, pluriel: 'ab' }
  };

  const exo = {
    id: '6G4s1ex1',
    titre: 'Vocabulaire sur les angles',
    questions: 5,
    essais: 2,
    modules: ['figures', 'etiquettes'],
    remarques: { vide: 'Place une étiquette dans chaque espace vide !', incomplet: 'La phrase est incomplète !' },
    messages: { angle: 'Un angle a un sommet et deux côtés : ne les confonds pas !', faux: 'Faux !' },
    phrases: PHRASES,
    tirer: function (numero, alea) {
      const n = [alea.entier(1, 2), 3, alea.entier(4, 5), 6, 7][numero - 1], l = alea.lettres(5);
      return { phrase: n, lettres: { S: l[0], A: l[1], B: l[2], D: l[3], T: l[3], C: l[4] }, ordre: alea.melange(Object.keys(NOMS)) };
    },
    // Dans la question 4 de l'original, la même étiquette sert deux fois : elle reste disponible.
    verifier: function (q, reponse) {
      const a = PHRASES[q.phrase].attendu, places = Object.keys(a), vides = places.filter(function (p) { return !reponse[p]; }).length;
      if (vides) return vides === places.length ? 'vide' : 'incomplet';
      const fausses = places.filter(function (p) { return reponse[p] !== a[p]; });
      if (!fausses.length) return 'juste';
      const propres = ['sommet', 'cote', 'angle'];
      return fausses.some(function (p) { return propres.indexOf(a[p]) >= 0 && propres.indexOf(reponse[p]) >= 0; }) ? 'angle' : 'faux';
    },
    fautes: function (q, reponse) { const a = PHRASES[q.phrase].attendu; return Object.keys(a).filter(function (p) { return reponse[p] !== a[p]; }); },
    solution: function (q) { return PHRASES[q.phrase].attendu; },
    explication: function () { return 'Le sommet est un point ; les deux côtés de l’angle sont des demi-droites qui partent du sommet.'; },
    nommer: function (q, texte) { // [SA) -> [KP) ; [S] -> K
      return texte.replace(/\[([A-Z]+)([)\]])/g, function (m, points, fin) {
        const noms = points.split('').map(function (p) { return q.lettres[p]; }).join('');
        return fin === ')' ? '[' + noms + ')' : noms;
      });
    },
    libelle: function (q, id, place) {
      const p = PHRASES[q.phrase], nom = NOMS[id];
      return (p.article === place && id === 'angle' ? 'l’' : '') + nom + ((p.pluriel || '').indexOf(place) >= 0 ? 's' : '');
    },
    consigne: function (q, champ) {
      const phrase = exo.nommer(q, PHRASES[q.phrase].texte).split(/\{(\w)\}/).map(function (t, i) { return i % 2 ? champ(t) : t; });
      return [MEP.html('p', {}, 'Complète la phrase avec les étiquettes.'), MEP.html('p', { 'class': 'phrase' }, phrase)];
    },
    saisie: function (q) {
      return { type: 'etiquettes', plusieurs: true, cibles: Object.keys(PHRASES[q.phrase].attendu),
        etiquettes: q.ordre.map(function (n) { return [n, NOMS[n]]; }), libelle: function (id, place) { return exo.libelle(q, id, place); } };
    },
    exemples: function (q) {
      const a = PHRASES[q.phrase].attendu, premiere = Object.keys(a)[0], un = {}, manque = {};
      un[premiere] = 'segment';
      manque[premiere] = '';
      return [[Object.assign({}, a, un), 'faux'], [Object.assign({}, a, manque), 'incomplet']];
    },
    figure: function (q, zone) {
      const genre = PHRASES[q.phrase].figure, l = q.lettres;
      const montres = { simple: ['S', 'A', 'B'], trois: ['S', 'A', 'D', 'B'], double: ['S', 'A', 'B', 'T', 'C'] }[genre];
      const svg = MEP.svg('svg', { viewBox: '0 40 400 190', role: 'img', 'aria-label': 'Figure ; points ' + montres.map(function (p) { return l[p]; }).join(', ') }, zone);
      MEP.secteur(S[0], S[1], 60, HAUT, BAS - HAUT, svg);
      MEP.trait(S, sur(HAUT, 285), svg);
      MEP.trait(S, sur(BAS, 345), svg);
      const placer = function (nom, p, dx, dy, croix) { if (croix) MEP.croix(p[0], p[1], svg); MEP.lettre(p[0] + dx, p[1] + dy, l[nom], svg); };
      placer('S', S, -20, 4);
      placer('A', sur(HAUT, 215), -6, -20, true);
      placer('B', sur(BAS, 255), 6, 22, true);
      if (genre === 'trois') placer('D', sur(BAS, 165), 0, 22, true);
      if (genre === 'double') {
        const T = sur(BAS, 158), C = MEP.polaire(T[0], T[1], 130, -32);
        MEP.secteur(T[0], T[1], 50, -32, BAS + 32, svg);
        MEP.trait(T, MEP.polaire(T[0], T[1], 170, -32), svg);
        placer('T', T, -4, 22);
        placer('C', C, 16, 14, true);
      }
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 340 130', 'class': 'schema', role: 'img', 'aria-label': 'Angle de sommet E ; F est sur un côté, G est sur l’autre' }, zone);
      MEP.secteur(50, 100, 45, -27, 27, svg);
      MEP.trait([50, 100], [230, 8], svg);
      MEP.trait([50, 100], [320, 100], svg);
      MEP.lettre(32, 100, 'E', svg);
      MEP.croix(170, 39, svg); MEP.lettre(160, 20, 'F', svg);
      MEP.croix(220, 100, svg); MEP.lettre(220, 118, 'G', svg);
      zone.append(h('ul', {}, ['Un angle est formé par deux demi-droites de même origine.', 'Le point E, commun aux deux demi-droites, s’appelle le sommet.', 'Les demi-droites [EF) et [EG) s’appellent les côtés.',
        'La notation [EF) désigne une demi-droite, [EF] un segment.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Une même étiquette peut servir deux fois.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
