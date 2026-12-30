/*
 * 2G4s1coordonnees.js — coordonnées de points, de vecteurs et de milieux (2G4, séries 1 à 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Complète 2G3s1vecteurs.js (V) : C.exercice(base) reprend V.exercice et sa page(q) { texte, items, exp }, avec en plus :
//   fig, apres   (zone) -> dessin, avant et après la fin de la question ; pose : objets ajoutés au repère où l'élève répond
//   special(r)   code plus précis qu'une réponse fausse ; exemples : cas de test de ce code
//   brut         { saisie, verifier, solution, fautes, figure } : question qui n'a pas d'items
// Textes : $formule$ (x_A : A en indice), [[à ne pas couper]], {champ}.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const V = MEP.vecteurs2G3;
  const C = MEP.coordonnees2G4 = {};
  const NB = String.fromCharCode(160);
  C.MODULES = V.MODULES.concat('nombres', 'nombres-reels', 'repere', 'exercices/communs/2G4s1coordonnees');

  /* ---------- Nombres et textes ---------- */

  C.n = function (v) { return MEP.nombreRepere(v).replace(/\s/g, ''); }; // « −2,5 », comme l'élève l'écrit
  C.lu = function (t) { return Number(String(t).replace('−', '-').replace('+', '')); }; // entier déjà contrôlé
  C.demi = function (v) { return MEP.quotient(v, 2); };
  C.par = function (v) { return typeof v === 'number' && v < 0 || typeof v !== 'number' && v.compare(0) < 0 ? '(' + C.n(v) + ')' : C.n(v); };
  C.pt = function (nom, x, y) { return nom + '(' + C.n(x) + NB + ';' + NB + C.n(y) + ')'; };
  C.tirerSauf = function (alea, a, b, exclus) { let v; do v = alea.entier(a, b); while ((exclus || []).indexOf(v) >= 0); return v; };
  C.lettres = function (alea, n) { return V.lettres(alea, n, ['O']); };
  const serrer = function (l) { return MEP.html('span', { style: 'white-space:nowrap' }, l); };
  const morceaux = C.morceaux = function (t, champ) {
    return t.split(/(\$[^$]+\$|\[\[.+?\]\]|\{\w+\})/).filter(Boolean).map(function (m, i, l) {
      if (m[0] === '$') { const f = MEP.formule(m.slice(1, -1), champ); return m.length < 26 && !/\{/.test(m) ? serrer([f]) : f; }
      if (/^\[\[/.test(m)) return serrer(morceaux(m.slice(2, -2), champ));
      if (/^\{\w+\}$/.test(m) && champ) return champ(m.slice(1, -1));
      const texte = m.replace(/ = /g, NB + '=' + NB), trou = function (v) { return champ && /^\{/.test(v || ''); };
      const avant = /^\)/.test(m) && trou(l[i - 1]), apres = /\($/.test(m) && trou(l[i + 1]); // le cadre du champ ne cache pas la parenthèse
      return avant || apres ? MEP.html('span', { style: (avant ? 'margin-left:.2em;' : '') + (apres ? 'margin-right:.2em' : '') }, texte) : texte;
    });
  };
  C.p = function (t, champ) { return typeof t === 'function' ? t(champ) : typeof t !== 'string' ? t : MEP.html('p', /\{/.test(t) ? { 'class': 'phrase' } : {}, morceaux(t, champ)); };
  C.ps = function (l, champ) { return [].concat(l || []).map(function (t) { return C.p(t, champ); }); };
  C.cote = function () { // paragraphes côte à côte si la place le permet, sinon l'un sous l'autre
    const l = [].slice.call(arguments);
    return function (champ) { return MEP.html('div', { style: 'display:flex;flex-wrap:wrap' }, l.map(function (t) { return MEP.html('div', { style: 'flex:1 1 300px' }, [C.p(t, champ)]); })); };
  };
  C.dire = function (zone) { [].slice.call(arguments, 1).forEach(function (t) { zone.append(C.p(t)); }); };

  /* ---------- Réponses ---------- */

  // Des nombres à compléter. attendus : { champ: nombre exact ou lettre ('x') }.
  // o : { virgule, echangeables: [['a', 'b']], parentheses: ['a'] (écrites toutes seules autour d'un nombre négatif), max }
  C.nombres = function (attendus, o) {
    o = o || {};
    const noms = Object.keys(attendus), lettre = function (v) { return /^[a-z]$/.test(v); }, ecrit = function (v) { return lettre(v) ? v : C.n(v); };
    const lettres = noms.map(function (n) { return attendus[n]; }).filter(function (v, i, l) { return lettre(v) && l.indexOf(v) === i; });
    const un = function (r, v) {
      if (lettre(v) || lettre(r)) return r === v ? 'juste' : 'faux';
      const c = MEP.comparerNombreRelatif(r, v, { plus: true });
      return c === 'juste' || c === 'faux' ? c : c === 'signe' ? 'faux' : 'ecriture';
    };
    const juger = function (l) {
      const r = {}, codes = {};
      noms.forEach(function (n, i) { r[n] = l[i]; codes[n] = un(l[i], attendus[n]); });
      if (noms.some(function (n) { return codes[n] === 'ecriture'; })) return 'ecriture';
      (o.echangeables || []).forEach(function (p) { if (un(r[p[0]], attendus[p[1]]) === 'juste' && un(r[p[1]], attendus[p[0]]) === 'juste') codes[p[0]] = codes[p[1]] = 'juste'; });
      const f = noms.filter(function (n) { return codes[n] !== 'juste'; });
      return f.length ? { code: 'faux', fautes: f, nombre: f.length } : 'juste';
    };
    const sol = noms.map(function (n) { return ecrit(attendus[n]); }), change = function (i, v) { const l = sol.slice(); l[i] = v; return l; }, champs = {};
    noms.forEach(function (n) {
      champs[n] = { max: o.max || 3, etiquette: 'Nombre' + (lettres.length ? ' ou lettre' : '') };
      if ((o.parentheses || []).indexOf(n) >= 0) champs[n].montrer = function (t) { return t[0] === '−' ? '(' + t + ')' : t || NB; };
    });
    const justes = (o.echangeables || []).map(function (p) { const l = sol.slice(), i = noms.indexOf(p[0]), j = noms.indexOf(p[1]); l[i] = sol[j]; l[j] = sol[i]; return l; }).filter(function (l) { return l.join() !== sol.join(); });
    return { genre: 'nombres', champs: noms, sol: sol, juger: juger, justes: justes, faux: [change(0, '99'), change(noms.length - 1, '−98'), change(0, '−')],
      composant: { type: 'champs', touches: '1234567890'.split('').concat(o.virgule ? [','] : [], '−', lettres), champs: champs } };
  };
  C.choix = function (champ, bon, liste, o) { // liste : [[valeur, texte]]
    return V.choix(champ, bon, liste, Object.assign({ choix: function () { return liste.map(function (c) { return [c[0], serrerCourt(c[1])]; }); } }, o));
  };
  const serrerCourt = function (t) { return typeof t !== 'string' ? t : MEP.html('span', {}, morceaux(t)); };
  C.listes = function (attendus, choix) { // des mots à choisir dans une liste
    const noms = Object.keys(attendus), sol = noms.map(function (n) { return attendus[n]; }), champs = {};
    noms.forEach(function (n) { champs[n] = { choix: choix.map(function (c) { return [c, c]; }), etiquette: 'Mot' }; });
    return { genre: 'liste', champs: noms, sol: sol, justes: [], faux: [sol.slice().reverse()], juger: function (l) { const f = noms.filter(function (n, i) { return l[i] !== sol[i]; }); return f.length ? { code: 'faux', fautes: f, nombre: f.length } : 'juste'; }, composant: { type: 'champs', champs: champs } };
  };
  // Un point déplacé dans le repère. saisie : options de repere:points ; bon(p) : la place [x, y] est-elle juste ?
  C.point = function (nom, sol, bon, saisie) {
    return { genre: 'point', champs: [nom], sol: [MEP.pointRepere(sol)], justes: [], faux: [], juger: function (l) { return bon(C.place(l[0])) ? 'juste' : 'faux'; }, composant: C.points([nom], saisie) };
  };
  C.place = function (t) { return t.split(';').map(Number); };
  C.points = function (noms, o) { return Object.assign({ type: 'repere:points', points: noms, mobiles: noms, finesse: 1 }, o); };

  /* ---------- Exercice ---------- */

  C.exercice = function (base) {
    const vues = new WeakMap(), page = function (q) { if (!vues.has(q)) vues.set(q, Object.assign({ touches: [], items: [] }, base.page(q))); return vues.get(q); };
    const b = Object.assign({}, base, { page: page, modules: C.MODULES.concat(base.modules || []) });
    b.remarques = Object.assign({ vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !' }, base.remarques);
    b.messages = Object.assign({ faux: 'Faux !' }, base.messages);
    const exo = V.exercice(b), autour = function (cle, f) { const avant = exo[cle]; exo[cle] = function (q, r, champ) { const p = page(q); return p.brut && p.brut[cle] ? p.brut[cle](r, champ) : f(p, q, r, champ, avant); }; };
    autour('verifier', function (p, q, r, champ, avant) { const c = avant(q, r); return c === 'faux' && p.special && p.special(r) || c; });
    const verifier = exo.verifier;
    autour('exemples', function (p, q, r, champ, avant) { return (p.exemples || []).concat(avant(q).map(function (e) { return [e[0], verifier(q, e[0])]; })); });
    ['saisie', 'solution', 'fautes', 'autresJustes'].forEach(function (c) { autour(c, function (p, q, r, champ, avant) { return avant(q, r); }); });
    exo.consigne = function (q, champ) { return C.ps(page(q).texte, champ); };
    exo.explication = function (q) { return C.ps(page(q).exp); };
    autour('figure', function (p, q, zone, champ) {
      const sur = p.items.some(function (i) { return i.genre === 'point'; }), montrer = function (f) { zone.hidden = false; zone.textContent = ''; f(zone); };
      if (sur) zone.append(champ('repere')); else if (p.fig) montrer(p.fig); else zone.hidden = true;
      return { bloquer: function () {
        if (!p.apres || sur) return;
        montrer(p.apres);
        if (!p.fig && zone.querySelector) { const svg = zone.querySelector('svg'); if (svg) svg.style.maxHeight = '40vh'; } // dessin ajouté au-dessus du texte : il laisse voir la correction
      } };
    });
    delete exo.page;
    return exo;
  };

  /* ---------- Dessins ---------- */

  C.repere = function (x, y, o) { // graduations : seul 1 est écrit, comme dans l'original
    const axe = function (l, nom) { return { min: l[0], max: l[1], pas: 1, ecrire: [1], nom: nom }; };
    return Object.assign({ x: axe(x, 'x'), y: axe(y, 'y'), origine: 'O', norme: true }, o);
  };
  C.GRAND = [[-13, 13], [-12, 12]];
  C.points2 = function (P) { return Object.keys(P).map(function (n) { return ['point', P[n][0], P[n][1], n]; }); };
  // Repère juste assez grand pour les points P : { A: [x, y] }
  C.autour = function (P, objets) {
    const noms = Object.keys(P), borne = function (k) { const l = noms.map(function (n) { return P[n][k]; }).concat(0); return [Math.floor(Math.min.apply(null, l)) - 2, Math.ceil(Math.max.apply(null, l)) + 2]; };
    const x = borne(0), y = borne(1), large = Math.max(x[1] - x[0], y[1] - y[0]);
    const elargir = function (l) { while (l[1] - l[0] < large * .7) { l[0]--; l[1]++; } return l; };
    const r = C.repere(elargir(x), elargir(y), { objets: (objets || []).concat(C.points2(P)) });
    if (large > 32) [r.x, r.y].forEach(function (a) { a.pas = 5; a.ecrire = [5]; a.min = 5 * Math.floor(a.min / 5); a.max = 5 * Math.ceil(a.max / 5); });
    return function (zone) { MEP.dessinerRepere(zone, r); };
  };
  C.dessin = function (r) { return function (zone) { MEP.dessinerRepere(zone, r); }; };
  // Deux points d'un axe, rangés, sans échelle : [nom, abscisse] ; milieu facultatif
  C.axe = function (a, b, milieu) {
    return function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 720 110', role: 'img', 'aria-label': 'Axe gradué : ' + a[0] + ' à gauche, ' + b[0] + ' à droite' }, zone);
      MEP.svg('path', { 'class': 'trait', d: 'M40 55H690m-12 -7l12 7l-12 7' }, svg);
      [[a, 200], [b, 520]].concat(milieu ? [[milieu, 360]] : []).forEach(function (l) {
        MEP.svg('path', { 'class': 'trait epais', d: 'M' + l[1] + ' 45v20' }, svg);
        MEP.texteSvg(svg, l[1], 24, l[0][0], 'lettre');
        if (l[0][1] !== '') MEP.texteSvg(svg, l[1], 88, l[0][1]);
      });
      if (milieu) { V.coder(svg, [200, 55], [360, 55], 2); V.coder(svg, [360, 55], [520, 55], 2); }
    };
  };
  // Figure à l'échelle, sans repère. f : options de V.dessiner, sans P
  C.schema = function (P, f, cercle) {
    return function (zone) {
      const noms = Object.keys(P), l = 740, h = 280, bord = 40, x = noms.map(function (n) { return P[n][0]; }), y = noms.map(function (n) { return P[n][1]; });
      if (cercle) { x.push(cercle[0] - cercle[2], cercle[0] + cercle[2]); y.push(cercle[1] - cercle[2], cercle[1] + cercle[2]); }
      const mx = Math.min.apply(null, x), Mx = Math.max.apply(null, x), my = Math.min.apply(null, y), My = Math.max.apply(null, y), k = Math.min((l - 2 * bord) / (Mx - mx), (h - 2 * bord) / (My - my)), Q = {};
      const la = function (p) { return [l / 2 + k * (p[0] - (mx + Mx) / 2), h / 2 - k * (p[1] - (my + My) / 2)]; };
      noms.forEach(function (n) { Q[n] = la(P[n]); });
      V.dessiner(zone, Object.assign({ P: Q, taille: [l, h] }, cercle ? { fond: function (svg) { const c = la(cercle); MEP.svg('circle', { 'class': 'trait', cx: c[0], cy: c[1], r: k * cercle[2], fill: 'none' }, svg); } } : {}, f));
    };
  };

  /* ---------- Calculs montrés dans les corrections et les aides ---------- */

  C.calculVecteur = function (nom, a, b) { // coordonnées du vecteur ; a et b : [x, y]
    const s = nom, d = [b[0] - a[0], b[1] - a[1]];
    return ['$x_' + s[1] + '−x_' + s[0] + ' = ' + C.n(b[0]) + '−' + C.par(a[0]) + ' = ' + C.n(d[0]) + '$ et $y_' + s[1] + '−y_' + s[0] + ' = ' + C.n(b[1]) + '−' + C.par(a[1]) + ' = ' + C.n(d[1]) + '$.', 'Donc [[$vec(' + nom + ')$(' + C.n(d[0]) + NB + ';' + NB + C.n(d[1]) + ')]].'];
  };
  // Quatre points tirés comme en 2G4s2ex7 et 2G4s3ex5 : CD = AB, ou presque (une unité de plus sur un axe ou sur les deux). Jamais trois points alignés.
  C.quatre = function (numero, alea, depart, xs, ys, special) {
    const H1 = [0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0], H2 = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0], t = depart + numero;
    for (;;) {
      const a = [special && numero === 9 ? -12 : special && numero === 10 ? 11 : xs[numero - 1], ys[numero - 1]], dix = special && numero === 10;
      const g = dix ? 16 : alea.entier(1, 6), h = dix ? 3 : alea.entier(0, 6), v = [a[0] > 0 ? -g : g, a[1] > 0 ? -h : h];
      const w = dix ? [-alea.entier(2, 4), 0] : [alea.entier(5, 7) * (special && numero === 9 ? 1 : alea.signe()), 0];
      w[1] = alea.entier(1, 4) * alea.signe();
      const b = [a[0] + v[0], a[1] + v[1]], c = [a[0] + w[0], a[1] + w[1]], s = special && numero === 8 ? -1 : 1, d = [c[0] + s * v[0] + (s > 0 ? H1[t] : 0), c[1] + s * v[1] + (s > 0 ? H2[t] : 0)];
      const aligne = function (p, q, r) { return (q[0] - p[0]) * (r[1] - p[1]) === (q[1] - p[1]) * (r[0] - p[0]); };
      if (!aligne(a, b, c) && !aligne(a, b, d) && !aligne(a, c, d) && !aligne(b, c, d)) return { a: a, b: b, c: c, d: d, egaux: d[0] - c[0] === v[0] && d[1] - c[1] === v[1] };
    }
  };
  C.calculMilieu = function (m, a, b, noms) { // m : nom du milieu ; noms : ceux des extrémités, 'AB'
    const l = function (c, k) { return '$' + c + '_' + m + ' = (' + c + '_' + noms[0] + '+' + c + '_' + noms[1] + ')/2 = (' + C.n(a[k]) + '+' + C.par(b[k]) + ')/2 = ' + C.n(C.demi(a[k] + b[k])) + '$'; };
    return [l('x', 0), l('y', 1)];
  };
  C.aideVecteur = function (zone) {
    C.dire(zone, 'Le vecteur $vec(EF)$ avec [[E($x_E$ ; $y_E$)]] et [[F($x_F$ ; $y_F$)]] a pour coordonnées [[($x_F−x_E$ ; $y_F−y_E$)]] : on enlève les coordonnées de l’origine à celles de l’extrémité.',
      'Exemple avec ' + C.pt('E', 5, -1) + ' et ' + C.pt('F', 3, 4) + ' :', '$x_F−x_E = 3−5 = −2$ et $y_F−y_E = 4−(−1) = 4+1 = 5$.', 'Donc [[$vec(EF)$(−2' + NB + ';' + NB + '5)]].');
  };
  C.aideMilieu = function (zone) {
    C.dire(zone, 'L’abscisse du milieu K du segment [EF] est la moyenne des abscisses de E et de F ; son ordonnée est la moyenne de leurs ordonnées :', '$x_K = (x_E+x_F)/2$ et $y_K = (y_E+y_F)/2$.',
      'Exemple avec ' + C.pt('E', 3, -8) + ' et ' + C.pt('F', 4, 2) + ' :', '$x_K = (3+4)/2 = 3,5$ et $y_K = (−8+2)/2 = −6/2 = −3$.', 'Donc K(3,5' + NB + ';' + NB + '−3).');
  };
})(typeof window !== 'undefined' ? window : global);
