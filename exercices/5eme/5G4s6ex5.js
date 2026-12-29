/*
 * 5G4s6ex5.js — « Aire de polygones »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const COTES = { pentagone: 5, hexagone: 6, octogone: 8 };

  const exo = {
    id: '5G4s6ex5',
    titre: 'Aire de polygones',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'instruments', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !', arrondir: function (q) { return 'Il faut une valeur arrondie ' + (q.forme === 'quadrilatere' ? 'au dixième !' : 'à l’unité !'); } },
    messages: { moitie: 'As-tu divisé par 2 l’aire de chaque triangle ou de chaque trapèze ?' },
    // montre : 2 pour le découpage et ses hauteurs, 1 pour le découpage seul, 0 pour rien. Longueurs en millimètres.
    tirer: function (numero, alea) {
      const e = alea.entier;
      if (numero < 4) { const d = e(60, 109); return { forme: 'quadrilatere', montre: 3 - numero, d: d, bas: e(20, 34), haut: e(15, 29), b: e(17, d - 17), c: e(17, d - 17) }; }
      return { forme: numero < 7 ? 'pentagone' : numero < 9 ? 'hexagone' : 'octogone', montre: { 4: 2, 5: 1, 7: 2, 9: 2 }[numero] || 0, r: e(20, 34) };
    },
    sommets: function (q) {
      if (q.forme === 'quadrilatere') return MEP.aires5.placer([[0, 0], [q.b, q.bas], [q.d, 0], [q.c, -q.haut]], 3);
      const n = COTES[q.forme], l = [];
      for (let i = 1; i <= n; i++) l.push(MEP.geo.polaire([360, 172], 3 * q.r, 360 * i / n));
      return l;
    },
    // Découpage : traits (rangs de sommets) et hauteurs [sommet, extrémités de la base].
    decoupage: function (q) {
      return { quadrilatere: { traits: [[0, 2]], hauteurs: [[1, 0, 2], [3, 0, 2]] }, pentagone: { traits: [[3, 0], [0, 2]], hauteurs: [[1, 0, 2], [4, 0, 3], [2, 0, 3]] },
        hexagone: { traits: [[2, 5]], hauteurs: [[0, 2, 5], [3, 2, 5]] }, octogone: { traits: [[0, 6], [6, 4], [4, 2], [2, 0]], hauteurs: [[7, 0, 6], [1, 0, 2], [3, 2, 4], [5, 4, 6]] } }[q.forme];
    },
    // Longueurs à mesurer, puis aire avec un écart e (en mm) sur chaque mesure, en mm².
    longueurs: function (q) {
      if (q.forme === 'quadrilatere') return [q.d, q.bas, q.haut];
      const c = exo.sommets(q), d = function (i, j) { return MEP.aires5.dist(c[i], c[j]) / 3; }, x = function (i, j) { return Math.abs(c[i][0] - c[j][0]) / 3; }, y = function (i, j) { return Math.abs(c[i][1] - c[j][1]) / 3; };
      return q.forme === 'pentagone' ? [d(0, 3), x(3, 2), x(3, 4)] : q.forme === 'hexagone' ? [d(2, 5), d(0, 1), y(0, 5)] : [d(0, 2), y(1, 0)];
    },
    calcul: function (q, e, oubli) { // oubli : les produits base × hauteur ne sont pas divisés par 2
      const l = exo.longueurs(q).map(function (n) { return n + e; });
      if (oubli) return q.forme === 'octogone' ? l[0] * l[0] + 4 * l[0] * l[1] : 2 * exo.calcul(q, e);
      return { quadrilatere: function () { return l[0] * (l[1] + l[2]) / 2; }, pentagone: function () { return l[0] * l[1] / 2 + l[0] * l[2]; }, hexagone: function () { return (l[0] + l[1]) * l[2]; }, octogone: function () { return l[0] * l[0] + 2 * l[0] * l[1]; } }[q.forme]();
    },
    arrondi: function (q, e, oubli) { const v = exo.calcul(q, e, oubli); return q.forme === 'quadrilatere' ? MEP.decimal(Math.round(v / 10), 1) : MEP.nb(Math.round(v / 100)); },
    verifier: function (q, r) {
      if (!r || !r.texte) return 'vide';
      const lu = MEP.aires5.lire(r.texte);
      if (lu.code) return lu.code;
      if (lu.valeur.decimales > (q.forme === 'quadrilatere' ? 1 : 0)) return 'arrondir';
      const entre = function (oubli) { return lu.valeur.compare(exo.arrondi(q, -1, oubli)) >= 0 && lu.valeur.compare(exo.arrondi(q, 1, oubli)) <= 0; };
      return entre(false) ? 'juste' : entre(true) ? 'moitie' : 'faux';
    },
    solution: function (q) { return MEP.saisi(exo.arrondi(q, 0)); },
    textes: function (q) {
      const u = q.forme === 'quadrilatere' ? '0,1' : 1, a = exo.arrondi(q, -1), b = exo.arrondi(q, 1), t = MEP.saisi;
      return [[t(a), 'juste'], [t(b), 'juste'], [t(exo.arrondi(q, 0, true)), 'moitie'], [t(a.moins(u)), 'faux'], [t(b.plus(500)), 'faux'], [t(exo.arrondi(q, 0).plus('0,04')), 'arrondir'], ['5,', 'ecriture'], ['07', 'zeros'], ['', 'vide']];
    },
    etapes: function (q) {
      const c = exo.sommets(q), D = exo.decoupage(q), P = MEP.aires5, l = exo.longueurs(q).map(function (n) { return P.cm(Math.round(n)); }), m = MEP.aires.mesurer;
      const h = function (i, t) { const k = D.hauteurs[i], p = P.projete(c[k[0]], c[k[1]], c[k[2]]); return m(p, c[k[0]], t); }, b = D.traits[0];
      if (q.forme === 'quadrilatere') return [m(c[0], c[2], 'On découpe en deux triangles de même base. Cette base mesure ' + l[0] + '.'), h(0, 'Première hauteur : ' + l[1] + '.'), h(1, 'Seconde hauteur : ' + l[2] + '.')];
      if (q.forme === 'pentagone') return [m(c[b[0]], c[b[1]], 'On découpe en trois triangles. Leurs bases mesurent ' + l[0] + '.'), h(2, 'Hauteur du triangle du milieu : ' + l[1] + '.'), h(1, 'Hauteur des deux autres triangles, superposables : ' + l[2] + '.')];
      if (q.forme === 'hexagone') return [m(c[2], c[5], 'On découpe en deux trapèzes superposables. Leur grande base mesure ' + l[0] + '.'), m(c[1], c[0], 'Leur petite base mesure ' + l[1] + '.'), h(0, 'Leur hauteur mesure ' + l[2] + '.')];
      return [m(c[2], c[0], 'On découpe en un carré et quatre triangles superposables. Le côté du carré mesure ' + l[0] + '.'), h(1, 'La hauteur des triangles mesure ' + l[1] + '.')];
    },
    explication: function (q) {
      const l = exo.longueurs(q).map(function (n) { return MEP.aires5.mm(Math.round(n)).texte(); }), a = MEP.aires.cm2(exo.arrondi(q, 0));
      return { quadrilatere: 'Deux triangles de même base : aire = ' + l[0] + ' × ' + l[1] + ' ÷ 2 + ' + l[0] + ' × ' + l[2] + ' ÷ 2', pentagone: 'Trois triangles de même base, dont deux superposables : aire = ' + l[0] + ' × ' + l[1] + ' ÷ 2 + 2 × ' + l[0] + ' × ' + l[2] + ' ÷ 2',
        hexagone: 'Deux trapèzes superposables : aire = 2 × (' + l[0] + ' + ' + l[1] + ') × ' + l[2] + ' ÷ 2', octogone: 'Un carré et quatre triangles superposables : aire = ' + l[0] + ' × ' + l[0] + ' + 4 × ' + l[0] + ' × ' + l[1] + ' ÷ 2' }[q.forme] +
        ', soit environ ' + a + '. On mesure au millimètre près : une valeur proche est aussi une bonne réponse.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p, n = { quadrilatere: 'ce quadrilatère', pentagone: 'ce pentagone régulier', hexagone: 'cet hexagone régulier', octogone: 'cet octogone régulier' }[q.forme];
      return [p('Quelle est l’aire de ' + n + ', arrondie ' + (q.forme === 'quadrilatere' ? 'au dixième' : 'à l’unité') + ' ?'), p('Mesure les longueurs utiles au millimètre près. Tu peux tracer sur la figure : tes tracés ne sont pas corrigés.', 'mode'), p(['Aire : ', champ('reponse'), ' cm²'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Aire en centimètres carrés' },
    outils: ['calculatrice'],
    figure: function (q, zone) {
      const P = MEP.aires5, c = exo.sommets(q), D = exo.decoupage(q);
      const couper = function (g, style) { D.traits.forEach(function (t) { MEP.svg('path', { 'class': 'trait', style: style, d: 'M' + c[t[0]].join(' ') + 'L' + c[t[1]].join(' ') }, g); }); };
      const hauteurs = function (g, style) { D.hauteurs.forEach(function (t) { P.hauteur(g, c[t[0]], P.projete(c[t[0]], c[t[1]], c[t[2]]), c[t[1]], c[t[2]], style); }); };
      return P.planMesure(zone, { points: c, outils: P.TRACER, etapes: exo.etapes(q), dessiner: function (g) { if (q.montre) couper(g, 'stroke:#0b4f9e'); if (q.montre > 1) hauteurs(g, 'stroke:#0b4f9e;stroke-width:1.6;stroke-dasharray:6 4'); },
        montrer: function (g) { couper(g, 'stroke:#1d6b32;stroke-width:3'); hauteurs(g, 'stroke:#1d6b32;stroke-width:2;stroke-dasharray:6 4'); } });
    },
    aide: function (zone) {
      const A = MEP.aires;
      MEP.aires5.schema(zone, 'Polygone à cinq côtés découpé en trois triangles par deux segments', { contour: [[0, 3], [2, 6], [8, 6], [10, 2], [4, 0]], traits: [{ a: [0, 3], b: [8, 6] }, { a: [0, 3], b: [10, 2] }] });
      zone.append(A.p('Tout polygone peut être découpé en triangles. Son aire est la somme des aires de ces triangles.'), A.liste(['Aire d’un triangle = b × h ÷ 2. Exemple : b = 5 cm et h = 3 cm. 5 × 3 ÷ 2 = 7,5, donc 7,5 cm².', 'Choisis des triangles qui ont une base commune : il y a moins de longueurs à mesurer.', 'Cherche aussi des morceaux superposables, ou des figures connues : carré, rectangle, trapèze.', 'Trace les hauteurs avec l’équerre.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
