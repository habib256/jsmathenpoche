/*
 * 5G6s2ex4.js — « Patron de cylindre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Longueurs en dixièmes de centimètre dans les tirages.
  const t = function (n) { return MEP.nb(String(n)).fois(MEP.nb('0,1')).texte(); };
  const m = function (n) { return t(n).replace(',', '.'); };
  const proche = function (r, n) { return MEP.comparerReglages({ x: r }, { x: m(n) }, { tolerance: { x: '0.1' } }).code === 'juste'; };

  const exo = {
    id: '5G6s2ex4',
    titre: 'Patron de cylindre',
    questions: 5,
    essais: 2,
    modules: ['solides', 'nombres'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²'] },
    remarques: { vide: 'Il faut régler le patron !' },
    messages: {
      faux: 'Faux !', diametre: 'Attention : on règle le rayon, pas le diamètre !',
      longueur: 'La longueur du rectangle ne convient pas : il doit faire exactement le tour du disque !', demi: 'La longueur du rectangle ne fait que la moitié du tour du disque !'
    },
    tirer: function (numero, alea) { return { rayon: alea.entier(30, 40), hauteur: alea.entier(60, 100) }; },
    // 2 × π × r arrondi au dixième, en dixièmes : π est entre 3,14159 et 3,14160, ce qui suffit pour ces rayons.
    tour: function (q) { return Math.floor((2 * 314159 * q.rayon + 50000) / 100000); },
    bon: function (q) { return { rayon: m(q.rayon), longueur: m(exo.tour(q)), hauteur: m(q.hauteur) }; },
    comparer: function (q, r) { return MEP.comparerReglages(r, exo.bon(q), { tolerance: { longueur: '0.1' } }); },
    verifier: function (q, r) {
      const c = exo.comparer(q, r);
      if (c.code !== 'faux') return c.code;
      if (r.rayon === m(2 * q.rayon)) return 'diametre';
      if (c.fautes.join() !== 'longueur') return 'faux';
      return proche(r.longueur, Math.round(exo.tour(q) / 2)) ? 'demi' : 'longueur';
    },
    fautes: function (q, r) { return exo.comparer(q, r).fautes; },
    solution: function (q) { return exo.bon(q); },
    autresJustes: function (q) { return [-1, 1].map(function (d) { return Object.assign(exo.bon(q), { longueur: m(exo.tour(q) + d) }); }); },
    exemples: function (q) {
      const f = function (x) { return Object.assign(exo.bon(q), x); };
      return [[f({ rayon: m(2 * q.rayon) }), 'diametre'], [f({ longueur: m(2 * q.rayon) }), 'longueur'], [f({ longueur: m(exo.tour(q) + 2) }), 'longueur'], [f({ longueur: m(Math.round(exo.tour(q) / 2)) }), 'demi'], [f({ hauteur: '5.1' }), 'faux']];
    },
    explication: function (q) {
      return 'Les deux disques ont pour rayon ' + t(q.rayon) + ' cm. La longueur du rectangle est le périmètre du disque : 2 × π × ' + t(q.rayon) + ' = ' + t(2 * q.rayon) + ' × π ≈ ' + t(exo.tour(q)) + ' cm. Sa largeur est la hauteur du cylindre, ' + t(q.hauteur) + ' cm.';
    },
    consigne: function () {
      const h = MEP.html;
      return [h('p', {}, 'Règle les dimensions du patron pour qu’il corresponde au cylindre représenté.'), h('p', {}, 'Donne la longueur du rectangle au dixième de centimètre près.'), h('p', { 'class': 'mode' }, 'Tire les poignées ou utilise les boutons. La figure n’est pas à l’échelle du patron.')];
    },
    saisie: { type: 'solides:patron', hauteurDessin: 300, unite: 'cm', reglages: {
      rayon: { min: 1, max: 8, pas: .1, depart: 2, etiquette: 'Rayon du disque' }, longueur: { min: 4, max: 30, pas: .1, depart: 10, etiquette: 'Longueur du rectangle' }, hauteur: { min: 2, max: 12, pas: .1, depart: 5, etiquette: 'Largeur du rectangle' }
    } },
    figure: function (q, zone, champ) {
      const svg = MEP.svg('svg', { viewBox: '0 0 720 200', 'class': 'schema', role: 'img', 'aria-label': 'Cylindre en perspective' });
      zone.append(svg);
      MEP.dessinerSolide(svg, MEP.solide('cylindre', { rayon: q.rayon, hauteur: q.hauteur }), { points: { O: 'haut', A: ['cercle', 'haut', 0], _B: ['cercle', 'base', 0] }, noms: false, segments: ['OA'], cotes: [['O', 'A', t(q.rayon) + ' cm'], ['A', '_B', t(q.hauteur) + ' cm']], cadre: [90, 18, 540, 166], vue: [0, 34] });
      zone.append(champ('patron'));
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 520 250', 'class': 'schema', role: 'img', 'aria-label': 'Un cylindre et son patron' }), s = MEP.solide('cylindre', { rayon: 1, hauteur: 3 });
      zone.append(svg);
      MEP.dessinerSolide(svg, s, { cadre: [20, 40, 120, 170], noms: false });
      MEP.dessinerPatron(svg, s, { cadre: [190, 20, 310, 210], accent: ['perimetre', 'longueur'] });
      zone.append(h('ul', {}, ['Le patron d’un cylindre est formé de deux disques de même rayon et d’un rectangle.', 'Un côté du rectangle est la hauteur du cylindre.', 'L’autre côté s’enroule autour du disque : il est égal au périmètre du disque, 2 × π × r.',
        'Exemple : pour un rayon de 5 cm, 2 × π × 5 ≈ 31,4 cm.'].map(function (x) { return h('li', {}, x); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
