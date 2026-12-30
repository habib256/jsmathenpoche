/*
 * 4G5s4ex11.js — « Volumes et solides »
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
    id: '4G5s4ex11',
    titre: 'Volumes et solides',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', pi: 'Faux ! La valeur exacte doit être exprimée en fonction de π !', tiers: 'As-tu bien divisé par 3 ?' },
    // Deux pyramides, un prisme, un cylindre et un cône, dans le désordre.
    preparer: function (alea) { return { solides: alea.melange([['pyramide', alea.un([1, 2, 4])], ['pyramide', alea.un([5, 6, 8])], ['prisme', alea.entier(1, 7)], ['cylindre', 0], ['cone', 0]]) }; },
    tirer: function (numero, alea, partie) {
      const V = MEP.volumes4G5, s = partie.serie.solides[numero - 1], q = { genre: s[0], cas: s[1], unite: alea.un(['cm', 'dm']), mode: 'exact', simple: true, pi: s[0] === 'cylindre' || s[0] === 'cone' };
      const e = function () { return alea.entier(2, 10); };
      if (q.genre === 'pyramide') {
        do { q.AB = alea.entier(60, 110); q.AD = q.cas === 1 || q.cas === 4 ? q.AB : alea.entier(60, 110); q.AE = alea.entier(60, 110); } while (q.AB * q.AD * q.AE % 3);
        q.coef = V.coefPyramide(q);
      } else if (q.pi) {
        do { q.r = alea.entier(6, 15); q.h = alea.entier(8, 22); } while (q.genre === 'cone' && q.r * q.h % 3);
        q.coef = q.r + '²×' + q.h + (q.genre === 'cone' ? '/3' : '');
      } else if (q.cas === 1) { const c = alea.entier(1, 5); q.a = 3 * c; q.b = 4 * c; q.c = 5 * c; q.h = 8 * c; }
      else {
        let bon;
        do {
          q.a = e(); q.b = e(); q.c = e(); q.h = q.cas === 5 ? alea.entier(10, 18) : e();
          bon = q.cas === 4 ? q.a < q.b && q.c < q.b : q.cas === 5 ? q.a < q.b : q.a > q.b && (q.cas !== 6 || q.h > q.a) && (q.cas !== 7 || (q.a > q.h && q.b < q.h));
        } while (!bon);
      }
      if (q.genre === 'prisme') q.coef = '(' + exo.airePrisme(q) + ')×' + q.h;
      q.sansTiers = q.genre === 'prisme' || q.genre === 'cylindre';
      return q;
    },
    airePrisme: function (q) { return q.cas === 3 ? q.a + '×' + q.b : q.cas === 4 ? '(' + q.a + '+' + q.b + ')×' + q.c + '/2' : q.cas === 5 ? '(' + q.a + '+' + q.b + ')×' + q.a + '/2' : q.a + '×' + q.b + '/2'; },
    BASES: ['', 'un triangle rectangle', 'un triangle', 'un parallélogramme', 'un trapèze', 'un trapèze rectangle', 'un losange', 'un triangle'],
    verifier: function (q, r) { return MEP.volumes4G5.verifier(q, r); },
    solution: function (q) { return MEP.volumes4G5.solution(q); },
    exemples: function (q) { return MEP.volumes4G5.exemples(q); },
    nom: function (q) { return q.genre === 'pyramide' ? 'la pyramide ' + MEP.volumes4G5.PYRAMIDES[q.cas].nom : { prisme: 'ce prisme', cylindre: 'ce cylindre', cone: 'ce cône' }[q.genre]; },
    consigne: function (q, champ) {
      const V = MEP.volumes4G5, u = ' ' + q.unite;
      const l = q.genre === 'pyramide' ? V.enoncePyramide(q) : q.genre === 'prisme' ? [V.p('Ce prisme droit a pour base ' + exo.BASES[q.cas] + '. Les longueurs utiles sont sur la figure.')]
        : [V.p((q.genre === 'cone' ? 'Ce cône' : 'Ce cylindre') + ' a un rayon de ' + q.r + u + '. Sa hauteur mesure ' + q.h + u + '.')];
      return l.concat([V.p(V.demande(q, exo.nom(q))), V.p(['Volume exact = ', champ('reponse'), u + '³'])]);
    },
    saisie: function () { return MEP.volumes4G5.saisieSimple; },
    explication: function (q) { return MEP.volumes4G5.blocs(exo.raisons(q)); },
    raisons: function (q) {
      const V = MEP.volumes4G5, s = V.espace(V.solution(q)), fin = 'Le volume exact est ' + MEP.reel(V.calcul(q)).texte() + ' ' + q.unite + '³.';
      if (q.genre === 'pyramide') return ['Volume d’une pyramide = aire de la base × hauteur ÷ 3.'].concat(V.explicationAire(q), [V.phraseHauteur(q), MEP.formule('V = (' + V.aire(q) + '×' + V.hauteur(q) + ')/3 = ' + s), fin]);
      if (q.genre === 'cone') return ['Volume d’un cône = aire de la base × hauteur ÷ 3.', MEP.formule('V = (π×' + q.r + '²×' + q.h + ')/3 = ' + s), fin];
      if (q.genre === 'cylindre') return ['Volume d’un cylindre = aire de la base × hauteur. Ici, on ne divise pas par 3.', MEP.formule('V = π×' + q.r + '²×' + q.h + ' = ' + s), fin];
      const a = exo.airePrisme(q), aire = MEP.saisi(MEP.reel(a).nombre()), f = q.cas === 3 ? a : '(' + a.replace('/2', '') + ')/2';
      return ['Volume d’un prisme droit = aire de la base × hauteur. Ici, on ne divise pas par 3.', ['', 'Triangle rectangle : produit des côtés de l’angle droit ÷ 2.', 'Triangle : côté × hauteur correspondante ÷ 2.', 'Parallélogramme : côté × hauteur correspondante.', 'Trapèze : (petite base + grande base) × hauteur ÷ 2.', 'Trapèze : (petite base + grande base) × hauteur ÷ 2.', 'Losange : produit des diagonales ÷ 2.', 'Triangle : côté × hauteur correspondante ÷ 2.'][q.cas],
        MEP.formule('"Aire de la base" = ' + f + ' = ' + aire), MEP.formule('V = ' + aire + '×' + q.h + ' = ' + s), fin];
    },
    // Base du prisme, vue de dessus : sommets, segments tracés à l'intérieur, angles droits, longueurs.
    plan: function (q) {
      const a = q.a, b = q.b, c = q.c;
      if (q.cas === 1) return { base: [[0, 0], [b, 0], [0, a]], droits: ['BAC'], cotes: [['A', 'B', b], ['A', 'C', a], ['B', 'C', c]] };
      if (q.cas === 2 || q.cas === 7) { const x = q.cas === 2 ? .35 * a : .6 * a; return { base: [[0, 0], [a, 0], [x, b]], points: { _H: [x, 0, 0] }, segments: [['C', '_H']], droits: [['C', '_H', 'B']], cotes: [['A', 'B', a], ['C', '_H', b]] }; }
      if (q.cas === 3) { const x = .25 * a; return { base: [[0, 0], [a, 0], [a + x, b], [x, b]], points: { _H: [x, 0, 0] }, segments: [['D', '_H']], droits: [['D', '_H', 'B']], cotes: [['A', 'B', a], ['D', '_H', b]] }; }
      if (q.cas === 4) { const x = .4 * (b - a); return { base: [[0, 0], [b, 0], [x + a, c], [x, c]], points: { _H: [x, 0, 0] }, segments: [['D', '_H']], droits: [['D', '_H', 'B']], cotes: [['A', 'B', b], ['D', 'C', a], ['D', '_H', c]] }; }
      if (q.cas === 5) return { base: [[0, 0], [b, 0], [a, a], [0, a]], droits: ['BAD', 'ADC'], cotes: [['A', 'B', b], ['D', 'C', a], ['A', 'D', a]] };
      return { base: [[0, b / 2], [a / 2, 0], [a, b / 2], [a / 2, b]], points: { _O: [a / 2, b / 2, 0] }, segments: ['AC', 'BD'], droits: [['C', '_O', 'D']], cotes: [['A', 'C', a], ['B', 'D', b]] };
    },
    figure: function (q, zone) {
      const V = MEP.volumes4G5, u = ' ' + q.unite;
      if (q.genre === 'pyramide') { const t = V.dessinerInscrite(zone, q); return { corriger: function () { V.corrigerInscrite(t, q); } }; }
      if (q.genre === 'cone') { V.dessinerCone(zone, q.r, q.h, [['S', 'O', q.h + u], ['O', 'A', q.r + u]]); return; }
      const svg = MEP.svg('svg', { viewBox: '0 0 440 400', 'class': 'figure', role: 'img', 'aria-label': q.genre === 'prisme' ? 'Prisme droit en perspective' : 'Cylindre en perspective' });
      zone.append(svg);
      if (q.genre === 'cylindre') { MEP.dessinerSolide(svg, MEP.solide('cylindre', { rayon: q.r, hauteur: q.h }), { points: { O: 'base', P: 'haut', A: ['cercle', 'base', 0] }, segments: ['OP', 'OA'], droits: ['POA'], cotes: [['O', 'P', q.h + u], ['O', 'A', q.r + u]] }); return; }
      // Prisme posé, base vue nettement : les longueurs de la base se lisent sur la face du dessus.
      const p = exo.plan(q), n = p.base.length, haut = 'ABCDEFGH'.substr(n, n), monter = function (x) { return x[0] === '_' ? x : haut['ABCD'.indexOf(x)]; }, pts = {};
      Object.keys(p.points || {}).forEach(function (k) { pts[k] = [p.points[k][0], p.points[k][1], q.h]; });
      MEP.dessinerSolide(svg, MEP.solide('prisme', { base: p.base, hauteur: q.h, noms: 'ABCDEFGH'.substr(0, 2 * n) }), {
        vue: [20, 48], noms: false, points: pts, segments: (p.segments || []).map(function (s) { return [monter(s[0]), monter(s[1])]; }), droits: p.droits.map(function (t) { return [monter(t[0]), monter(t[1]), monter(t[2])]; }),
        cotes: p.cotes.map(function (c) { return [monter(c[0]), monter(c[1]), c[2] + u]; }).concat([['B', haut[1], q.h + u]])
      });
    },
    aide: function (zone) {
      const V = MEP.volumes4G5;
      zone.append(V.p('Prisme droit et cylindre : volume = aire de la base × hauteur.'), V.p('Pyramide et cône : volume = aire de la base × hauteur ÷ 3.'), V.p('Aire d’un disque : π × rayon × rayon. Aire d’un triangle : côté × hauteur correspondante ÷ 2. Aire d’un trapèze : (petite base + grande base) × hauteur ÷ 2. Aire d’un losange : produit des diagonales ÷ 2.'),
        V.p('Exemple : un cylindre de rayon 2 cm et de hauteur 5 cm a pour volume exact π × 2² × 5 = 20π cm³. La valeur exacte garde le nombre π.'), V.p('Exemple : une pyramide dont la base a une aire de 9 cm² et dont la hauteur mesure 5 cm a pour volume 9 × 5 ÷ 3 = 15 cm³.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
