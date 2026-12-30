/*
 * 3N7s1fonctions.js — notion de fonction : écritures, polynômes exacts, lectures et relevés (3N7)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Texte riche : 'On note $f(x) = y$ ou $f : x ↦ y$ {champ}' ; la flèche ↦ est dessinée, car ce caractère manque sur d'anciennes tablettes.
// Polynôme : { c: [constante, x, x², x³], d: décimales } ; les coefficients sont des entiers, c / 10^d. Valeurs exactes : F.image(P, n, dx).
// Les nombres à virgule de JavaScript ne servent qu'à dessiner, et à écarter au tirage les cas difficiles à lire.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const N = function (n, d) { return MEP.decimal(n, d || 0); };
  const abs = function (v) { return v.signe() < 0 ? v.oppose() : v; };

  const F = MEP.fonctions3N7 = {
    REMARQUES: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ton nombre est mal écrit !', signes: 'Ton nombre est mal écrit : vérifie le signe !', virgule: 'Ton nombre est mal écrit : vérifie la virgule !', espaces: 'Ton nombre est mal écrit : vérifie les espaces !', parenthese: 'Écris le nombre sans parenthèses !' },
    remarques: function (noms, plus) { const r = {}; noms.forEach(function (n) { r[n] = F.REMARQUES[n]; }); return Object.assign(r, plus); },
    NOMBRE: ['vide', 'ecriture', 'signes', 'virgule', 'espaces', 'parenthese'],

    /* ---------- Textes ---------- */
    fleche: function () {
      const s = MEP.svg('svg', { viewBox: '0 0 34 16', width: 34, height: 16, role: 'img', 'aria-label': 'a pour image', style: 'vertical-align:middle;margin:0 5px' });
      MEP.svg('path', { d: 'M3 3V13M3 8H31M24 2L31 8L24 14', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s);
      return s;
    },
    formule: function (t, champ) {
      const m = /^(\w) : (\w) ↦ (\w)$/.exec(t);
      return m ? h('span', { style: 'white-space:nowrap' }, [MEP.formule(m[1]), ' : ', MEP.formule(m[2]), F.fleche(), MEP.formule(m[3])]) : MEP.formule(t, champ);
    },
    riche: function (t, champ) {
      return t.split(/(\$[^$]+\$|\{[\w:]+\})/).filter(Boolean).map(function (m) { return m[0] === '$' ? (m.length < 22 ? h('span', { style: 'white-space:nowrap' }, F.formule(m.slice(1, -1), champ)) : F.formule(m.slice(1, -1), champ)) : m[0] === '{' ? champ(m.slice(1, -1)) : m.replace(/ (cm|mL|h)(?![a-zà-ÿ])/g, String.fromCharCode(160) + '$1'); });
    },
    p: function (t, champ) { return h('p', {}, F.riche(t, champ)); },
    blocs: function (l, champ) { return l.map(function (t) { return typeof t === 'string' ? F.p(t, champ) : t; }); },

    /* ---------- Nombres ---------- */
    ecrit: function (n, d) { return N(n, d).texte(); },
    image: function (P, n, dx) { const x = N(n, dx); return P.c.slice().reverse().reduce(function (s, c) { return s.fois(x).plus(N(c, P.d)); }, N(0)); },
    js: function (P) { const k = Math.pow(10, P.d); return function (x) { return P.c.reduceRight(function (s, c) { return s * x + c / k; }, 0); }; },
    ecrirePoly: function (P) {
      let t = '';
      for (let i = P.c.length - 1; i >= 0; i--) {
        const c = P.c[i], a = N(Math.abs(c), P.d).texte(), x = ['', 'x', 'x²', 'x³'][i];
        if (c) t += (t ? c < 0 ? ' − ' : ' + ' : c < 0 ? '−' : '') + (x && a === '1' ? '' : a) + x;
      }
      return t || '0';
    },
    // Produit de facteurs (x − a), a en dixièmes : coefficients entiers, d décimales
    racines: function (l, y) { // l en dixièmes, y en dixièmes ajouté à la fin
      let c = [1], d = 0;
      l.forEach(function (a) { const s = c.map(function () { return 0; }).concat(0); c.forEach(function (v, i) { s[i + 1] += 10 * v; s[i] -= a * v; }); c = s; d++; });
      c[0] += y * Math.pow(10, d - 1);
      return { c: c, d: d };
    },
    // Symétrique de la courbe par rapport à la droite d'ordonnée y (en dixièmes) : mêmes antécédents de y
    retourner: function (P, y) { const c = P.c.map(function (v) { return -v; }); c[0] += 2 * y * Math.pow(10, P.d - 1); return { c: c, d: P.d }; },
    // Lecture d'un nombre : { code } ('' si on a la valeur)
    lire: function (r) { const l = MEP.lireRelatif(r, { plus: true }); return { code: /^(|colle|zeros)$/.test(l.code) ? '' : l.code, valeur: l.valeur }; },
    // tolérance en texte ('0,1') ; strict : l'écart doit rester plus petit
    proche: function (v, attendu, tol, strict) { const e = abs(v.moins(attendu)).compare(tol); return strict ? e < 0 : e <= 0; },
    // Réponses voisines que la tolérance accepte (pour les tests : autresJustes)
    voisines: function (exo, q) {
      const s = exo.solution(q), l = [], fausser = function (v) { return [v.replace(/\d(?=\D*$)/, function (c) { return String((Number(c) + 1) % 10); }), v + '7']; };
      const garder = function (r) { if (JSON.stringify(r) !== JSON.stringify(s) && exo.verifier(q, r) === 'juste') l.push(r); };
      if (typeof s === 'string') fausser(s).forEach(garder);
      else Object.keys(s).filter(function (n) { return n !== 'nb'; }).forEach(function (n) { fausser(s[n]).forEach(function (v) { const r = Object.assign({}, s); r[n] = v; garder(r); }); });
      return l;
    },
    jusqua: function (f, bon) { let t; do t = f(); while (!t || bon && !bon(t)); return t; },
    nonNul: function (alea, a, b) { return F.jusqua(function () { return alea.entier(a, b); }); },

    /* ---------- Courbe et tableau : fonction de degré 3, coefficients au dixième ---------- */
    // Partie de courbe visible : [début, fin] en dixièmes, ou null. haut : ordonnée limite, large : abscisse limite en dixièmes
    visible: function (P, large, haut) {
      const f = F.js(P); let de = 0, fin = 0;
      if (Math.abs(f(0)) > haut) return null;
      while (de > -large && Math.abs(f((de - 1) / 10)) <= haut) de--;
      while (fin < large && Math.abs(f((fin + 1) / 10)) <= haut) fin++;
      return [de, fin];
    },
    // Dix couples (x ; f(x)) au centième ; dans trois couples au moins, f(x) est aussi une abscisse du tableau
    tirerTableau: function (alea) {
      return F.jusqua(function () {
        const c = [alea.entier(-20, 40), alea.entier(-10, 10), alea.entier(-20, 20), alea.entier(-5, 5)];
        if (c.indexOf(0) >= 0) return null;
        const P = { c: c, d: 1 }, v = F.visible(P, 50, 9.5);
        if (!v || v[1] - v[0] < 50) return null;
        const centieme = function (n) { return Number(F.image(P, n, 2).arrondi(2).fois(100).texte(0, false).replace('−', '-')); }, l = [], xs = {}, ys = {};
        const bon = function (x) { const y = centieme(x); return x > 10 * v[0] && x < 10 * v[1] && !xs[x] && !ys[y] && x !== y && x && y && !l.some(function (k) { return Math.abs(k[0] - x) < 8 || Math.abs(k[1] - y) < 3; }); };
        const mettre = function (x) { const y = centieme(x); xs[x] = ys[y] = true; l.push([x, y]); return y; };
        for (let k = 0; k < 60 && l.length < 6; k++) {
          const x = 10 * alea.entier(v[0], v[1]);
          if (!bon(x)) continue;
          const y = mettre(x);
          if (bon(y)) mettre(y); else l.splice(l.length - 1, 1).forEach(function (m) { delete xs[m[0]]; delete ys[m[1]]; });
        }
        if (l.length < 6) return null;
        for (let k = 0; k < 80 && l.length < 10; k++) { const x = 10 * alea.entier(v[0], v[1]); if (bon(x)) mettre(x); }
        return l.length === 10 ? { P: P, de: v[0], a: v[1], couples: alea.melange(l) } : null;
      });
    },
    repereTableau: function (q, objets) {
      return { x: { min: -5.4, max: 5.4, pas: 1, nom: 'x' }, y: { min: -10, max: 10, pas: 2, nom: 'y' }, norme: false, titre: 'Courbe représentative de ' + q.f, objets: [['courbe', F.js(q.P), 'C_' + q.f, { de: q.de / 10, a: q.a / 10, style: 1 }]].concat(objets || []) };
    },
    definition: function (q) { return 'Entre ' + F.ecrit(q.de, 1) + ' et ' + F.ecrit(q.a, 1) + ', la fonction $' + q.f + '$ est définie par $' + q.f + '(x) = ' + F.ecrirePoly(q.P) + '$.'; },
    // Cadre qui contient la courbe de f entre de et a (nombres pour le dessin), l'ordonnée y et les deux axes
    cadre: function (f, de, a, y) {
      let bas = Math.min(0, y), haut = Math.max(0, y);
      for (let i = 0; i <= 300; i++) { const v = f(de + (a - de) * i / 300); bas = Math.min(bas, v); haut = Math.max(haut, v); }
      return { x: { min: Math.min(-1, Math.floor(de - .2)), max: Math.max(1, Math.ceil(a + .2)), pas: 1, nom: 'x' }, y: { min: Math.floor(bas - .6), max: Math.ceil(haut + .6), nom: 'y' } };
    },

    /* ---------- Antécédents (s2ex7, s2ex8) ---------- */
    // genre : affine, deux, aucun, trois, seul ; P : la fonction ; y, de, a et xs (antécédents exacts de y entre de et a) en dixièmes
    tirerLecture: function (genre, alea, large) {
      const n = function (a, b) { return alea.entier(a, b); }, marge = function () { return alea.un([10, 15, 20]); }, s = alea.signe();
      let P, y, xs, de, a;
      if (genre === 'affine') { // y à lire est décidé après : ici un antécédent au dixième
        const c = s * n(5, 13); xs = [n(-30, 30)]; y = n(-30, 30); P = { c: [10 * y - c * xs[0], 10 * c], d: 2 };
        de = Math.min(-30, xs[0] - 12); a = Math.max(30, xs[0] + 12);
      } else if (genre === 'seul') {
        const r = n(-large, large), e = 10 * F.nonNul(alea, -5, 5); // (x − r)(x² + x + 1) + y
        xs = [r]; y = e; P = { c: [e - r, 10 - r, 10 - r, 10], d: 1 }; if (s < 0) P = F.retourner(P, y);
        de = Math.min(-10, r - marge()); a = Math.max(10, r + marge());
      } else {
        const m = genre === 'trois' ? 3 : 2, e = genre === 'trois' ? 1 : 10;
        const l = F.jusqua(function () { const t = []; for (let i = 0; i < m; i++) t.push(e * n(-large / e, large / e)); return t.sort(function (u, v) { return u - v; }); }, function (t) { return t.every(function (v, i) { return !i || v - t[i - 1] >= (m === 3 ? 13 : genre === 'deux' ? 20 : 10); }); });
        const plus = m === 3 ? alea.un([5, 10]) : 0;
        y = 5 * F.jusqua(function () { return F.nonNul(alea, -6, 6); }, function (v) { return m === 2 || Math.abs(v) > 1; });
        P = F.racines(l, y); if (s < 0) P = F.retourner(P, y);
        de = Math.min(-13, l[0] - (m === 3 ? plus : marge())); a = Math.max(13, l[m - 1] + (m === 3 ? plus : marge()));
        xs = l;
        if (genre === 'aucun') { // au-delà du sommet, de 2 à 5 unités
          const h = Math.pow((l[1] - l[0]) / 20, 2);
          y += -s * 5 * Math.ceil(2 * (h + n(4, 10) / 2)); xs = [];
        }
      }
      return { P: P, y: y, xs: xs, de: de, a: a };
    },
    /* ---------- Courbes à lire (s2ex5, s2ex6) : k de 0 à 5, n en dixièmes ---------- */
    lisse: function (k, n) {
      const m = n / 10;
      return [function (x) { return 2 * (m + x) / (m + 5); }, function (x) { return 3.5 * Math.cos(x + m) / (m + 1); }, function (x) { return (x * x - m) / 10; },
        function (x) { return (x - 3) * (x + 4) * x / 40; }, function (x) { return 3.7 * Math.sin(x + m) / (m + 1); }, function (x) { return 1.4 * Math.atan(x); }][k];
    },
    valeurLue: function (f, n) { return N(Math.round(1000 * f(n / 10)), 3); }, // f(n/10), au millième : la tolérance est cent fois plus grande
    repereLecture: function (q) { return { x: { min: -5.4, max: 5.4, pas: 1, petit: .1, nom: 'x' }, y: { min: -2.8, max: 2.8, pas: 1, petit: .1, nom: 'y' }, titre: 'Courbe représentative de ' + q.f, objets: [['courbe', F.lisse(q.k, q.n), 'C_' + q.f, { de: -5, a: 5, bornes: true, style: 1 }]] }; },
    // Solutions de f(x) = m entre de et a, en dixièmes et centièmes : encadrées puis serrées ; rend des millièmes entiers
    solutions: function (f, m, de, a) {
      const l = [];
      for (let i = 0; i < 1000; i++) {
        let u = de + (a - de) * i / 1000, v = de + (a - de) * (i + 1) / 1000;
        if ((f(u) - m) * (f(v) - m) > 0 || f(v) === m && i < 999) continue;
        for (let k = 0; k < 40; k++) { const w = (u + v) / 2; if ((f(u) - m) * (f(w) - m) <= 0) v = w; else u = w; }
        l.push(Math.round(1000 * u));
      }
      return l;
    },
    dixieme: function (milliemes) { return N(milliemes, 3).arrondi(1); },
    // Champs qui apparaissent selon le nombre choisi : n0, n1, …
    selon: function (max, avant) {
      const v = {};
      for (let n = 0; n <= max; n++) v['n' + n] = !n ? [] : (avant ? avant[n === 1 ? 0 : 1] + ' ' : '') + [1, 2, 3, 4, 5].slice(0, n).map(function (i) { return '{x' + i + '}'; }).join(' ; ');
      return { champ: 'nb', valeurs: v };
    },
    // Réponses x1, x2… contre les solutions (Nombre), sans tenir compte de l'ordre : '' ou un code
    comparerSolutions: function (r, max, sols, tol, strict) {
      const vals = [];
      let code = '';
      for (let i = 1; i <= max; i++) {
        if (i > sols.length) { if (r['x' + i]) return 'faux'; continue; }
        const l = F.lire(r['x' + i]);
        if (l.code) code = code || l.code; else vals.push(l.valeur);
      }
      if (code) return code;
      const tri = function (a, b) { return a.compare(b); };
      vals.sort(tri);
      return vals.every(function (v, i) { return F.proche(v, sols.slice().sort(tri)[i], tol, strict); }) ? '' : 'faux';
    },

    /* ---------- Relevés sur une figure (s1ex2, s1ex3) ---------- */
    description: function (q) {
      const S = SITUATIONS[q.s];
      return { objets: S.objets, dessin: S.dessin, mobiles: [S.mobile], pas: S.pas || S.echelle / 10, echelle: S.echelle, accepte: S.accepte, mesures: S.mesures, titre: S.titre,
        releves: { min: 4, max: 4, colonnes: S.mesures.map(function (m) { return m.nom; }), entetes: S.entetes, graphique: { x: Object.assign({ min: 0, nom: S.entetes[0] }, S.x), y: Object.assign({ min: 0, nom: S.entetes[1] }, S.y) } } };
    },
    places: function (q) { const S = SITUATIONS[q.s]; return (S.places || [.15, .4, .65, .9]).map(function (v) { const o = {}; o[S.mobile] = v; return o; }); },
    situation: function (q) { return SITUATIONS[q.s]; },
    // Exercice « Quantité en fonction d'une autre (bis) » : les deux exercices ne diffèrent que par leur liste
    releves: {
      verifier: function (q, r) { const e = MEP.verifierReleves(r.releves, 4); return e !== 'juste' ? e : !r.affine ? 'choix' : r.affine === F.releves.bonne(q) ? 'juste' : 'faux'; },
      bonne: function (q) { return F.situation(q).affine ? 'oui' : 'non'; },
      solution: function (q) { return { figure: '', releves: MEP.releverFigure(F.description(q), F.places(q)), affine: F.releves.bonne(q) }; },
      explication: function (q) { return F.blocs([F.situation(q).conclusion]); },
      consigne: function (q) {
        const S = F.situation(q);
        return F.blocs(S.enonce.concat('En déplaçant le point $' + S.mobile + '$, donne à $x$ quatre valeurs différentes : appuie chaque fois sur « Relever ». (Les valeurs sont arrondies au centième.)', 'La fonction qui à $x$ associe ' + S.quoi + ' est-elle affine ?'));
      },
      saisie: function (q) { return [Object.assign({ type: 'figure-dynamique' }, F.description(q)), { type: 'choix', groupes: { affine: { etiquette: 'La fonction est-elle affine ?', choix: [['oui', 'OUI'], ['non', 'NON']] } }, colonnes: 2 }]; },
      figure: function (q, zone, champ) {
        const S = F.situation(q), releves = champ('releves');
        zone.append(champ('figure'), releves);
        return { bloquer: function () { // question finie : la courbe est tracée avec les points relevés
          const cadre = releves.querySelector('.fd-graphique'), g = F.description(q).releves.graphique;
          if (!cadre) return;
          MEP.vider(cadre);
          MEP.dessinerRepere(cadre, Object.assign({}, g, { objets: [['courbe', S.f, '', { de: S.de, a: S.a, style: 2 }]].concat(MEP.lireReleves(releves.getAttribute('data-valeur')).map(function (l) { return ['point', l[0], l[1], '', { style: 1 }]; })) }));
        } };
      },
      aide: function (zone) {
        const dessin = function (objets) {
          const d = h('div', { style: 'max-width:300px;margin:0 auto' });
          MEP.dessinerRepere(d, { x: { min: 0, max: 6, ecrire: [0] }, y: { min: 0, max: 6, ecrire: [0] }, objets: objets });
          return d;
        };
        zone.append(F.p('Une fonction affine est représentée graphiquement par une droite (ou une partie de droite).'),
          dessin([['courbe', function (x) { return 1 + x / 2; }, '', { de: 0, a: 6, style: 1 }], ['point', 1, 1.5], ['point', 3, 2.5], ['point', 5, 3.5]]), F.p('Ici, les points sont alignés : la fonction est affine.'),
          dessin([['courbe', function (x) { return x * x / 7; }, '', { de: 0, a: 6, style: 1 }], ['point', 2, 4 / 7], ['point', 4, 16 / 7], ['point', 6, 36 / 7]]), F.p('Ici, les points ne sont pas alignés : la fonction n’est pas affine.'),
          F.p('Si la droite passe par l’origine du repère, la fonction est linéaire. Une fonction linéaire est une fonction affine particulière.'));
      }
    }
  };

  /* ---------- Les onze situations ---------- */
  const NON = 'NON. Les points ne sont pas alignés, donc la fonction n’est pas affine.', OUI = 'OUI. Les points sont alignés, donc la fonction est affine.';
  const LINEAIRE = 'OUI. Les points sont alignés avec l’origine, donc la fonction est affine ; elle est même linéaire.';
  const x = function (valeur, unite) { return { nom: 'x', valeur: valeur, unite: unite || 'cm' }; };
  const long = function (a, b) { return x(function (g) { return g.distance(a, b); }); };
  const t = function (v) { return v.texte(0, false); };
  const pt = function (g, n) { return g.point(n); };
  const cache = { cache: true };
  const ellipse = function (cx, cy, rx, ry, zone, plus) { MEP.svg('ellipse', Object.assign({ 'class': 'fd-trait', cx: cx, cy: cy, rx: rx, ry: ry }, plus), zone); };
  const trait = function (d, zone, classe) { MEP.svg('path', { 'class': classe || 'fd-trait', d: d }, zone); };
  const SITUATIONS = {
    2: { mobile: 'G', echelle: 24, titre: 'Cube ABCDEFGH et pyramide CFGH', affine: false, conclusion: NON,
      enonce: ['$ABCDEFGH$ est un cube d’arête $x$, en cm. On s’intéresse au volume $V$ de la pyramide $CFGH$.'], quoi: 'le volume $V$ de la pyramide',
      objets: { H: ['point', 150, 385, { lettre: [-16, 8] }], S: ['point', 174, 385, cache], T: ['point', 390, 385, cache], s: ['segment', 'S', 'T', cache], G: ['sur', 's', .4, { lettre: [6, 20] }],
        F: ['calcul', function (g) { const G = pt(g, 'G'), d = (G[0] - 150) * .35; return [G[0] + d, G[1] - d]; }, { lettre: [18, 0] }], E: ['calcul', function (g) { const d = (pt(g, 'G')[0] - 150) * .35; return [150 + d, 385 - d]; }, { lettre: [-14, -8] }],
        D: ['calcul', function (g) { return [150, 385 - pt(g, 'G')[0] + 150]; }, { lettre: [-16, 0] }], C: ['calcul', function (g) { const G = pt(g, 'G'); return [G[0], 385 - G[0] + 150]; }, { lettre: [-12, -12] }],
        B: ['calcul', function (g) { const l = pt(g, 'G')[0] - 150; return [150 + 1.35 * l, 385 - 1.35 * l]; }, { lettre: [16, -8] }], A: ['calcul', function (g) { const l = pt(g, 'G')[0] - 150; return [150 + .35 * l, 385 - 1.35 * l]; }, { lettre: [-12, -12] }],
        p1: ['polygone', 'C', 'H', 'G', { style: '1' }], p2: ['polygone', 'C', 'G', 'F', { style: '1' }], a1: ['segment', 'H', 'G'], a2: ['segment', 'G', 'F'], a3: ['segment', 'H', 'D'], a4: ['segment', 'D', 'C'], a5: ['segment', 'G', 'C'], a6: ['segment', 'C', 'B'], a7: ['segment', 'B', 'F'], a8: ['segment', 'D', 'A'], a9: ['segment', 'A', 'B'],
        b1: ['segment', 'H', 'E', { style: 'tirets' }], b2: ['segment', 'E', 'F', { style: 'tirets' }], b3: ['segment', 'E', 'A', { style: 'tirets' }], b4: ['segment', 'H', 'F', { style: '3' }] },
      mesures: [long('H', 'G'), { nom: 'V', calcul: function (v) { return t(v.x) + '^3/6'; }, unite: 'cm³', arrondi: 2 }], entetes: ['x (en cm)', 'V (en cm³)'], x: { max: 11, pas: 1 }, y: { max: 180, pas: 20 }, f: function (u) { return u * u * u / 6; }, de: 0, a: 10 },
    3: { mobile: 'A', echelle: 25, titre: 'Boule de rayon OA dans un cylindre', affine: false, conclusion: NON,
      enonce: ['Une boule de centre $O$ et de rayon $OA = x$, en cm, touche les deux bases et le tour d’un cylindre. On s’intéresse au volume $V$ de la boule.'], quoi: 'le volume $V$ de la boule',
      objets: { O: ['point', 360, 210, { lettre: [-14, 14] }], S: ['point', 385, 210, cache], T: ['point', 510, 210, cache], s: ['segment', 'S', 'T', cache], A: ['sur', 's', .5, { lettre: [18, 0] }], r: ['segment', 'O', 'A'] },
      dessin: function (g, zone) {
        const r = pt(g, 'A')[0] - 360, e = r * .24;
        MEP.svg('circle', { 'class': 'fd-poly', cx: 360, cy: 210, r: r }, zone);
        trait('M' + (360 - r) + ' 210A' + r + ' ' + e + ' 0 0 0 ' + (360 + r) + ' 210', zone, 'fd-trait fd-fin');
        trait('M' + (360 - r) + ' 210A' + r + ' ' + e + ' 0 0 1 ' + (360 + r) + ' 210', zone, 'fd-trait fd-fin fd-tirets');
        ellipse(360, 210 - r, r, e, zone);
        trait('M' + (360 - r) + ' ' + (210 - r) + 'V' + (210 + r) + 'A' + r + ' ' + e + ' 0 0 0 ' + (360 + r) + ' ' + (210 + r) + 'V' + (210 - r), zone);
        trait('M' + (360 - r) + ' ' + (210 + r) + 'A' + r + ' ' + e + ' 0 0 1 ' + (360 + r) + ' ' + (210 + r), zone, 'fd-trait fd-tirets');
      },
      mesures: [long('O', 'A'), { nom: 'V', calcul: function (v) { return '4×π×' + t(v.x) + '^3/3'; }, unite: 'cm³', arrondi: 2 }], entetes: ['x (en cm)', 'V (en cm³)'], x: { max: 7, pas: 1 }, y: { max: 1000, pas: 100 }, f: function (u) { return 4 * Math.PI * u * u * u / 3; }, de: 0, a: 6 },
    4: { mobile: 'B', echelle: 60, titre: 'Demi-cercle de diamètre [AB]', affine: false, conclusion: NON,
      enonce: ['$M$ est un point du demi-cercle de diamètre $[AB]$ et $H$ est le projeté orthogonal de $M$ sur $(AB)$. On a $AH = 1$ cm et $AB = x$, en cm, avec $x > 1$. On s’intéresse à la longueur $MH$.'], quoi: 'la longueur $MH$',
      objets: { A: ['point', 70, 370, { lettre: [-10, 20] }], H: ['point', 130, 370, { lettre: [0, 22] }], S: ['point', 160, 370, cache], T: ['point', 640, 370, cache], s: ['segment', 'S', 'T', cache], B: ['sur', 's', .5, { lettre: [12, 20] }],
        M: ['calcul', function (g) { return [130, 370 - Math.sqrt(60 * (pt(g, 'B')[0] - 130))]; }, { lettre: [-10, -14] }], d: ['segment', 'A', 'B'], k: ['segment', 'M', 'H', { style: '1' }], u: ['segment', 'A', 'M', { style: 'fin' }], w: ['segment', 'M', 'B', { style: 'fin' }], z: ['angle', 'M', 'H', 'B', { droit: true }] },
      dessin: function (g, zone) { const b = pt(g, 'B')[0], r = (b - 70) / 2; trait('M70 370A' + r + ' ' + r + ' 0 0 1 ' + b + ' 370', zone); },
      mesures: [long('A', 'B'), { nom: 'MH', calcul: function (v) { return '√(' + t(v.x.moins(1)) + ')'; }, unite: 'cm', arrondi: 2 }], entetes: ['x (en cm)', 'MH (en cm)'], x: { max: 10, pas: 1 }, y: { max: 4, pas: 1 }, f: function (u) { return Math.sqrt(Math.max(0, u - 1)); }, de: 1, a: 9.5, places: [.05, .25, .55, .95] },
    5: { mobile: 'M', echelle: 34, titre: 'Carré OABC', affine: false, conclusion: NON,
      enonce: ['$OABC$ est un carré de côté 10 cm et $M$ est un point de $[OA]$. Les droites $(OB)$ et $(CM)$ se coupent en $N$. La perpendiculaire à $(OC)$ passant par $N$ coupe $(OC)$ en $K$. On pose $OM = x$, en cm, et on s’intéresse à la longueur $OK$.'], quoi: 'la longueur $OK$',
      objets: { O: ['point', 190, 380, { lettre: [-14, 14] }], A: ['point', 530, 380, { lettre: [16, 14] }], B: ['point', 530, 40, { lettre: [16, -6] }], C: ['point', 190, 40, { lettre: [-14, -6] }], q: ['polygone', 'O', 'A', 'B', 'C', { style: 'vide' }],
        S: ['point', 207, 380, cache], s: ['segment', 'S', 'A', cache], M: ['sur', 's', .4, { lettre: [0, 24] }], d: ['segment', 'O', 'B'], e: ['segment', 'C', 'M'], N: ['calcul', function (g) { const m = pt(g, 'M')[0] - 190, v = 340 * m / (340 + m); return [190 + v, 380 - v]; }, { lettre: [18, 6] }],
        K: ['calcul', function (g) { return [190, pt(g, 'N')[1]]; }, { lettre: [-18, 0] }], n: ['segment', 'N', 'K', { style: '3' }], o: ['segment', 'O', 'K', { style: '1' }], z: ['angle', 'N', 'K', 'O', { droit: true }] },
      mesures: [long('O', 'M'), { nom: 'OK', calcul: function (v) { return '(' + t(v.x.fois(10)) + ')/(' + t(v.x.plus(10)) + ')'; }, unite: 'cm', arrondi: 2 }], entetes: ['x (en cm)', 'OK (en cm)'], x: { max: 11, pas: 1 }, y: { max: 6, pas: 1 }, f: function (u) { return 10 * u / (10 + u); }, de: 0, a: 10, places: [.05, .25, .55, 1] },
    6: { mobile: 'M', echelle: 40, titre: 'Parallélogramme ABCD', affine: true, conclusion: LINEAIRE,
      enonce: ['$ABCD$ est un parallélogramme tel que $AB = 10$ cm, $AD = 5$ cm et l’angle $ang(ADB)$ est droit. $M$ est un point de $[AB]$ et la perpendiculaire à $(AD)$ passant par $M$ coupe $[AD]$ en $N$. On pose $AM = x$, en cm, et on s’intéresse à la longueur $MN$.'], quoi: 'la longueur $MN$',
      objets: { A: ['point', 110, 340, { lettre: [-14, 14] }], B: ['point', 510, 340, { lettre: [14, 14] }], D: ['calcul', function () { return [210, 340 - 100 * Math.sqrt(3)]; }, { lettre: [-10, -14] }], C: ['calcul', function () { return [610, 340 - 100 * Math.sqrt(3)]; }, { lettre: [14, -10] }], q: ['polygone', 'A', 'B', 'C', 'D', { style: 'vide' }], b: ['segment', 'D', 'B', { style: 'fin' }], y: ['angle', 'A', 'D', 'B', { droit: true }],
        S: ['point', 130, 340, cache], s: ['segment', 'S', 'B', cache], M: ['sur', 's', .5, { lettre: [0, 24] }], N: ['projete', 'M', 'AD', { lettre: [-18, -6] }], n: ['segment', 'M', 'N', { style: '1' }], z: ['angle', 'A', 'N', 'M', { droit: true }] },
      mesures: [long('A', 'M'), { nom: 'MN', calcul: function (v) { return '√3×' + t(v.x) + '/2'; }, unite: 'cm', arrondi: 2 }], entetes: ['x (en cm)', 'MN (en cm)'], x: { max: 11, pas: 1 }, y: { max: 10, pas: 1 }, f: function (u) { return u * Math.sqrt(3) / 2; }, de: 0, a: 10 },
    7: { mobile: 'N', echelle: 45, titre: 'Rectangle ABCD et triangle MCN', affine: false, conclusion: NON,
      enonce: ['$ABCD$ est un rectangle tel que $AD = 12$ cm et $AB = 5$ cm. $N$ est un point de $[AB]$ et $M$ est le point de $[AD]$ tel que $DM = 2 × BN$. On pose $BN = x$, en cm, et on s’intéresse à l’aire du triangle $MCN$.'], quoi: 'l’aire du triangle $MCN$',
      objets: { A: ['point', 90, 90, { lettre: [-14, -10] }], B: ['point', 90, 315, { lettre: [-14, 14] }], C: ['point', 630, 315, { lettre: [14, 14] }], D: ['point', 630, 90, { lettre: [14, -10] }], q: ['polygone', 'A', 'B', 'C', 'D', { style: 'vide' }],
        S: ['point', 90, 301.5, cache], s: ['segment', 'S', 'A', cache], N: ['sur', 's', .4, { lettre: [-20, 0] }], M: ['calcul', function (g) { return [630 - 2 * (315 - pt(g, 'N')[1]), 90]; }, { lettre: [0, -16] }], m: ['polygone', 'M', 'C', 'N', { style: '1' }] },
      mesures: [long('B', 'N'), { nom: 'aire', calcul: function (v) { return MEP.nb(30).moins(v.x.fois(v.x)); }, unite: 'cm²', arrondi: 2 }], entetes: ['x (en cm)', 'Aire (en cm²)'], x: { max: 6, pas: 1 }, y: { max: 35, pas: 5 }, f: function (u) { return 30 - u * u; }, de: 0, a: 5, places: [.1, .4, .7, .95] },
    8: { mobile: 'H', echelle: 80, titre: 'Rectangles ABCD et AHMK', affine: false, conclusion: NON,
      enonce: ['$ABCD$ est un rectangle tel que $AB = 6$ cm et $AD = 4$ cm. $H$ est un point de $[AB]$ et $K$ est un point de $[AD]$. L’aire du rectangle $AHMK$ est toujours égale à 4 cm². On pose $AH = x$, en cm, et on s’intéresse à la longueur $AM$.'], quoi: 'la longueur $AM$',
      objets: { A: ['point', 120, 370, { lettre: [-14, 14] }], B: ['point', 600, 370, { lettre: [14, 14] }], C: ['point', 600, 50, { lettre: [14, -8] }], D: ['point', 120, 50, { lettre: [-14, -8] }], q: ['polygone', 'A', 'B', 'C', 'D', { style: 'vide' }],
        S: ['point', 200, 370, cache], s: ['segment', 'S', 'B', cache], H: ['sur', 's', .3, { lettre: [0, 24] }], K: ['calcul', function (g) { return [120, 370 - 25600 / (pt(g, 'H')[0] - 120)]; }, { lettre: [-18, 0] }], M: ['calcul', function (g) { const u = pt(g, 'H')[0]; return [u, 370 - 25600 / (u - 120)]; }, { lettre: [16, -10] }],
        r: ['polygone', 'A', 'H', 'M', 'K'], m: ['segment', 'A', 'M', { style: '2' }] },
      mesures: [long('A', 'H'), { nom: 'AM', calcul: function (v) { const c = v.x.fois(v.x); return '√(' + t(c) + '+16/' + t(c) + ')'; }, unite: 'cm', arrondi: 2 }], entetes: ['x (en cm)', 'AM (en cm)'], x: { max: 7, pas: 1 }, y: { max: 7, pas: 1 }, f: function (u) { return Math.sqrt(u * u + 16 / u / u); }, de: 1, a: 6, places: [0, .2, .5, .9] },
    9: { mobile: 'A', echelle: 36, pas: 1, titre: 'Lunules d’Hippocrate', affine: true, conclusion: LINEAIRE,
      enonce: ['$A$ est un point du demi-cercle de diamètre $[BC]$, avec $BC = 10$ cm, et $H$ est le projeté orthogonal de $A$ sur $(BC)$. On a construit aussi les demi-cercles de diamètres $[AB]$ et $[AC]$. On pose $AH = x$, en cm, et on s’intéresse à l’aire totale des deux lunules coloriées.'], quoi: 'l’aire totale des deux lunules',
      objets: { B: ['point', 180, 350, { lettre: [-14, 14] }], C: ['point', 540, 350, { lettre: [14, 14] }], O: ['point', 360, 350, cache], c: ['cercle', 'O', 180, cache], A: ['sur', 'c', 235, { lettre: [0, 26] }], H: ['calcul', function (g) { return [pt(g, 'A')[0], 350]; }, { lettre: [0, 22] }], t: ['polygone', 'A', 'B', 'C', { style: 'vide' }], a: ['segment', 'A', 'H', { style: '2' }], z: ['angle', 'A', 'H', 'C', { droit: true }] },
      dessin: function (g, zone) {
        const A = pt(g, 'A'), lune = function (P, Q) { const r = Math.hypot(P[0] - Q[0], P[1] - Q[1]) / 2; trait('M' + P.join(' ') + 'A' + r + ' ' + r + ' 0 0 1 ' + Q.join(' ') + 'A180 180 0 0 0 ' + P.join(' ') + 'Z', zone, 'fd-poly fd-1'); };
        lune([180, 350], A); lune(A, [540, 350]);
      },
      accepte: function (g) { const A = g.point('A'); return A[1] < 340 && A[0] > 180 && A[0] < 540; },
      mesures: [long('A', 'H'), { nom: 'aire', calcul: function (v) { return v.x.fois(5); }, unite: 'cm²', arrondi: 2 }], entetes: ['x (en cm)', 'Aire (en cm²)'], x: { max: 6, pas: 1 }, y: { max: 30, pas: 5 }, f: function (u) { return 5 * u; }, de: 0, a: 5, places: [190, 205, 225, 265] },
    10: { mobile: 'M', echelle: 66, titre: 'Trapèze rectangle ABCD', affine: true, conclusion: OUI,
      enonce: ['$ABCD$ est un trapèze rectangle en $A$ et en $D$ tel que $AB = 4$ cm, $AD = 5$ cm et $CD = 1$ cm. $M$ est un point de $[AD]$ et la parallèle à $(AB)$ passant par $M$ coupe $[BC]$ en $N$. On pose $AM = x$, en cm, et on s’intéresse à la longueur $MN$.'], quoi: 'la longueur $MN$',
      objets: { A: ['point', 220, 380, { lettre: [-14, 14] }], B: ['point', 484, 380, { lettre: [14, 14] }], C: ['point', 286, 50, { lettre: [14, -8] }], D: ['point', 220, 50, { lettre: [-14, -8] }], q: ['polygone', 'A', 'B', 'C', 'D', { style: 'vide' }], y: ['angle', 'B', 'A', 'D', { droit: true }], w: ['angle', 'A', 'D', 'C', { droit: true, rayon: 12 }],
        s: ['segment', 'A', 'D', cache], M: ['sur', 's', .4, { lettre: [-20, 0] }], N: ['calcul', function (g) { const m = pt(g, 'M')[1]; return [484 - .6 * (380 - m), m]; }, { lettre: [18, -4] }], n: ['segment', 'M', 'N', { style: '1' }] },
      mesures: [long('A', 'M'), { nom: 'MN', calcul: function (v) { return MEP.nb(4).moins(v.x.fois('0,6')); }, unite: 'cm', arrondi: 2 }], entetes: ['x (en cm)', 'MN (en cm)'], x: { max: 6, pas: 1 }, y: { max: 5, pas: 1 }, f: function (u) { return 4 - .6 * u; }, de: 0, a: 5 },
    11: { mobile: 'M', echelle: 50, pas: 1, titre: 'Triangle ABM', affine: false, conclusion: NON,
      enonce: ['$ABM$ est un triangle tel que $AB = 6$ cm et $AM = 4$ cm. On note $x$ la mesure de l’angle $ang(BAM)$, en degrés, et on s’intéresse à l’aire du triangle $ABM$.'], quoi: 'l’aire du triangle $ABM$',
      objets: { A: ['point', 280, 320, { lettre: [0, 22] }], B: ['point', 580, 320, { lettre: [14, 14] }], c: ['cercle', 'A', 200, cache], M: ['sur', 'c', 310, { lettre: [0, -18] }], t: ['polygone', 'A', 'B', 'M'], z: ['angle', 'B', 'A', 'M', { mesure: 'x', droit: false }] },
      dessin: function (g, zone) { trait('M80 320A200 200 0 0 1 480 320', zone, 'fd-trait fd-fin fd-tirets'); }, accepte: function (g) { return g.point('M')[1] < 310; },
      mesures: [x(function (g) { return g.angle('B', 'A', 'M'); }, '°'), { nom: 'aire', valeur: function (g) { return 12 * Math.sin(Math.round(g.angle('B', 'A', 'M')) * Math.PI / 180) * 2500; }, unite: 'cm²', arrondi: 2 }], entetes: ['x (en °)', 'Aire (en cm²)'], x: { max: 180, pas: 10, ecrire: 30 }, y: { max: 14, pas: 2 }, f: function (u) { return 12 * Math.sin(u * Math.PI / 180); }, de: 0, a: 180, places: [335, 300, 260, 220] },
    12: { mobile: 'M', echelle: 100, titre: 'Rectangle ABCD et triangle BMN', affine: true, conclusion: OUI,
      enonce: ['$ABCD$ est un rectangle tel que $AB = 4$ cm et $BC = 3$ cm. $M$ est un point de $[AB]$ et la parallèle à $(AC)$ passant par $M$ coupe $[BC]$ en $N$. On pose $AM = x$, en cm, et on s’intéresse au périmètre du triangle $BMN$.'], quoi: 'le périmètre du triangle $BMN$',
      objets: { A: ['point', 160, 360, { lettre: [-14, 14] }], B: ['point', 560, 360, { lettre: [14, 14] }], C: ['point', 560, 60, { lettre: [14, -8] }], D: ['point', 160, 60, { lettre: [-14, -8] }], q: ['polygone', 'A', 'B', 'C', 'D', { style: 'vide' }], a: ['segment', 'A', 'C', { style: 'fin' }],
        T: ['point', 530, 360, cache], s: ['segment', 'A', 'T', cache], M: ['sur', 's', .35, { lettre: [0, 24] }], N: ['calcul', function (g) { return [560, 360 - .75 * (560 - pt(g, 'M')[0])]; }, { lettre: [18, 0] }], t: ['polygone', 'B', 'M', 'N', { style: '1' }] },
      mesures: [long('A', 'M'), { nom: 'périmètre', calcul: function (v) { return MEP.nb(12).moins(v.x.fois(3)); }, unite: 'cm', arrondi: 2 }], entetes: ['x (en cm)', 'Périmètre (en cm)'], x: { max: 5, pas: 1 }, y: { max: 14, pas: 2 }, f: function (u) { return 12 - 3 * u; }, de: 0, a: 4 }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
