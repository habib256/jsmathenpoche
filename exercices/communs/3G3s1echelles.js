/*
 * 3G3s1echelles.js — effet d’un agrandissement ou d’une réduction sur les aires et les volumes (3G3s3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const N = '1234567890'.split(''), p = function (t) { return MEP.html('p', {}, t); };
  const bloc = function (t) { return MEP.html('span', { style: 'white-space:nowrap;display:inline-block' }, t); }; // jamais coupé en fin de ligne
  const par = function (t) { return MEP.html('span', { style: 'padding:0 .3em' }, t); }; // parenthèse que le cadre des cases ne touche pas
  // Questions fixes de l'original. champs : réponse de chaque case ; paires : cases qui s'échangent (3 × k = k × 3) ; quotient : fraction égale acceptée.
  const pages = function (d) {
    const aire = d === 2, x = String(d), quoi = aire ? 'l’aire' : 'le volume', u = aire ? ' cm²' : ' cm³', obj = aire ? 'carré' : 'cube', C = aire ? ['3', '4', '9', '144', '16', '6', '3', '36', '4', '9'] : ['2', '3', '8', '216', '27', '4', '4', '64', '1', '64'];
    const pow = function (a, b) { return MEP.puissance(a, b); };
    const J = (aire ? 'Aire' : 'Volume') + ' du ' + obj + ' jaune : ', V = (aire ? 'Aire' : 'Volume') + ' du ' + obj + ' vert : ', W = (aire ? 'Aire' : 'Volume') + ' de chaque ' + obj + ' vert : ', M = 'Pour obtenir ' + quoi + ' du ' + obj + ' vert, il faut multiplier ' + quoi + ' du ' + obj + ' jaune par ';
    return [
      { texte: 'Le ' + obj + ' vert est un agrandissement du ' + obj + ' jaune à l’échelle ' + C[1] + '.', champs: { a: C[2], b: C[3], m: C[4] }, touches: N, lineaire: ['m', C[1]],
        lignes: function (c) { return [p([J, bloc([c('a'), u])]), p([V, bloc([c('b'), u])]), p([M, bloc([c('m'), '.'])])]; },
        explication: C[2] + ' × ' + C[4] + ' = ' + C[3] + '. Remarque : ' + C[4] + ' est le ' + (aire ? 'carré' : 'cube') + ' de ' + C[1] + '.' },
      { texte: 'Le ' + obj + ' vert est une réduction du ' + obj + ' jaune à l’échelle 1/' + C[6] + '.', champs: { a: C[7], b: C[8], n: '1', d: C[9] }, touches: N, quotient: ['n', 'd'], lineaire: ['d', C[6]],
        lignes: function (c) { return [p([J, bloc([c('a'), u])]), p([V, bloc([c('b'), u])]), p([M, bloc([MEP.fraction(c('n'), c('d')), '.'])])]; },
        explication: C[7] + ' ÷ ' + C[9] + ' = ' + C[8] + '. Remarque : 1/' + C[9] + ' est le ' + (aire ? 'carré' : 'cube') + ' de 1/' + C[6] + '.' },
      { texte: 'Chaque ' + obj + ' vert est une réduction (k plus petit que 1) ou un agrandissement (k plus grand que 1) du ' + obj + ' jaune à l’échelle k.', champs: { a: aire ? '9' : '27', b1: '3', b2: 'k', e: x, c: aire ? '9' : '27', e2: x, m: 'k', e3: x }, paires: [['b1', 'b2']], touches: N.concat('k'), lineaire: ['e3', '1'],
        lignes: function (c) { return [p([J, bloc([c('a'), u])]), p([W, bloc([par('('), c('b1'), ' × ', c('b2'), pow(par(')'), c('e'))]), ' ', bloc(['= ', c('c'), ' × ', pow('k', c('e2')), u])]), p([M, bloc([pow(c('m'), c('e3')), '.'])])]; },
        explication: '(3 × k)' + (aire ? '²' : '³') + ' = ' + (aire ? '9 × k²' : '27 × k³') + '. Remarque : ' + quoi + ' n’est pas multipli' + (aire ? 'ée' : 'é') + ' par k mais par ' + (aire ? 'k²' : 'k³') + '.' },
      { texte: 'Chaque ' + obj + ' vert est une réduction (k plus petit que 1) ou un agrandissement (k plus grand que 1) du ' + obj + ' jaune à l’échelle k. c est la longueur, en centimètres, ' + (aire ? 'du côté du carré' : 'de l’arête du cube') + ' jaune.', champs: { a: 'c', e: x, b1: 'c', b2: 'k', e2: x, c1: 'c', e3: x, c2: 'k', e4: x, m: 'k', e5: x }, paires: [['b1', 'b2'], ['c1', 'c2']], touches: N.concat('c', 'k'), lineaire: ['e5', '1'],
        lignes: function (c) { return [p([J, bloc([pow(c('a'), c('e')), u])]), p([W, bloc([par('('), c('b1'), ' × ', c('b2'), pow(par(')'), c('e2'))]), ' ', bloc(['= ', pow(c('c1'), c('e3')), ' × ', pow(c('c2'), c('e4')), u])]), p([M, bloc([pow(c('m'), c('e5')), '.'])])]; },
        explication: '(c × k)' + (aire ? '² = c² × k²' : '³ = c³ × k³') + '. Remarque : ' + quoi + ' n’est pas multipli' + (aire ? 'ée' : 'é') + ' par k mais par ' + (aire ? 'k²' : 'k³') + '.' },
      { texte: (aire ? 'La figure verte est un agrandissement ou une réduction de la figure jaune, d’aire A,' : 'Le solide vert est un agrandissement ou une réduction du solide jaune, de volume V,') + ' à l’échelle k.', champs: { e: x, a: aire ? 'A' : 'V', e2: x }, touches: N.concat('k', aire ? 'A' : 'V'), lineaire: ['e2', '1'],
        lignes: function (c) { return [p([(aire ? 'Aire de la figure verte : ' : 'Volume du solide vert : '), bloc([pow('k', c('e')), ' × ', c('a')])]), p(['Dans un agrandissement ou une réduction à l’échelle k, les ' + (aire ? 'aires sont multipliées' : 'volumes sont multipliés') + ' par ', bloc([pow('k', c('e2')), '.'])])]; },
        explication: 'C’est vrai pour ' + (aire ? 'toutes les figures : les aires sont multipliées par k².' : 'tous les solides : les volumes sont multipliés par k³.') }
    ];
  };
  const cache = {};
  const E = MEP.echelles3G3 = {
    p: p,
    page: function (q) { cache[q.d] = cache[q.d] || pages(q.d); return cache[q.d][q.numero - 1]; },
    propre: function (t) { return String(t || '').trim(); },
    egal: function (a, b) { return a.toLowerCase() === b.toLowerCase(); },
    fautes: function (q, r) {
      const g = E.page(q), c = g.champs, v = {};
      Object.keys(c).forEach(function (n) { v[n] = E.egal(E.propre(r[n]), c[n]); });
      (g.paires || []).forEach(function (x) { if (E.egal(E.propre(r[x[0]]), c[x[1]]) && E.egal(E.propre(r[x[1]]), c[x[0]])) v[x[0]] = v[x[1]] = true; });
      if (g.quotient) { const n = Number(r[g.quotient[0]]), d = Number(r[g.quotient[1]]); v[g.quotient[0]] = v[g.quotient[1]] = d > 0 && n * Number(c[g.quotient[1]]) === d * Number(c[g.quotient[0]]); }
      return Object.keys(c).filter(function (n) { return !v[n]; });
    },
    verifier: function (q, r) {
      const g = E.page(q), t = Object.keys(g.champs).map(function (n) { return E.propre(r[n]); });
      if (t.every(function (x) { return !x; })) return 'vide';
      if (t.some(function (x) { return !x; })) return 'incomplet';
      if (t.some(function (x) { return /^0\d/.test(x); })) return 'zeros';
      const f = E.fautes(q, r);
      return !f.length ? 'juste' : f.every(function (n) { return n === g.lineaire[0] || n === (g.quotient || [])[0]; }) && E.propre(r[g.lineaire[0]]) === g.lineaire[1] ? 'lineaire' : 'faux';
    },
    solution: function (q) { return Object.assign({}, E.page(q).champs); },
    autresJustes: function (q) {
      const g = E.page(q), l = (g.paires || []).map(function (x) { const s = E.solution(q), t = s[x[0]]; s[x[0]] = s[x[1]]; s[x[1]] = t; return s; });
      if (g.quotient) { const s = E.solution(q); s.n = '2'; s.d = String(2 * Number(s.d)); l.push(s); }
      return l;
    },
    exemples: function (q) {
      const g = E.page(q), s = E.solution(q), a = function (n, v) { const o = Object.assign({}, s); o[n] = v; return o; }, n = Object.keys(s);
      return [[a(g.lineaire[0], g.lineaire[1]), 'lineaire'], [a(n[0], '5'), 'faux'], [a(n[n.length - 1], ''), 'incomplet'], [a(n[0], '0' + 5), 'zeros']];
    },
    consigne: function (q, champ) { const g = E.page(q); return [p(g.texte), p('Complète les phrases :')].concat(g.lignes(champ)); },
    saisie: function (q) {
      const g = E.page(q), c = {};
      Object.keys(g.champs).forEach(function (n, i) { c[n] = { etiquette: /^e/.test(n) ? 'Exposant' : 'Case ' + (i + 1), max: /^e/.test(n) || q.numero > 2 && n !== 'a' && n !== 'c' ? 1 : 4 }; });
      return { type: 'champs', touches: g.touches, max: 3, champs: c };
    },
    explication: function (q) { return E.page(q).explication; },
    // Deux solides semblables côte à côte : forme 'cube', 'cylindre' ou 'tour' ; tailles en unités du dessin, étiquettes dessous.
    couple: function (zone, forme, tailles, textes, dessus, nom) {
      const svg = MEP.svg('svg', { viewBox: '0 0 560 340', 'class': 'figure', role: 'img', 'aria-label': nom }), sol = 290, style = 'fill:#d6e6f4;stroke:#22303c;stroke-width:2.5;stroke-linejoin:round', centres = [150, 400];
      zone.append(svg);
      tailles.forEach(function (c, i) {
        const x = centres[i], h = c / 2, t = function (d) { MEP.svg('path', { d: d, style: style }, svg); };
        if (forme === 'cube') { const f = c * .3, a = x - (c + f) / 2; t('M' + a + ' ' + sol + 'h' + c + 'v' + -c + 'h' + -c + 'z'); t('M' + a + ' ' + (sol - c) + 'l' + f + ' ' + -f + 'h' + c + 'l' + -f + ' ' + f + 'z'); t('M' + (a + c) + ' ' + sol + 'l' + f + ' ' + -f + 'v' + -c + 'l' + -f + ' ' + f + 'z'); }
        else if (forme === 'cylindre') { const r = c * .4, b = r * .3; t('M' + (x - r) + ' ' + (sol - c) + 'V' + (sol - b) + 'A' + r + ' ' + b + ' 0 0 0 ' + (x + r) + ' ' + (sol - b) + 'V' + (sol - c)); t('M' + (x - r) + ' ' + (sol - c) + 'A' + r + ' ' + b + ' 0 0 1 ' + (x + r) + ' ' + (sol - c) + 'A' + r + ' ' + b + ' 0 0 1 ' + (x - r) + ' ' + (sol - c) + 'z'); }
        else { t('M' + (x - h * .5) + ' ' + sol + 'Q' + (x - h * .12) + ' ' + (sol - c * .45) + ' ' + x + ' ' + (sol - c) + 'Q' + (x + h * .12) + ' ' + (sol - c * .45) + ' ' + (x + h * .5) + ' ' + sol + 'h' + -h * .25 + 'Q' + x + ' ' + (sol - c * .35) + ' ' + (x - h * .25) + ' ' + sol + 'z'); [.28, .55].forEach(function (k) { const l = h * .5 * (1 - k) * .62; t('M' + (x - l) + ' ' + (sol - c * k) + 'h' + 2 * l); }); }
        MEP.svg('text', { x: x, y: sol + 32, 'text-anchor': 'middle', 'class': 'cote' }, svg, textes[i]);
      });
      if (dessus) MEP.svg('text', { x: 280, y: 24, 'text-anchor': 'middle', 'class': 'legende' }, svg, dessus);
    },
    // Figure jaune fixe ; la verte se transforme de la taille jaune à sa taille. d : 2 carrés, 3 cubes. rapports : tailles vertes.
    figure: function (q, zone) {
      const d = q.d, n = q.numero, base = d === 2 ? { 1: ['3 cm', ['12 cm'], [4], 62], 2: ['6 cm', ['2 cm'], [1 / 3], 180], 3: ['3 cm', ['3 × k cm', '3 × k cm'], [.5, 1.7], 120], 4: ['c cm', ['c × k cm', 'c × k cm'], [.5, 1.7], 120], 5: ['', ['', ''], [.5, 1.6], 120] }[n] : { 1: ['2 cm', ['6 cm'], [3], 66], 2: ['4 cm', ['1 cm'], [.25], 170], 3: ['3 cm', ['3 × k cm', '3 × k cm'], [.5, 1.6], 88], 4: ['c cm', ['c × k cm', 'c × k cm'], [.5, 1.6], 88], 5: ['', ['', ''], [.5, 1.6], 100] }[n];
      const svg = MEP.svg('svg', { viewBox: '0 0 560 370', 'class': 'figure', role: 'img', 'aria-label': 'Figure jaune et ' + (base[1].length > 1 ? 'figures vertes' : 'figure verte') + ', agrandie ou réduite' }), sol = 325, taille = base[3], jaune = 'fill:#ffe680;stroke:#22303c;stroke-width:2.5', vert = 'fill:#a9d9ad;stroke:#22303c;stroke-width:2.5';
      const forme = function (g, x, c, style) { // coin en bas à gauche
        const pol = function (l) { MEP.svg('path', { d: 'M' + l.map(function (a) { return (x + c * a[0]).toFixed(1) + ' ' + (sol - c * a[1]).toFixed(1); }).join('L') + 'Z', style: style + ';stroke-linejoin:round' }, g); };
        if (n === 5) {
          if (d === 2) pol([[.1, 0], [.9, .1], [1, .6], [.55, .55], [.45, 1], [0, .7]]);
          else { pol([[0, 0], [.7, 0], [.35, .95]]); pol([[.7, 0], [1, .3], [.35, .95]]); }
          return;
        }
        pol([[0, 0], [1, 0], [1, 1], [0, 1]]);
        if (d === 3) { const f = .35; pol([[0, 1], [1, 1], [1 + f, 1 + f], [f, 1 + f]]); pol([[1, 0], [1 + f, f], [1 + f, 1 + f], [1, 1]]); }
      };
      const ecrire = function (g, x, t) { MEP.svg('text', { x: x, y: sol + 27, 'text-anchor': 'middle', 'class': 'cote' }, g, t); };
      const g = MEP.svg('g', {}, svg), h = MEP.svg('g', {}, svg), large = d === 3 && n < 5 ? 1.35 : 1;
      zone.append(svg);
      const x0 = 20; forme(g, x0, taille, jaune); ecrire(g, x0 + taille / 2, base[0]); MEP.svg('text', { x: x0 + taille * large / 2, y: sol - taille * large - 14, 'text-anchor': 'middle', 'class': 'legende' }, g, n === 5 ? (d === 2 ? 'jaune, aire A' : 'jaune, volume V') : 'jaune');
      const places = []; let x = x0 + taille * large + (n === 1 ? 60 : 45);
      base[2].forEach(function (k) { places.push(x); x += taille * large * k + 60; });
      MEP.animer(zone, { duree: 3, titre: 'De la figure jaune à la figure verte', depart: 1, image: function (t) {
        MEP.vider(h);
        base[2].forEach(function (k, i) {
          const c = taille * (1 + (k - 1) * t);
          forme(h, places[i], c, vert);
          if (t >= 1) { ecrire(h, places[i] + Math.max(c / 2, 34), base[1][i]); MEP.svg('text', { x: places[i] + Math.max(c * large / 2, 20), y: sol - c * large - 14, 'text-anchor': 'middle', 'class': 'legende' }, h, 'vert'); }
        });
      } });
    },
    aide: function (zone, d) {
      const l = d === 2 ? ['L’aire d’un carré de côté a est a × a, que l’on écrit a².', 'Exemple : un carré de côté 5 cm est agrandi à l’échelle 2. Son côté devient 5 × 2 = 10 cm. Son aire passe de 25 cm² à 100 cm² : elle est multipliée par 4, le carré de 2.', 'Pour calculer le carré d’un produit, on élève chaque facteur au carré : (5 × a)² = 5 × a × 5 × a = 25 × a².', 'Pour savoir par combien une aire est multipliée, divise la nouvelle aire par l’ancienne.']
        : ['Le volume d’un cube d’arête a est a × a × a, que l’on écrit a³.', 'Exemple : un cube d’arête 5 cm est agrandi à l’échelle 2. Son arête devient 5 × 2 = 10 cm. Son volume passe de 125 cm³ à 1 000 cm³ : il est multiplié par 8, le cube de 2.', 'Pour calculer le cube d’un produit, on élève chaque facteur au cube : (5 × a)³ = 125 × a³.', 'Pour savoir par combien un volume est multiplié, divise le nouveau volume par l’ancien.'];
      l.concat('Une échelle plus grande que 1 donne un agrandissement ; une échelle plus petite que 1 donne une réduction.').forEach(function (t) { zone.append(p(t)); });
    },

    /* ---------- Coefficients calculés (3G3s3ex3, 3G3s3ex4) ---------- */

    // Un coefficient : { num, den } (fraction) ou { dix: n } (n dixièmes). puissance : valeur de k², k³, texte pour la réponse.
    puissance: function (k, e) { return k.den ? { num: Math.pow(k.num, e), den: Math.pow(k.den, e) } : MEP.decimal(Math.pow(k.dix, e), e); },
    texte: function (v) { return v.texte ? MEP.saisi(v).replace(/\s/g, '') : v.den === 1 ? String(v.num) : v.num + '/' + v.den; },
    comparer: function (r, v) { return !r ? 'vide' : MEP.comparerReels(r, E.texte(v), {}); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
