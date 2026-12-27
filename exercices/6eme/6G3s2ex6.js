/*
 * 6G3s2ex6.js — « Compléter les propriétés des diagonales »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { cerfvolant: 'cerf-volant', rectangle: 'rectangle', losange: 'losange', carre: 'carré' };
  // Conclusions, dans le même ordre ; vraies : conclusions vraies pour chaque quadrilatère, la plus précise en premier.
  const CONCLUSIONS = {
    milieu: 'une de ses diagonales est perpendiculaire à l’autre et passe par son milieu',
    longueur: 'ses diagonales ont le même milieu et la même longueur',
    perpendiculaires: 'ses diagonales ont le même milieu et sont perpendiculaires',
    tout: 'ses diagonales ont le même milieu, la même longueur et sont perpendiculaires'
  };
  const VRAIES = { cerfvolant: ['milieu'], rectangle: ['longueur'], losange: ['perpendiculaires', 'milieu'], carre: ['tout', 'longueur', 'perpendiculaires', 'milieu'] };
  const FIGURES = Object.keys(NOMS), IDS = Object.keys(CONCLUSIONS);

  const exo = {
    id: '6G3s2ex6',
    titre: 'Compléter les propriétés des diagonales',
    essais: 2,
    modules: ['figures', 'choix', 'etiquettes', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Il faut choisir une réponse !', incomplet: 'Tu dois placer les quatre étiquettes !' },
    // Comme dans l'original, une conclusion vraie mais trop faible compte une erreur : pour le carré, elles sont toutes vraies.
    messages: {
      precis: 'Oui, mais tu peux être plus précis !',
      autres: function (q, r) { return 'Les diagonales d’un ' + NOMS[r] + ' ont d’autres particularités !'; },
      erreurs: function (q, r) { return MEP.g3.erreurs(exo.compter(q, r)); }, faux: 'Faux !'
    },
    preparer: function (alea) { return { noms: alea.melange(FIGURES), conclusions: alea.melange(FIGURES) }; },
    tirer: function (numero, alea, partie) {
      const genre = numero <= 4 ? 'nom' : numero <= 8 ? 'conclusion' : numero === 9 ? 'noms' : 'conclusions';
      return { genre: genre, figure: numero <= 4 ? partie.serie.noms[numero - 1] : numero <= 8 ? partie.serie.conclusions[numero - 5] : '', ordre: alea.melange(numero <= 4 || numero === 9 ? FIGURES : IDS), rangs: alea.melange(numero === 9 ? IDS : FIGURES) };
    },
    verifier: function (q, r) {
      if (q.genre === 'nom') {
        if (!r) return 'vide';
        return r === q.figure ? 'juste' : VRAIES[r].indexOf(VRAIES[q.figure][0]) >= 0 ? 'autres' : 'faux';
      }
      if (q.genre === 'conclusion') {
        if (!r) return 'vide';
        const rang = VRAIES[q.figure].indexOf(r);
        return rang === 0 ? 'juste' : rang > 0 ? 'precis' : 'faux';
      }
      const vides = Object.keys(r).filter(function (n) { return !r[n]; }).length;
      return vides === 4 ? 'vide' : vides ? 'incomplet' : exo.compter(q, r) ? 'erreurs' : 'juste';
    },
    compter: function (q, r) { const s = exo.solution(q); return Object.keys(s).filter(function (n) { return s[n] !== r[n]; }).length; },
    solution: function (q) {
      if (q.genre === 'nom') return q.figure;
      if (q.genre === 'conclusion') return VRAIES[q.figure][0];
      const s = {};
      q.rangs.forEach(function (n) { s[n] = q.genre === 'noms' ? FIGURES[IDS.indexOf(n)] : VRAIES[n][0]; });
      return s;
    },
    explication: function (q) { return q.figure ? 'Si un quadrilatère est un ' + NOMS[q.figure] + ', alors ' + CONCLUSIONS[VRAIES[q.figure][0]] + '.' : 'Un carré est à la fois un rectangle et un losange : ses diagonales ont toutes ces propriétés.'; },
    consigne: function (q, champ) {
      const h = MEP.html;
      if (q.genre === 'nom') return [h('p', {}, 'Complète : « Si un quadrilatère est un …, alors on peut seulement dire que ' + CONCLUSIONS[VRAIES[q.figure][0]].replace(/^une/, 'l’une') + '. »')];
      if (q.genre === 'conclusion') return [h('p', {}, 'Si un quadrilatère est un ' + NOMS[q.figure] + ', alors…')];
      return [h('p', {}, q.genre === 'noms' ? 'Place chaque nom devant la conclusion la plus précise.' : 'Place chaque conclusion, la plus précise possible, derrière le bon nom.')].concat(q.rangs.map(function (n) {
        return h('p', {}, q.genre === 'noms' ? ['Si un quadrilatère est un ', champ(n), ', alors ' + CONCLUSIONS[n] + '.'] : ['Si un quadrilatère est un ' + NOMS[n] + ', alors ', champ(n)]);
      }));
    },
    saisie: function (q) {
      const noms = q.genre === 'nom' || q.genre === 'noms', liste = q.ordre.map(function (n) { return [n, noms ? NOMS[n] : CONCLUSIONS[n]]; });
      return q.figure ? { type: 'choix', choix: liste } : { type: 'etiquettes', etiquettes: liste, cibles: q.rangs };
    },
    exemples: function (q) {
      if (q.genre === 'nom') return FIGURES.filter(function (n) { return n !== q.figure; }).map(function (n) { return [n, n === 'carre' || n === 'losange' && q.figure === 'cerfvolant' ? 'autres' : 'faux']; });
      if (q.genre === 'conclusion') return VRAIES[q.figure].slice(1).map(function (n) { return [n, 'precis']; });
      const s = exo.solution(q), m = {}, e = {};
      m[q.rangs[0]] = '';
      e[q.rangs[0]] = s[q.rangs[1]]; e[q.rangs[1]] = s[q.rangs[0]];
      return [[Object.assign({}, s, m), 'incomplet'], [Object.assign({}, s, e), 'erreurs']];
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 420, 170], 'Parallélogramme EFGH et ses diagonales', 'schema');
      MEP.g3.dessiner(svg, { points: { E: [80, 35], F: [350, 35], G: [320, 135], H: [50, 135], O: [200, 85] }, polygones: ['EFGH'], segments: ['EG', 'FH'], marques: { EO: 1, OG: 1, FO: 2, OH: 2 }, lettres: { O: [0, -20] } });
      zone.append(h('p', {}, 'Dessine la figure et ses deux diagonales, puis pose-toi trois questions.'),
        h('p', {}, '1. Les diagonales se coupent-elles en leur milieu ? Toutes les deux, ou une seule ?'),
        h('p', {}, '2. Ont-elles la même longueur ?'), h('p', {}, '3. Sont-elles perpendiculaires ?'),
        h('p', {}, 'Exemple : les diagonales du parallélogramme EFGH ont le même milieu O, mais elles n’ont pas la même longueur et ne sont pas perpendiculaires.'),
        h('p', {}, 'N’oublie pas : un carré est aussi un rectangle et un losange.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
