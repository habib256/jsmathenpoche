/*
 * 5G4s2ex4.js — « Cercle, disque »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const MOTS = ['cercle', 'disque', 'rond', 'centre', 'sphère'];
  const PHRASES = {
    1: { texte: 'Un {0} désigne la surface délimitée par un {1}.', attendu: ['disque', 'cercle'] },
    2: { texte: 'On peut calculer le périmètre d’un {0} ou la longueur (ou la circonférence) d’un {1}.', attendu: ['disque', 'cercle'] },
    3: { texte: 'On peut calculer l’aire d’un {0} délimité par un {1}.', attendu: ['disque', 'cercle'] }
  };
  // Étiquettes repérées par leur rang ; solution : la formule avec r, puis la formule avec D.
  const FORMULES = {
    4: { etiquettes: ['2', '×', 'π', '×', 'r', 'π', '×', 'D'], solution: [[0, 1, 2, 3, 4], [5, 6, 7]] },
    5: { etiquettes: ['π', '×', 'r', '×', 'r', 'π', '×', 'D', '×', 'D', '÷', '4'], solution: [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9, 10, 11]] }
  };
  const phrase = function (q) { return q.genre < 4; };

  const exo = {
    id: '5G4s2ex4',
    titre: 'Cercle, disque',
    questions: 5,
    essais: 2,
    modules: ['figures', 'etiquettes'],
    remarques: { vide: function (q) { return phrase(q) ? 'Tu dois placer deux étiquettes !' : 'Tu dois placer toutes les étiquettes !'; }, incomplet: function (q) { return phrase(q) ? 'La phrase est incomplète !' : 'Tu dois placer toutes les étiquettes !'; } },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const l = numero < 4 ? MOTS : FORMULES[numero].etiquettes.map(function (t, i) { return String(i); });
      return { genre: numero, ordre: alea.melange(l) };
    },
    places: function (q) { return phrase(q) ? ['p0', 'p1'] : [0, 1, 2, 3, 4].map(function (i) { return 'r' + i; }).concat(FORMULES[q.genre].solution[1].map(function (x, i) { return 'd' + i; })); },
    // Valeur d'une suite de facteurs : [numérateur, dénominateur, puissance de π, puissance de r], avec D = 2 × r ; null si l'écriture est fausse.
    valeur: function (jetons) {
      const v = [1, 1, 0, 0];
      let diviser = false;
      for (let i = 0; i < jetons.length; i++) {
        const t = jetons[i], signe = t === '×' || t === '÷';
        if (signe !== (i % 2 === 1)) return null;
        if (signe) { diviser = t === '÷'; continue; }
        const s = diviser ? -1 : 1;
        if (t === 'π') v[2] += s;
        else { if (t !== 'r') v[diviser ? 1 : 0] *= t === 'D' ? 2 : Number(t); if (t === 'r' || t === 'D') v[3] += s; }
      }
      return v;
    },
    formule: function (q, r, lettre) { // la formule écrite est-elle juste ?
      const f = FORMULES[q.genre], j = exo.places(q).filter(function (n) { return n[0] === lettre; }).map(function (n) { return f.etiquettes[r[n]]; }), v = exo.valeur(j), aire = q.genre === 5;
      return !!v && v[0] === (aire ? 1 : 2) * v[1] && v[2] === 1 && v[3] === (aire ? 2 : 1);
    },
    fautes: function (q, r) {
      if (phrase(q)) return ['p0', 'p1'].filter(function (n, i) { return r[n] !== PHRASES[q.genre].attendu[i]; });
      return exo.places(q).filter(function (n) { return !exo.formule(q, r, n[0]); });
    },
    verifier: function (q, r) {
      const p = exo.places(q), pleines = p.filter(function (n) { return r[n]; }).length;
      return !pleines ? 'vide' : pleines < p.length ? 'incomplet' : exo.fautes(q, r).length ? 'faux' : 'juste';
    },
    solution: function (q) {
      const s = phrase(q) ? PHRASES[q.genre].attendu : [].concat.apply([], FORMULES[q.genre].solution), r = {};
      exo.places(q).forEach(function (n, i) { r[n] = String(s[i]); });
      return r;
    },
    autresJustes: function (q) { // deux étiquettes échangées, formule encore juste
      if (phrase(q)) return [];
      const s = exo.solution(q), p = exo.places(q), l = [];
      p.forEach(function (a, i) { p.slice(i + 1).forEach(function (b) { const o = {}; o[a] = s[b]; o[b] = s[a]; const r = Object.assign({}, s, o); if (exo.verifier(q, r) === 'juste') l.push(r); }); });
      return l;
    },
    exemples: function (q) {
      const s = exo.solution(q), l = [];
      if (phrase(q)) return [[{ p0: s.p1, p1: s.p0 }, 'faux'], [{ p0: s.p0, p1: 'rond' }, 'faux'], [{ p0: s.p0, p1: '' }, 'incomplet']];
      l.push([Object.assign({}, s, { d0: '' }), 'incomplet'], [Object.assign({}, s, { r0: s.r1, r1: s.r0 }), 'faux']);
      exo.autresJustes(q).slice(0, 12).forEach(function (r) { l.push([r, 'juste']); });
      // D × D ÷ 4 × π est juste ; π ÷ D × D × 4 ne l'est pas.
      if (q.genre === 5) l.push([Object.assign({}, s, { d0: s.d2, d2: s.d4, d3: s.d5, d4: s.d6, d5: s.d3, d6: s.d0 }), 'juste'], [Object.assign({}, s, { d1: s.d5, d5: s.d1 }), 'faux']);
      return l;
    },
    explication: function (q) {
      if (phrase(q)) return 'Le cercle est la ligne : il a une longueur. Le disque est la surface délimitée par cette ligne : il a un périmètre et une aire.';
      return q.genre === 4 ? 'Périmètre = 2 × π × r = π × D, car D = 2 × r. L’ordre des facteurs peut changer.' : 'Aire = π × r × r. Comme r = D ÷ 2, on a aussi : aire = π × D × D ÷ 4. L’ordre des facteurs peut changer.';
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      if (phrase(q)) return [h('p', {}, 'Complète la phrase avec les étiquettes.'), h('p', { 'class': 'phrase' }, PHRASES[q.genre].texte.split(/(\{\d\})/).map(function (t) { return /^\{/.test(t) ? champ('p' + t[1]) : t; }))];
      const ligne = function (l, debut) { return h('p', { 'class': 'phrase' }, [debut].concat(exo.places(q).filter(function (n) { return n[0] === l; }).map(function (n) { return champ(n); }))); }, nom = q.genre === 4 ? 'Périmètre = ' : 'Aire = ';
      return [h('p', {}, 'Recompose les formules qui donnent ' + (q.genre === 4 ? 'le périmètre' : 'l’aire') + ' d’un disque de rayon r et de diamètre D.'), h('p', { 'class': 'mode' }, 'Avec le rayon r :'), ligne('r', nom), h('p', { 'class': 'mode' }, 'Avec le diamètre D :'), ligne('d', nom)];
    },
    saisie: function (q) {
      const cibles = {};
      exo.places(q).forEach(function (n) { cibles[n] = phrase(q) ? {} : { classe: 'petite', etiquette: 'Formule avec ' + (n[0] === 'r' ? 'le rayon' : 'le diamètre') + ', place ' + (Number(n.slice(1)) + 1) }; });
      return { type: 'etiquettes', cibles: cibles, etiquettes: q.ordre.map(function (n) { return [n, phrase(q) ? n : FORMULES[q.genre].etiquettes[n]]; }) };
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 420 160', 'class': 'schema', role: 'img', 'aria-label': 'À gauche un cercle : une ligne ; à droite un disque : une surface' }, zone);
      MEP.svg('circle', { 'class': 'trait epais', cx: 110, cy: 68, r: 55 }, svg);
      MEP.svg('circle', { 'class': 'forme', cx: 310, cy: 68, r: 55 }, svg);
      [[110, 'une ligne'], [310, 'une surface']].forEach(function (t) { MEP.svg('text', { 'class': 'legende', x: t[0], y: 146 }, svg, t[1]); });
      zone.append(h('ul', {}, ['Un cercle est une ligne. Il a une longueur, mais pas d’aire.', 'Un disque est une surface. Il a une aire, et un périmètre : la longueur de son bord.', 'Une sphère est la surface d’une boule : ce n’est pas une figure plane.', 'Le mot « rond » n’est pas un mot de géométrie.',
        'Le diamètre vaut deux rayons. La longueur du bord s’obtient en multipliant le diamètre par π.', 'Pour l’aire, on multiplie π par le carré du rayon, c’est-à-dire le rayon multiplié par lui-même.',
        'Exemple : un disque de rayon 11 cm a un diamètre de 22 cm. Son périmètre est 22 × π cm et son aire est 121 × π cm².'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
