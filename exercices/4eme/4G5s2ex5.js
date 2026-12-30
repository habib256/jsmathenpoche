/*
 * 4G5s2ex5.js — « Ajuster le patron (cône) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const REGLES = {
    rayon: { min: 1, max: 6, pas: .1, depart: 3.5, etiquette: 'Rayon du disque', unite: 'cm' },
    generatrice: { min: 4, max: 26, pas: .1, depart: 10, etiquette: 'Génératrice', unite: 'cm' },
    angle: { min: 40, max: 245, pas: 1, depart: 72, etiquette: 'Angle', unite: '°' }
  };
  const PAR_RANG = [['angle'], ['generatrice', 'angle'], ['rayon', 'angle'], ['rayon', 'generatrice', 'angle'], ['rayon', 'generatrice', 'angle']];
  const cm = function (n) { return MEP.decimal(n, 1).texte(); };
  const machine = function (n) { return cm(n).replace(',', '.'); };

  const exo = {
    id: '4G5s2ex5',
    titre: 'Ajuster le patron (cône)',
    questions: 5,
    essais: 2,
    modules: ['figures', 'nombres', 'nombres-reels', 'solides', 'patrons', 'solides-saisies'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π'] },
    remarques: { vide: 'Il faut modifier le patron !' },
    messages: {
      faux: function (q, r) {
        const f = r ? exo.fautes(q, r) : [], noms = { rayon: 'le rayon du disque de base', generatrice: 'la génératrice', angle: 'l’angle' };
        return !f.length ? 'Faux !' : 'Faux ! À revoir sur ton patron : ' + f.map(function (n) { return noms[n]; }).join(', ') + '.';
      }
    },
    // Rayon et génératrice en dixièmes de centimètre ; angle arrondi au degré.
    tirer: function (numero, alea) {
      const q = { rang: numero };
      do { q.r = alea.entier(30, 50); q.g = Math.round(alea.entier(15, 40) * q.r / 10); } while (!MEP.loinDuMilieu('360×' + q.r + '/' + q.g, 0) || q.r === 35 || q.g === 100);
      return q;
    },
    reglables: function (q) { return PAR_RANG[q.rang - 1]; },
    angle: function (q) { return MEP.saisi(MEP.arrondiReel('360×' + q.r + '/' + q.g, 0)); },
    solution: function (q) { const v = { rayon: machine(q.r), generatrice: machine(q.g), angle: exo.angle(q) }, r = {}; exo.reglables(q).forEach(function (n) { r[n] = v[n]; }); return r; },
    comparer: function (q, r) { return MEP.comparerReglages(r, exo.solution(q)); },
    verifier: function (q, r) { return !r ? 'vide' : exo.comparer(q, r).code; },
    fautes: function (q, r) { return exo.comparer(q, r).fautes; },
    exemples: function (q) {
      const s = exo.solution(q), f = function (x) { return [Object.assign({}, s, x), 'faux']; }, l = [f({ angle: String(Number(s.angle) + 2) }), f({ angle: String(Number(s.angle) - 10) })];
      if (s.rayon) l.push(f({ rayon: '5.6' }));
      if (s.generatrice) l.push(f({ generatrice: '24.5' }));
      return l;
    },
    explication: function (q) {
      return 'Rayon du disque : ' + cm(q.r) + ' cm. Rayon de la portion de disque : la génératrice, ' + cm(q.g) + ' cm. L’arc a la même longueur que le cercle de base, 2 × ' + cm(q.r) + ' × π, et le grand cercle entier mesure 2 × ' + cm(q.g) + ' × π. L’angle mesure 360 × ' + cm(q.r) + ' ÷ ' + cm(q.g) + ' ≈ ' + exo.angle(q) + '°.';
    },
    consigne: function (q, champ) {
      const h = MEP.html, l = exo.reglables(q), fixes = [['rayon', 'Rayon du disque : ' + cm(q.r) + ' cm.'], ['generatrice', 'Génératrice : ' + cm(q.g) + ' cm.']].filter(function (x) { return l.indexOf(x[0]) < 0; }).map(function (x) { return x[1]; });
      return [h('p', {}, (l.length > 1 ? 'Modifie les dimensions' : 'Modifie l’angle') + ' du patron pour qu’il corresponde au cône dessiné en perspective.'),
        fixes.length ? h('p', {}, 'Déjà réglé sur le patron. ' + fixes.join(' ')) : '', h('p', { 'class': 'mode' }, 'Les dimensions affichées sont des valeurs approchées ; l’angle est arrondi au degré.')];
    },
    saisie: function (q) {
      const g = {}, fixes = {}, l = exo.reglables(q);
      Object.keys(REGLES).forEach(function (n) { if (l.indexOf(n) >= 0) g[n] = REGLES[n]; else fixes[n] = cm(n === 'rayon' ? q.r : q.g); });
      return { type: 'solides:patron', solide: 'cone', reglages: g, fixes: fixes, hauteurDessin: 330, etiquette: 'Patron du cône à régler' };
    },
    figure: function (q, zone, champ) {
      const h = MEP.html, r = q.r / 10, g = q.g / 10, svg = MEP.svg('svg', { viewBox: '0 0 720 160', role: 'img', 'aria-label': 'Cône couché : rayon ' + cm(q.r) + ' cm, génératrice ' + cm(q.g) + ' cm' }, zone);
      MEP.dessinerSolide(svg, MEP.solide('cone', { rayon: r, hauteur: Math.sqrt(g * g - r * r), axe: 'x' }), { vue: [30, 12], cadre: [150, 22, 420, 118], marge: 0, noms: false, points: { _O: 'base', _S: 'sommet', _A: ['cercle', 'base', 0], _C: [-.75 * r, 0, 0], _D: [-.75 * r, 0, r] }, segments: [['_C', '_O', 'fin'], ['_D', '_A', 'fin'], ['_O', '_A', 'fin'], ['_O', '_S', 'fin'], ['_S', '_A', 'fin']], droits: [['_S', '_O', '_A']], cotes: [['_C', '_D', cm(q.r) + ' cm', 'fin', 'gauche'], ['_S', '_A', cm(q.g) + ' cm']] });
      const patron = champ('patron'), mesures = h('p', { 'class': 'mode', role: 'status' });
      zone.append(patron, mesures);
      // Longueurs calculées sur le patron du moment, comme dans l'original.
      const lire = function (n) { const l = exo.reglables(q), e = l.indexOf(n) >= 0 ? patron.querySelector('[data-champ="' + n + '"]') : null; return e ? (e.getAttribute('data-valeur') || String(REGLES[n].depart)).replace('.', ',') : cm(n === 'rayon' ? q.r : q.g); };
      const ecrire = function () { mesures.textContent = MEP.typographie('Sur ton patron, périmètre du disque de base ≈ ' + MEP.arrondiReel('2×' + lire('rayon') + '×π', 1).texte() + ' cm ; longueur de l’arc ≈ ' + MEP.arrondiReel('2×' + lire('generatrice') + '×π×' + lire('angle') + '/360', 1).texte() + ' cm.'); };
      new MutationObserver(ecrire).observe(patron, { attributes: true, subtree: true, attributeFilter: ['data-valeur'] });
      ecrire();
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 400 280', 'class': 'schema', role: 'img', 'aria-label': 'Patron d’un cône : rayon 2 cm, génératrice 8 cm, angle 90°' }, zone);
      MEP.dessinerPatron(svg, MEP.solide('cone', { rayon: 2, hauteur: 7.746 }), { generatrice: 8, angle: 90, rayon: 2, noms: false, marqueAngle: '90°', cotes: [['generatrice', '8 cm'], ['rayon', '2 cm']], accent: ['arc', 'perimetre'] });
      zone.append(h('ul', {}, ['Règle d’abord les longueurs : le rayon du disque de base, puis la génératrice, qui est le rayon de la portion de disque.', 'Règle ensuite l’angle : la longueur de l’arc doit être égale au périmètre du disque de base (les deux lignes en trait épais).', 'L’angle est proportionnel à la longueur de l’arc : 360° correspond au grand cercle entier.', 'Exemple : pour un rayon de 2 cm et une génératrice de 8 cm, l’angle mesure 360 × 2 ÷ 8 = 90°.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
