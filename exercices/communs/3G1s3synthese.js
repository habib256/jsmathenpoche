/*
 * exercices/communs/3G1s3synthese.js — une même figure pour cinq questions : Thalès, Pythagore, longueur, angle, aire (3G1s4ex4 et ex5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// q : { papillon, cas, k (dixièmes), n: lettres, u: unité, L: longueurs en centièmes, P: points, numero, choix, ordre }
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const S = MEP.synthese3G1s3 = MEP.synthese3G1s3 || {};
  const NB = String.fromCharCode(160);
  const TRIPLETS = [[3, 4, 5], [8, 15, 17], [20, 21, 29], [28, 45, 53], [33, 56, 65]];
  // V : point commun ; g et p : points du grand et du petit triangle (ou des deux triangles opposés) ; X : angle droit ; T et t : les deux triangles.
  S.config = function (q) {
    if (q.papillon) return { V: 'C', g: ['A', 'B'], p: ['D', 'E'], X: q.cas ? 'C' : 'A', hyp: q.cas ? 'AB' : 'BC', legs: q.cas ? ['AC', 'BC'] : ['AB', 'AC'], T: 'ABC', t: 'CDE', par: ['AB', 'DE'], donnees: ['AD', 'AC', 'BC', 'CE', 'AB'], ask: 'DE', angles: q.cas ? ['ABC', 'BAC'] : ['ABC', 'ACB'] };
    return q.cas ? { V: 'E', g: ['C', 'D'], p: ['A', 'B'], X: 'C', hyp: 'DE', legs: ['CD', 'CE'], T: 'CDE', t: 'EAB', par: ['AB', 'CD'], donnees: ['AE', 'CE', 'BE', 'CD', 'DE'], ask: 'AB', angles: ['CDE', 'CED'] }
      : { V: 'C', g: ['E', 'D'], p: ['A', 'B'], X: 'C', hyp: 'DE', legs: ['CD', 'CE'], T: 'CDE', t: 'CAB', par: ['AB', 'DE'], donnees: ['AC', 'CE', 'BC', 'CD', 'DE'], ask: 'AB', angles: ['CDE', 'CED'] };
  };
  const cle = function (a, b) { return (b === undefined ? a : a + b).split('').sort().join(''); };
  S.L = function (q, r) { return q.L[cle(r)]; };

  S.tirer = function (alea, papillon) {
    const q = { papillon: papillon, cas: alea.entier(0, 1), k: alea.un([3, 4, 6, 7, 8]), n: {}, u: alea.un(['dm', 'm']), L: {} };
    const l = alea.parmi(5, 'ABCDEFGHLNPSR'.split('')); 'ABCDE'.split('').forEach(function (r, i) { q.n[r] = l[i]; });
    const t = alea.un(TRIPLETS), m = alea.entier(Math.ceil(80 / t[2]), Math.floor(330 / t[2])) * 10, c = S.config(q), petits = alea.melange([t[0], t[1]]), met = function (r, v) { q.L[cle(r)] = v; };
    met(c.hyp, t[2] * m); met(c.legs[0], petits[0] * m); met(c.legs[1], petits[1] * m);
    [0, 1].forEach(function (i) { const v = S.L(q, c.V + c.g[i]); met(c.V + c.p[i], v * q.k / 10); met(c.p[i] + c.g[i], papillon ? v + v * q.k / 10 : v - v * q.k / 10); });
    met(c.ask, S.L(q, c.par.filter(function (x) { return x !== c.ask; })[0]) * q.k / 10);
    // Figure à l'échelle, tournée au hasard.
    const T = MEP.t4, autres = c.T.split('').filter(function (r) { return r !== c.X; }), a = alea.un([0, 90, 180, 270]) + alea.un([-12, -8, 8, 12, 20]), s = alea.signe(), P = {};
    P[c.X] = [0, 0]; P[autres[0]] = MEP.polaire(0, 0, S.L(q, c.X + autres[0]), a); P[autres[1]] = MEP.polaire(0, 0, S.L(q, c.X + autres[1]), a + s * 90);
    [0, 1].forEach(function (i) { P[c.p[i]] = T.sur(P[c.V], P[c.g[i]], (papillon ? -1 : 1) * q.k / 10); });
    const noms = Object.keys(P), f = MEP.g3.cadrer(noms.map(function (r) { return P[r]; }), [0, 0, 330, 260]);
    q.P = {}; noms.forEach(function (r, i) { q.P[r] = T.arrondi(f[i]); });
    q.ordre = alea.melange([0, 1, 2, 3]); // ordre des propriétés dans le menu
    return q;
  };

  /* ---------- Textes ---------- */

  S.n = function (q, r) { return MEP.t4.nom(q, r); };
  S.v = function (q, r) { return MEP.decimal(S.L(q, r), 2).texte(); };
  S.donnees = function (q) { return MEP.thales3G1s3.p('Données : ' + MEP.t4.liste(S.config(q).donnees.map(function (r) { return MEP.t4.egal(S.n(q, r), S.v(q, r) + NB + q.u); })) + '.'); };
  S.figure = function (q, zone) {
    const c = S.config(q), n = function (r) { return S.n(q, r); };
    const segments = q.papillon ? [c.g[0] + c.p[0], c.g[1] + c.p[1], 'AB', 'DE'] : ['CD', 'DE', 'CE', 'AB'];
    MEP.preuves4G2.figure(zone, { points: MEP.t4.renommer(q, q.P), segments: segments.map(n), titre: (q.papillon ? 'Les droites (' + n('AD') + ') et (' + n('BE') + ') se coupent en ' + n('C') : 'Triangle ' + n('CDE') + ', ' + n('A') + ' sur [' + n(c.V + c.g[0]) + '] et ' + n('B') + ' sur [' + n(c.V + c.g[1]) + ']') });
  };

  /* ---------- Questions 1 et 2 : choisir une propriété, puis compléter ---------- */

  S.menu = function (q) {
    const l = q.numero === 1 ? [['thales', 'la réciproque de Thalès'], ['angles', q.papillon ? 'des angles alternes-internes' : 'des angles correspondants'], ['perp', 'des droites perpendiculaires']].concat(q.papillon ? [] : [['trapeze', 'un trapèze']])
      : [['pythagore', 'la réciproque de Pythagore'], ['somme', 'la somme des angles d’un triangle'], ['perp', 'perpendiculaires et parallèles']];
    return q.ordre.map(function (i) { return l[i]; }).filter(Boolean);
  };
  S.selon = function (q) {
    const K = MEP.thales3G1s3, c = S.config(q), n = function (r) { return S.n(q, r); }, p = K.p, d = function (r) { return '(' + n(r) + ')'; }, cote = function (champ, x) { return K.serre(['(', champ(x), ')']); };
    const fin = d(c.par[0]) + ' et ' + d(c.par[1]) + ' sont parallèles.', suite = function (champ, x) { return K.serre([champ(x + '1'), ', ', champ(x + '2'), ', ', champ(x + '3')]); };
    const chapeau = function (champ, x) { return K.serre(['angle ', champ(x)]); };
    const textes = q.numero === 1 ? {
      thales: function (champ) { return [p(['Les points ', suite(champ, 'a'), ' et les points ', suite(champ, 'b'), ' sont alignés dans le même ordre.']), p(['De plus, ', K.serre([MEP.fraction(champ('n1'), champ('d1')), ' = ', MEP.fraction(champ('n2'), champ('d2'))]), ', donc, d’après la réciproque de la propriété de Thalès, les droites ' + fin])]; },
      angles: function (champ) { return [p(['Les angles ', K.serre([champ('g1'), ' et ', champ('g2')]), ' sont de même mesure. Or, si deux droites coupées par une sécante forment deux angles ' + (q.papillon ? 'alternes-internes' : 'correspondants') + ' de même mesure, alors ces droites sont parallèles. Donc ' + fin])]; },
      perp: function (champ) { return [p([cote(champ, 'p1'), ' est perpendiculaire à ', cote(champ, 'p2'), ' et ', cote(champ, 'p3'), ' est perpendiculaire à ', cote(champ, 'p4'), '. Or, si deux droites sont perpendiculaires à une même droite, alors ces deux droites sont parallèles. Donc ' + fin])]; },
      trapeze: function (champ) { return [p(['Le quadrilatère ', champ('t1'), ' est un trapèze de bases ', K.serre(['[', champ('t2'), ']']), ' et ', K.serre(['[', champ('t3'), ']']), '. Donc les droites ' + fin])]; }
    } : {
      pythagore: function (champ) { return [p(['Si le triangle ' + n(c.T) + ' est rectangle, alors son hypoténuse est ', K.serre(['[', champ('h1'), ']']), '.']), p(['On calcule et on vérifie que ', K.serre([champ('h2'), '² = ', champ('c1'), '² + ', champ('c2'), '²'])]), p('Donc, d’après la réciproque de la propriété de Pythagore, le triangle ' + n(c.T) + ' est rectangle en ' + n(c.X) + '.')]; },
      somme: function (champ) { return [p(['Dans le triangle ' + n(c.T) + ', la somme des trois angles ', K.serre([champ('s1'), ', ']), K.serre([champ('s2'), ' et ']), champ('s3'), ' est égale à 180°.']), p([chapeau(champ, 's4'), ' = 180° − (somme des deux autres) = 90°. Donc le triangle ' + n(c.T) + ' est rectangle en ' + n(c.X) + '.'])]; },
      perp: function (champ) { return [p([cote(champ, 'p1'), ' est perpendiculaire à ', cote(champ, 'p2'), ' et ', cote(champ, 'p3'), ' est parallèle à ', cote(champ, 'p4'), '. Or, si deux droites sont parallèles et si une troisième droite est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre. Donc le triangle ' + n(c.T) + ' est rectangle en ' + n(c.X) + '.'])]; }
    };
    if (q.papillon) delete textes.trapeze;
    return { champ: 'prop', valeurs: textes };
  };
  const NOMS = { 1: ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'n1', 'd1', 'n2', 'd2', 'g1', 'g2', 'p1', 'p2', 'p3', 'p4', 't1', 't2', 't3'], 2: ['h1', 'h2', 'c1', 'c2', 's1', 's2', 's3', 's4', 'p1', 'p2', 'p3', 'p4'] };
  S.saisie = function (q) {
    if (q.numero > 2) return { type: 'champs', touches: '1234567890'.split('').concat(q.numero === 4 ? [] : ','), max: 9, etiquette: 'Réponse' };
    const lettres = 'ABCDE'.split('').map(function (r) { return q.n[r]; }).sort(), champs = { prop: { choix: S.menu(q), etiquette: 'Propriété utilisée' } };
    NOMS[q.numero].filter(function (x) { return q.numero === 2 || !q.papillon || x[0] !== 't'; }).forEach(function (x) {
      const f = x[0], point = f === 'a' || f === 'b', angle = f === 'g' || f === 's';
      champs[x] = { max: point ? 1 : angle ? 3 : x === 't1' ? 4 : 2, etiquette: point ? 'Nom d’un point' : angle ? 'Nom d’un angle' : x === 't1' ? 'Nom du quadrilatère' : f === 'p' ? 'Nom d’une droite' : f === 't' || x === 'h1' ? 'Nom d’un segment' : 'Nom d’une longueur' };
      if (point) champs[x].classe = 'chiffre';
    });
    return { type: 'champs', touches: lettres, majuscules: true, avance: true, champs: champs, selon: S.selon(q) };
  };
  S.vide = function (q) { const o = { prop: '' }; Object.keys(S.saisie(q).champs).forEach(function (x) { o[x] = ''; }); return o; };
  const remplir = function (q, o) { return Object.assign(S.vide(q), o); };

  S.solution = function (q) {
    const c = S.config(q), n = function (r) { return S.n(q, r); };
    if (q.numero === 1) {
      const o = { prop: 'thales' };
      [0, 1].forEach(function (i) { const s = q.papillon ? c.g[i] + c.V + c.p[i] : c.V + c.p[i] + c.g[i]; n(s).split('').forEach(function (l, j) { o['ab'[i] + (j + 1)] = l; }); o['n' + (i + 1)] = n(c.V + c.p[i]); o['d' + (i + 1)] = n(c.V + c.g[i]); });
      return remplir(q, o);
    }
    if (q.numero === 2) return remplir(q, { prop: 'pythagore', h1: n(c.hyp), h2: n(c.hyp), c1: n(c.legs[0]), c2: n(c.legs[1]) });
    const o = S.calcul(q); return MEP.saisi(MEP.arrondiReel(o.c, o.rang)).replace(/\s/g, '');
  };
  // Lettres écrites -> rôles ('' si une lettre n'est pas sur la figure).
  const roles = function (q, t) { const inverse = {}; Object.keys(q.n).forEach(function (r) { inverse[q.n[r]] = r; }); return String(t).split('').map(function (l) { return inverse[l] || '?'; }).join(''); };
  S.juger = function (q, r) { // { code, fautes }
    const c = S.config(q), etat = MEP.etatSelon(S.selon(q), r);
    if (etat) return { code: etat, fautes: [] };
    const bonne = q.numero === 1 ? 'thales' : 'pythagore';
    if (r.prop !== bonne) return { code: q.numero === 1 ? 'propriete' : 'rectangle', fautes: ['prop'] };
    const R = {}; Object.keys(r).forEach(function (x) { R[x] = x === 'prop' ? '' : roles(q, r[x]); });
    if (q.numero === 2) {
      const f = [], h = cle(c.hyp), l = c.legs.map(function (x) { return cle(x); });
      if (cle(R.h1) !== h) f.push('h1');
      if (cle(R.h2) !== h) f.push('h2');
      if (l.indexOf(cle(R.c1)) < 0) f.push('c1');
      if (l.indexOf(cle(R.c2)) < 0 || cle(R.c1) === cle(R.c2)) f.push('c2');
      return { code: f.length ? 'pythagore' : 'juste', fautes: f };
    }
    const ligne = function (i) { return c.V + c.p[i] + c.g[i]; }, a = R.a1 + R.a2 + R.a3, b = R.b1 + R.b2 + R.b3, est = function (x, i) { return cle(x) === cle(ligne(i)); }, f = [];
    const s = est(a, 1) || est(b, 0) ? 1 : 0; // la deuxième droite est écrite en premier
    if (!est(a, s)) f.push('a1', 'a2', 'a3');
    if (!est(b, 1 - s)) f.push('b1', 'b2', 'b3');
    const points = f.length;
    // Rapports : n1/d1 = n2/d2
    const sur = function (x) { return [0, 1].filter(function (i) { return x.length === 2 && x[0] !== x[1] && x.split('').every(function (y) { return ligne(i).indexOf(y) >= 0; }); }).length > 0; };
    const e = [R.n1, R.d1, R.n2, R.d2].map(function (x) { return cle(x); }), th = function (i, sens) { const l = [cle(c.V, c.p[i]), cle(c.V, c.g[i])]; return sens ? l : l.reverse(); };
    const juste = [true, false].some(function (sens) { return [0, 1].some(function (i) { return e.join() === th(i, sens).concat(th(1 - i, sens)).join(); }); });
    const vraie = !juste && e.every(sur) && e[0] !== e[1] && q.L[e[0]] * q.L[e[3]] === q.L[e[1]] * q.L[e[2]] && !(e[0] === e[2] && e[1] === e[3]);
    if (!juste && !vraie) f.push('n1', 'd1', 'n2', 'd2');
    if (f.length) return { code: points && !juste && !vraie ? 'plusieurs' : points ? 'points' : 'rapports', fautes: f };
    const image = {}; image[c.V] = c.V; [0, 1].forEach(function (i) { image[c.p[i]] = c.p[1 - i]; image[c.g[i]] = c.g[1 - i]; });
    if (a.split('').map(function (x) { return image[x]; }).join('') !== b) return { code: 'ordre', fautes: [] };
    return { code: vraie ? 'autre' : 'juste', fautes: [] };
  };

  /* ---------- Questions 3 à 5 : un nombre ---------- */

  S.angle = function (q) { return S.config(q).angles[q.choix]; };
  S.aire = function (q) { const c = S.config(q); return MEP.decimal(S.L(q, c.legs[0]) * S.L(q, c.legs[1]) / 2, 4); };
  S.rapport = function (q) { return MEP.saisi(MEP.decimal(q.k, 1)); };
  S.calcul = function (q) {
    const c = S.config(q), v = function (r) { return MEP.saisi(MEP.decimal(S.L(q, r), 2)); };
    if (q.numero === 3) return { c: v(c.ask), rang: 2, tolerance: null };
    if (q.numero === 4) { const s = S.angle(q)[1]; return { c: 'asin(' + v(c.T.replace(s, '')) + '/' + v(c.hyp) + ')', rang: 0, tolerance: '1' }; }
    return { c: MEP.saisi(S.aire(q)) + '×' + S.rapport(q) + '²', rang: 2, tolerance: '0,01' };
  };
  S.exact = function (q) { const o = S.calcul(q), n = MEP.reel(o.c); return n.egale(MEP.reel(MEP.saisi(n.arrondi(o.rang)))); };
  S.verifier = function (q, r) {
    if (q.numero < 3) return S.juger(q, r).code;
    if (!r) return 'vide';
    const l = MEP.lireNombre(r).valeur;
    if (!l) return 'ecriture';
    const o = S.calcul(q), t = MEP.saisi(l), pres = function (c) { return MEP.comparerReels(t, c, o.tolerance && !(q.numero === 5 && S.exact(q)) ? { tolerance: o.tolerance } : {}) === 'juste'; };
    if (pres(o.c)) return 'juste';
    return q.numero === 5 ? pres(MEP.saisi(S.aire(q)) + '×' + S.rapport(q)) ? 'carre' : 'aire' : q.numero === 4 ? 'angle' : 'longueur';
  };
  S.fautes = function (q, r) { return q.numero < 3 ? S.juger(q, r).fautes : ['reponse']; };
  S.remarques = { vide: function (q) { return q.numero < 3 ? 'Il faut choisir une propriété, puis compléter la démonstration !' : 'Il faut saisir une réponse !'; } };
  S.messages = {
    propriete: function (q, r) { return r.prop === 'trapeze' ? 'Faux ! Pour savoir que c’est un trapèze, il faudrait déjà savoir que les droites sont parallèles.' : r.prop === 'perp' ? 'Faux ! On ne connaît pas de droites perpendiculaires.' : 'Faux ! On ne connaît la mesure d’aucun angle.'; },
    rectangle: function (q, r) { return r.prop === 'perp' ? 'Faux ! On ne connaît pas encore de droites perpendiculaires.' : 'Faux ! On ne connaît la mesure d’aucun angle.'; }
  };
  S.exemples = function (q) {
    const s = S.solution(q), avec = function (o) { return Object.assign({}, s, o); };
    if (q.numero === 1) {
      const n = function (r) { return S.n(q, r); }, l = [
        [remplir(q, { prop: 'angles', g1: n('ABC'), g2: n('CDE') }), 'propriete'], [remplir(q, { prop: 'perp', p1: n('AB'), p2: n('CD'), p3: n('DE'), p4: n('CD') }), 'propriete'], [avec({ a1: '' }), 'incomplet'],
        [avec({ a1: s.b1, a2: s.b2, a3: s.b3, b1: s.a1, b2: s.a2, b3: s.a3 }), 'juste'], [avec({ a1: s.a3, a3: s.a1, b1: s.b3, b3: s.b1 }), 'juste'], [avec({ a1: s.a2, a2: s.a1 }), 'ordre'], [avec({ n1: s.d1, d1: s.n1, n2: s.d2, d2: s.n2 }), 'juste'],
        [avec({ d1: s.n2, n2: s.d1 }), 'autre'], [avec({ b1: s.a1, b2: s.a2, b3: s.a3 }), 'points'], [avec({ n1: s.d1, d1: s.n1 }), 'rapports'], [avec({ b1: s.a1, b2: s.a2, b3: s.a3, n1: s.d1, d1: s.n1 }), 'plusieurs']];
      if (!q.papillon) l.push([remplir(q, { prop: 'trapeze', t1: n('ABCD'), t2: n('AB'), t3: n('DE') }), 'propriete']);
      return l;
    }
    if (q.numero === 2) return [[remplir(q, { prop: 'somme', s1: s.h1 + s.c1[0], s2: s.h1 + s.c1[1], s3: s.h1 + s.c2[0], s4: s.h1 + s.c2[1] }), 'rectangle'], [remplir(q, { prop: 'perp', p1: s.c1, p2: s.c2, p3: s.c1, p4: s.c2 }), 'rectangle'], [avec({ c1: s.c2, c2: s.c1 }), 'juste'], [avec({ h2: s.c1, c1: s.h2 }), 'pythagore'], [avec({ c2: '' }), 'incomplet']];
    const o = S.calcul(q), b = MEP.arrondiReel(o.c, o.rang), net = function (x) { return MEP.saisi(x).replace(/\s/g, ''); }, m = { 3: 'longueur', 4: 'angle', 5: 'aire' }[q.numero], l = [['', 'vide'], [net(b.plus(3)), m], [net(b.plus(7)), m]];
    if (q.numero !== 4) l.push([',', 'ecriture']);
    if (q.numero === 5) l.push([net(MEP.arrondiReel(MEP.saisi(S.aire(q)) + '×' + S.rapport(q), 2)), 'carre']);
    return l;
  };
  // Autres réponses exactes : longueurs nommées dans l'autre sens, valeurs approchées voisines.
  S.autresJustes = function (q) {
    const s = S.solution(q);
    if (q.numero > 3) return MEP.espace3G1s3.voisines(s).filter(function (x) { return S.verifier(q, x) === 'juste'; });
    return q.numero === 1 ? [Object.assign({}, s, { n1: s.n1[1] + s.n1[0] })] : q.numero === 2 ? [Object.assign({}, s, { h1: s.h1[1] + s.h1[0] })] : [];
  };

  S.consigne = function (q, champ) {
    const K = MEP.thales3G1s3, c = S.config(q), n = function (r) { return S.n(q, r); }, p = K.p, d = function (r) { return '(' + n(r) + ')'; }, par = d(c.par[0]) + ' et ' + d(c.par[1]);
    let l;
    if (q.numero < 3) l = [p((q.numero === 1 ? 'À l’aide des données, montre que les droites ' + par + ' sont parallèles.' : 'Les droites ' + par + ' sont parallèles. À l’aide des données, montre que le triangle ' + n(c.T) + ' est rectangle.') + ' Choisis une propriété, puis complète la démonstration.'), p(['J’utilise ', champ('prop')]), champ('zone:selon')];
    else {
      const signe = ' ' + (S.exact(q) ? '=' : '≈') + ' ', note = S.exact(q) ? [] : [p('(On donnera une valeur approchée ' + (q.numero === 4 ? 'au degré près' : 'à 0,01 près') + '.)')], su = 'On sait que les droites ' + par + ' sont parallèles et que le triangle ' + n(c.T) + ' est rectangle en ' + n(c.X) + '.';
      if (q.numero === 5) l = [p(su + ' De plus, l’aire du triangle ' + n(c.T) + ' est égale à ' + S.aire(q).texte() + NB + q.u + '².'), p(['Sachant que ', K.serre([MEP.fraction(n(c.V + c.p[0]), n(c.V + c.g[0])), ' = ' + S.rapport(q)]), ', on obtient : ', K.serre(['Aire(' + n(c.t) + ')' + signe, champ('reponse'), NB + q.u + '².'])])].concat(note);
      else l = [p(su + ' En utilisant les données, on obtient :'), p(q.numero === 3 ? [K.serre([n(c.ask) + signe, champ('reponse'), NB + q.u + '.'])] : [K.serre([MEP.chapeau(n(S.angle(q))), signe, champ('reponse'), '°.'])])].concat(note);
    }
    return K.page(function (z) { S.figure(q, z); }, (q.numero === 5 ? [] : [S.donnees(q)]).concat(l));
  };
  S.explication = function (q) {
    const K = MEP.thales3G1s3, c = S.config(q), n = function (r) { return S.n(q, r); }, v = function (r) { return S.v(q, r); }, p = K.p, d = function (r) { return '(' + n(r) + ')'; }, carre = function (a) { return MEP.decimal(S.L(q, a), 2).fois(MEP.decimal(S.L(q, a), 2)); };
    const manque = q.papillon ? n('CD') + ' = ' + n('AD') + ' − ' + n('AC') + ' = ' + v('AD') + ' − ' + v('AC') + ' = ' + v('CD') + NB + q.u + '. ' : '', suite = function (i) { return n(q.papillon ? c.g[i] + c.V + c.p[i] : c.V + c.p[i] + c.g[i]).split('').join(', '); };
    const rap = function (i) { return K.serre([MEP.fraction(n(c.V + c.p[i]), n(c.V + c.g[i])), ' = ', MEP.fraction(v(c.V + c.p[i]), v(c.V + c.g[i])), ' = ' + S.rapport(q)]); };
    if (q.numero === 1) return [p([manque, rap(0), ' et ', rap(1), '.']), p('Les rapports sont égaux et les points ' + suite(0) + ' et ' + suite(1) + ' sont alignés dans le même ordre : d’après la réciproque de la propriété de Thalès, ' + d(c.par[0]) + ' et ' + d(c.par[1]) + ' sont parallèles.')];
    if (q.numero === 2) return [p('Le plus long côté est [' + n(c.hyp) + '] : ' + n(c.hyp) + '² = ' + v(c.hyp) + '² = ' + carre(c.hyp).texte() + '.'), p(n(c.legs[0]) + '² + ' + n(c.legs[1]) + '² = ' + v(c.legs[0]) + '² + ' + v(c.legs[1]) + '² = ' + carre(c.legs[0]).plus(carre(c.legs[1])).texte() + '. C’est égal, donc le triangle est rectangle en ' + n(c.X) + '.')];
    if (q.numero === 3) {
      const g = c.par.filter(function (x) { return x !== c.ask; })[0];
      return [p('Les points ' + suite(0) + ' et ' + suite(1) + ' sont alignés et les droites ' + d(c.par[0]) + ' et ' + d(c.par[1]) + ' sont parallèles. ' + manque), p(['D’après la propriété de Thalès, ', K.serre([MEP.fraction(n(c.ask), n(g)), ' = ', MEP.fraction(n(c.V + c.p[0]), n(c.V + c.g[0]))]), ', donc ' + n(c.ask) + ' = ' + v(g) + ' × ' + v(c.V + c.p[0]) + ' ÷ ' + v(c.V + c.g[0]) + ' = ' + v(c.ask) + NB + q.u + '.']), p('Autre méthode : le petit triangle est rectangle lui aussi, et la propriété de Pythagore convient.')];
    }
    const fin = (S.exact(q) ? ' = ' : ' ≈ ') + MEP.arrondiReel(S.calcul(q).c, S.calcul(q).rang).texte();
    if (q.numero === 4) { const a = S.angle(q), o = c.T.replace(a[1], ''); return [p(['Dans le triangle ' + n(c.T) + ' rectangle en ' + n(c.X) + ', ', K.serre(['sin ', MEP.chapeau(n(a)), ' = ', MEP.fraction(n(o), n(c.hyp)), ' = ', MEP.fraction(v(o), v(c.hyp))]), ', donc ', K.serre([MEP.chapeau(n(a)), fin + '°.'])])]; }
    return [p('Quand les longueurs sont multipliées par ' + S.rapport(q) + ', les aires sont multipliées par ' + S.rapport(q) + '².'), p('Aire(' + n(c.t) + ') = ' + S.aire(q).texte() + ' × ' + S.rapport(q) + '²' + fin + NB + q.u + '².')];
  };
  S.aide = function (zone, papillon) {
    const K = MEP.thales3G1s3, p = K.p;
    K.dessinAide(zone, papillon);
    zone.append(p(['Pour prouver un parallélisme avec des longueurs : si ', K.serre([MEP.fraction('RU', 'RS'), ' = ', MEP.fraction('RV', 'RT')]), ' et si les points sont alignés dans le même ordre, alors (UV) et (ST) sont parallèles (réciproque de la propriété de Thalès).']),
      p('Pour prouver qu’un triangle est rectangle avec trois longueurs : compare le carré du plus long côté et la somme des deux autres carrés. Exemple : 13² = 169 et 5² + 12² = 169.'),
      p(['Pour un angle aigu d’un triangle rectangle : ', K.serre(['sinus = ', MEP.fraction('côté opposé', 'hypoténuse')]), ', ', K.serre(['cosinus = ', MEP.fraction('côté adjacent', 'hypoténuse')]), '. Exemple : si le sinus vaut 0,4, la touche sin⁻¹ donne environ 24°.']),
      p('Si toutes les longueurs sont multipliées par k, l’aire est multipliée par k². Exemple : pour k = 0,5 et une aire de 20 cm², 20 × 0,25 = 5 cm².'));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
