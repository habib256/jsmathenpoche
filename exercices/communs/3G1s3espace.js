/*
 * exercices/communs/3G1s3espace.js — Thalès dans l’espace : pyramides, tétraèdres et cônes coupés ou opposés par le sommet (3G1s4ex2, ex3, ex6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// q : { type, cas, k (dixièmes), n: lettres, u: unité, L: longueurs en centièmes, forme }
// Types : 1 pyramides régulières opposées par le sommet, 2 pyramide régulière coupée, 3 tétraèdre coupé, 4 cônes opposés, 5 et 6 : comme 1 et 2 avec une hauteur qui n'est pas au centre, 7 cône coupé.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const E = MEP.espace3G1s3 = MEP.espace3G1s3 || {};
  const NB = String.fromCharCode(160);
  E.modules = ['nombres', 'figures', 'champs', 'solides', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs', 'exercices/communs/3G1s3espace'];
  E.papillon = function (q) { return q.type === 1 || q.type === 4 || q.type === 5; };
  E.cone = function (q) { return q.type === 4 || q.type === 7; };

  /* ---------- Tirage ---------- */

  E.lettres = function (alea, type) {
    const roles = type === 4 || type === 7 ? 'AKBIS' : 'ABCDEFGHSR', l = alea.parmi(roles.length, 'ABCDEFGHLNPSR'.split('')), n = {};
    roles.split('').forEach(function (r, i) { n[r] = l[i]; });
    if (type !== 4 && type !== 7) n.O = 'O';
    return n;
  };
  // Longueurs connues par cas : h hauteur, l arête ou génératrice, r rayon ou demi-diagonale ; deux d'entre elles fixent la forme.
  const PAIRES = { 1: ['hl', 'hr', 'hr', 'lr', 'lr', 'hr', 'hr'], 3: ['ll', 'hr', 'hl'], 4: ['hl', 'lr', 'lr', 'hl', 'hr'] };
  PAIRES[2] = PAIRES[1]; PAIRES[5] = PAIRES[7] = ['hl'];
  E.tirer = function (alea, type, cas) {
    const p = PAIRES[type][cas], c = alea.entier(12, 45), k = alea.un(type === 1 || type === 4 || type === 5 ? [6, 7, 8, 9, 11] : [3, 4, 6, 7]);
    for (;;) {
      const h = alea.entier(3, 7), l = alea.entier(5, 9), r = alea.entier(2, 5), d = alea.entier(4, 8);
      let f; // hauteur et rayon dessinés
      if (p === 'hl') f = l >= h + 2 ? [h, Math.sqrt(l * l - h * h)] : null;
      else if (p === 'hr') f = [h, r];
      else if (p === 'lr') f = l >= r + 2 ? [Math.sqrt(l * l - r * r), r] : null;
      else f = l !== d ? [Math.min(l, d) * 0.85, 0] : null;
      if (!f) continue;
      if (p === 'll') f = { h: f[0], C: Math.sqrt(l * l - f[0] * f[0]), D: Math.sqrt(d * d - f[0] * f[0]), B: 3 };
      else if (type === 3) { f = { h: f[0], r: f[1] }; f.C = f.r; f.D = f.r * 0.9; f.B = f.r; }
      else f = { h: f[0], r: f[1] };
      if (p === 'll' ? Math.max(f.C, f.D) > 1.6 * f.h : f.r < 0.5 * f.h || f.r > 1.25 * f.h) continue;
      const L = {}, met = function (grand, petit, n) { grand.split(' ').forEach(function (x) { L[x] = n * c * 10; }); petit.split(' ').forEach(function (x) { L[x] = n * c * k; }); };
      const pap = type === 1 || type === 4 || type === 5;
      if (type === 4 || type === 7) { met('SK', 'SI', h); met('SA', 'SB', l); met('AK', 'BI', r); L.IK = pap ? L.SK + L.SI : L.SK - L.SI; }
      else if (type === 3) { met('AR', 'AS', h); met('AB AC', 'AE AF', l); met('AD', 'AG', d); met('RC', 'SF', r); }
      else { met('OR', 'OS', h); met('OA OB OC OD', 'OE OF OG OH', l); if (type === 1 || type === 5) { L.OG = L.OE; } met('AR CR RC', 'SE SG ES GS', r); L.AC = 2 * L.AR; L.EG = 2 * L.SE; L.SR = pap ? L.OR + L.OS : L.OR - L.OS; }
      return { type: type, cas: cas, k: k, n: E.lettres(alea, type), u: alea.un(['cm', 'dm', 'mm', 'm']), L: L, forme: f };
    }
  };

  /* ---------- Textes ---------- */

  E.nom = function (q, r) { return MEP.t4.nom(q, r); };
  E.val = function (q, r) { return MEP.decimal(q.L[r], 2).texte(); };
  E.egal = function (q, r) { return E.nom(q, r) + NB + '=' + NB + E.val(q, r) + NB + q.u; };
  E.donnees = function (q, l) { return 'On donne : ' + MEP.t4.liste(l.map(function (r) { return E.egal(q, r); })) + '.'; };
  E.solide = function (q) {
    const n = function (r) { return E.nom(q, r); };
    if (q.type === 1 || q.type === 5) return ['La figure est formée de deux pyramides ' + (q.type === 1 ? 'régulières' : 'non régulières') + ' à bases carrées ' + n('ABCD') + ' et ' + n('EFGH') + ', opposées par le sommet ' + n('O') + ', de hauteurs [' + n('OR') + '] et [' + n('OS') + '], telles que les plans (' + n('EFG') + ') et (' + n('ABC') + ') sont parallèles.' + (q.type === 1 ? '' : ' Ainsi, les droites (' + n('RB') + ') et (' + n('SH') + ') sont parallèles.')];
    if (q.type === 2) return [n('OABCD') + ' est une pyramide régulière à base carrée, de hauteur [' + n('OR') + ']. Une section plane, parallèle à la base de cette pyramide, donne une pyramide ' + n('OEFGH') + ' de hauteur [' + n('OS') + '].'];
    if (q.type === 3) return ['Dans le tétraèdre ' + n('ABCD') + ', [' + n('AR') + '] est la hauteur relative à la base ' + n('BCD') + '. Une section plane, parallèle à (' + n('BCD') + '), donne un tétraèdre ' + n('AEFG') + ' dont la hauteur relative à ' + n('EFG') + ' est [' + n('AS') + '].'];
    return ['Les deux cônes de révolution de rayons [' + n('KA') + '] et [' + n('IB') + '] sont opposés par le sommet. Les droites (' + n('AB') + ') et (' + n('KI') + ') se coupent en ' + n('S') + ' et les droites (' + n('BI') + ') et (' + n('AK') + ') sont parallèles.'];
  };
  // d : données ; c : longueur cherchée ; al : points alignés ; par : droites parallèles ; r : deux rapports égaux ; x : longueur donnée par ces rapports ; avant, apres : calculs simples.
  E.cas = function (q) {
    const p = q.type === 1, m = p ? 'E' : 'G', a = p ? 'G' : 'E', al = { C: p ? 'EOC' : 'OGC', A: p ? 'GOA' : 'OEA', R: p ? 'SOR' : 'OSR' }, plus = p ? ' + ' : ' − ', moins = p ? ' − ' : ' + ';
    if (q.type === 1 || q.type === 2) return [
      { d: ['O' + m, 'OC', 'OS'], c: 'OR', al: [al.C, al.R], par: [m + 'S', 'RC'], r: [['OS', 'OR'], ['O' + m, 'OC']] },
      { d: ['OS', 'OR', 'S' + a], c: 'AR', al: [al.R, al.A], par: [a + 'S', 'AR'], r: [['OS', 'OR'], ['S' + a, 'AR']] },
      { d: ['OS', 'OR', 'EG'], c: 'AC', al: [al.R, al.A], par: [a + 'S', 'AR'], r: [['OS', 'OR'], ['S' + a, 'AR']], x: 'AR', avant: ['S' + a, 'EG', ' ÷ 2', 'S', 'EG'], apres: ['AC', 'AR', ' × 2', 'R', 'AC'] },
      { d: ['OC', 'O' + m, 'EG'], c: 'AR', al: [al.C, al.A], par: ['EG', 'AC'], r: [['O' + m, 'OC'], ['EG', 'AC']], x: 'AC', apres: ['AR', 'AC', ' ÷ 2', 'R', 'AC'] },
      { d: ['EG', 'CR', 'OC'], c: 'O' + m, al: [al.C, al.A], par: ['EG', 'AC'], r: [['O' + m, 'OC'], ['EG', 'AC']], avant: ['AC', 'CR', ' × 2', 'R', 'AC'] },
      { d: ['SR', 'OS', m + 'S'], c: 'RC', al: [al.R, al.C], par: [m + 'S', 'RC'], r: [['OS', 'OR'], [m + 'S', 'RC']], avant: ['OR', 'SR', moins, 'OS'] },
      { d: [a + 'S', 'AR', 'OR'], c: 'SR', al: [al.R, al.A], par: [a + 'S', 'AR'], r: [['OS', 'OR'], [a + 'S', 'AR']], x: 'OS', apres: ['SR', 'OR', plus, 'OS'] }
    ][q.cas];
    if (q.type === 3) return [
      { d: ['AD', 'AF', 'AG'], c: 'AC', al: ['AGD', 'AFC'], par: ['FG', 'CD'], r: [['AF', 'AC'], ['AG', 'AD']] },
      { d: ['AS', 'SF', 'AR'], c: 'RC', al: ['ASR', 'AFC'], par: ['SF', 'RC'], r: [['AS', 'AR'], ['SF', 'RC']] },
      { d: ['AR', 'AB', 'AE'], c: 'AS', al: ['ASR', 'AEB'], par: ['ES', 'BR'], r: [['AS', 'AR'], ['AE', 'AB']] }
    ][q.cas];
    const o = { al: ['BSA', 'ISK'], par: ['BI', 'AK'] };
    return Object.assign(o, [
      { d: ['SB', 'SI', 'SA'], c: 'SK', r: [['SI', 'SK'], ['SB', 'SA']] },
      { d: ['SB', 'SA', 'BI'], c: 'AK', r: [['BI', 'AK'], ['SB', 'SA']] },
      { d: ['AK', 'BI', 'SA'], c: 'SB', r: [['BI', 'AK'], ['SB', 'SA']] },
      { d: ['SI', 'IK', 'SB'], c: 'SA', r: [['SI', 'SK'], ['SB', 'SA']], avant: ['SK', 'IK', ' − ', 'SI'] },
      { d: ['AK', 'BI', 'SI'], c: 'IK', r: [['SI', 'SK'], ['BI', 'AK']], x: 'SK', apres: ['IK', 'SI', ' + ', 'SK'] }
    ][q.cas]);
  };
  // Longueur x donnée par l'égalité des rapports r = [[p1, g1], [p2, g2]] : x = a × b ÷ c.
  E.quatrieme = function (r, x) {
    const i = r[0].indexOf(x) >= 0 ? 0 : 1, j = r[i].indexOf(x);
    return [r[i][1 - j], r[1 - i][j], r[1 - i][1 - j]];
  };
  E.thales = function (q, o) {
    const n = function (r) { return E.nom(q, r); }, v = function (r) { return E.val(q, r); }, K = MEP.thales3G1s3, s = function (r) { return n(r).split('').join(', '); }, f = function (a) { return MEP.fraction(n(a[0]), n(a[1])); };
    const x = o.x || o.c, w = E.quatrieme(o.r, x);
    return [K.p('Les points ' + s(o.al[0]) + ' et les points ' + s(o.al[1]) + ' sont alignés dans le même ordre, et les droites (' + n(o.par[0]) + ') et (' + n(o.par[1]) + ') sont parallèles.'),
      K.p(['D’après la propriété de Thalès, ', K.serre([f(o.r[0]), ' = ', f(o.r[1])]), ' donc ' + n(x) + ' = ' + n(w[0]) + ' × ' + n(w[1]) + ' ÷ ' + n(w[2]) + ' = ' + v(w[0]) + ' × ' + v(w[1]) + ' ÷ ' + v(w[2]) + ' = ' + v(x) + NB + q.u + '.'])];
  };
  E.explication = function (q) {
    const o = E.cas(q), n = function (r) { return E.nom(q, r); }, v = function (r) { return E.val(q, r); };
    const calcul = function (c) {
      const moitie = c.length > 4, fin = moitie ? '' : c[3];
      return (moitie ? n(c[3]) + ' est le milieu de [' + n(c[4]) + '], donc ' : '') + n(c[0]) + ' = ' + n(c[1]) + c[2] + n(fin) + ' = ' + v(c[1]) + c[2] + (moitie ? '' : v(fin)) + ' = ' + v(c[0]) + NB + q.u + '.';
    };
    return (o.avant ? [MEP.thales3G1s3.p(calcul(o.avant))] : []).concat(E.thales(q, o), o.apres ? [MEP.thales3G1s3.p(calcul(o.apres))] : []);
  };

  /* ---------- Réponse ---------- */

  E.champ = function (nom, champ, u, signe) { return MEP.html('span', { style: 'white-space:nowrap' }, [nom + NB + (signe || '=') + NB, champ, NB + u]); };
  E.comparer = function (q, r) {
    if (!r) return 'vide';
    const o = E.cas(q), l = MEP.lireNombre(r), c = q.L[o.c];
    if (!l.valeur) return 'ecriture';
    const est = function (n, d) { return l.valeur.egale(MEP.decimal(n, d)); };
    if (est(c, 2)) return 'juste';
    if (o.c === 'AC' && est(c / 2, 2) || q.cas === 3 && q.type < 3 && est(2 * c, 2)) return 'moitie';
    return o.apres && o.apres.length === 4 && est(q.L[o.x], 2) ? 'reste' : 'faux';
  };
  // Réponses voisines d'une valeur approchée : dernier chiffre changé, chiffre ajouté.
  E.voisines = function (s) { return [s.replace(/\d(?=\D*$)/, function (c) { return String((Number(c) + 1) % 10); }), s + '7']; };
  E.exemples = function (q) {
    const c = q.L[E.cas(q).c], s = function (n) { return MEP.saisi(MEP.decimal(n, 2)); }, o = E.cas(q);
    const l = [['', 'vide'], [',', 'ecriture'], [s(c + 13), 'faux'], [s(c + 1), 'faux']];
    if (o.c === 'AC') l.push([s(c / 2), 'moitie']);
    if (q.type < 3 && q.cas === 3) l.push([s(2 * c), 'moitie']);
    if (o.apres && o.apres.length === 4) l.push([s(q.L[o.x]), 'reste']);
    return l;
  };
  E.consigne = function (q, champ) { const o = E.cas(q), K = MEP.thales3G1s3; return E.solide(q).map(K.p).concat([K.p(E.donnees(q, o.d)), MEP.html('p', {}, ['On obtient alors : ', E.champ(E.nom(q, o.c), champ('reponse'), q.u + '.')])]); };

  /* ---------- Figure ---------- */

  E.figure = function (q, zone, note) {
    const svg = MEP.svg('svg', { viewBox: '0 0 400 400', role: 'img', 'aria-label': E.solide(q)[0] }), f = q.forme, k = q.k / 10, h = f.h, r = f.r, pap = E.papillon(q);
    zone.append(svg);
    const P = {}, sommet = [0, 0, h], rond = Math.PI / 180, cercle = function (d, a) { return [d * Math.cos(a * rond), d * Math.sin(a * rond), 0]; };
    const image = function (p) { const s = pap ? -k : k; return p.map(function (x, i) { return sommet[i] + s * (x - sommet[i]); }); };
    let solide, segments, plan, vue = [20, 18];
    const pieds = [0, 0, 0];
    if (E.cone(q)) {
      P.S = sommet; P.K = pieds; P.I = image(P.K); vue = [0, 16];
      P.A = cercle(r, -40); P.B = image(P.A);
      const bas = { genre: 'cone', rayon: String(r), hauteur: String(h) };
      solide = pap ? MEP.solide('assemblage', { parties: [bas, { genre: 'cone', rayon: String(k * r), hauteur: String(k * h), renverse: true, place: [0, 0, h] }] }) : MEP.solide('cone', { rayon: String(r), hauteur: String(h) });
      segments = [['I', 'K'], ['K', 'A'], ['I', 'B'], ['A', 'B']];
      if (!pap) segments = [['S', 'K'], ['K', 'A'], ['I', 'B']];
      plan = { hauteur: P.I[2] };
    } else {
      let base, haut = 'EFGH';
      if (q.type === 3) { P.A = sommet; P.R = pieds; P.S = image(pieds); P.B = cercle(f.B, 205); P.C = cercle(f.C, 330); P.D = cercle(f.D, 85); base = 'BCD'; haut = 'EFG'; P.E = image(P.B); P.F = image(P.C); P.G = image(P.D); segments = ['AR'].concat(q.cas === 0 ? ['FG'] : q.cas === 1 ? ['SF', 'RC'] : ['ES', 'BR']); }
      else {
        P.O = sommet; P.R = pieds; P.S = image(pieds); base = 'ABCD';
        if (q.type < 3) [225, 315, 45, 135].forEach(function (a, i) { P['ABCD'[i]] = cercle(r, a); });
        else { // [RB] mesure r ; la hauteur ne tombe pas au centre du carré
          const b = cercle(r, -30), c = 1.45 * r; P.B = b; P.A = [b[0] - c, b[1], 0]; P.C = [b[0], b[1] + c, 0]; P.D = [b[0] - c, b[1] + c, 0];
        }
        // Homothétie de centre O.
        const de = pap ? { G: 'A', H: 'B', E: 'C', F: 'D' } : { E: 'A', F: 'B', G: 'C', H: 'D' };
        Object.keys(de).forEach(function (x) { P[x] = image(P[de[x]]); });
        segments = q.type < 3 ? ['AC', 'EG', pap ? 'SR' : 'OR'] : q.type === 5 ? ['SR', 'RB', 'SH'] : ['OR'];
      }
      const s = pap ? 'O' : q.type === 3 ? 'A' : 'O', partie = function (l) { return { genre: 'polyedre', sommets: (l + s).split('').map(function (x) { return P[x]; }), place: [0, 0, 0] }; }, prives = function (l) { return l.split('').map(function (x, i) { return '_' + i; }); };
      solide = pap ? MEP.solide('assemblage', { parties: [partie(base), partie(haut)], noms: prives(base + s + haut + s) }) : MEP.solide('polyedre', { sommets: partie(base).sommets, noms: prives(base + s) });
      plan = { hauteur: P.S[2] };
    }
    const points = {}, nom = function (x) { return q.n[x] || x; };
    Object.keys(P).forEach(function (x) { points[nom(x)] = P[x].map(function (c) { return Math.round(c * 1000) / 1000; }); });
    const o = { vue: vue, noms: [], points: points, segments: segments.map(function (s) { return [nom(s[0]), nom(s[1]), 'fin']; }), marge: 34 };
    if (!pap) o.section = { plan: plan };
    MEP.dessinerSolide(svg, solide, o);
    if (note) zone.append(MEP.html('p', { 'class': 'note' }, note));
  };

  E.aide = function (zone) {
    const K = MEP.thales3G1s3;
    zone.append(K.p('Dans l’espace, la propriété de Thalès s’utilise dans un plan : cherche deux droites qui se coupent et deux droites parallèles, puis redessine à plat le triangle utile.'));
    K.dessinAide(zone);
    zone.append(K.p(['Si (UV) et (ST) sont parallèles, alors ', K.serre([MEP.fraction('RU', 'RS'), ' = ', MEP.fraction('RV', 'RT'), ' = ', MEP.fraction('UV', 'ST')]), '. C’est aussi vrai quand R est entre U et S et entre V et T.']),
      K.p('Exemple : si RU = 2 cm, RS = 5 cm et RV = 3 cm, alors RT = 5 × 3 ÷ 2 = 7,5 cm.'),
      K.p('Le centre d’un carré est le milieu de ses diagonales. Quand un plan coupe deux plans parallèles, il donne deux droites parallèles.'));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
