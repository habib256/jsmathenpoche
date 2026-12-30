/*
 * exercices/communs/4G4s3cosinus.js — calculs avec le cosinus du chapitre 4G4, séries 3 à 5
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Rôles : A, B, C, D, E ; q.n donne les lettres affichées. Le plus souvent, C est le sommet de l'angle droit.
// q.att : { champ: { noms, genre } | { calcul, rang } | { valeur, choix } }, avec etiquette ; tout le reste en découle.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const K = MEP.cos4G4 = MEP.cos4G4 || {};
  const CHIFFRES = '1234567890'.split('').concat(','), RAD = Math.PI / 180, NB = String.fromCharCode(160);

  K.RANGS = { 0: 'à l’unité', 1: 'au dixième', 2: 'au centième', 3: 'au millième' };

  /* ---------- Tirages ---------- */

  K.noms = function (alea, nombre) { const l = alea.lettres(nombre), n = {}; 'ABCDE'.slice(0, nombre).split('').forEach(function (r, i) { n[r] = l[i]; }); return n; };
  // Angle aigu entier ; 60° est écarté : son cosinus vaut 0,5 exactement.
  K.angle = function (alea, min, max) { for (;;) { const a = alea.entier(min || 20, max || 70); if (a !== 60) return a; } };
  K.pgcd = function (a, b) { return b ? K.pgcd(b, a % b) : a; };
  K.net = function (calcul, rang) { return MEP.loinDuMilieu(calcul, rang); };
  // Côté adjacent et hypoténuse premiers entre eux, angle de 20° à 70°, arrondi au degré sans ambiguïté.
  K.quotient = function (alea, min, max, haut) {
    for (;;) {
      const a = alea.entier(min || 2, max || 22), h = alea.entier(a + 1, haut || 82), m = Math.acos(a / h) / RAD;
      if (m > 20 && m < 70 && K.pgcd(a, h) === 1 && !(a === 11 && h === 15) && K.net('acos(' + a + '/' + h + ')', 0)) return { a: a, h: h };
    }
  };
  // Refait le tirage tant qu'une question précédente a la même clé.
  K.nouveau = function (partie, tirer) {
    const avant = (partie && partie.precedentes || []).map(function (p) { return p.cle; });
    for (let i = 0; ; i++) { const q = tirer(); if (i > 60 || avant.indexOf(q.cle) < 0) return q; }
  };

  /* ---------- Champs attendus ---------- */

  const permuter = function (s) { return s.length < 2 ? [s] : [].concat.apply([], s.split('').map(function (c, i) { return permuter(s.slice(0, i) + s.slice(i + 1)).map(function (r) { return c + r; }); })); };
  const lire = function (q, roles) { return MEP.t4.nom(q, roles); };
  K.longueur = function (q, roles, etiquette) { const s = lire(q, roles); return { genre: 'longueur', noms: [s, s[1] + s[0]], etiquette: etiquette || 'Nom d’une longueur' }; };
  K.nomAngle = function (q, roles) { return { genre: 'angle', noms: [].concat.apply([], [].concat(roles).map(function (r) { const s = lire(q, r); return [s, s[2] + s[1] + s[0]]; })), etiquette: 'Nom de l’angle' }; };
  K.nomTriangle = function (q, roles) { return { genre: 'triangle', noms: permuter(lire(q, roles)), etiquette: 'Nom du triangle' }; };
  K.nomPoint = function (q, role) { return { genre: 'point', noms: [lire(q, role)], etiquette: 'Sommet de l’angle droit' }; };
  K.nombre = function (n, etiquette) { const s = MEP.saisi(n); return { calcul: s, rang: s.indexOf(',') < 0 ? 0 : s.length - 1 - s.indexOf(','), etiquette: etiquette || 'Nombre' }; };
  K.resultat = function (calcul, rang, etiquette) { return { calcul: calcul, rang: rang, final: true, etiquette: etiquette || 'Résultat' }; };

  K.juger = function (q, r) { return MEP.t4.controler(r, q.att); };
  K.fautes = function (q, r) { return K.juger(q, r).fautes; };
  // Un seul champ faux, et c'est le résultat : on dit si le nombre est coupé, ou arrondi au mauvais rang.
  K.verifier = function (q, r) {
    const j = K.juger(q, r);
    if (j.code !== 'faux' || j.fautes.length > 1) return j.code;
    const f = j.fautes[0], c = j.codes[f];
    return q.att[f].final && (c === 'tronque' || c === 'rang') ? c : 'faux';
  };
  K.solution = function (q) {
    const s = {};
    Object.keys(q.att).forEach(function (n) { const a = q.att[n]; s[n] = a.noms ? a.noms[0] : a.valeur || MEP.t4.arrondiSaisi(a.calcul, a.rang); });
    return s;
  };
  K.autresJustes = function (q) {
    const s = K.solution(q), l = [];
    Object.keys(q.att).forEach(function (n) { (q.att[n].noms || []).slice(1).forEach(function (x) { const r = {}; r[n] = x; l.push(Object.assign({}, s, r)); }); });
    return l;
  };
  K.exemples = function (q) {
    const s = K.solution(q), noms = Object.keys(q.att), l = [], avec = function (n, v) { const r = {}; r[n] = v; return Object.assign({}, s, r); };
    noms.forEach(function (n) {
      const a = q.att[n];
      if (a.noms) { if (a.genre !== 'point') { const lettres = a.noms[0].split(''); l.push([avec(n, lettres[0]), 'faux']); } return; }
      if (a.valeur) return;
      l.push([avec(n, s[n] + ','), 'ecriture'], [avec(n, '0' + s[n]), 'zeros'], [avec(n, MEP.saisi(MEP.nb(s[n]).plus(/3$/.test(s[n]) ? 8 : 7))), 'faux']);
      if (!a.final) return;
      const v = MEP.reel(a.calcul), t = v.tronque(a.rang), loin = v.arrondi(a.rang + 1);
      if (!t.egale(v.arrondi(a.rang))) l.push([avec(n, MEP.saisi(t)), 'tronque']);
      if (!loin.egale(v.arrondi(a.rang)) && !loin.egale(v.tronque(a.rang + 1))) l.push([avec(n, MEP.saisi(loin)), 'rang']);
    });
    if (noms.length > 1) l.push([avec(noms[0], ''), 'incomplet']);
    return l;
  };
  K.saisie = {
    type: 'champs', touches: CHIFFRES, max: 7, majuscules: true,
    champs: function (q) {
      const c = {}, lettres = Object.keys(q.n || {}).map(function (r) { return q.n[r]; }).concat(q.autresLettres || []).sort();
      Object.keys(q.att).forEach(function (n) {
        const a = q.att[n];
        c[n] = a.choix ? { choix: a.choix, etiquette: a.etiquette } : a.noms ? { touches: lettres, max: { longueur: 2, angle: 3, triangle: 3, point: 1 }[a.genre], etiquette: a.etiquette } : { etiquette: a.etiquette };
      });
      return c;
    }
  };
  K.REMARQUES = { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' };
  K.erreurs = function (q, r) { return Object.keys(q.att).length > 1 ? MEP.g3.erreurs(K.juger(q, r).fautes.length) : 'Faux !'; };

  /* ---------- Textes ---------- */

  const h = function (b, c) { return MEP.html(b, {}, c); };
  K.p = function () { return h('p', [].slice.call(arguments)); };
  // Le signe ° est ajouté à cos(35) ; acos(0,5), affiché cos⁻¹(0,5), reste tel quel.
  K.f = function (t, champ) { return MEP.formule(t.replace(/(a?)cos\((\d+(?:,\d+)?)\)/g, function (m, a, x) { return a ? m : 'cos(' + x + '"°")'; }), champ); };
  K.ang = function (q, roles) { return 'ang(' + lire(q, roles) + ')'; };
  K.ang2 = function (q, roles) { return MEP.chapeau(lire(q, roles)); };
  // (a/2)² + (b/2)², exactement.
  K.demi = function (a, b) { return MEP.saisi(MEP.decimal((a * a + b * b) * 25, 2)); };
  K.tourner = function (p, degres) { const c = Math.cos(degres * RAD), s = Math.sin(degres * RAD); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
  K.liste = function (zone, l) { zone.append(h('ul', l.map(function (t) { return h('li', t); }))); };
  // « cos(…) = …/… » dont les places vides sont des champs ; a : champ ou nom de l'angle ; n, d : champs ou textes.
  K.cos = function (a, n, d) { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, ['cos', NB, '( ', a, ' ) = ', MEP.fraction(n, d)]); };
  K.arrondi = function (rang) { return ' (arrondi ' + K.RANGS[rang] + ')'; };
  K.auMm = ' (au millimètre près)';
  K.auDegre = ' (au degré près)';
  // Phrases de correction. b : sommet de l'angle, c : sommet de l'angle droit, a : l'autre ; v : { adj, hyp, m }.
  K.expliquer = function (q, roles, v, resultat) {
    const a = roles[0], b = roles[1], c = roles[2], n = function (s) { return lire(q, s); }, ang = K.ang(q, a + b + c), l = [];
    l.push(['Dans le triangle ' + n(a + b + c) + ' rectangle en ' + n(c) + ' : ', K.f('cos(' + ang + ') = ' + n(b + c) + '/' + n(a + b) + (v.m ? '' : ' = ' + v.adj + '/' + v.hyp)), '.']);
    if (!v.m) l.push(['Donc ', K.f(ang + ' = acos(' + v.adj + '/' + v.hyp + ') ≈ ' + resultat + '"°"'), '.']);
    else if (v.hyp) l.push(['Donc ', K.f(n(b + c) + ' = ' + n(a + b) + '×cos(' + v.m + ') = ' + v.hyp + '×cos(' + v.m + ') ≈ ' + resultat), '.']);
    else l.push(['Donc ', K.f(n(a + b) + ' = ' + n(b + c) + '/cos(' + v.m + ') = ' + v.adj + '/cos(' + v.m + ') ≈ ' + resultat), '.']);
    return l;
  };
  K.lignes = function (l) { return l.map(MEP.t4.ligne); };

  /* ---------- Figures ---------- */

  K.polaire = function (d, m) { return [d * Math.cos(m * RAD), d * Math.sin(m * RAD)]; };
  // f : { points: { A: [x, y] } (y vers le haut), polygones: ['ABC'], segments, tirets, droits: ['ACB'], marques: { AB: 1 }, tour, cote: 1 ou -1,
  //       mesures: [['AB', '12 cm', 'C']] (texte à l'opposé du point C), angles: [['ABC', '30°', rayon]], rond: [centre, rayon], muets: ['O'], cadre, lettres: { A: [dx, dy] } }
  K.figure = function (zone, q, f) {
    const T = MEP.t4, G = MEP.g3, nom = function (s) { return lire(q, s); }, brut = {};
    Object.keys(f.points).forEach(function (r) { brut[r] = [f.points[r][0], -(f.cote || 1) * f.points[r][1]]; });
    const svg = G.feuille(zone, f.feuille || [0, 0, 600, 380], f.titre || 'Figure de l’énoncé'), c = T.cadrer(T.tourner(brut, f.tour || 0), f.rond ? [f.rond] : [], f.cadre || [75, 60, 450, 260]), P = c.P;
    if (f.rond) T.cercle(svg, P[f.rond[0]], f.rond[1] * c.k);
    const montres = {}, lettres = {}, muets = f.muets || [];
    Object.keys(P).forEach(function (r) { montres[nom(r)] = P[r]; if (muets.indexOf(r) >= 0) lettres[nom(r)] = null; else if (f.lettres && f.lettres[r]) lettres[nom(r)] = f.lettres[r]; });
    const m = {}; Object.keys(f.marques || {}).forEach(function (s) { m[nom(s)] = f.marques[s]; });
    const tous = Object.keys(P).filter(function (r) { return muets.indexOf(r) < 0; });
    G.dessiner(svg, { points: montres, centre: G.centre(tous.map(function (r) { return P[r]; })), polygones: (f.polygones || []).map(nom), segments: (f.segments || []).map(nom), tirets: (f.tirets || []).map(nom), droits: (f.droits || []).map(nom), marques: m, lettres: lettres });
    (f.angles || []).forEach(function (a) { T.angle(svg, P[a[0][0]], P[a[0][1]], P[a[0][2]], a[1], a[2]); if (a[3]) svg.lastChild.setAttribute('stroke-width', 12); }); // a[3] : un trait passe sous la mesure
    (f.mesures || []).forEach(function (s) {
      const a = P[s[0][0]], b = P[s[0][1]], v = [0, 1].map(function (i) { return ((s[3] || .5) - .5) * (b[i] - a[i]); }); // s[3] : place le long du segment, de 0 à 1
      T.cotePlace(svg, [a[0] + v[0], a[1] + v[1]], [b[0] + v[0], b[1] + v[1]], P[s[2]], s[1]);
    });
    if (f.longue) { // longueur [côté, texte, point opposé] écrite sous une double flèche
      const a = P[f.longue[0][0]], b = P[f.longue[0][1]], v = T.dehors(a, b, P[f.longue[2]], f.longue[3] || 44), w = T.dehors(a, b, P[f.longue[2]], 14);
      T.fleche(svg, T.arrondi([a[0] + v[0], a[1] + v[1]]), T.arrondi([b[0] + v[0], b[1] + v[1]]), f.longue[1], w[0] * (1.6 + f.longue[1].length / 6), w[1] * 1.3);
    }
    if (f.plus) f.plus(svg, P, c.k);
    return svg;
  };
  // Triangle ABC rectangle en C : angle ABC de m degrés, hypoténuse h.
  K.rectangle = function (m, h) { return { B: [0, 0], C: [h * Math.cos(m * RAD), 0], A: [h * Math.cos(m * RAD), h * Math.sin(m * RAD)] }; };
  K.cm = function (v) { return typeof v === 'number' || /^\d/.test(v) ? MEP.nb(String(v)).texte() + NB + 'cm' : v; };
  K.pose = function (q, alea) { q.tour = alea.entier(-3, 3) * 10 + alea.un([0, 180]); q.cote = alea.signe(); return q; };
  // Triangle d'exemple des aides, toujours le même : DFG rectangle en D.
  K.exemple = function (zone, mesures, angles) {
    const G = MEP.g3, P = { F: [40, 160], D: [270, 160], G: [270, 30] }, svg = G.feuille(zone, [0, 0, 330, 200], 'Triangle DFG rectangle en D', 'schema');
    G.dessiner(svg, { points: P, polygones: ['DFG'], droits: ['FDG'] });
    Object.keys(mesures || {}).forEach(function (s) { MEP.t4.cotePlace(svg, P[s[0]], P[s[1]], G.centre([P.D, P.F, P.G]), mesures[s]); });
    Object.keys(angles || {}).forEach(function (s) { MEP.t4.angle(svg, P[s[0]], P[s[1]], P[s[2]], angles[s]); });
    return svg;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
