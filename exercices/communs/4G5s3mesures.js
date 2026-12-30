/*
 * 4G5s3mesures.js — longueurs, angles et volumes dans les cônes et les pyramides (série 5)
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
  const h = function () { return MEP.html.apply(null, arguments); };
  const p = function (c) { return h('p', {}, c); };
  const f = function (t) { return MEP.formule(t); };
  const RANGS = { 0: 'à l’unité', 1: 'au dixième' };

  const K = MEP.mesures4G5 = {
    p: p, f: f, NB: NB,
    v: function (n) { return MEP.saisi(MEP.decimal(n, 1)); }, // 123 dixièmes -> '12,3'
    cm: function (n, unite) { return K.v(n) + NB + (unite || 'cm'); },
    egal: function (nom, n, unite) { return nom + NB + '=' + NB + K.cm(n, unite); },
    et: function (l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]; },
    racine: function (n) { const r = Math.round(Math.sqrt(n)); return r * r === n ? r : 0; }, // entier exact, ou 0
    // Un tirage qui convient, parmi ceux que fait la fonction (rien : à refaire).
    jusqua: function (essai) { for (let i = 0; i < 20000; i++) { const r = essai(); if (r) return r; } throw new Error('Aucun tirage possible'); },
    net: function (calcul, rang) { return MEP.loinDuMilieu(calcul, rang); },
    degres: function (calcul) { return Number(MEP.arrondiReel(calcul, 0).texte()); },

    /* Le travail d'une question.
     * Rédaction : { modele, calcul, rang, dit }. Nombre seul : { calcul, rang, unite, dit, intermediaires } ; rang -1 : valeur exacte décimale. */
    pythagore: function (d) { // { triangle, droit, cherche, valeurs: { nom: dixièmes }, unite }
      const v = {}, noms = Object.keys(d.valeurs), bouts = d.triangle.split('').filter(function (x) { return x !== d.droit; }), hyp = bouts.join(''), a = d.droit + bouts[0], b = d.droit + bouts[1];
      noms.forEach(function (n) { v[n] = K.v(d.valeurs[n]); });
      const de = function (n) { return v[n] || v[n[1] + n[0]]; }, dit = function (x) { return x.slice().sort().join(''); };
      const surHyp = dit(d.cherche.split('')) === dit(hyp.split('')), autre = dit(d.cherche.split('')) === dit(a.split('')) ? b : a, carre = function (t) { return MEP.nb(t).fois(MEP.nb(t)); };
      const c2 = surHyp ? carre(de(a)).plus(carre(de(b))) : carre(de(hyp)).moins(carre(de(autre))), calcul = '√(' + MEP.saisi(c2) + ')', fin = MEP.arrondiReel(calcul, 1), exact = MEP.reel(calcul).egale(fin);
      return { calcul: calcul, rang: 1, exact: exact, bouts: { h: hyp, a: a, b: b },
        modele: MEP.modelePythagore({ triangle: d.triangle, droit: d.droit, cherche: d.cherche, valeurs: v, unite: d.unite, rang: 1 }, { lignes: ['triangle', 'lettres', 'resultat'] }),
        dit: [p([d.cherche + '² = ' + (surHyp ? de(a) + '² + ' + de(b) + '²' : de(hyp) + '² − ' + de(autre) + '²') + ' = ' + c2.texte() + ', donc ' + d.cherche + ' = ', f('√(' + MEP.saisi(c2) + ')'), exact ? ' = ' : ' ≈ ', fin.texte() + NB + d.unite + '.'])] };
    },
    cosinus: function (d) { // { triangle, droit, angle, cherche: 'angle' | 'adjacent' | 'hypotenuse', valeurs, mesure, unite }
      const v = {}; Object.keys(d.valeurs).forEach(function (n) { v[n] = K.v(d.valeurs[n]); });
      const tiers = d.triangle.split('').filter(function (x) { return x !== d.droit && x !== d.angle; })[0], adj = d.angle + d.droit, hyp = d.angle + tiers, nom = d.droit + d.angle + tiers;
      const de = function (n) { return v[n] || v[n[1] + n[0]]; }, rang = d.cherche === 'angle' ? 0 : 1, connues = {};
      if (d.cherche !== 'adjacent') connues[adj] = de(adj);
      if (d.cherche !== 'hypotenuse') connues[hyp] = de(hyp);
      const calcul = d.cherche === 'angle' ? 'acos(' + de(adj) + '/' + de(hyp) + ')' : d.cherche === 'adjacent' ? de(hyp) + '×cos(' + d.mesure + ')' : de(adj) + '/cos(' + d.mesure + ')', fin = MEP.arrondiReel(calcul, rang).texte();
      return { calcul: calcul, rang: rang, bouts: { n: adj, d: hyp },
        modele: MEP.modeleTrigo({ triangle: d.triangle, droit: d.droit, angle: d.angle, fonction: 'cos', cherche: d.cherche, mesure: d.mesure === undefined ? undefined : String(d.mesure), valeurs: connues, unite: d.unite, rang: rang }, { lignes: ['triangle', 'lettres', 'nombres', 'resultat'] }),
        dit: [p(d.cherche === 'angle' ? [f('cos(ang(' + nom + ')) = ' + adj + '/' + hyp + ' = ' + de(adj) + '/' + de(hyp)), '. La touche cos⁻¹ donne environ ' + fin + '°.'] : d.cherche === 'adjacent' ? adj + ' = ' + hyp + ' × cos(' + d.mesure + '°) = ' + de(hyp) + ' × cos(' + d.mesure + '°) ≈ ' + fin + NB + d.unite + '.' : hyp + ' = ' + adj + ' ÷ cos(' + d.mesure + '°) = ' + de(adj) + ' ÷ cos(' + d.mesure + '°) ≈ ' + fin + NB + d.unite + '.')] };
    },
    volume: function (d) { // { calcul, dit: [textes], unite, arrondis: [calculs avec un résultat intermédiaire arrondi], sans: calcul sans le « ÷ 3 » }
      return { calcul: d.calcul, rang: 0, unite: (d.unite || 'cm') + '³', arrondis: d.arrondis || [], sans: d.sans, dit: d.dit.map(p).concat([p('Volume ≈ ' + MEP.arrondiReel(d.calcul, 0).texte() + NB + (d.unite || 'cm') + '³.')]) };
    },
    REMARQUES: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', intermediaire: 'Presque ! Tu as sans doute arrondi un résultat avant la fin : garde toutes les décimales jusqu’au bout.' },
    MESSAGES: function (exo) {
      return { faux: function (q, r) { const t = exo.travail(q); return t.modele ? MEP.direFautes(t.modele.analyser(r).nombre) : 'Faux !'; }, tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !', tiers: 'Faux ! As-tu bien divisé par 3 ?' };
    },
    // Donne à l'exercice ce qui se déduit de travail(q).
    monter: function (exo) {
      const T = exo.travail;
      exo.verifier = function (q, r) {
        const t = T(q);
        if (t.modele) {
          const a = t.modele.analyser(r || {});
          return a.code === 'faux' && a.nombre === 1 && (a.detail.r === 'tronque' || a.detail.r === 'rang') ? a.detail.r : a.code;
        }
        const conf = {};
        t.arrondis.forEach(function (c, i) { conf['i' + i] = c; });
        if (t.sans) conf.tiers = t.sans;
        const c = MEP.comparerReels(r || '', t.calcul, { forme: 'arrondie', rang: t.rang, confusions: conf });
        return /^i\d/.test(c) ? 'intermediaire' : c === 'tronque' && t.arrondis.some(function (x) { return MEP.comparerReels(r, x, { forme: 'arrondie', rang: t.rang }) === 'juste'; }) ? 'intermediaire' : c;
      };
      exo.fautes = function (q, r) { const t = T(q); return t.modele ? t.modele.analyser(r).fautes : ['reponse']; };
      exo.solution = function (q) { const t = T(q); return t.modele ? t.modele.solution : MEP.saisi(MEP.arrondiReel(t.calcul, t.rang)); };
      exo.explication = function (q) { return T(q).dit; };
      exo.saisie = function (q) { const t = T(q); return t.modele ? t.modele.saisie : { type: 'champs', touches: '1234567890, '.split(''), max: 9, champs: { reponse: { etiquette: 'Volume en ' + t.unite } } }; };
      exo.autresJustes = function (q) {
        const t = T(q);
        if (!t.modele) return [];
        const s = t.modele.solution, l = [], tour = function (x) { return x.split('').reverse().join(''); };
        if (s.t) l.push(Object.assign({}, s, { t: tour(s.t) }));
        ['h', 'n', 'd', 'n1', 'd2'].forEach(function (k) { if (s[k]) { const o = {}; o[k] = tour(s[k]); l.push(Object.assign({}, s, o)); } });
        if (s.h) l.push(Object.assign({}, s, { a: s.b, b: s.a }));
        return l;
      };
      exo.exemples = function (q) {
        const t = T(q), s = exo.solution(q), v = t.calcul && MEP.reel(t.calcul), l = [], met = function (x) { return t.modele ? Object.assign({}, s, { r: x }) : x; };
        if (t.modele) {
          const autre = Object.keys(s).filter(function (k) { return k === 's' || k === 'p1'; })[0], o = {};
          o[autre] = autre === 's' ? s.t.replace(s.s, '')[0] : s.n1;
          l.push([Object.assign({}, s, o), 'faux']);
          const dernier = s.r === undefined ? 'r1' : 'r', e = {}, w = {}; e[dernier] = s[dernier] + ','; w[dernier] = '';
          l.push([Object.assign({}, s, e), 'ecriture'], [Object.assign({}, s, w), 'incomplet']);
        }
        if (v && !v.tronque(t.rang).egale(v.arrondi(t.rang)) && !(t.arrondis || []).length) l.push([met(MEP.saisi(v.tronque(t.rang))), 'tronque']);
        if (v && !v.arrondi(t.rang + 1).egale(v.arrondi(t.rang)) && !v.arrondi(t.rang + 1).egale(v.tronque(t.rang + 1))) l.push([met(MEP.saisi(v.arrondi(t.rang + 1))), 'rang']);
        if (t.sans) l.push([MEP.saisi(MEP.arrondiReel(t.sans, t.rang)), 'tiers']);
        (t.arrondis || []).forEach(function (c) { const x = MEP.arrondiReel(c, t.rang); if (!v.arrondi(t.rang).egale(x)) l.push([MEP.saisi(x), 'intermediaire']); });
        return l;
      };
      return exo;
    },
    // Fin d'énoncé : la rédaction à compléter, ou la case du volume.
    fin: function (t, champ) { return t.modele ? [t.modele.dessin(champ)] : [p(['Volume ≈ ', h('span', { style: 'white-space:nowrap' }, [champ('reponse'), NB + t.unite])])]; },

    /* Cônes : longueurs en dixièmes, triplets exacts (rayon 10 à 15, hauteur 12 à 22). */
    triplets: function () {
      if (!K.triplets.liste) { const l = K.triplets.liste = []; for (let r = 100; r <= 150; r++) for (let x = 120; x <= 220; x++) { const g = K.racine(r * r + x * x); if (g) l.push({ r: r, h: x, g: g }); } }
      return K.triplets.liste;
    },
    lettres: function (alea, n) { return [].concat(alea.lettres(n)).join('').split(''); },
    unite: function (alea) { return alea.un(['cm', 'dm']); },
    presenter: function (q) { return p('On considère le cône de révolution de sommet ' + q.l[0] + ', dont la base est le disque de centre ' + q.l[1] + ' et de rayon [' + q.l[1] + q.l[2] + '].'); },
    // montre : { h, r, g : cotes à écrire } ; angles : ['S', 'A'] avec q.m ; droit
    cone: function (zone, q, o) {
      const S = q.l[0], O = q.l[1], A = q.l[2], c = o.cotes || {}, l = [];
      if (c.h) l.push([S, O, c.h]); if (c.r) l.push([O, A, c.r]); if (c.g) l.push([S, A, c.g]);
      return MEP.aires4G5.cone(zone, q, Object.assign({ noms: { S: S, O: O, A: A }, cotes: l, droits: [[S, O, A]], etiquette: 'Cône de sommet ' + S + ', de centre ' + O + ' et de rayon [' + O + A + ']' }, o.plus || {}, { angles: o.angles || [] }));
    },

    /* Pyramides : dimensions en dixièmes -> sommets, points, tracés. */
    // Le point invisible _g réserve à gauche la place d'écrire une longueur.
    PYRAMIDES: {
      1: { noms: 'ABCD', dit: 'ABCD est un tétraèdre. Les triangles ABC, ABD et BCD sont rectangles en B.', sommets: function (d) { return [[0, 0, d.AB], [0, 0, 0], [d.BC, 0, 0], [0, d.BD, 0]]; }, droits: ['ABC', 'ABD', 'CBD'], vue: [35, 16] },
      2: { noms: 'ABCD', dit: 'ABCD est un tétraèdre. Les triangles ABC et ABD sont rectangles en B, et le triangle BCD est rectangle en C.', sommets: function (d) { return [[0, 0, d.AB], [0, 0, 0], [d.BC, 0, 0], [d.BC, d.CD, 0]]; }, droits: ['ABC', 'ABD', 'BCD'], vue: [20, 22] },
      3: { noms: 'SABCD', dit: 'SABCD est une pyramide dont la base ABCD est un rectangle. Sa hauteur est [SH], et A est un point du segment [HB].', sommets: function (d) { return [[0, 0, d.SH], [d.AH, 0, 0], [d.BH, 0, 0], [d.BH, d.AD, 0], [d.AH, d.AD, 0]]; }, points: function (d) { return { H: [0, 0, 0], _g: [-d.BH / 5, 0, 0] }; }, segments: ['SH', 'HA'], droits: ['SHA', 'ABC'], vue: [20, 20] },
      4: { noms: 'ABCDE', dit: 'ABCDE est une pyramide dont la base BCDE est un rectangle. Le triangle ABE est isocèle en A, H est le milieu de [BE], et les triangles ABC et AED sont rectangles en B et en E. La hauteur de la pyramide est [AH].', sommets: function (d) { return [[d.BE / 2, 0, d.AH], [0, 0, 0], [0, d.BC, 0], [d.BE, d.BC, 0], [d.BE, 0, 0]]; }, points: function (d) { return { H: [d.BE / 2, 0, 0], _g: [-d.BE / 6, 0, 0] }; }, segments: ['AH'], droits: ['AHE', 'CBE'], vue: [10, 20] },
      5: { noms: 'SABC', dit: 'SABC est une pyramide à base triangulaire de hauteur [SH]. H est un point de [AC] et (BH) est perpendiculaire à (AC).', sommets: function (d) { return [[d.AH, 0, d.SH], [0, 0, 0], [d.AH, -d.BH, 0], [d.AC, 0, 0]]; }, points: function (d) { return { H: [d.AH, 0, 0] }; }, segments: ['SH', 'BH'], droits: ['SHB', 'BHC'], vue: [25, 25] }
    },
    // Longueurs non écrites sur la figure : leur place prêterait à confusion avec un segment voisin (l'énoncé les donne).
    MUETTES: { 3: ['AS', 'BH', 'BS', 'AD'], 4: ['BE'], 5: ['AC', 'AH', 'BH', 'BS', 'SH'] },
    pyramide: function (zone, n, d, o) { // o : { cotes: { AB: '12 cm' }, angles }
      const s = K.PYRAMIDES[n], c = o.cotes || {}, k = function (l) { return l.map(function (x) { return x / 10; }); }, points = {}, pts = s.points ? s.points(d) : {};
      Object.keys(pts).forEach(function (x) { points[x] = k(pts[x]); });
      return MEP.creerSolideTournant(zone, { solide: ['polyedre', { sommets: s.sommets(d).map(k), noms: s.noms }], points: points, vue: s.vue, largeur: 480, hauteur: 400, etiquette: 'Pyramide ' + s.noms + ', à faire tourner',
        dessin: { fixe: false, cadrer: Object.keys(points), segments: s.segments || [], droits: s.droits, angles: o.angles || [], cotes: Object.keys(c).filter(function (x) { return (K.MUETTES[n] || []).indexOf(x) < 0; }).map(function (x) { return [x[0], x[1], c[x]]; }), cadre: [48, 34, 384, 332] } });
    },
    solidePyramide: function (n) { return p(K.PYRAMIDES[n].dit + ' Tu peux faire tourner la figure.'); },
    exemple: function (zone, textes) { textes.forEach(function (t) { zone.append(p(t)); }); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
