/*
 * 4G2s4ex6.js — « Cercle, Pythagore et cosinus »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Triangles rectangles à côtés entiers : [AD], [CD], [AC]
  const COTES = [[17, 15, 8], [26, 24, 10], [37, 35, 12], [13, 12, 5], [20, 16, 12], [29, 21, 20], [25, 24, 7], [34, 30, 16]];
  const NATURES = [['rectangle', 'rectangle'], ['isocele', 'isocèle'], ['equilateral', 'équilatéral'], ['quelconque', 'quelconque']];

  const exo = {
    id: '4G2s4ex6',
    titre: 'Cercle, Pythagore et cosinus',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !', nature: 'Faux ! Quelle est la nature de ce triangle ?', sommet: 'Faux ! La nature est juste, mais pas le sommet !' },
    // La même figure sert aux cinq questions : le cercle de diamètre [AB], C sur le cercle, D tel que ACD soit rectangle en C.
    preparer: function (alea) {
      const T = MEP.t4, n = T.lettres(alea, []);
      n.D = alea.un('KLMNRS'.split(''));
      return { n: n, c: alea.un(COTES), tour: alea.entier(-4, 4), sens: alea.signe(), cote: alea.signe() };
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie && partie.serie.c ? partie.serie : partie, q = { rang: numero, n: s.n, AD: s.c[0], CD: s.c[1], AC: s.c[2], tour: s.tour, sens: s.sens, cote: s.cote };
      q.ordre = numero === 1 || numero === 3 ? alea.melange(NATURES.map(function (x) { return x[0]; })) : [];
      return q;
    },
    attendus: function (q) {
      if (q.rang === 1 || q.rang === 3) return { nature: { valeur: 'rectangle' }, sommet: { valeur: q.n.C } };
      return { x: q.rang === 2 ? { calcul: String(q.AC), rang: 0 } : q.rang === 4 ? { calcul: 'acos(' + q.CD + '/' + q.AD + ')', rang: 0 } : { calcul: 2 * q.AC + '×cos(30)', rang: 1 } };
    },
    juger: function (q, r) { return MEP.t4.controler(r, exo.attendus(q)); },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    verifier: function (q, r) {
      const j = exo.juger(q, r);
      if (j.code !== 'faux') return j.code;
      if (j.codes.nature) return j.codes.nature === 'juste' ? 'sommet' : 'nature';
      return j.codes.x === 'tronque' || j.codes.x === 'rang' ? j.codes.x : 'faux';
    },
    solution: function (q) {
      const a = exo.attendus(q), s = {};
      Object.keys(a).forEach(function (k) { s[k] = a[k].valeur || MEP.t4.arrondiSaisi(a[k].calcul, a[k].rang); });
      return s;
    },
    exemples: function (q) {
      const s = exo.solution(q), l = [];
      if (s.nature) return [[Object.assign({}, s, { nature: 'isocele' }), 'nature'], [Object.assign({}, s, { sommet: q.n.A }), 'sommet'], [Object.assign({}, s, { sommet: '' }), 'incomplet']];
      l.push([{ x: '1' }, 'faux'], [{ x: '' }, 'vide'], [{ x: '4,' }, 'ecriture']);
      if (q.rang > 2) { const a = exo.attendus(q).x, v = MEP.reel(a.calcul), t = v.tronque(a.rang); if (!t.egale(v.arrondi(a.rang))) l.push([{ x: MEP.saisi(t) }, 'tronque']); }
      return l;
    },
    triangle: function (q) { return MEP.t4.nom(q, q.rang === 1 ? 'ABC' : 'ACD'); },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (s) { return T.nom(q, s); }, h = MEP.html, l = [];
      if (q.rang === 1) l.push(T.p('Le triangle ' + n('ABC') + ' est inscrit dans ce cercle de diamètre [' + n('AB') + '].'));
      else if (q.rang === 2) l.push(T.p('Le triangle ' + n('ABC') + ' est rectangle en ' + q.n.C + '. Trouve la longueur ' + n('AC') + '.'));
      else if (q.rang === 3) l.push(T.p('Quelle est la nature du triangle ' + n('ACD') + ' ?'));
      else if (q.rang === 4) l.push(T.p('Le triangle ' + n('ACD') + ' est rectangle en ' + q.n.C + '. Trouve la mesure de l’angle marqué « ? ».'));
      else l.push(T.p('Le triangle ' + n('ABC') + ' est rectangle en ' + q.n.C + '. Calcule la longueur ' + n('BC') + '.'));
      if (q.rang === 1 || q.rang === 3) return l.concat(h('p', {}, ['Le triangle ' + exo.triangle(q) + ' est ', champ('nature'), ' en ', champ('sommet'), '.']));
      if (q.rang === 4) return l.concat(h('p', {}, [T.f('ang(' + n('CDA') + ') ≈ {x}"°"', champ), ' (au degré près)']));
      return l.concat(h('p', {}, [T.f(n(q.rang === 2 ? 'AC' : 'BC') + (q.rang === 2 ? ' = ' : ' ≈ ') + '{x} "cm"', champ), q.rang === 5 ? ' (au millimètre près)' : '']));
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 5,
      champs: function (q) {
        if (q.rang !== 1 && q.rang !== 3) return { x: { etiquette: 'Réponse' } };
        return { nature: { choix: q.ordre.map(function (k) { return NATURES.filter(function (x) { return x[0] === k; })[0]; }), etiquette: 'Nature du triangle' }, sommet: { choix: exo.triangle(q).split('').sort().map(function (c) { return [c, c]; }), etiquette: 'Sommet' } };
      } },
    explication: function (q) {
      const T = MEP.t4, n = function (s) { return T.nom(q, s); }, x = exo.solution(q).x, l = [];
      if (q.rang === 1) l.push(['Le triangle ' + n('ABC') + ' est inscrit dans un cercle et l’un de ses côtés, [' + n('AB') + '], est un diamètre : il est rectangle en ' + q.n.C + '.']);
      else if (q.rang === 2) l.push(['[' + n('AC') + '] est le côté adjacent à l’angle de 60° dans le triangle rectangle ' + n('ABC') + '.'], [T.f(n('AC') + ' = ' + 2 * q.AC + '×cos(60) = ' + 2 * q.AC + '×0,5 = ' + q.AC), '.']);
      else if (q.rang === 3) l.push([T.f(n('AD') + '² = ' + q.AD * q.AD), ' et ', T.f(n('AC') + '²+' + n('CD') + '² = ' + q.AC * q.AC + '+' + q.CD * q.CD + ' = ' + q.AD * q.AD), '.'], ['D’après la réciproque du théorème de Pythagore, le triangle ' + n('ACD') + ' est rectangle en ' + q.n.C + '.']);
      else if (q.rang === 4) l.push([T.f('cos(ang(' + n('CDA') + ')) = ' + n('CD') + '/' + n('AD') + ' = ' + q.CD + '/' + q.AD), ', donc ', T.f('ang(' + n('CDA') + ') ≈ ' + x + '"°"'), '.']);
      else l.push(['Avec le théorème de Pythagore : ', T.f(n('BC') + '² = ' + 2 * q.AC + '²−' + q.AC + '² = ' + 3 * q.AC * q.AC), ', donc ', T.f(n('BC') + ' ≈ ' + x), '.'], ['On peut aussi utiliser le cosinus de l’angle de 30° : ', T.f(n('BC') + ' = ' + 2 * q.AC + '×cos(30)'), '.']);
      return l.map(T.ligne);
    },
    figure: function (q, zone) {
      const T = MEP.t4, G = MEP.g3, svg = G.feuille(zone, [0, 0, 720, 400], 'Cercle de diamètre [' + T.nom(q, 'AB') + '] et triangles ' + T.nom(q, 'ABC') + ' et ' + T.nom(q, 'ACD'));
      let P = { A: [0, -q.AC * q.cote], B: [-q.AC * Math.sqrt(3) * q.sens, 0], C: [0, 0], D: [q.CD * q.sens, 0] };
      P.O = [P.B[0] / 2, P.A[1] / 2];
      P = T.tourner(P, q.tour);
      const f = T.cadrer(P, [['O', q.AC]], [50, 45, 620, 310]), W = f.P, un = T.dehors(W.B, W.C, W.A, 24);
      T.cercle(svg, W.O, q.AC * f.k);
      const seg = function (a, b) { MEP.svg('path', { 'class': 'trait', d: 'M' + W[a].join(' ') + 'L' + W[b].join(' ') }, svg); };
      ['AB', 'BC', 'AC', 'CD', 'AD'].forEach(function (s) { seg(s[0], s[1]); });
      MEP.croix(W.O[0], W.O[1], svg);
      const nommer = function (r, v) { MEP.svg('text', { 'class': 'lettre', x: W[r][0] + v[0], y: W[r][1] + v[1], dy: '.35em', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' }, svg, q.n[r]); };
      nommer('A', [-un[0], -un[1]]); nommer('B', T.bout(W.C, W.B, 22)); nommer('C', un); nommer('D', T.bout(W.C, W.D, 22));
      if ([2, 5].indexOf(q.rang) >= 0) { T.angle(svg, W.B, W.A, W.C, '60°', 26); T.cotePlace(svg, W.A, W.B, W.C, T.enCm(2 * q.AC)); G.dessiner(svg, { points: T.renommer(q, { A: W.A, B: W.B, C: W.C }), lettres: false, droits: [T.nom(q, 'ACB')] }); }
      if (q.rang >= 3) T.cotePlace(svg, W.A, W.C, W.B, T.enCm(q.AC));
      if (q.rang === 3 || q.rang === 4) { T.cotePlace(svg, W.A, W.D, W.C, T.enCm(q.AD)); T.cotePlace(svg, W.C, W.D, W.A, T.enCm(q.CD)); }
      if (q.rang === 4) { T.angle(svg, W.A, W.D, W.C, '?', 60); G.dessiner(svg, { points: T.renommer(q, { A: W.A, C: W.C, D: W.D }), lettres: false, droits: [T.nom(q, 'ACD')] }); }
    },
    aide: function (zone) {
      const T = MEP.t4;
      zone.append(MEP.html('ul', {}, [
        ['Si un triangle est inscrit dans un cercle et si l’un de ses côtés est un diamètre, alors il est rectangle ; ce diamètre est son hypoténuse.'],
        ['Réciproque de Pythagore : si ', T.f('RS² = RT²+TS²'), ', alors le triangle RST est rectangle en T.'],
        ['Dans un triangle RST rectangle en T : ', T.f('cos(ang(TRS)) = RT/RS'), ' (côté adjacent sur hypoténuse). La touche cos⁻¹ donne l’angle.'],
        ['Quand on connaît deux côtés d’un triangle rectangle, le théorème de Pythagore donne le troisième.']].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
