/*
 * 2G4s4distances.js — distances, natures et vecteurs dans un repère (2G4, séries 4 à 6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Complète 2G4s1coordonnees.js (C) : questions décrites par page(q) { texte, items, exp }.
//   D.groupes     champs jugés par groupes, chacun avec la liste de ses réponses justes
//   D.longueurs   longueurs exactes : « AB = 5 » ou « AB = √{34} », le signe √ est déjà écrit
//   D.arrondi     longueur arrondie au dixième ; D.mot : mot à taper, avec des remarques gratuites
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
  const D = MEP.distances2G4 = {};
  const CHIFFRES = '1234567890'.split('');
  D.exercice = function (base) {
    const exo = C.exercice(Object.assign({}, base, {
      modules: (base.modules || []).concat('exercices/communs/2G4s4distances'),
      remarques: Object.assign({ vide: 'Il faut tout compléter !', incomplet: 'Il faut tout compléter !' }, base.remarques)
    })), avant = exo.consigne;
    exo.consigne = function (q, champ) { const p = base.page(q); return p.consigne ? p.consigne(champ) : avant(q, champ); }; // consigne(champ) : mise en page propre à la question
    return exo;
  };

  /* ---------- Calculs ---------- */

  const carre = function (v) { return v * v; };
  D.moins = function (b, a) { return [b[0] - a[0], b[1] - a[1]]; };
  D.plus = function (a, u) { return [a[0] + u[0], a[1] + u[1]]; };
  D.d2 = function (a, b) { return carre(b[0] - a[0]) + carre(b[1] - a[1]); }; // carré de la distance, coordonnées entières
  D.racine = function (n) { let r = 0; while (r * r < n) r++; return r * r === n ? r : 0; }; // racine entière, ou 0
  D.valeur = function (n) { return D.racine(n) ? String(D.racine(n)) : '√(' + n + ')'; };
  D.nommer = function (lettres, points) { const P = {}; points.forEach(function (p, i) { P[lettres[i]] = p; }); return P; };
  D.serie = function (alea, n, tirer, refuse) { // n nombres différents
    const l = [];
    while (l.length < n) { const v = tirer(l.length); if (l.indexOf(v) < 0 && !(refuse && refuse(v, l.length))) l.push(v); }
    return l;
  };

  /* ---------- Réponses ---------- */

  const net = function (t) { return t.replace(/^\+/, '').replace(/^−0$/, '0'); };
  // groupes : [{ champs: ['a', 'b'], ok: [['3', '−2'], ['−2', '3']] }]
  // o : { touches, max, etiquette, majuscules, parentheses: champs où un nombre négatif s'affiche entre parenthèses, faux: [réponses fausses] }
  D.groupes = function (groupes, o) {
    o = o || {};
    const noms = [], sol = [], champs = {};
    groupes.forEach(function (g) { g.debut = noms.length; g.champs.forEach(function (c, i) { noms.push(c); sol.push(g.ok[0][i]); champs[c] = { max: g.max || o.max || 3, etiquette: g.etiquette || o.etiquette || 'Nombre' }; }); });
    (o.parentheses || []).forEach(function (n) { champs[n].montrer = function (t) { return t[0] === '−' ? '(' + t + ')' : t; }; });
    const avec = function (g, l) { const v = sol.slice(); l.forEach(function (x, i) { v[g.debut + i] = x; }); return v; };
    const juger = function (v) {
      if (v.some(function (t) { return /^[−+]$|^[−+]?0\d/.test(t); })) return 'ecriture';
      const l = v.map(net), f = groupes.filter(function (g) { return !g.ok.some(function (k) { return k.every(function (x, i) { return x === l[g.debut + i]; }); }); });
      if (!f.length) return 'juste';
      return { code: 'faux', nombre: f.length, fautes: f.reduce(function (a, g) { return a.concat(g.champs); }, []) };
    };
    const justes = [], faux = (o.faux || []).slice();
    groupes.forEach(function (g) {
      g.ok.slice(1).forEach(function (k) { justes.push(avec(g, k)); });
      if (g.champs.length > 1) faux.push(avec(g, g.champs.map(function () { return g.ok[0][0]; })));
      else if (/\d/.test(g.ok[0][0])) faux.push(avec(g, [g.ok[0][0] === '9' ? '8' : '9']));
    });
    return { genre: 'groupes', champs: noms, sol: sol, juger: juger, justes: justes, faux: faux, composant: { type: 'champs', touches: o.touches || CHIFFRES.concat('−'), majuscules: !!o.majuscules, champs: champs } };
  };
  D.nombre = function (champ, v, max) { return { champs: [champ], ok: [[C.n(v)]], max: max }; };
  D.paire = function (champs, a, b) { return { champs: champs, ok: [[a, b], [b, a]] }; };

  // liste : [['AB', carré de la longueur], …] -> { item, lignes, bilan }
  D.longueurs = function (liste) {
    const lignes = [], bilan = [], groupes = liste.map(function (l, i) {
      const c = 'l' + (i + 1), r = D.racine(l[1]);
      lignes.push('[[$' + l[0] + ' = ' + (r ? '{' + c + '}' : '√({' + c + '})') + '$]]');
      bilan.push('[[$' + l[0] + ' = ' + D.valeur(l[1]) + '$]]');
      return D.nombre(c, r || l[1]);
    });
    return { item: D.groupes(groupes, { max: 5, touches: CHIFFRES, etiquette: 'Longueur, ou nombre sous la racine' }), lignes: lignes, bilan: D.liste(bilan) };
  };
  const code = function (v, calcul) { return MEP.comparerReels(v, calcul, { forme: 'arrondie', rang: 1 }); };
  D.arrondi = function (champ, calcul) {
    const v = MEP.reel(calcul), t = function (x) { return MEP.saisi(x); }, bon = t(v.arrondi(1)), champs = {};
    champs[champ] = { max: 6, etiquette: 'Longueur arrondie au dixième' };
    return {
      genre: 'nombres', champs: [champ], sol: [bon], justes: [], faux: [t(v.arrondi(0)), t(v.tronque(1)), t(v.arrondi(2)), '1,1'].filter(function (x) { return x !== bon; }).map(function (x) { return [x]; }),
      juger: function (l) { const c = code(l[0], calcul); return c === 'juste' ? c : /^(faux|signe|tronque|rang|approche)$/.test(c) ? 'faux' : 'ecriture'; },
      composant: { type: 'champs', touches: CHIFFRES.concat(','), champs: champs }
    };
  };
  D.precis = function (champ, calcul) { return function (r) { const c = code(r[champ], calcul); return c === 'tronque' || c === 'rang' ? c : ''; }; };
  D.MESSAGES = { tronque: 'Tu as coupé au lieu d’arrondir !', rang: 'Il faut arrondir au dixième !' };
  D.egal = function (n) { return D.racine(n) ? ['=', ''] : ['≈', ' (arrondi au dixième)']; };

  // bons : mots justes, le premier est montré. remarques : { code: [mots vrais, mais qui ne répondent pas à la question] }
  D.mot = function (champ, bons, remarques) {
    const b = [].concat(bons), r = remarques || {}, est = function (t, l) { return MEP.comparerMot(t, l) !== 'faux'; };
    return {
      genre: 'mot', champs: [champ], sol: [b[0]], justes: b.slice(1).map(function (x) { return [x]; }),
      faux: [['quelconque']].concat(Object.keys(r).map(function (c) { return [r[c][0]]; })),
      juger: function (v) { return est(v[0], b) ? 'juste' : Object.keys(r).filter(function (c) { return est(v[0], r[c]); })[0] || 'faux'; }
    };
  };
  D.sommet = function (champ, noms, bon) { return V.points(noms, [champ], [bon]); };
  D.croise = function (g, d) { // une longueur de g et une de d, dans un ordre ou dans l'autre
    const l = [];
    g.forEach(function (a) { d.forEach(function (b) { l.push([a, b], [b, a]); }); });
    return l;
  };
  D.droite = function (champ, s, noms, etiquette) { // deux points, dans un ordre ou dans l'autre
    return D.groupes([{ champs: [champ], ok: [[s], [s[1] + s[0]]], max: 2 }], { touches: noms, majuscules: true, etiquette: etiquette || 'Deux points', faux: [[noms.filter(function (n) { return s.indexOf(n) < 0; })[0] + s[0]]] });
  };
  D.coordonnees = function (x, y) { return C.nombres({ x: x, y: y }, { virgule: true, max: 5 }); };
  // Coordonnées d'un vecteur, puis équation, avec une lettre : toutes les écritures égales sont justes.
  const opp = function (v) { return typeof v === 'string' ? '−' + v : C.n(0 - v); }, dit = function (v) { return typeof v === 'string' ? v : C.n(v); };
  D.TOUCHES = CHIFFRES.concat('−', 'x', 'y');
  D.difference = function (champs, b, a) { return { champs: champs, ok: [[dit(b), dit(a)], [opp(a), opp(b)]] }; }; // {b}−{a}
  D.signe = function (a) { return a < 0 ? '+' : '−'; };
  D.equation = function (champs, x, a, u) { // {x} − {a} = {u}, ou {x} + {opposé de a} = {u} quand a est négatif
    const n = Math.abs(a), m = -n;
    return { champs: champs, ok: a < 0 ? [[x, C.n(n), C.n(u)], [C.n(n), x, C.n(u)], [opp(x), C.n(m), opp(u)], [C.n(m), opp(x), opp(u)]] : [[x, C.n(a), C.n(u)], [opp(a), opp(x), C.n(u)], [C.n(a), x, opp(u)], [opp(x), opp(a), opp(u)]] };
  };
  // Un point à placer. o : { nom, sol, depart, de: [nom, place], lien, objets, repere, finesse, correction }
  D.placer = function (o) {
    const depart = {};
    depart[o.de[0]] = o.de[1];
    depart[o.nom] = o.depart;
    return C.point(o.nom, o.sol, function (p) { return p[0] === o.sol[0] && p[1] === o.sol[1]; }, {
      repere: Object.assign({}, o.repere, { objets: o.objets.filter(function (x) { return x[0] !== 'point' || x[3] !== o.de[0]; }) }), depart: depart, // le départ dessine déjà ce point
      finesse: o.finesse || 1, liens: [[o.lien || 'vecteur', o.de[0], o.nom]], correction: o.correction || []
    });
  };
  // « sens » : l'élève a suivi le vecteur u à l'envers depuis le point de ; « place » : point mal placé
  D.place = function (nom, sol, de, u) {
    return function (r) { const p = r[nom], egal = function (q) { return p === MEP.pointRepere(q); }; return egal(sol) ? '' : u && egal([de[0] - u[0], de[1] - u[1]]) ? 'sens' : 'place'; };
  };
  D.SENS = 'Tu as suivi le vecteur à l’envers !';
  D.vecteur = function (champ, s, noms) { return D.groupes([{ champs: [champ], ok: [[s]], max: 2 }], { touches: noms, majuscules: true, etiquette: 'Vecteur, deux points', faux: [[s[1] + s[0]]] }); };
  D.deuxMots = function (champs, bons) { // deux mots, dans un ordre ou dans l'autre
    const est = function (t, b) { return MEP.comparerMot(t, [b]) !== 'faux'; };
    return {
      genre: 'mot', champs: champs, sol: bons, justes: [[bons[1], bons[0]]], faux: [[bons[0], bons[0]], [bons[0], 'quelconque']],
      juger: function (v) {
        if (est(v[0], bons[0]) && est(v[1], bons[1]) || est(v[0], bons[1]) && est(v[1], bons[0])) return 'juste';
        const pris = {}, f = champs.filter(function (c, i) { const b = bons.filter(function (x) { return !pris[x] && est(v[i], x); })[0]; if (b) pris[b] = true; return !b; });
        return { code: 'faux', fautes: f, nombre: f.length };
      }
    };
  };

  // Trois points écartés les uns des autres et des droites qu'ils forment ; bon(P) : conditions propres à l'exercice
  D.triangle = function (alea, ecart2, bon) {
    for (;;) {
      const P = [0, 1, 2].map(function () { return [alea.entier(-9, 8), alea.entier(-4, 6)]; }), u = [[0, 1], [0, 2], [1, 2]].map(function (c) { return D.moins(P[c[1]], P[c[0]]); });
      const aire = u[0][0] * u[1][1] - u[0][1] * u[1][0];
      if (P[0][0] && P[0][1] && u.every(function (v) { return Math.abs(v[0]) > 1 && Math.abs(v[1]) > 1 && aire * aire > ecart2 * (v[0] * v[0] + v[1] * v[1]); }) && bon(P)) return P;
    }
  };
  D.dedans = function (p) { return p[0] > -9 && p[0] < 8 && p[1] > -5 && p[1] < 6; };

  /* ---------- Textes ---------- */

  D.co = function (s, u) { return '[[$vec(' + s + ')$(' + C.n(u[0]) + ' ; ' + C.n(u[1]) + ')]]'; };
  // « x − (−3) = 4, donc x = 1 », pour l'extrémité inconnue d'un vecteur de coordonnées u et d'origine a
  D.resoudre = function (a, u) { return ['x', 'y'].map(function (l, i) { return '$' + l + '−' + C.par(a[i]) + ' = ' + C.n(u[i]) + '$, donc $' + l + ' = ' + C.n(u[i]) + '+' + C.par(a[i]) + ' = ' + C.n(a[i] + u[i]) + '$.'; }); };
  // Lignes et groupes : vecteur d'origine a et d'extrémité (x ; y) cherchée, égal à un vecteur de coordonnées u
  D.recherche = function (s, a, u) {
    return {
      lignes: ['$vec(' + s + ')$[[(${a}−{b}$]] ; [[${c}−{d}$)]]'],
      suite: ['[[$x$ : ${e}' + D.signe(a[0]) + '{f} = {g}$]]', '[[$y$ : ${h}' + D.signe(a[1]) + '{i} = {j}$]]', 'Donc [[$x = $ {k}]] et [[$y = $ {l}]]'],
      item: D.groupes([D.difference(['a', 'b'], 'x', a[0]), D.difference(['c', 'd'], 'y', a[1]), D.equation(['e', 'f', 'g'], 'x', a[0], u[0]), D.equation(['h', 'i', 'j'], 'y', a[1], u[1]), D.nombre('k', a[0] + u[0]), D.nombre('l', a[1] + u[1])], { touches: D.TOUCHES, parentheses: ['b', 'd', 'f', 'i'], etiquette: 'Nombre ou lettre' })
    };
  };
  D.aideInconnue = function (zone) {
    C.dire(zone, 'Trouver les coordonnées ($x$ ; $y$) de L, avec K(−2 ; 3) et [[$vec(KL)$(5 ; −1)]] :', '[[$vec(KL)$($x−(−2)$ ; $y−3$)]], donc :', '$x+2 = 5$, soit $x = 5−2 = 3$ ;', '$y−3 = −1$, soit $y = −1+3 = 2$.', 'Le point est [[L(3 ; 2)]].');
  };

  D.liste = function (l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]; };
  D.pt = function (n, p) { return '[[' + C.pt(n, p[0], p[1]) + ']]'; };
  D.points = function (P) { return D.liste(Object.keys(P).map(function (n) { return D.pt(n, P[n]); })); };
  // « AB² = (3−(−2))²+(5−1)² = 5²+4² = 41, donc AB = √41 »
  D.calcul = function (s, P) {
    const a = P[s[0]], b = P[s[1]], n = D.d2(a, b), u = D.moins(b, a);
    return '$' + s + '² = (' + C.n(b[0]) + '−' + C.par(a[0]) + ')²+(' + C.n(b[1]) + '−' + C.par(a[1]) + ')² = ' + C.par(u[0]) + '²+' + C.par(u[1]) + '² = ' + n + '$, donc [[$' + s + ' = ' + D.valeur(n) + '$]].';
  };
  D.calculs = function (l, P) { return l.map(function (s) { return D.calcul(s, P); }); };

  D.indices = function (t, champ) { // « {xa} » : la lettre x, avec le champ a en indice
    return MEP.html('p', { 'class': 'phrase' }, MEP.formule(t, function (n) {
      return MEP.html('span', { style: 'white-space:nowrap' }, [MEP.html('i', {}, n[0]), MEP.html('span', { style: 'display:inline-block;position:relative;top:.4em' }, champ(n.slice(1)))]);
    }));
  };

  /* ---------- Dessins ---------- */

  D.grille = function (svg, u, o) { // axes et quadrillage d'une figure dynamique ; u : unité, o : place de l'origine
    let d = '';
    for (let x = o[0] % u; x <= 720; x += u) d += 'M' + x + ' 0V420';
    for (let y = o[1] % u; y <= 420; y += u) d += 'M0 ' + y + 'H720';
    MEP.svg('path', { d: d, fill: 'none', stroke: '#c3ced9', 'stroke-width': 1 }, svg);
    MEP.svg('path', { 'class': 'trait', d: 'M4 ' + o[1] + 'H714m-11 -6l11 6l-11 6M' + o[0] + ' 416V6m-6 11l6 -11l6 11M' + (o[0] + u) + ' ' + (o[1] - 5) + 'v10M' + (o[0] - 5) + ' ' + (o[1] - u) + 'h10', fill: 'none' }, svg);
    [[o[0] - 13, o[1] + 16, 'O'], [o[0] + u, o[1] + 20, '1'], [o[0] - 16, o[1] - u, '1'], [706, o[1] - 16, 'x'], [o[0] + 16, 14, 'y']].forEach(function (l) { MEP.texteSvg(svg, l[0], l[1], l[2]); });
  };
  D.segments = function (l, P, style) { return l.map(function (s) { const a = P[s[0]], b = P[s[1]]; return ['segment', a[0], a[1], b[0], b[1], ''].concat(style ? [{ style: style }] : []); }); };
  D.fleche = function (s, P, style) { const a = P[s[0]], b = P[s[1]]; return ['vecteur', a[0], a[1], b[0], b[1], ''].concat(style ? [{ style: style }] : []); };
  D.croix = function (P, noms) { return (noms || Object.keys(P)).map(function (n) { return ['point', P[n][0], P[n][1], n]; }); };
  D.autour = function (P, cotes) { return C.autour(P, D.segments(cotes, P)); };
  D.dans = function (r, objets) { return C.dessin(Object.assign({}, r, { objets: objets })); };

  /* ---------- Aides ---------- */

  const cadre = function (zone, r) { const d = MEP.html('div', { style: 'max-width:400px;margin:0 auto' }); zone.append(d); MEP.dessinerRepere(d, r); };
  D.aideDistance = function (zone, suite) {
    const P = { K: [-2, -1], L: [1, 3], T: [1, -1] };
    cadre(zone, C.repere([-4, 4], [-2, 4], { objets: D.segments(['KT', 'TL'], P, 'tirets').concat(D.segments(['KL'], P), D.croix(P)) }));
    C.dire.apply(null, [zone, 'Dans un repère orthonormé, le triangle KLT est rectangle en T. Le théorème de Pythagore donne :', '$KL² = (x_L−x_K)²+(y_L−y_K)²$.',
      'Exemple avec ' + D.pt('K', P.K) + ' et ' + D.pt('L', P.L) + ' :', '$KL² = (1−(−2))²+(3−(−1))² = 3²+4² = 25$, donc $KL = √(25) = 5$.'].concat(suite || []));
  };
  D.puces = function (zone, l) { zone.append(MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, C.morceaux(t)); }))); };
  D.TRIANGLES = ['Deux côtés de même longueur, $RS = RT$ : le triangle RST est isocèle en R, le sommet commun aux deux côtés égaux.', 'Trois côtés de même longueur : il est équilatéral.',
    'Le carré du plus grand côté est égal à la somme des carrés des deux autres, $ST² = RS²+RT²$ : il est rectangle en R (réciproque du théorème de Pythagore).'];
  D.QUADRILATERES = ['Un parallélogramme dont les diagonales ont la même longueur est un rectangle.', 'Un parallélogramme qui a deux côtés consécutifs de même longueur est un losange.', 'Un quadrilatère qui a ses quatre côtés de même longueur est un losange.', 'Un quadrilatère qui est à la fois un rectangle et un losange est un carré.'];
  D.aideTranslation = function (zone) {
    const P = { R: [-4, 2], S: [-2, 3], K: [-1, -1], L: [1, 0] };
    cadre(zone, C.repere([-5, 4], [-2, 4], { objets: [D.fleche('RS', P), D.fleche('KL', P)].concat(D.croix(P)) }));
    C.dire(zone, 'L est l’image de K par la translation de vecteur $vec(RS)$ : pour aller de K à L, on fait le même déplacement que de R à S, ici 2 vers la droite et 1 vers le haut.', 'Alors $vec(KL) = vec(RS)$, et RSLK est un parallélogramme.');
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
