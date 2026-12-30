/*
 * 3N3s7radicaux.js — radicaux : questions, figures et calculs (3N3, séries 7 à 9)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une question est un temps (guide-composants/deroulement.md) fabriqué ici ; les données tirées restent simples.
//   R.champs(o)  { lignes: ['Aire = {x} cm²', …], x: { x: { reel: '6√3' } }, controle(r), essais, solution, autres, faux, explication, figure }
//     genres d'un champ : reel (écriture simplifiée ; aussi: autre écriture admise), arrondi + rang, nombre (valeur seule), expr (expression réduite), un (liste d'écritures)
//   R.choix(o)   { lignes, choix: [[code, '$écriture$'], …], ordre, bon, explication, figure }
//   Dans un texte, $…$ est une formule et {x} un champ.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOINS = '−';
  const REMARQUES = {
    vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !',
    signes: 'Deux signes se suivent : il manque des parenthèses !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'C’est juste, mais la réponse doit être simplifiée !',
    denominateur_nul: 'On ne divise pas par zéro !', approche: 'Il faut la valeur arrondie !',
    denominateur_positif: 'C’est juste, mais écris la fraction avec un dénominateur positif !', sans_simplifier: 'Ta fraction est égale, mais on ne demande pas de la simplifier à cette étape !'
  };
  const MESSAGES = {
    faux: 'Faux !', signe: 'Attention au signe !', valeur_exacte: 'On demande la valeur exacte, pas une valeur approchée !', rang: 'Regarde bien le rang demandé !', tronque: 'Tu as coupé au lieu d’arrondir !'
  };
  const MEMES = { non_reduite: 'non_simplifie', non_developpee: 'non_simplifie', denominateur: 'non_simplifie', lettres: 'faux', manque: 'faux', trop: 'faux' };

  // Sous une racine, une expression littérale simplifiée n'a plus de carré : ni exposant, ni lettre répétée.
  const racineSimple = function (t) {
    return (t.match(/√(\([^)]*\)|[0-9a-z²³]+)/g) || []).every(function (m) { return !/[²³^]/.test(m) && !/([a-z]).*\1/.test(m); });
  };
  const serre = function (t) { return t.replace(/\s/g, ''); }; // le pavé n'a pas d'espace
  const comparer = function (t, d) {
    let c;
    if (d.choix) return t === d.bon ? 'juste' : 'faux';
    if (d.un) return d.un.indexOf(t) >= 0 ? 'juste' : 'faux';
    if (d.expr) {
      c = MEP.comparerExpressions(t, d.expr, { forme: d.libre ? 'libre' : 'reduite' }).code;
      if (c === 'juste' && !racineSimple(t)) c = 'non_simplifie';
    } else if (d.arrondi) c = MEP.comparerReels(t, d.arrondi, { forme: 'arrondie', rang: d.rang });
    else {
      c = MEP.comparerReels(t, d.reel || d.nombre, { forme: 'simplifiee' });
      if (d.aussi === t) c = 'juste';
    }
    return MEMES[c] || c;
  };
  const pave = function (d, lettres) {
    const formule = { curseur: true, montrer: function (t, p, j) { return MEP.montrerFormule(t, p, j); } };
    if (d.choix) return { choix: d.choix.map(function (c) { return [c[0], MEP.html('span', {}, R.prose(c[1]))]; }), boutons: true };
    if (d.formule) return Object.assign({ touches: d.touches, max: d.max || 4 }, formule);
    if (d.un || d.nom) return { touches: d.touches || lettres, max: d.max || 3, majuscules: !d.minuscules };
    if (d.expr) return Object.assign({ touches: d.touches || function () { return MEP.touchesReel('+' + MOINS + (d.signes || '') + (d.lettres || '')); }, max: d.max || 12 }, formule);
    if (d.arrondi) return { touches: MEP.TOUCHES.decimal, max: d.max || 9 };
    if (d.nombre) return { touches: d.relatif ? MEP.TOUCHES.entierRelatif : MEP.TOUCHES.entier, max: d.max || 5 };
    return Object.assign({ touches: function () { return MEP.touchesReel((d.virgule ? ',' : '') + '√+' + MOINS); }, max: d.max || 10 }, formule);
  };

  const R = MEP.radicaux3N3s7 = {
    MOINS: MOINS, REMARQUES: REMARQUES, MESSAGES: MESSAGES,
    choisir: function (table, codes) { return codes.reduce(function (o, c) { o[c] = table[c]; return o; }, {}); },

    /* ---------- Nombres ---------- */
    simple: function (n) { return MEP.simplifierRacine(n); },                 // { a, b } : √n = a√b
    libre: function (n) { return MEP.simplifierRacine(n).a === 1; },          // aucun facteur carré
    pgcd: function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const r = a % b; a = b; b = r; } return a; },
    n: function (x) { return x < 0 ? MOINS + -x : String(x); },
    // k√n, avec n sans facteur carré ; k√1 = k
    rac: function (k, n) { return !k ? '0' : n === 1 ? R.n(k) : (Math.abs(k) === 1 ? (k < 0 ? MOINS : '') : R.n(k)) + '√' + n; },
    racine: function (n) { const s = R.simple(n); return R.rac(s.a, s.b); },  // √n simplifiée
    // c + k√n ; { d'abord: 'racine' } : k√n + c
    somme: function (c, k, n, racineDevant) {
      if (!c) return R.rac(k, n);
      if (!k) return R.n(c);
      if (racineDevant) return R.rac(k, n) + (c < 0 ? MOINS : '+') + Math.abs(c);
      return R.n(c) + (k < 0 ? MOINS : '+') + R.rac(Math.abs(k), n);
    },
    // (c + k√n)/d, simplifiée, dénominateur positif
    quotient: function (c, k, n, d) {
      const g = R.pgcd(R.pgcd(c, k), d) * (d < 0 ? -1 : 1);
      c /= g; k /= g; d /= g;
      const haut = c > 0 || !k || k < 0 ? R.somme(c, k, n) : R.somme(c, k, n, true);
      return d === 1 ? haut : '(' + haut + ')/' + d;
    },
    jusqua: function (f, bon) { let t; do t = f(); while (!bon(t)); return t; },
    differents: function (l) { return l.every(function (a, i) { return l.every(function (b, j) { return j <= i || !MEP.reel(a).egale(b); }); }); },
    noms: function (n, alea) { return alea.parmi(n, 'ABCDEFGHIJKLM'.split('')); },

    // num/den, avec num et den saisis : 'ok' s'ils valent N et D (ou, si « oppose », −N et −D), autre remarque si la fraction est égale mais écrite autrement
    rapport: function (num, den, N, D, autre, oppose) {
      const a = comparer(num, { reel: N }), b = comparer(den, { reel: D }), mal = [a, b].filter(function (c) { return ['ecriture', 'parenthese', 'signes', 'zeros', 'incomplet', 'denominateur_nul'].indexOf(c) >= 0; })[0];
      if (mal) return mal;
      if (MEP.reel(den).egale(0)) return 'denominateur_nul';
      if (a === 'juste' && b === 'juste') return 'ok';
      const c = [comparer(num, { reel: '−(' + N + ')' }), comparer(den, { reel: '−(' + D + ')' })], bien = function (x) { return x === 'juste' || x === 'non_simplifie'; };
      if (oppose && c[0] === 'juste' && c[1] === 'juste') return 'ok';
      if (!MEP.reel('(' + num + ')×(' + D + ')').egale('(' + N + ')×(' + den + ')')) return 'faux';
      if (bien(a) && bien(b)) return 'non_simplifie';
      return !oppose && bien(c[0]) && bien(c[1]) ? 'denominateur_positif' : autre || 'non_simplifie';
    },
    // Un entier relatif sur un entier, simplifié
    entiers: function (n, d) {
      const g = R.pgcd(n, d) * (d < 0 ? -1 : 1);
      n /= g; d /= g;
      return d === 1 ? R.n(n) : (n < 0 ? MOINS : '') + Math.abs(n) + '/' + d;
    },
    comparer: function (t, reel) { return comparer(t, { reel: reel }); },

    /* ---------- Textes ---------- */
    prose: function (texte, champ) {
      const r = [];
      texte.split('$').forEach(function (m, i) {
        if (!m) return;
        if (i % 2) { r.push(MEP.formule(m, champ)); return; }
        m.split(/(\{\w+(?::\w+)?\}|\^\^[A-Z]{3})/).forEach(function (t) {
          if (!t) return;
          if (t[0] === '{') r.push(champ(t.slice(1, -1)));
          else if (t.slice(0, 2) === '^^') r.push(MEP.chapeau(t.slice(2)));
          else r.push(MEP.typographie ? MEP.typographie(t) : t);
        });
      });
      return r;
    },
    lignes: function (l, champ) { return [].concat(l).map(function (t) { return typeof t === 'string' ? MEP.html('div', { style: 'margin:6px 0;line-height:1.9' }, R.prose(t, champ)) : t; }); },
    aide: function (zone, l) { l.forEach(function (t) { zone.append(typeof t === 'string' ? MEP.html('p', {}, R.prose(t)) : t); }); },

    /* ---------- Questions ---------- */
    champs: function (o) {
      const noms = Object.keys(o.x), etat = function (r) {
        const vides = noms.filter(function (n) { return !r[n]; });
        return vides.length === noms.length ? 'vide' : vides.length ? 'incomplet' : '';
      };
      const codes = function (r) {
        const c = {};
        noms.forEach(function (n) { c[n] = o.x[n].nom ? 'juste' : comparer(r[n], o.x[n]); });
        const special = o.controle ? o.controle(r, c) : '';
        return { c: c, special: special };
      };
      const solution = o.solution || noms.reduce(function (s, n) {
        const d = o.x[n];
        s[n] = d.nom ? d.ecrit : d.un ? d.un[0] : d.expr ? d.expr : d.choix ? d.bon : serre(d.arrondi ? MEP.saisi(MEP.arrondiReel(d.arrondi, d.rang)) : d.ecrit || MEP.reel(d.reel || d.nombre).texte());
        return s;
      }, {});
      const verifier = function (q, r) {
        const e = etat(r);
        if (e) return e;
        const l = codes(r), tous = noms.map(function (n) { return l.c[n]; });
        if (l.special) return l.special === 'ok' ? 'juste' : l.special;
        const ecrit = tous.filter(function (c) { return ['ecriture', 'parenthese', 'signes', 'zeros', 'incomplet', 'denominateur_nul'].indexOf(c) >= 0; })[0];
        const faux = tous.filter(function (c) { return c !== 'juste' && c !== 'non_simplifie' && c !== 'approche'; });
        return ecrit || (faux.length ? (MESSAGES[faux[0]] && (faux.length === 1 || faux[0] === 'valeur_exacte' && faux[1] === 'valeur_exacte') ? faux[0] : 'faux') : tous.filter(function (c) { return c !== 'juste'; })[0] || 'juste');
      };
      const change = function (n, v) { const r = Object.assign({}, solution); r[n] = v; return r; };
      const exemples = [];
      noms.forEach(function (n) {
        const d = o.x[n], v = d.reel || d.nombre;
        if (d.choix) d.choix.forEach(function (x) { if (x[0] !== d.bon) exemples.push([change(n, x[0]), 'faux']); });
        if (v) {
          exemples.push([change(n, d.nombre ? serre(MEP.saisi(MEP.reel(v).plus(3))) : serre(MEP.saisi(MEP.reel('(' + v + ')²').plus('(' + v + ')²').plus(3).arrondi(0)))), null]);
          const s = d.reel && /^(\d*)√(\d+)$/.exec(solution[n]);
          if (s && s[1] && '√' + s[1] * s[1] * s[2] !== d.aussi) exemples.push([change(n, '√' + s[1] * s[1] * s[2]), 'non_simplifie']);
        }
      });
      return {
        essais: o.essais || 2,
        messages: o.messages || {}, remarques: o.remarques || {},
        consigne: function (q, champ) { return R.lignes(o.lignes, champ); },
        saisie: { type: 'champs', curseur: true, champs: noms.reduce(function (s, n) { s[n] = Object.assign({ etiquette: 'Ta réponse' }, pave(o.x[n], o.lettres), o.x[n].etiquette ? { etiquette: o.x[n].etiquette } : {}); return s; }, {}) },
        verifier: verifier,
        fautes: function (q, r) {
          const l = codes(r);
          return o.fautes ? o.fautes(r) : l.special ? noms : noms.filter(function (n) { return l.c[n] !== 'juste'; });
        },
        solution: solution, autresJustes: o.autres || [],
        exemples: exemples.filter(function (e) { return e[1] || verifier({}, e[0]) !== 'juste'; }).map(function (e) { return e[1] ? e : [e[0], verifier({}, e[0])]; }).concat((o.faux || []).map(function (e) { const c = verifier({}, e[0]); return [e[0], e[1] === 'faux' && MESSAGES[c] ? c : e[1]]; })),
        explication: function () { return R.lignes(o.explication); },
        figure: o.figure, toujoursExpliquer: !!o.toujours, titre: o.titre
      };
    },
    choix: function (o) {
      return {
        essais: o.essais || 1,
        messages: o.messages || {},
        consigne: function (q, champ) { return R.lignes(o.lignes, champ); },
        saisie: { type: 'choix', colonnes: o.colonnes, choix: function () { return o.ordre.map(String).map(function (c) { return [c, MEP.html('span', {}, R.prose(o.choix[c]))]; }); } },
        verifier: function (q, r) { return r === undefined || r === null || r === '' ? 'vide' : r === o.bon ? 'juste' : 'faux'; },
        solution: o.bon, exemples: o.ordre.map(String).filter(function (c) { return c !== o.bon; }).map(function (c) { return [c, 'faux']; }),
        explication: function () { return R.lignes(o.explication); },
        echec: o.echec, figure: o.figure, toujoursExpliquer: o.toujours !== false
      };
    },

    /* ---------- Figures ---------- */
    // o : { titre, P: { A: [x, y] }, noms: { A: 'M' }, contours: ['ABCD'], traits: [['A', 'C']], droits: ['ABC'], angles: ['ABC'], cotes: [['A', 'B', '3√2'(, côté)]], codes: [['A', 'B', n]], cercle: ['O', rayon], note }
    dessin: function (o) {
      return function (q, zone) {
        const P = o.P, h = MEP.svg, clefs = Object.keys(P), nom = o.noms || {};
        const centre = o.centre || [0, 1].map(function (i) { return clefs.reduce(function (s, k) { return s + P[k][i]; }, 0) / clefs.length; });
        const svg = h('svg', { viewBox: '0 0 400 300', role: 'img', 'aria-label': o.titre }), T = { fill: 'none', stroke: '#24415c', 'stroke-width': 2.5, 'stroke-linejoin': 'round' };
        const cadre = [1e9, 1e9, -1e9, -1e9], elargir = function (x1, y1, x2, y2) { cadre[0] = Math.min(cadre[0], x1); cadre[1] = Math.min(cadre[1], y1); cadre[2] = Math.max(cadre[2], x2); cadre[3] = Math.max(cadre[3], y2); };
        const unite = function (a, b) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
        zone.append(svg);
        clefs.forEach(function (k) { elargir(P[k][0], P[k][1], P[k][0], P[k][1]); });
        if (o.cercle) { const c = P[o.cercle[0]], r = o.cercle[1]; h('circle', Object.assign({}, T, { cx: c[0], cy: c[1], r: r, 'stroke-width': 1.8 }), svg); elargir(c[0] - r, c[1] - r, c[0] + r, c[1] + r); }
        (o.fonds || []).forEach(function (c) { h('path', { d: 'M' + c.split('').map(function (k) { return P[k].join(' '); }).join('L') + 'Z', fill: '#dbe7f3' }, svg); });
        (o.contours || []).forEach(function (c) { h('path', Object.assign({}, T, { d: 'M' + c.split('').map(function (k) { return P[k].join(' '); }).join('L') + 'Z' }), svg); });
        (o.traits || []).forEach(function (t) { h('path', Object.assign({}, T, { d: 'M' + P[t[0]].join(' ') + 'L' + P[t[1]].join(' '), 'stroke-width': 2, 'stroke-dasharray': t[2] === 'plein' ? 'none' : '8 5' }), svg); });
        (o.droits || []).forEach(function (t) {
          const s = P[t[1]], u = unite(s, P[t[0]]), v = unite(s, P[t[2]]), c = 13, pt = function (a, b) { return (s[0] + c * (a * u[0] + b * v[0])) + ' ' + (s[1] + c * (a * u[1] + b * v[1])); };
          h('path', Object.assign({}, T, { d: 'M' + pt(1, 0) + 'L' + pt(1, 1) + 'L' + pt(0, 1), 'stroke-width': 1.8 }), svg);
        });
        (o.angles || []).forEach(function (t) {
          const s = P[t[1]], u = unite(s, P[t[0]]), v = unite(s, P[t[2]]), c = 38;
          h('path', Object.assign({}, T, { d: 'M' + (s[0] + c * u[0]) + ' ' + (s[1] + c * u[1]) + 'A' + c + ' ' + c + ' 0 0 ' + (u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0) + ' ' + (s[0] + c * v[0]) + ' ' + (s[1] + c * v[1]), 'stroke-width': 2 }), svg);
        });
        // arc de cercle de centre t[0], du point t[1] au point t[2]
        (o.arcs || []).forEach(function (t) {
          const c = P[t[0]], a = P[t[1]], b = P[t[2]], r = Math.hypot(a[0] - c[0], a[1] - c[1]);
          h('path', Object.assign({}, T, { d: 'M' + a.join(' ') + 'A' + r + ' ' + r + ' 0 0 ' + ((a[0] - c[0]) * (b[1] - c[1]) - (a[1] - c[1]) * (b[0] - c[0]) > 0 ? 1 : 0) + ' ' + b.join(' '), 'stroke-width': 1.8, 'stroke-dasharray': '2 5' }), svg);
          elargir(c[0], c[1] - r, c[0], c[1]);
        });
        (o.codes || []).forEach(function (t) {
          const a = P[t[0]], b = P[t[1]], u = unite(a, b), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          for (let i = 0; i < t[2]; i++) { const d = (i - (t[2] - 1) / 2) * 6, x = m[0] + u[0] * d, y = m[1] + u[1] * d; h('path', Object.assign({}, T, { d: 'M' + (x - 7 * u[1]) + ' ' + (y + 7 * u[0]) + 'L' + (x + 7 * u[1]) + ' ' + (y - 7 * u[0]), 'stroke-width': 1.8 }), svg); }
        });
        clefs.forEach(function (k) {
          if (nom[k] === '') return;
          const p = P[k], d = (o.places || {})[k] || unite(centre, p), x = p[0] + 17 * d[0], y = p[1] + 17 * d[1];
          h('text', { x: x, y: y, dy: '.35em', 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 'bold', fill: '#24415c' }, svg, nom[k] || k);
          elargir(x - 12, y - 12, x + 12, y + 12);
        });
        (o.cotes || []).forEach(function (t) {
          const a = P[t[0]], b = P[t[1]], u = unite(a, b), p = t[5] || 0.5, m = [a[0] + p * (b[0] - a[0]), a[1] + p * (b[1] - a[1])];
          let v = [-u[1], u[0]];
          if ((v[0] * (m[0] - centre[0]) + v[1] * (m[1] - centre[1]) < 0) !== !!t[3]) v = [-v[0], -v[1]];
          const f = MEP.formuleSvg(t[2], { x: 0, y: 0, taille: 21, ancre: 'milieu', fond: true }), l = f.largeur || 40, haut = f.haut || 16, bas = f.bas || 5;
          const e = 9 + Math.abs(v[0]) * l / 2 + Math.abs(v[1]) * (haut + bas) / 2 + (t[4] || 0), x = m[0] + e * v[0], y = m[1] + e * v[1] + (haut - bas) / 2;
          f.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
          svg.append(f);
          elargir(x - l / 2, y - haut, x + l / 2, y + bas);
        });
        if (o.note) { const y = cadre[3] + 24, x = (cadre[0] + cadre[2]) / 2; h('text', { x: x, y: y, 'text-anchor': 'middle', 'font-size': 15, fill: '#24415c' }, svg, o.note); elargir(x - 4 * o.note.length, y, x + 4 * o.note.length, y + 6); }
        // un cadre assez large pour que les textes gardent une taille lisible, jamais agrandis outre mesure
        const L = Math.max(cadre[2] - cadre[0] + 20, 300), H = cadre[3] - cadre[1] + 20;
        svg.setAttribute('viewBox', [(cadre[0] + cadre[2] - L) / 2, cadre[1] - 10, L, H].map(function (n) { return Math.round(n); }).join(' '));
        svg.style.maxWidth = Math.round(1.5 * L) + 'px'; svg.style.margin = '0 auto';
        return o.retour ? o.retour(svg) : undefined;
      };
    },
    // Carré ABCD, la diagonale AC facultative ; N : ses quatre noms
    carre: function (N, o) {
      const nom = {}; 'ABCD'.split('').forEach(function (k, i) { nom[k] = N[i]; });
      return R.dessin({ titre: 'Carré ' + N.join('') + (o.cote ? ', côté ' + o.cote : '') + (o.diagonale ? ', diagonale ' + o.diagonale : ''), P: { A: [60, 220], B: [230, 220], C: [230, 50], D: [60, 50] }, noms: nom, contours: ['ABCD'], fonds: o.fond ? ['ABCD'] : [],
        droits: ['DAB', 'ABC', 'BCD', 'CDA'], codes: [['A', 'B', 1], ['B', 'C', 1], ['C', 'D', 1], ['D', 'A', 1]],
        traits: o.trait || o.diagonale ? [['A', 'C']] : [], cotes: (o.cote ? [['A', 'B', o.cote]] : []).concat(o.diagonale ? [['A', 'C', o.diagonale]] : []) });
    },
    // Triangle équilatéral ABC et sa hauteur [CH] ; N : noms de A, B, C, H
    equilateral: function (N, o) {
      return R.dessin({ titre: 'Triangle équilatéral ' + N.slice(0, 3).join('') + ' et sa hauteur issue de ' + N[2] + (o.cote ? ', côté ' + o.cote : ', hauteur ' + o.hauteur), P: { A: [0, 208], B: [240, 208], C: [120, 0], H: [120, 208] }, noms: { A: N[0], B: N[1], C: N[2], H: N[3] }, contours: ['ABC'], traits: [['C', 'H']], droits: ['CHB'],
        places: { H: [0, 1] }, centre: [120, 140], codes: [['A', 'C', 1], ['B', 'C', 1]], cotes: [o.cote ? ['A', 'C', o.cote, false, 6] : ['C', 'H', o.hauteur, false, 0, 0.68]] });
    },
    // Rectangle ABCD : AB = l (valeur L), BC = h (valeur H)
    rectangle: function (N, o) {
      const vrai = Math.min(o.L, o.H) / Math.max(o.L, o.H), k = Math.max(vrai, 0.4), l = o.L >= o.H ? 240 : 240 * k, h = o.L >= o.H ? 240 * k : 240, nom = {};
      'ABCD'.split('').forEach(function (c, i) { nom[c] = N[i]; });
      return R.dessin({ titre: 'Rectangle ' + N.join('') + ', côtés ' + o.l + ' et ' + o.h, P: { A: [0, h], B: [l, h], C: [l, 0], D: [0, 0] }, noms: nom, contours: ['ABCD'], fonds: o.fond ? ['ABCD'] : [],
        droits: ['DAB', 'ABC', 'BCD', 'CDA'], traits: o.trait ? [['A', 'C']] : [], cotes: [['A', 'B', o.l], ['B', 'C', o.h]], note: vrai < 0.4 ? 'Figure non à l’échelle' : '' });
    }
  };
})(typeof window !== 'undefined' ? window : global);
