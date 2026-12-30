/*
 * 4G5s6ex2.js — « Troncs de cônes »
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
    id: '4G5s6ex2',
    titre: 'Troncs de cônes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    remarques: { vide: 'Il faut saisir une réponse dans chaque case !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { une: 'Une erreur !', deux: 'Deux erreurs !', trois: 'Trois erreurs !' },
    // Grand cône : H et R en dixièmes ; petit cône : les mêmes longueurs multipliées par k/10.
    tirer: function (numero, alea) {
      const q = { unite: alea.un(['cm', 'dm']), lettres: alea.parmi(5, 'ABCDEFGHIJK'.split('')), k: 10 - alea.entier(2, 7) };
      do { q.H = alea.entier(120, 220); q.R = alea.entier(100, 150); } while (q.R * q.H % 300);
      return q;
    },
    longueurs: function (q) { const d = function (n, r) { return MEP.saisi(MEP.decimal(n, r)); }; return { H: d(q.H, 1), R: d(q.R, 1), h: d(q.H * q.k, 2), r: d(q.R * q.k, 2) }; },
    volumes: function (q) { const x = exo.longueurs(q), g = x.R + '²×' + x.H + '/3', p = x.r + '²×' + x.h + '/3'; return { v1: g, v2: p, v3: g + '−' + p }; },
    solution: function (q) { const v = exo.volumes(q), s = {}; Object.keys(v).forEach(function (n) { s[n] = MEP.volumes4G5.nombre(MEP.reel(v[n]).nombre()) + 'π'; }); return s; },
    erreurs: function (q, r) { const v = exo.volumes(q); return Object.keys(v).filter(function (n) { return MEP.comparerReels(r[n], v[n].replace(/^(.*)$/, '($1)×π'), { forme: 'exacte' }) !== 'juste'; }); },
    verifier: function (q, r) {
      const n = ['v1', 'v2', 'v3'];
      if (!r || n.some(function (k) { return !r[k]; })) return 'vide';
      const codes = n.map(function (k) { return MEP.comparerReels(r[k], '1'); });
      if (codes.indexOf('ecriture') >= 0) return 'ecriture';
      if (codes.indexOf('zeros') >= 0) return 'zeros';
      return ['juste', 'une', 'deux', 'trois'][exo.erreurs(q, r).length];
    },
    exemples: function (q) { const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); }; return [[a({ v3: '1π' }), 'une'], [a({ v1: s.v1.replace('π', '') }), 'une'], [a({ v2: '1π', v3: '2π' }), 'deux'], [{ v1: '1π', v2: '2π', v3: '3π' }, 'trois'], [a({ v1: '2,,5π' }), 'ecriture'], [a({ v2: '012π' }), 'zeros'], [a({ v2: '' }), 'vide']]; },
    explication: function (q) { return MEP.volumes4G5.blocs(exo.raisons(q)); },
    raisons: function (q) {
      const s = exo.solution(q), x = exo.longueurs(q), E = MEP.volumes4G5.espace, u = ' ' + q.unite + '³.';
      return [MEP.formule('V1 = (π×' + x.R + '²×' + x.H + ')/3 = ' + E(s.v1)), MEP.formule('V2 = (π×' + x.r + '²×' + x.h + ')/3 = ' + E(s.v2)), 'Le tronc de cône est le grand cône privé du petit cône.', MEP.formule('V = ' + E(s.v1 + '−' + s.v2 + ' = ' + s.v3)), 'Le volume du tronc de cône est ' + MEP.volumes4G5.joli(s.v3.replace('π', '')) + 'π' + u];
    },
    consigne: function (q, champ) {
      const V = MEP.volumes4G5, l = q.lettres, x = exo.longueurs(q), L = function (n) { return ' = ' + V.joli(x[n]) + ' ' + q.unite; }, u = ' ' + q.unite + '³';
      return [V.p('Données : (' + l[3] + l[4] + ') // (' + l[1] + l[2] + ') ; ' + l[0] + l[3] + L('h') + ' ; ' + l[3] + l[4] + L('r') + ' ; ' + l[0] + l[1] + L('H') + ' ; ' + l[1] + l[2] + L('R') + '.'),
        V.p('Calcule le volume exact du tronc de cône compris entre le disque de rayon [' + l[1] + l[2] + '] et le disque de rayon [' + l[3] + l[4] + '].'),
        V.p(['1) Volume du grand cône, de sommet ' + l[0] + ' et de rayon [' + l[1] + l[2] + '] : ', champ('v1'), u]), V.p(['2) Volume du petit cône, de sommet ' + l[0] + ' et de rayon [' + l[3] + l[4] + '] : ', champ('v2'), u]), V.p(['3) Volume du tronc de cône : ', champ('v3'), u])];
    },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',π'); }, champs: { v1: { max: 13, etiquette: 'Volume du grand cône' }, v2: { max: 13, etiquette: 'Volume du petit cône' }, v3: { max: 13, etiquette: 'Volume du tronc de cône' } } },
    figure: function (q, zone) {
      const l = q.lettres, R = q.R / 10, H = q.H / 10, k = q.k / 10, svg = MEP.svg('svg', { viewBox: '0 0 420 400', 'class': 'figure', role: 'img', 'aria-label': 'Cône coupé par un plan parallèle à sa base' }), points = {};
      zone.append(svg);
      points[l[0]] = [0, 0, H]; points[l[1]] = [0, 0, 0]; points[l[2]] = [R, 0, 0]; points[l[3]] = [0, 0, H * (1 - k)]; points[l[4]] = [R * k, 0, H * (1 - k)];
      MEP.dessinerSolide(svg, MEP.solide('cone', { rayon: R, hauteur: H }), { points: points, section: { plan: { hauteur: H * (1 - k) } }, segments: [l[0] + l[1], l[1] + l[2], l[3] + l[4]], droits: [l[0] + l[1] + l[2], l[0] + l[3] + l[4]] });
    },
    aide: function (zone) {
      const V = MEP.volumes4G5;
      zone.append(V.p('Un tronc de cône, c’est un grand cône dont on a enlevé la pointe, qui est un petit cône.'), V.p('Volume du tronc = volume du grand cône − volume du petit cône.'), V.p('Volume d’un cône = π × rayon² × hauteur ÷ 3. La hauteur du petit cône part du même sommet que celle du grand cône.'),
        V.p('Exemple : grand cône de rayon 4 cm et de hauteur 6 cm ; petit cône de rayon 2 cm et de hauteur 3 cm.'), MEP.formule('(π×4²×6)/3−(π×2²×3)/3 = 32π−4π = 28π'), V.p('Le volume du tronc est 28π cm³. Les trois réponses gardent le nombre π.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
