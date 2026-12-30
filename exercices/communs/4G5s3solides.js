/*
 * 4G5s3solides.js — aires de prismes, cylindres et cônes ; dessins de cônes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const NB = String.fromCharCode(160);
  const D = function (n, d) { return MEP.decimal(n, d === undefined ? 1 : d); }; // longueurs en dixièmes
  const h = function () { return MEP.html.apply(null, arguments); };
  const p = function (c) { return h('p', {}, c); };
  const DEUX = function () { return D(2, 0); };

  const K = MEP.aires4G5 = {
    p: p, NB: NB,
    cm: function (n, unite) { return D(n).texte() + NB + (unite || 'cm'); },
    champ: function (champ, nom, avant, unite) { return p([avant ? avant + ' ' : '', h('span', { style: 'white-space:nowrap' }, [champ(nom), NB + (unite || 'cm²')])]); },
    CHIFFRES: '1234567890, '.split(''),
    // Un champ où l'on peut écrire π, avec un curseur.
    saisiePi: function (champs, max, espace) { return { type: 'champs', touches: function () { return MEP.touchesReel(espace ? ',π ' : ',π'); }, max: max || 12, curseur: true, montrer: function (t, q, j) { return MEP.montrerFormule(t, q, j); }, champs: champs }; },
    pi: function (n) { return MEP.saisi(n) + '×π'; },       // le calcul
    ecrirePi: function (n) { return MEP.saisi(n) + 'π'; },  // la réponse
    // Les morceaux d'une aire : { nom, dit (calcul écrit), n (coefficient de π), fois }.
    morceaux: function (q) {
      const r = D(q.r), carre = { nom: 'Aire d’un disque de base', dit: 'π × ' + r.texte() + '²', n: r.fois(r), fois: 1 }, cone = q.g && { nom: 'Aire latérale du cône', dit: 'π × ' + r.texte() + ' × ' + D(q.g).texte(), n: r.fois(D(q.g)), fois: 1 };
      const cylindre = q.h && { nom: 'Aire latérale du cylindre', dit: '2 × π × ' + r.texte() + ' × ' + D(q.h).texte(), n: DEUX().fois(r).fois(D(q.h)), fois: 1 };
      if (q.solide === 'cone') return q.type === 'laterale' ? [cone] : [cone, Object.assign(carre, { nom: 'Aire du disque de base' })];
      if (q.solide === 'cylindre') return [cylindre, Object.assign(carre, { fois: 2 })];
      return [cone, cylindre, Object.assign(carre, { nom: 'Aire du disque du bas' })];
    },
    coefficient: function (q) { return K.morceaux(q).reduce(function (t, m) { return t.plus(m.n.fois(D(m.fois, 0))); }, D(0, 0)); },
    // Somme des morceaux déjà arrondis : acceptée, comme dans l'original.
    sommes: function (q, rang) {
      const l = K.morceaux(q), a = function (n) { return MEP.nb(MEP.arrondiReel(K.pi(n), rang)); }, t = function (f) { return l.reduce(function (s, m) { return s.plus(f(m)); }, D(0, 0)); };
      return [t(function (m) { return a(m.n).fois(D(m.fois, 0)); }), t(function (m) { return a(m.n.fois(D(m.fois, 0))); })];
    },
    correctionRonde: function (q, rang) {
      const l = K.morceaux(q), n = K.coefficient(q), lignes = l.map(function (m) { return p(m.nom + ' : ' + m.dit + ' = ' + m.n.texte() + 'π.'); });
      const fin = rang === undefined ? ', en cm².' : ' ≈ ' + MEP.arrondiReel(K.pi(n), rang).texte() + ', en cm².';
      if (l.length > 1) lignes.push(p('Aire totale : ' + l.map(function (m) { return (m.fois > 1 ? m.fois + ' × ' : '') + m.n.texte() + 'π'; }).join(' + ') + ' = ' + n.texte() + 'π' + fin));
      else lignes[0] = p(l[0].nom + ' : ' + l[0].dit + ' = ' + n.texte() + 'π' + fin);
      return lignes;
    },
    /* Dessins. Les longueurs de la figure sont celles de l'énoncé. */
    svg: function (zone, etiquette, l, hh) { const s = MEP.svg('svg', { viewBox: '0 0 ' + (l || 480) + ' ' + (hh || 400), role: 'img', 'aria-label': etiquette }); zone.append(s); return s; },
    hauteurCone: function (r, g) { return Math.sqrt(g * g - r * r); }, // pour le dessin seulement
    // d : { r, h, unite } en dixièmes ; o : { noms: { S, O, A }, cotes: [['S', 'O', texte]], droits, angles, points, segments… }
    cone: function (zone, d, o) {
      const n = o.noms || { S: '_S', O: '_O', A: '_A' }, points = {}, svg = K.svg(zone, o.etiquette || 'Cône de révolution en perspective');
      points[n.S] = 'sommet'; points[n.O] = 'base'; points[n.A] = ['cercle', 'base', 0];
      Object.keys(o.points || {}).forEach(function (x) { points[x] = o.points[x]; });
      const sansNom = n.O[0] === '_', dessin = Object.assign({ vue: [0, sansNom ? 22 : 18], cadre: [90, 34, 300, 332] }, o, { points: points });
      delete dessin.noms; delete dessin.etiquette;
      dessin.segments = [[n.S, n.O], [n.O, n.A]].concat(o.segments || []);
      const solide = MEP.solide('cone', { rayon: d.r / 10, hauteur: d.h / 10 });
      // Chaque mesure a sa place : hauteur à gauche de l'axe, rayon dessous, génératrice à l'extérieur.
      const cotes = dessin.cotes || [], est = function (c, a, b) { return c[0] + c[1] === a + b || c[0] + c[1] === b + a; };
      delete dessin.cotes;
      if (cotes.some(function (c) { return est(c, n.S, n.A); })) dessin.segments.push([n.S, n.A]);
      const rendu = MEP.dessinerSolide(svg, solide, dessin), s = rendu.ecran('sommet'), c0 = rendu.ecran('base'), a = rendu.ecran(['cercle', 'base', 0]);
      // Cône large : la hauteur s'écrit entre le centre et l'arc caché du disque ; cône étroit : le rayon s'écrit près du centre, loin du bord.
      const large = a[0] - c0[0], arc = large * Math.sin(dessin.vue[1] * Math.PI / 180), yh = s[1] + .72 * (c0[1] - s[1]);
      cotes.forEach(function (c) {
        const lieu = est(c, n.S, n.O) ? [c0[0] - 9, arc > 32 && Math.abs(c0[1] - arc - yh) < 20 ? c0[1] - 16 : yh, 'end'] : est(c, n.O, n.A) ? sansNom && large < 125 ? [c0[0] + 5, a[1] + 14, 'start'] : [(c0[0] + a[0]) / 2, a[1] + 17, 'middle'] : [(s[0] + a[0]) / 2 + 16, (s[1] + a[1]) / 2 - 8, 'start'];
        MEP.svg('text', { 'class': 'legende sol-cote', x: lieu[0].toFixed(1), y: lieu[1].toFixed(1), dy: '.35em', style: 'text-anchor:' + lieu[2] }, svg, c[2]);
      });
      return { svg: svg, rendu: rendu };
    },
    aideCone: function (zone, type) {
      K.cone(zone, { r: 30, h: 72 }, { cotes: [['_O', '_A', '3 cm'], ['_S', '_A', '7,8 cm']], etiquette: 'Cône de rayon 3 cm et de génératrice 7,8 cm' });
      const l = ['Exemple : un cône a pour rayon de base 3 cm et pour génératrice 7,8 cm.', 'Aire latérale = R × a × π, avec R le rayon du disque de base et a la longueur d’une génératrice : 3 × 7,8 × π = 23,4π ≈ 73,5, en cm².'];
      if (type !== 'laterale') l.push('Aire totale = aire latérale + aire du disque de base = 23,4π + 3² × π = 32,4π ≈ 101,8, en cm².');
      l.push('Garde la valeur exacte pendant les calculs et n’arrondis qu’à la fin.');
      l.forEach(function (t) { zone.append(p(t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
