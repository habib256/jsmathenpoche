/*
 * 4G5s1ex4.js — « Vocabulaire (cylindre, cône) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Trois orientations de chaque solide : axe, retourné ou non, vue.
  const CONES = [{ vue: [0, 24] }, { vue: [0, -24], renverse: true }, { vue: [38, 20], axe: 'x' }, { vue: [-38, 24], axe: 'x' }, { vue: [52, 24], axe: 'y' }];
  const CYLINDRES = [{ vue: [0, 24] }, { vue: [0, -20] }, { vue: [38, 20], axe: 'x' }, { vue: [-38, 24], axe: 'x' }, { vue: [52, 24], axe: 'y' }];
  const dims = function (o, d) { return Object.assign(d, o.axe ? { axe: o.axe } : {}, o.renverse ? { renverse: true } : {}); };
  const seg = function (sorte, liste) { return liste.map(function (n) { return { id: n, sorte: sorte, segment: n.split('') }; }); };
  const fins = function (l) { return l.map(function (n) { return n.split('').concat('fin'); }); };
  // Angles des deux points du cercle de base où commence le contour apparent.
  const contour = function (d, sommet) {
    const P = MEP.elements4G5.projeter(d), O = P('base'), S = P(sommet), u = [S[0] - O[0], S[1] - O[1]];
    let max = [-Infinity, 0], min = [Infinity, 0];
    for (let a = 0; a < 360; a += 1) {
      const p = P(['cercle', 'base', a]), v = [p[0] - O[0], p[1] - O[1]], x = u[0] * v[1] - u[1] * v[0]; // écart à l'axe
      const k = sommet === 'haut' ? x : Math.atan2(u[0] * (S[1] - p[1]) - u[1] * (S[0] - p[0]), u[0] * (S[0] - p[0]) + u[1] * (S[1] - p[1])); // cône : angle vu du sommet
      if (k > max[0]) max = [k, a];
      if (k < min[0]) min = [k, a];
    }
    return [min[1], max[1]];
  };
  const cone = function (o, angle) {
    const d = { solide: ['cone', dims(o, { rayon: 2.6, hauteur: 5.4 })], vue: o.vue }, c = contour(d, 'sommet');
    d.points = { S: 'sommet', O: 'base', A: ['cercle', 'base', c[0]], B: ['cercle', 'base', c[1]], M: ['cercle', 'base', angle], D: ['cercle', 'base', angle + 70], E: ['cercle', 'base', angle + 250] };
    d.segments = fins(['SO', 'OM', 'SM', 'DE']);
    d.droits = [['S', 'O', 'M']];
    d.elements = [{ id: 'disque', sorte: 'base', disque: 'base', centre: 'O' }, { id: 'tour', sorte: 'laterale', autour: ['base', 'sommet'] }, { id: 'cercle', sorte: 'cercle', cercle: 'base', centre: 'O' }]
      .concat(seg('hauteur', ['SO']), seg('rayon', ['OM']), seg('diametre', ['DE']), seg('generatrice', ['SM', 'SA', 'SB']));
    return d;
  };
  const cylindre = function (o, angle) {
    const d = { solide: ['cylindre', dims(o, { rayon: 2.3, hauteur: 5 })], vue: o.vue }, c = contour(d, 'haut'), P = function (a) { return ['cercle', 'base', a]; }, H = function (a) { return ['cercle', 'haut', a]; };
    d.points = { O: 'base', P: 'haut', A: P(c[0]), B: P(c[0] + 180), C: H(c[0] + 180), D: H(c[0]), M: P(angle), N: H(angle) };
    d.segments = fins(['OP', 'OM', 'PN', 'MN', 'AB']);
    d.droits = [['P', 'O', 'M'], ['O', 'P', 'N']];
    d.elements = [{ id: 'disque1', sorte: 'base', disque: 'base', centre: 'O' }, { id: 'disque2', sorte: 'base', disque: 'haut', centre: 'P' }, { id: 'tour', sorte: 'laterale', autour: ['base', 'haut'] },
      { id: 'cercle1', sorte: 'cercle', cercle: 'base', centre: 'O' }, { id: 'cercle2', sorte: 'cercle', cercle: 'haut', centre: 'P' }].concat(seg('hauteur', ['OP', 'MN', 'AD', 'BC']), seg('rayon', ['OM', 'PN']), seg('diametre', ['AB']));
    return d;
  };
  const ANGLES = { cone: [220, 220, 240, 320, 230], cylindre: [240, 250, 320, 330, 240] };

  const exo = {
    id: '4G5s1ex4',
    titre: 'Vocabulaire (cylindre, cône)',
    questions: 5,
    essais: 2,
    modules: ['figures', 'solides', 'zones', 'exercices/communs/4G5s1elements'],
    remarques: { vide: function (q) { return 'Il faut sélectionner ' + (q ? exo.demande(q) : 'un élément') + ' !'; } },
    messages: {
      base: function (q) { return 'Tu avais sélectionné ' + (q.genre === 'cone' ? 'la base.' : 'une base.'); }, hauteur: function (q) { return 'Tu avais sélectionné ' + (q.genre === 'cone' ? 'la hauteur.' : 'une hauteur.'); },
      rayon: function (q) { return 'Tu avais sélectionné un rayon ' + (q.genre === 'cone' ? 'du' : 'd’un') + ' disque de base.'; }, diametre: function (q) { return 'Tu avais sélectionné un diamètre ' + (q.genre === 'cone' ? 'du' : 'd’un') + ' disque de base.'; },
      cercle: function (q) { return 'Tu avais sélectionné ' + (q.genre === 'cone' ? 'le' : 'un') + ' cercle de base : la base est le disque entier.'; }, laterale: 'Tu avais sélectionné la surface latérale.', generatrice: 'Tu avais sélectionné une génératrice.'
    },
    preparer: function (alea) { return alea.melange(alea.parmi(3, [0, 1, 2, 3, 4]).map(function (n) { return ['cone', n]; }).concat(alea.parmi(2, [0, 1, 2, 3, 4]).map(function (n) { return ['cylindre', n]; }))); },
    tirer: function (numero, alea, partie) { const s = partie.serie[numero - 1]; return { genre: s[0], type: s[1], demande: alea.un(['hauteur', 'base']) }; },
    description: function (q) { return (q.genre === 'cone' ? cone : cylindre)((q.genre === 'cone' ? CONES : CYLINDRES)[q.type], ANGLES[q.genre][q.type]); },
    duSolide: function (q) { return q.genre === 'cone' ? ' de ce cône.' : ' de ce cylindre.'; },
    demande: function (q) { return (q.genre === 'cone' ? 'la ' : 'une ') + q.demande; },
    verifier: function (q, r) { return MEP.elements4G5.verifier(exo.description(q), q.demande, r); },
    solution: function (q) { return MEP.elements4G5.solution(exo.description(q), q.demande); },
    autresJustes: function (q) { return MEP.elements4G5.autresJustes(exo.description(q), q.demande); },
    exemples: function (q) { return MEP.elements4G5.exemples(exo.description(q), q.demande); },
    explication: function (q) { 
      if (q.genre === 'cone') return q.demande === 'base' ? 'La base de ce cône est le disque de centre O.' : 'La hauteur de ce cône est [SO] : elle joint le sommet au centre de la base et est perpendiculaire à la base.';
      return q.demande === 'base' ? 'Les deux bases de ce cylindre sont les disques de centres O et P.' : 'Une hauteur est un segment perpendiculaire aux deux bases, qui va de l’une à l’autre : [OP], [MN], [AD] et [BC] conviennent.';
     },
    consigne: function (q) { return ['Touche ', MEP.html('strong', {}, exo.demande(q)), exo.duSolide(q)]; },
    large: true,
    saisie: function (q) { return MEP.elements4G5.saisie(exo.description(q)); },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    aide: function (zone) {
      const h = MEP.html, dessin = function (titre, d) { MEP.elements4G5.dessiner(MEP.svg('svg', { viewBox: '0 0 720 420', 'class': 'schema', role: 'img', 'aria-label': titre }, zone), d); }, liste = function (l) { zone.append(h('ul', {}, l.map(function (t) { return h('li', {}, t); }))); };
      const d = cylindre(CYLINDRES[0], 240);
      dessin('Cylindre de révolution', d);
      liste(['Un cylindre de révolution a deux bases : ce sont des disques superposables et parallèles. Une hauteur est un segment perpendiculaire aux deux bases, qui va de l’une à l’autre.', 'Un cône de révolution a une seule base, un disque, et un sommet. Sa hauteur joint le sommet au centre de la base.', 'Un segment qui joint le sommet du cône à un point du cercle de base est une génératrice.', 'Le cercle de base est seulement le bord du disque de base.', 'Le solide peut être couché ou retourné.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
