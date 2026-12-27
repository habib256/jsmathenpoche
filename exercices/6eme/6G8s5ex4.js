/*
 * 6G8s5ex4.js — « Dominos : formules d’aires et de périmètres »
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
    id: '6G8s5ex4',
    titre: 'Dominos : formules d’aires et de périmètres',
    questions: 5,
    essais: 2,
    modules: ['figures', 'dominos'],
    remarques: { vide: 'Il faut placer tous les dominos sur les empreintes !', incomplet: 'Il faut placer tous les dominos sur les empreintes !' },
    messages: { faux: function (q, r) { const n = MEP.fautesDominos(q.jeu, r).length; return n > 1 ? 'Il y a ' + n + ' dominos mal placés !' : 'Il y a un domino mal placé !'; } },
    // Figure -> formule. Contour seul : périmètre ; figure coloriée : aire.
    FORMULES: { equilateral: '3 × c', carreVide: '4 × c', carre: 'c × c', rectangleVide: '2 × (L + l)', rectangle: 'L × l', rectangleTriangle: ['L × l', '2'], triangle: ['B × h', '2'], trapeze: ['(B + b) × h', '2'], cercle: 'π × d', disque: 'π × R²' },
    tirer: function (numero, alea) {
      const nombre = [3, 4, 6, 8, 10][numero - 1], cles = alea.melange(Object.keys(exo.FORMULES)), deux = function (c) { return alea.melange([{ figure: c }, { formule: exo.FORMULES[c] }]); };
      // Avec 10 dominos, il reste une seule paire : l'autre bord porte une figure sans formule dans le jeu.
      const bords = cles.slice(nombre - 1).concat('parallelogramme').slice(0, 2);
      return { jeu: MEP.jeuDominos(alea, { forme: 'domino', nombre: nombre, debut: alea.entier(0, 20 - nombre),
        contacts: cles.slice(0, nombre - 1).map(function (c) { const f = deux(c); return { cle: c, a: f[0], b: f[1] }; }),
        seules: bords.map(function (c) { return c === 'parallelogramme' ? { figure: c } : deux(c)[0]; }) }) };
    },
    verifier: function (q, r) {
      const noms = Object.keys(q.jeu.solution), vides = noms.filter(function (n) { return !r[n]; }).length;
      return vides ? vides === noms.length ? 'vide' : 'incomplet' : MEP.fautesDominos(q.jeu, r).length ? 'faux' : 'juste';
    },
    fautes: function (q, r) { return MEP.fautesDominos(q.jeu, r); },
    solution: function (q) { return q.jeu.solution; },
    explication: function () { return 'Le contour seul va avec un périmètre, la figure coloriée avec une aire. Chaque figure touche sa formule.'; },
    // Le trapèze (figure ou formule) ou le parallélogramme est dans le jeu : leur aire ne s'apprend pas en 6e.
    approfondi: function (q) { return /trapeze|parallelogramme|\(B \+ b\)/.test(JSON.stringify(q.jeu)); },
    consigne: function (q) {
      const p = function (t, c) { return MEP.html('p', c ? { 'class': c } : {}, t); };
      return [p('Place les dominos : chaque figure doit toucher sa formule. Le premier est déjà placé.'), p('Contour seul : on cherche le périmètre. Figure coloriée : on cherche l’aire.')]
        .concat(exo.approfondi(q) ? p('Approfondissement : ce jeu contient une figure dont l’aire ne s’apprend pas en 6e.', 'mode') : []);
    },
    // Dessins dans un carré de 52 sur 52 : [contour, coloriée, traits, lettres [x, y, texte]]
    DESSINS: {
      equilateral: ['M0 -20L16 7L-16 7Z', 0, 'M-11 -8l6 3M11 -8l-6 3M0 4v6', [[0, 17, 'c']]],
      carreVide: ['M-13 -19H13V7H-13Z', 0, 'M0 -22v6M0 4v6M-16 -6h6M10 -6h6', [[0, 17, 'c']]],
      carre: ['M-13 -19H13V7H-13Z', 1, 'M0 -22v6M0 4v6M-16 -6h6M10 -6h6', [[0, 17, 'c']]],
      rectangleVide: ['M-22 -14H13V7H-22Z', 0, '', [[-4, 17, 'L'], [19, -3, 'l']]],
      rectangle: ['M-22 -14H13V7H-22Z', 1, '', [[-4, 17, 'L'], [19, -3, 'l']]],
      rectangleTriangle: ['M-14 -17V7H20Z', 1, 'M-14 1h6v6', [[3, 17, 'L'], [-20, -4, 'l']]],
      triangle: ['M-22 7L-4 -18L22 7Z', 1, 'M-4 -18V7M-4 2h5v5', [[0, 17, 'B'], [4, -4, 'h']]],
      trapeze: ['M-22 7L-12 -11H9L22 7Z', 1, 'M-7 -11V7M-7 2h5v5', [[0, 17, 'B'], [-1, -18, 'b'], [2, -2, 'h']]],
      cercle: ['M-19 0a19 19 0 1 0 38 0a19 19 0 1 0 -38 0Z', 0, 'M-19 0H19', [[0, -8, 'd']]],
      disque: ['M-19 0a19 19 0 1 0 38 0a19 19 0 1 0 -38 0Z', 1, 'M0 0H19M-2.5 -2.5l5 5M2.5 -2.5l-5 5', [[10, -8, 'R']]],
      parallelogramme: ['M-22 -12H10L22 7H-10Z', 1, 'M-10 -12V7M-10 2h5v5', [[6, 17, 'B'], [-3, -3, 'h']]]
    },
    dessiner: function (place, contenu) {
      const lettre = function (x, y, t, taille) { MEP.svg('text', { x: x, y: y, dy: '.35em', 'text-anchor': 'middle', style: 'font-size:' + taille + 'px;font-weight:bold;fill:#1c2733' }, place, t); };
      if (contenu.formule) {
        const f = [].concat(contenu.formule);
        if (f.length === 1) { const m = /^2 × (.+)$/.exec(f[0]); if (m) { lettre(0, -9, '2 ×', 14); lettre(0, 10, m[1], 14); } else lettre(0, 0, f[0], 15); return; }
        lettre(0, -9, f[0], f[0].length > 6 ? 9.5 : 14);
        MEP.svg('path', { d: 'M-21 1H21', style: 'fill:none;stroke:#1c2733;stroke-width:1.5' }, place);
        lettre(0, 13, f[1], 14);
        return;
      }
      const d = exo.DESSINS[contenu.figure];
      MEP.svg('path', { d: d[0], style: 'fill:' + (d[1] ? '#f5c469' : 'none') + ';stroke:#1c2733;stroke-width:' + (d[1] ? 1.2 : 2.4) + ';stroke-linejoin:round' }, place);
      if (d[2]) MEP.svg('path', { d: d[2], style: 'fill:none;stroke:#1c2733;stroke-width:1.2' }, place);
      d[3].forEach(function (l) { lettre(l[0], l[1], l[2], 13); });
    },
    saisie: function (q) { return { type: 'dominos', jeu: q.jeu, dessiner: exo.dessiner }; },
    figure: function (q, zone, champ) { zone.append(champ('plateau')); },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Le périmètre est la longueur du contour. L’aire est la mesure de la surface.'), h('ul', {}, [
        l('Périmètre : on ajoute les longueurs de tous les côtés. Combien y a-t-il de côtés de même longueur ?'),
        l('Aire : on multiplie deux longueurs. Pour les figures qui sont la moitié d’un rectangle, on divise ensuite par 2.'),
        l('Avec un cercle ou un disque, on utilise le nombre π. Le diamètre d est le double du rayon R. Pour l’aire, le rayon est multiplié par lui-même : R² = R × R.'),
        l('Lis les lettres : c pour un côté, L et l pour la longueur et la largeur, B et b pour les bases, h pour la hauteur.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
