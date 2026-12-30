/*
 * exercices/communs/4G2s2demontrer.js — démonstrations suivies des théorèmes des milieux (4G2s2ex3, 4G2s2ex4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const M = MEP.demontrer4G2 = MEP.demontrer4G2 || {};
  M.modules = ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s2demontrer'];
  M.PROPRIETES = ['est-para-cotes-paralleles', 'est-para-deux-cotes', 'est-para-cotes-egaux', 'est-para-diagonales', 'est-para-angles'];

  // Une seule figure pour toute la partie. Rôles : U sur [AB], V sur [AC], K symétrique de U par rapport à V.
  // sens 0 : U = I, V = J ; sens 1 : les rôles de B et C, de I et J sont échangés.
  M.preparer = function (alea) {
    const T = MEP.t4, l = alea.parmi(3, 'ABCDEF'.split('')), m = alea.parmi(3, 'IJKL'.split(''));
    const L = T.cotes(alea, 60, 90, 1), P = T.triangle(alea, L[0], L[1], L[2], [0, 0, 340, 230]), G = MEP.g3;
    P.U = G.milieu(P.A, P.B); P.V = G.milieu(P.A, P.C); P.K = [2 * P.V[0] - P.U[0], 2 * P.V[1] - P.U[1]];
    Object.keys(P).forEach(function (n) { P[n] = [Math.round(P[n][0]), Math.round(P[n][1])]; });
    return { n: { A: l[0], B: l[1], C: l[2], U: m[0], V: m[1], K: m[2] }, P: P, ordre: alea.melange(M.PROPRIETES) };
  };
  M.tirer = function (numero, partie) { return Object.assign({ numero: numero }, partie.serie); };
  // Remplace les rôles entre dièses : #AB# ; le reste du texte ne change pas.
  M.dire = function (q, t) { return t.replace(/#([^#]+)#/g, function (_, n) { return M.nom(q, n); }); };
  M.nom = function (q, t) { return t.split('').map(function (r) { return q.n[r] || r; }).join(''); };

  // Une place : { genre: 'mot' | 'droite' | 'longueur' | 'nombre' | 'propriete', juste: [rôles ou mots], plus_tard: [rôles] }
  M.juger = function (q, places, r) {
    const codes = {};
    Object.keys(places).forEach(function (n) {
      const p = places[n], v = r[n];
      if (!v) codes[n] = 'vide';
      else if (p.genre === 'propriete') codes[n] = v === p.juste[0] ? 'juste' : 'propriete';
      else if (p.genre === 'mot') codes[n] = MEP.comparerMot(v, p.juste);
      else if (p.genre === 'nombre') codes[n] = v === p.juste[0] ? 'juste' : 'faux';
      else {
        const lu = p.genre === 'droite' ? (/^\(([A-Z])([A-Z])\)$/.exec(v) || []).slice(1).join('') : /^[A-Z]{2}$/.test(v) ? v : '';
        const pareil = function (a) { return MEP.g3.memesLettres(M.nom(q, a), lu); };
        codes[n] = !lu ? (p.genre === 'droite' ? 'droite' : 'longueur') : lu[0] === lu[1] ? 'double' : p.juste.some(pareil) ? 'juste' : (p.plus_tard || []).some(pareil) ? 'plus_tard' : 'faux';
      }
    });
    return codes;
  };
  const REMARQUES = ['accent', 'droite', 'longueur', 'double', 'plus_tard'];
  M.verifier = function (q, places, r) {
    const noms = Object.keys(places), c = M.juger(q, places, r), vides = noms.filter(function (n) { return c[n] === 'vide'; }).length;
    if (vides) return vides === noms.length ? 'vide' : 'incomplet';
    const fausses = M.fautes(q, places, r), lues = noms.map(function (n) { return c[n]; }).filter(function (x) { return REMARQUES.indexOf(x) >= 0; });
    if (lues.length && lues[0] !== 'accent' && (lues[0] !== 'plus_tard' || !fausses.length)) return lues[0];
    if (fausses.length) return fausses.length > 1 ? 'plusieurs' : c[fausses[0]];
    return lues[0] || 'juste';
  };
  M.fautes = function (q, places, r) { const c = M.juger(q, places, r); return Object.keys(places).filter(function (n) { return c[n] === 'faux' || c[n] === 'propriete'; }); };
  M.solution = function (q, places) {
    const s = {};
    Object.keys(places).forEach(function (n) { const p = places[n], a = p.juste[0]; s[n] = p.genre === 'droite' ? '(' + M.nom(q, a) + ')' : p.genre === 'longueur' ? M.nom(q, a) : a; });
    return s;
  };
  M.exemples = function (q, places) {
    const s = M.solution(q, places), noms = Object.keys(places), l = [], AK = q.faux || 'AK', AA = AK[0] + AK[0], avec = function (n, v) { const o = {}; o[n] = v; return Object.assign({}, s, o); };
    noms.forEach(function (n) {
      const p = places[n], u = noms.length > 1;
      if (p.genre === 'propriete') l.push([avec(n, q.ordre.filter(function (x) { return x !== s[n]; })[0]), 'propriete']);
      if (p.genre === 'mot') { l.push([avec(n, 'centre'), 'faux']); if (s[n] === 'parallélogramme') l.push([avec(n, 'parallelogramme'), 'accent']); }
      if (p.genre === 'droite') l.push([avec(n, '(' + M.nom(q, AK) + ')'), 'faux'], [avec(n, M.nom(q, AK)), 'droite']);
      if (p.genre === 'longueur') l.push([avec(n, M.nom(q, AK)), 'faux'], [avec(n, '[' + M.nom(q, AK) + ']'), 'longueur'], [avec(n, M.nom(q, AA)), 'double']);
      if (p.plus_tard) l.push([avec(n, M.nom(q, p.plus_tard[0])), 'plus_tard']);
      if (p.genre === 'nombre') l.push([avec(n, '4'), 'faux']);
      if (u) l.push([avec(n, ''), 'incomplet']);
    });
    if (noms.length > 1) { const f = {}; noms.slice(0, 2).forEach(function (n) { const g = places[n].genre; f[n] = g === 'propriete' ? q.ordre.filter(function (x) { return x !== s[n]; })[0] : g === 'mot' ? 'centre' : g === 'nombre' ? '4' : g === 'droite' ? '(' + M.nom(q, AK) + ')' : M.nom(q, AK); }); l.push([Object.assign({}, s, f), 'plusieurs']); }
    return l;
  };
  M.saisie = function (q, places) {
    const champs = {}, l = [], lettres = Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), livre = {};
    Object.keys(places).forEach(function (n) {
      const g = places[n].genre;
      if (g === 'propriete') { livre[n] = { etiquette: 'Propriété' }; return; }
      champs[n] = g === 'mot' ? { touches: function () { return MEP.TOUCHES.lettres; }, max: 16, classe: 'mot-libre', etiquette: 'Mot à écrire' } : g === 'nombre' ? { touches: '1234567890'.split(''), max: 2, etiquette: 'Nombre' } :
        { touches: lettres.concat('(', ')', '[', ']'), max: 4, majuscules: true, etiquette: g === 'droite' ? 'Nom de la droite' : 'Longueur' };
    });
    if (Object.keys(champs).length) l.push({ type: 'champs', touches: lettres, champs: champs });
    if (Object.keys(livre).length > 1) l.push({ type: 'demonstration:propriete', champs: livre, proprietes: q.ordre });
    else if (places.p) l.push({ type: 'demonstration:propriete', nom: 'p', proprietes: q.ordre });
    return l;
  };
  M.REMARQUES = {
    vide: 'Il faut écrire une réponse !', incomplet: 'Il faut compléter toutes les réponses !', accent: 'Il manque un accent !',
    droite: 'Une droite se note avec deux points entre parenthèses !', longueur: 'Une longueur se note avec deux lettres, sans parenthèses ni crochets !', double: 'Tu as écrit deux fois le même point !',
    plus_tard: 'C’est vrai, mais ce n’est pas ce que dit cette étape : utilise seulement ce qui est écrit juste avant !'
  };
  M.MESSAGES = { faux: 'Faux !', propriete: 'Faux ! Ce n’est pas la bonne propriété !', plusieurs: function (q, r) { return 'Faux ! Plusieurs réponses sont fausses !'; } };
  // depart 'milieux' : U et V sont les milieux ; 'parallele' : V est un milieu et (UV) est parallèle à (BC).
  M.figure = function (zone, q, depart) {
    const P = {}, n = function (r) { return M.nom(q, r); }, m = {}, milieu = depart === 'milieux' || q.numero === 6;
    Object.keys(q.P).forEach(function (r) { P[q.n[r]] = q.P[r]; });
    if (milieu) { m[n('AU')] = 2; m[n('UB')] = 2; }
    m[n('AV')] = 3; m[n('VC')] = 3; m[n('UV')] = 1; m[n('VK')] = 1;
    MEP.preuves4G2.figure(zone, { points: P, segments: ['AB', 'BC', 'CA', 'UK', 'AK', 'KC'].map(n), marques: m, titre: 'Triangle ' + n('ABC') + ' et point ' + n('K') });
  };
  M.serrer = function (x, b) { return MEP.html('span', { style: 'white-space:nowrap' }, [x, b]); };
  M.lignes = function (q, l) { return l.map(function (t) { return MEP.preuves4G2.p(M.dire(q, t)); }); };
  M.aide = function (zone, theoreme) {
    const h = MEP.html;
    zone.append(h('p', {}, 'À chaque étape, utilise seulement ce qui est écrit au-dessus.'),
      h('ul', {}, ['Tu cherches une propriété ? Regarde ce que l’on sait : des diagonales, des côtés parallèles, des côtés égaux ? Choisis la propriété dont le début (« si ») dit la même chose.',
        'Tu sais qu’un quadrilatère est un parallélogramme ? Alors ses côtés opposés sont parallèles et de même longueur.',
        'Un point est le milieu d’un segment ? Alors il partage ce segment en deux longueurs égales.'].map(function (t) { return h('li', {}, t); })),
      h('p', {}, 'Exemple : RSTU est un parallélogramme. Donc (RS) est parallèle à (UT), et RS = UT.'));
    MEP.preuves4G2.figure(zone, { points: { R: [0, 0], S: [230, 20], T: [290, 130], U: [60, 110] }, segments: ['RS', 'ST', 'TU', 'UR'], marques: { RS: 1, UT: 1 }, classe: 'schema', titre: 'Parallélogramme RSTU' });
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
