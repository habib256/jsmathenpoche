/*
 * repere.js — repère du plan à quatre quadrants : calculs exacts et dessin
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples : guide-composants/repere.md. Les réponses au doigt sont dans repere-saisies.js, chargé avec ce fichier.
// Une coordonnée est un nombre exact (MEP.quotient). On peut la donner en texte ('-2.5', '−2,5', '2/3') ou en nombre
// JavaScript : celui-ci est alors arrondi au milliardième, ce qui efface les écarts de calcul (0.1 + 0.2 vaut 0,3).
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('repere', { requiert: ['nombres', 'surface', 'formules', 'repere-saisies'], styles: ['repere'] });

  /* ---------- Nombres et écriture des réponses (sans affichage) ---------- */

  const lire = MEP.lireRepere = function (v) { // -> fraction exacte, ou null si le texte n'est pas un nombre
    if (v && v.den !== undefined) return v;
    if (typeof v === 'number') v = isFinite(v) ? v.toFixed(9) : '';
    if (v && v.entier !== undefined) return MEP.quotient(v);
    const m = /^([-+]?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/.exec(String(v).replace(/\s/g, '').replace(/−/g, '-').replace(/,/g, '.'));
    if (!m || m[2] && !Number(m[2])) return null;
    const n = function (t) { return MEP.nb(t.replace('+', '').replace('.', ',')); };
    return MEP.quotient(n(m[1]), n(m[2] || '1'));
  };
  const exact = function (v) { const q = lire(v); if (!q) throw new Error('Nombre illisible dans un repère : ' + v); return q; };
  const ecrire = MEP.ecrireRepere = function (v) { // écriture machine : '-2.5', ou '2/3' si ce n'est pas un décimal
    const q = exact(v), d = q.decimal();
    return d ? d.texte(0, false).replace('−', '-').replace(',', '.') : q.toString();
  };
  const francais = MEP.nombreRepere = function (v, plus) { // écriture française : '−2,5' ; plus : '+2,5'
    const q = exact(v), d = q.decimal(), t = d ? d.texte() : q.toString().replace('-', '−');
    return plus && q.compare(0) > 0 ? '+' + t : t;
  };
  const reel = function (v) { if (typeof v === 'number') return v; const q = exact(v); return Number(q.num) / Number(q.den); };
  const absolu = function (q) { return q.compare(0) < 0 ? q.fois(-1) : q; };

  const couple = function (p) { // [x, y] ou 'x;y' -> deux nombres exacts
    const l = typeof p === 'string' ? p.split(';') : p;
    return [exact(l[0]), exact(l[1])];
  };
  MEP.pointRepere = function (x, y) { const p = couple(Array.isArray(x) || /;/.test(x) ? x : [x, y]); return ecrire(p[0]) + ';' + ecrire(p[1]); };
  MEP.coordonnees = function (p) { const c = couple(p); return '(' + francais(c[0]) + ' ; ' + francais(c[1]) + ')'; };
  const suite = function (texte) { return texte ? texte.split(' ').map(couple) : []; };

  const tolerances = function (t) { const l = Array.isArray(t) ? t : [t || 0, t || 0]; return [exact(l[0]), exact(l[1])]; };
  const proches = function (p, q, tol) {
    return absolu(p[0].moins(q[0])).compare(tol[0]) <= 0 && absolu(p[1].moins(q[1])).compare(tol[1]) <= 0;
  };

  // r : { A: '-2.5;3' } ; attendus : { A: [-2.5, 3] } ; o.tolerance : .1, ou [en x, en y].
  MEP.pointsFaux = function (r, attendus, o) {
    const tol = tolerances((o || {}).tolerance);
    return Object.keys(attendus).filter(function (n) { return !r[n] || !proches(couple(r[n]), couple(attendus[n]), tol); });
  };
  MEP.fautesPoints = function (r, attendus, o) {
    const noms = Object.keys(attendus), tol = tolerances((o || {}).tolerance), vides = noms.filter(function (n) { return !r[n]; });
    if (vides.length) return vides.length === noms.length ? 'vide' : 'incomplet';
    const faux = MEP.pointsFaux(r, attendus, o);
    if (!faux.length) return 'juste';
    const tous = function (f) { return faux.every(function (n) { return f(couple(r[n]), couple(attendus[n])); }); };
    if (tous(function (p, a) { return proches(p, [a[1], a[0]], tol); })) return 'inverse';
    if (tous(function (p, a) { return proches(p.map(absolu), a.map(absolu), tol); })) return 'signe';
    return 'faux';
  };

  // Coordonnées tapées au clavier. r : [abscisse, ordonnée] (deux champs), ou un seul texte '(−2 ; 3)'. attendu : [x, y] ou 'x;y'.
  // o.tolerance comme ci-dessus ; o.unites : [2, 5], valeur d'une graduation de chaque axe, pour reconnaître son oubli.
  // Codes : juste, vide, abscisse ou ordonnee (absente), parenthese, ecriture, inverse, signe, unite, faux.
  MEP.fautesCoordonnees = function (r, attendu, o) {
    let l = r;
    if (!Array.isArray(r)) {
      const t = String(r || '').trim();
      if (!t || /^\(?\s*;?\s*\)?$/.test(t)) return 'vide';
      if (!/^\([^()]*\)$/.test(t)) return 'parenthese';
      l = t.slice(1, -1).split(';');
      if (l.length !== 2) return 'ecriture';
    }
    l = l.map(function (t) { return String(t === undefined || t === null ? '' : t).trim(); });
    if (!l[0] || !l[1]) return l[0] || l[1] ? l[0] ? 'ordonnee' : 'abscisse' : 'vide';
    const p = l.map(function (t) { return /^[-−+]?0\d/.test(t) || /\d\s+\d/.test(t) && !/^[-−+]?\d{1,3}(\s\d{3})+(,\d+)?$/.test(t) ? null : lire(t); });
    if (!p[0] || !p[1]) return 'ecriture';
    const a = couple(attendu), u = (o || {}).unites, code = MEP.fautesPoints({ M: p }, { M: a }, o);
    return code === 'faux' && u && p[0].fois(exact(u[0])).egale(a[0]) && p[1].fois(exact(u[1])).egale(a[1]) ? 'unite' : code;
  };

  // Une droite s'écrit 'a;b' (y = ax + b), ou 'x=3' si elle est parallèle à l'axe des ordonnées.
  MEP.droiteRepere = function (a, b) { return ecrire(a) + ';' + ecrire(b); };
  const lireDroite = MEP.lireDroiteRepere = function (d) { // -> { a, b } ou { x }, ou null
    if (!d || !d.length) return null;
    if (typeof d === 'string') {
      const l = d.split(';');
      return /^x=/.test(d) ? { x: exact(d.slice(2)) } : { a: exact(l[0]), b: exact(l[1]) };
    }
    return d[0] === 'x' ? { x: exact(d[1]) } : { a: exact(d[0]), b: exact(d[1]) };
  };
  MEP.droiteParPoints = function (p, q) {
    const a = couple(p), b = couple(q);
    if (a[0].egale(b[0])) return a[1].egale(b[1]) ? '' : 'x=' + ecrire(a[0]);
    const pente = b[1].moins(a[1]).divise(b[0].moins(a[0]));
    return MEP.droiteRepere(pente, a[1].moins(pente.fois(a[0])));
  };
  MEP.imageDroite = function (droite, x) { const d = lireDroite(droite); return !d || d.x ? null : d.a.fois(exact(x)).plus(d.b); };
  // Le point est-il sur la droite, à tolerance près (écart lu parallèlement à l'axe des ordonnées) ?
  MEP.droitePasse = function (droite, point, tolerance) {
    const d = lireDroite(droite), p = couple(point), t = exact(tolerance || 0);
    return !!d && absolu(d.x ? p[0].moins(d.x) : p[1].moins(d.a.fois(p[0]).plus(d.b))).compare(t) <= 0;
  };
  MEP.fautesDroite = function (r, attendue) {
    if (!r) return 'vide';
    const d = lireDroite(r), e = lireDroite(attendue);
    if (d.x || e.x) return d.x && e.x && d.x.egale(e.x) ? 'juste' : 'faux';
    const pente = d.a.egale(e.a), ordonnee = d.b.egale(e.b);
    if (pente && ordonnee) return 'juste';
    if (ordonnee && d.a.egale(e.a.fois(-1))) return 'signe';
    return pente ? 'ordonnee' : ordonnee ? 'pente' : 'faux';
  };

  // Vecteur 'x1;y1 x2;y2'.
  MEP.coordonneesVecteur = function (r) { const l = suite(r); return l.length < 2 ? null : [l[1][0].moins(l[0][0]), l[1][1].moins(l[0][1])]; };
  MEP.fautesVecteur = function (r, attendu) { // attendu : [x, y], ou un vecteur écrit de même (représentant quelconque)
    const v = MEP.coordonneesVecteur(r);
    if (!v) return 'vide';
    const a = typeof attendu === 'string' && / /.test(attendu) ? MEP.coordonneesVecteur(attendu) : couple(attendu), z = tolerances(0);
    if (proches(v, a, z)) return 'juste';
    if (!v[0].num && !v[1].num) return 'nul';
    if (proches(v, a.map(function (c) { return c.fois(-1); }), z)) return 'sens';
    if (proches(v, [a[1], a[0]], z)) return 'inverse';
    return proches(v.map(absolu), a.map(absolu), z) ? 'signe' : 'faux';
  };

  /* ---------- Régions ---------- */

  // Région d'un point : 1 + (1 s'il est au-dessous de la dernière droite) + (2 au-dessous de l'avant-dernière)…
  // Une droite : 1 au-dessus, 2 au-dessous. Deux : 1 dessus-dessus, 2 dessus-dessous, 3 dessous-dessus, 4 dessous-dessous.
  // Pour une droite x = c, « dessus » veut dire à droite. null : le point est sur une droite.
  MEP.regionDes = function (cotes) { return String(1 + cotes.reduce(function (s, c) { return 2 * s + (/^(dessous|gauche)$/.test(c) ? 1 : 0); }, 0)); };
  MEP.regionDuPoint = function (droites, point) {
    const p = couple(point), c = droites.map(function (t) {
      const d = lireDroite(t);
      return d.x ? p[0].compare(d.x) : p[1].compare(d.a.fois(p[0]).plus(d.b));
    });
    return c.indexOf(0) >= 0 ? null : MEP.regionDes(c.map(function (s) { return s > 0 ? 'dessus' : 'dessous'; }));
  };
  // Quarts du plan : 1 (+ ; +), 2 (− ; +), 3 (− ; −), 4 (+ ; −).
  MEP.quartDuPoint = function (point) {
    const p = couple(point), x = p[0].compare(0), y = p[1].compare(0);
    return !x || !y ? null : y > 0 ? x > 0 ? '1' : '2' : x > 0 ? '4' : '3';
  };

  /* ---------- Courbe passant par des points ---------- */

  const penteEn = function (p, i) { // monotone entre deux points voisins : pente nulle à un sommet, moyenne harmonique ailleurs
    const g = i ? (p[i][1] - p[i - 1][1]) / (p[i][0] - p[i - 1][0]) : null, d = i < p.length - 1 ? (p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]) : null;
    if (g === null) return d === null ? 0 : p.length > 2 ? d * 1.4 : d;
    if (d === null) return p.length > 2 ? g * 1.4 : g;
    return g * d <= 0 ? 0 : 2 * g * d / (g + d);
  };
  MEP.courbeLisse = function (points) { // fonction JavaScript, pour le dessin seulement ; NaN en dehors des points
    const p = points.map(function (q) { return couple(q).map(reel); }).sort(function (a, b) { return a[0] - b[0]; });
    const m = p.map(function (q, i) { return penteEn(p, i); });
    return function (x) {
      if (!p.length || x < p[0][0] || x > p[p.length - 1][0]) return NaN;
      let i = 0;
      while (i < p.length - 2 && x > p[i + 1][0]) i++;
      if (p.length === 1) return p[0][1];
      const h = p[i + 1][0] - p[i][0], t = (x - p[i][0]) / h, u = 1 - t;
      return p[i][1] * (1 + 2 * t) * u * u + h * m[i] * t * u * u + p[i + 1][1] * t * t * (3 - 2 * t) - h * m[i + 1] * t * t * u;
    };
  };

  const SENS = ['descend', 'constante', 'monte'], SIGNES = ['−', '0', '+'];
  const tableau = function (x, valeurs) { return x.map(ecrire).join(' ') + '|' + valeurs.join(' '); };
  // Variations et signes d'une courbe monotone entre ses points : { x: ['-4', …], sens: […] } et { x: […], signes: […] }.
  // x vaut '?' quand la courbe coupe l'axe des abscisses ailleurs qu'en un de ses points.
  MEP.tableauxDeCourbe = function (texte) {
    const p = suite(texte), v = { x: [p[0][0]], sens: [] }, s = { x: [p[0][0]], signes: [] };
    for (let i = 1; i < p.length; i++) {
      const sens = SENS[p[i][1].compare(p[i - 1][1]) + 1], a = p[i - 1][1].compare(0), b = p[i][1].compare(0);
      if (sens !== v.sens[v.sens.length - 1]) { if (v.sens.length) v.x.push(p[i - 1][0]); v.sens.push(sens); }
      const ajouter = function (signe, x) { if (s.signes.length && x !== undefined) s.x.push(x); s.signes.push(signe); };
      const dernier = s.signes[s.signes.length - 1], ici = a * b < 0 ? null : SIGNES[(a || b) + 1];
      if (ici === null) { // change de signe entre deux points
        if (dernier !== SIGNES[a + 1] || !a) ajouter(SIGNES[a + 1], p[i - 1][0]);
        ajouter(SIGNES[b + 1], '?');
      } else if (!s.signes.length || ici !== dernier || a === 0 && ici !== '0') ajouter(ici, p[i - 1][0]);
    }
    v.x.push(p[p.length - 1][0]);
    s.x.push(p[p.length - 1][0]);
    const textes = function (l) { return l.map(function (q) { return q === '?' ? q : ecrire(q); }); };
    return { variations: { x: textes(v.x), sens: v.sens }, signes: { x: textes(s.x), signes: s.signes } };
  };
  // attendu : { nombre, de, a, variations: { x: ['−6', '1', '6'], sens: ['monte', 'descend'] }, signes: { x: […], signes: ['+', '−'] } }.
  // Codes : juste, vide, nombre, fonction (deux images pour une abscisse), domaine, tableaux (les deux), variations, signes.
  MEP.analyserCourbe = function (r, attendu) {
    if (!r) return 'vide';
    let p = suite(r);
    const n = [].concat(attendu.nombre || [2, Infinity]); // un nombre, ou [au moins, au plus]
    if (p.length < n[0] || p.length > n[n.length - 1]) return 'nombre';
    if (p.length > 1 && p[0][0].compare(p[p.length - 1][0]) > 0) p = p.reverse(); // tracée de droite à gauche
    if (p.length < 2 || p.some(function (q, i) { return i && q[0].compare(p[i - 1][0]) <= 0; })) return 'fonction';
    if (attendu.de !== undefined && !p[0][0].egale(exact(attendu.de)) || attendu.a !== undefined && !p[p.length - 1][0].egale(exact(attendu.a))) return 'domaine';
    const t = MEP.tableauxDeCourbe(p.map(MEP.pointRepere).join(' ')), v = attendu.variations, s = attendu.signes;
    const bienVarie = !v || tableau(v.x, v.sens) === t.variations.x.join(' ') + '|' + t.variations.sens.join(' ');
    const bonSigne = !s || tableau(s.x, s.signes.map(function (c) { return c === '-' ? '−' : c; })) === t.signes.x.join(' ') + '|' + t.signes.signes.join(' ');
    return bienVarie ? bonSigne ? 'juste' : 'signes' : bonSigne ? 'variations' : 'tableaux';
  };

  /* ---------- Cadre du dessin ---------- */

  const LARGE = 660, HAUTE = 500;
  const joli = function (v) { // le plus petit nombre 1, 2 ou 5 × une puissance de dix, au moins égal à v
    const p = Math.pow(10, Math.floor(Math.log10(v) + 1e-9));
    return [1, 2, 5, 10].map(function (k) { return k * p; }).filter(function (k) { return k >= v * (1 - 1e-9); })[0];
  };
  let numero = 0;
  const cadre = MEP.cadreRepere = function (d) { // description -> géométrie ; sans affichage
    const c = { description: d, id: 'repere-' + ++numero }, X = d.x || {}, Y = d.y || {};
    const axe = function (a) { return { min: a.min === undefined ? -5 : reel(a.min), max: a.max === undefined ? 5 : reel(a.max), nom: a.nom }; };
    const x = c.x = axe(X), y = c.y = axe(Y);
    if (!(x.max > x.min) || !(y.max > y.min)) throw new Error('Repère : min doit être plus petit que max');
    let ux = LARGE / (x.max - x.min), uy = HAUTE / (y.max - y.min);
    const memes = d.norme === undefined ? !X.unite && !Y.unite && ux / uy > .4 && ux / uy < 2.5 : d.norme;
    if (memes) ux = uy = Math.min(ux, uy, 90);
    ux = X.unite || ux; uy = Y.unite || (memes && X.unite ? ux : uy);
    const regler = function (a, D, u, serre) {
      a.u = u;
      a.pas = exact(D.pas === undefined ? joli(Math.max(22 / u, Number.isInteger(a.min) && Number.isInteger(a.max) && u >= 18 ? 1 : 0)) : D.pas);
      a.petit = D.petit === undefined ? null : exact(D.petit);
      const tous = [], pas = reel(a.pas);
      for (let i = Math.ceil(a.min / pas - 1e-9); i <= a.max / pas + 1e-9; i++) tous.push(a.pas.fois(i));
      a.graduations = tous;
      const e = D.ecrire;
      a.nombres = [];
      const noter = function (v, t) { a.nombres.push([reel(v), t === undefined ? francais(v, D.plus) : t, exact(v).compare(0) === 0]); };
      if (Array.isArray(e)) e.forEach(function (v) { noter(v); });
      else if (e && typeof e === 'object' && e.den === undefined) Object.keys(e).forEach(function (v) { noter(v, e[v]); });
      else if (e !== false) {
        const saut = e === undefined || e === true ? function () {
          let large = 1;
          tous.forEach(function (v) { large = Math.max(large, francais(v, D.plus).length); });
          return exact(joli(Math.max(1, (serre ? serre + 9.5 * large : 25) / (pas * u)))).fois(a.pas);
        }() : exact(e);
        tous.forEach(function (v) { if (v.divise(saut).den === BigInt(1)) noter(v); });
      }
    };
    regler(x, X, ux, 12);
    regler(y, Y, uy, 0);
    const zx = Math.max(x.min, Math.min(x.max, 0)), zy = Math.max(y.min, Math.min(y.max, 0)); // où les axes se croisent
    const large = y.nombres.reduce(function (m, n) { return Math.max(m, 10 * n[1].length); }, 0), long = function (n) { return n && n.length > 3; };
    const gauche = Math.max(26, 26 + large - (zx - x.min) * ux), haut = long(y.nom) ? 50 : 32;
    const bas = Math.max(24, 34 - (zy - y.min) * uy) + (long(x.nom) ? 26 : 0);
    c.croisement = [zx, zy];
    c.bords = [gauche, haut, gauche + (x.max - x.min) * ux, haut + (y.max - y.min) * uy];
    c.large = c.bords[2] + 34;
    c.haute = c.bords[3] + bas;
    c.ecran = function (a, b) { return [gauche + (reel(a) - x.min) * ux, c.bords[3] - (reel(b) - y.min) * uy]; };
    c.inverse = function (p) { return [x.min + (p[0] - gauche) / ux, y.min + (c.bords[3] - p[1]) / uy]; };
    c.dedans = function (a, b) { return a >= x.min - 1e-9 && a <= x.max + 1e-9 && b >= y.min - 1e-9 && b <= y.max + 1e-9; };
    c.coins = [[x.min, y.min], [x.max, y.min], [x.max, y.max], [x.min, y.max]];
    return c;
  };
  const chemin = function (c, points) { return points.map(function (p) { return c.ecran(p[0], p[1]).map(function (v) { return Math.round(v * 100) / 100; }).join(' '); }).join('L'); };
  // Garde la partie du polygone où g(x, y) >= 0, g étant du premier degré.
  const couper = function (poly, g) {
    const r = [];
    poly.forEach(function (p, i) {
      const q = poly[(i + 1) % poly.length], a = g(p), b = g(q);
      if (a >= 0) r.push(p);
      if (a * b < 0) r.push([p[0] + (q[0] - p[0]) * a / (a - b), p[1] + (q[1] - p[1]) * a / (a - b)]);
    });
    return r;
  };
  const cote = function (droite) { // > 0 au-dessus (ou à droite de x = c)
    const d = lireDroite(droite), a = d.x ? 0 : reel(d.a), b = d.x ? 0 : reel(d.b), x = d.x && reel(d.x);
    return function (p) { return d.x ? p[0] - x : p[1] - a * p[0] - b; };
  };
  const aire = function (poly) { return Math.abs(poly.reduce(function (s, p, i) { const q = poly[(i + 1) % poly.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; };
  MEP.regionsRepere = function (c, droites) { // -> { '1': polygone, … }, seulement celles que l'on voit
    let l = [{ cotes: [], poly: c.coins }];
    droites.forEach(function (d) {
      const g = cote(d), n = [];
      l.forEach(function (r) {
        n.push({ cotes: r.cotes.concat('dessus'), poly: couper(r.poly, g) }, { cotes: r.cotes.concat('dessous'), poly: couper(r.poly, function (p) { return -g(p); }) });
      });
      l = n.filter(function (r) { return aire(r.poly) > 1e-9 * (c.x.max - c.x.min) * (c.y.max - c.y.min); }); // ni région vide, ni région réduite à un coin par un arrondi
    });
    const s = {};
    l.forEach(function (r) { s[MEP.regionDes(r.cotes)] = r.poly; });
    return s;
  };
  const bouts = MEP.boutsDroite = function (c, droite) { // les deux extrémités visibles, ou []
    const g = cote(droite), r = [];
    c.coins.forEach(function (p, i) {
      const q = c.coins[(i + 1) % 4], a = g(p), b = g(q);
      const ajouter = function (e) { if (!r.some(function (f) { return Math.abs(e[0] - f[0]) + Math.abs(e[1] - f[1]) < 1e-9; })) r.push(e); };
      if (a === 0) ajouter(p);
      if (a * b < 0) ajouter([p[0] + (q[0] - p[0]) * a / (a - b), p[1] + (q[1] - p[1]) * a / (a - b)]);
    });
    return r.slice(0, 2).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
  };

  /* ---------- Dessin ---------- */

  // Nom d'un objet : « d_1 » met 1 en indice.
  const nommer = function (parent, x, y, nom, classe) {
    const l = String(nom).split('_'), t = MEP.svg('text', { 'class': 'lettre rep-nom ' + (classe || ''), x: x, y: y, dy: '.35em' }, parent, l[1] ? undefined : l[0]);
    if (l[1]) { MEP.svg('tspan', {}, t, l[0]); MEP.svg('tspan', { 'class': 'rep-indice', dy: '.35em' }, t, l[1].replace(/\)$/, '')); if (/\)$/.test(l[1])) MEP.svg('tspan', { dy: '-.24em' }, t, ')'); }
    return t;
  };
  const pointe = function (a, b, t) { // pointe de flèche en b
    const d = MEP.direction(a, b), p = function (e) { return MEP.polaire(b[0], b[1], t, d + e).map(function (v) { return v.toFixed(1); }).join(' '); };
    return 'M' + p(154) + 'L' + b.map(function (v) { return v.toFixed(1); }).join(' ') + 'L' + p(206);
  };
  const hachures = function (c, svg) { // motif de hachures du dessin, créé au premier besoin
    if (c.motif) return 'url(#' + c.id + '-h)';
    c.motif = true;
    const m = MEP.svg('pattern', { id: c.id + '-h', width: 12, height: 12, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, MEP.svg('defs', {}, svg));
    MEP.svg('path', { 'class': 'rep-hachure', d: 'M0 0V12' }, m);
    return 'url(#' + c.id + '-h)';
  };
  const NOMBRE = function (o) { return typeof o === 'number' || typeof o === 'string' || o && o.den !== undefined; };

  const DESSINS = {
    point: function (g, c, a, o, k) { // x, y, nom
      const p = c.ecran(a[0], a[1]);
      if (o.pointilles) DESSINS.pointilles(g, c, a, o, k);
      MEP.svg('path', { 'class': 'rep-croix' + k, d: 'M' + (p[0] - 6) + ' ' + (p[1] - 6) + 'l12 12m0 -12l-12 12' }, g);
      if (a[2]) nommer(g, p[0] + 15, p[1] - 15, a[2], k).setAttribute('data-ancre', p.join(' '));
    },
    droite: function (g, c, a, o, k) { DESSINS.ligne(g, c, [a[0], a[1]], a[2], k); },
    horizontale: function (g, c, a, o, k) { DESSINS.ligne(g, c, [0, a[0]], a[1], k); },
    verticale: function (g, c, a, o, k) { DESSINS.ligne(g, c, ['x', a[0]], a[1], k); },
    ligne: function (g, c, droite, nom, k) {
      const e = bouts(c, droite);
      if (e.length < 2) return;
      MEP.svg('path', { 'class': 'rep-trait' + k, d: 'M' + chemin(c, e) }, g);
      if (!nom) return;
      const p = c.ecran(e[0][0], e[0][1]), q = c.ecran(e[1][0], e[1][1]), l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = 1 - Math.min(.5, 34 / l);
      const n = [(q[1] - p[1]) / l, (p[0] - q[0]) / l], m = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], s = m[1] + 18 * n[1] < c.bords[1] + 8 ? -18 : 18;
      nommer(g, m[0] + s * n[0], m[1] + s * n[1], nom, k).setAttribute('data-ligne', p.concat(q).join(' '));
    },
    courbe: function (g, c, a, o, k) { // f ou points, nom ; { de, a, lisse, bornes, coupure }
      const pts = Array.isArray(a[0]) ? a[0] : null, nets = pts && pts.map(function (p) { return couple(p).map(reel); });
      const f = pts ? MEP.courbeLisse(pts) : a[0], tous = nets ? nets.map(function (p) { return p[0]; }) : [];
      const de = o.de === undefined ? pts ? Math.min.apply(null, tous) : c.x.min : reel(o.de), fin = o.a === undefined ? pts ? Math.max.apply(null, tous) : c.x.max : reel(o.a);
      const n = 480, coupure = o.coupure === undefined ? null : reel(o.coupure), H = c.y.max - c.y.min, vus = [];
      let t = '', avant = null;
      if (pts && o.lisse === false) t = 'M' + chemin(c, nets);
      else for (let i = 0; i <= n; i++) {
        const x = de + (fin - de) * i / n, y = f(x);
        const bon = typeof y === 'number' && isFinite(y), saut = avant && (Math.abs(y - avant[1]) > 2 * H && y * avant[1] < 0 || coupure !== null && (avant[0] - coupure) * (x - coupure) <= 0);
        if (!bon) { avant = null; continue; }
        t += (avant && !saut ? 'L' : 'M') + chemin(c, [[x, Math.max(c.y.min - 3 * H, Math.min(c.y.max + 3 * H, y))]]);
        avant = [x, y];
        if (y > c.y.min + H * .06 && y < c.y.max - H * .06) vus.push(avant);
      }
      MEP.svg('path', { 'class': 'rep-trait' + k, d: t || 'M0 0', 'clip-path': 'url(#' + c.id + '-c)' }, g);
      if (o.bornes) [de, fin].forEach(function (x, i) {
        const y = f(x), genre = Array.isArray(o.bornes) ? o.bornes[i] : 'ferme';
        if (genre && c.dedans(x, y)) MEP.svg('circle', { 'class': 'rep-borne ' + genre + k, cx: c.ecran(x, y)[0], cy: c.ecran(x, y)[1], r: 5 }, g);
      });
      if (!a[1]) return;
      const m = (nets && o.lisse === false ? nets : vus), p = m.length && c.ecran.apply(null, m[Math.floor((m.length - 1) * (o.place === undefined ? .93 : o.place))]);
      if (p) nommer(g, p[0] + 14, p[1] - 14, a[1], k).setAttribute('data-ancre', p.join(' '));
    },
    segment: function (g, c, a, o, k) {
      MEP.svg('path', { 'class': 'rep-trait' + k, d: 'M' + chemin(c, [[a[0], a[1]], [a[2], a[3]]]) }, g);
      const p = c.ecran(a[0], a[1]), q = c.ecran(a[2], a[3]);
      if (a[4]) nommer(g, (p[0] + q[0]) / 2 + 14, (p[1] + q[1]) / 2 - 14, a[4], k).setAttribute('data-ligne', p.concat(q).join(' '));
    },
    vecteur: function (g, c, a, o, k) { // x1, y1, x2, y2, nom ; le nom porte une flèche ; { cote: -1 } le met de l'autre côté
      const p = c.ecran(a[0], a[1]), q = c.ecran(a[2], a[3]), l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (l < 1) { MEP.svg('circle', { 'class': 'rep-croix' + k, cx: p[0], cy: p[1], r: 4 }, g); return; }
      MEP.svg('path', { 'class': 'rep-trait rep-fleche' + k, d: 'M' + p.join(' ') + 'L' + q.join(' ') + pointe(p, q, 16) }, g);
      if (!a[4]) return;
      const s = (o.cote || 1) * 20, nx = (q[1] - p[1]) / l, ny = (p[0] - q[0]) / l, x = (p[0] + q[0]) / 2 + s * nx * (1 + String(a[4]).length * .2), y = (p[1] + q[1]) / 2 + s * ny, w = 6.5 * String(a[4]).length + 1;
      const n = MEP.svg('g', { 'class': 'rep-nom-vecteur' + k }, g);
      nommer(n, x, y + 3, a[4], k);
      MEP.svg('path', { 'class': 'rep-chapeau' + k, d: 'M' + (x - w) + ' ' + (y - 11) + 'h' + 2 * w + 'm-5 -4l5 4l-5 4' }, n);
    },
    cercle: function (g, c, a, o, k) { // centre, rayon ; { de, a } en degrés : un arc
      const l = [], de = o.de || 0, fin = o.a === undefined ? 360 : o.a, r = reel(a[2]);
      for (let i = 0; i <= 90; i++) { const t = (de + (fin - de) * i / 90) * Math.PI / 180; l.push([reel(a[0]) + r * Math.cos(t), reel(a[1]) + r * Math.sin(t)]); }
      MEP.svg('path', { 'class': 'rep-trait' + k, d: 'M' + chemin(c, l), 'clip-path': 'url(#' + c.id + '-c)' }, g);
    },
    polygone: function (g, c, a, o, k) { MEP.svg('path', { 'class': 'rep-polygone' + k, d: 'M' + chemin(c, a[0]) + 'Z' }, g); },
    pointilles: function (g, c, a, o, k) { // vers les deux axes ; { valeurs: true } écrit les coordonnées sur les axes, { vers: 'x' } un seul trait
      const z = c.croisement, vers = o.vers || 'xy', x = reel(a[0]), y = reel(a[1]);
      MEP.svg('path', { 'class': 'rep-pointilles' + k, d: 'M' + (/x/.test(vers) ? chemin(c, [[x, z[1]], [x, y]]) : c.ecran(x, y).join(' ')) + (/y/.test(vers) ? 'L' + chemin(c, [[z[0], y]]) : '') }, g);
      if (!o.valeurs) return;
      const p = c.ecran(x, z[1]), q = c.ecran(z[0], y), tx = francais(a[0]), ty = francais(a[1]);
      if (/x/.test(vers)) cartouche(g, p[0], p[1] + (y < z[1] ? -16 : 18), tx, k);
      // Juste sous l'axe horizontal, le cartouche descend un peu : il couvrirait le nombre voisin de cet axe (« +1 » ou « −1 »).
      const e = q[1] - c.ecran(z[0], z[1])[1], descend = e >= 32 && e < 40 && c.x.nombres.length ? 40 - e : 0;
      if (/y/.test(vers)) cartouche(g, q[0] + (x < z[0] ? 1 : -1) * (12 + 5 * ty.length), q[1] + descend, ty, k);
    },
    'demi-plan': function (g, c, a, o, k) { // a, b, 'dessus' ou 'dessous' ; ou 'x', c, 'dessus' (à droite)
      const p = MEP.regionsRepere(c, [[a[0], a[1]]])[/^(dessous|gauche)$/.test(a[2]) ? '2' : '1'];
      if (p) DESSINS.region(g, c, [p], o, k);
    },
    region: function (g, c, a, o, k) { // polygone hachuré
      const d = 'M' + chemin(c, a[0]) + 'Z';
      MEP.svg('path', { 'class': 'rep-region' + k, d: d }, g);
      MEP.svg('path', { d: d, fill: hachures(c, c.svg), stroke: 'none' }, g);
    },
    texte: function (g, c, a, o, k) { const p = c.ecran(a[0], a[1]); nommer(g, p[0], p[1], a[2], k); }
  };
  const cartouche = function (g, x, y, t, k) {
    const w = 5 * t.length + 6;
    MEP.svg('rect', { 'class': 'rep-cartouche' + k, x: x - w, y: y - 12, width: 2 * w, height: 24, rx: 4 }, g);
    MEP.svg('text', { 'class': 'legende rep-valeur' + k, x: x, y: y, dy: '.35em' }, g, t);
  };
  // Dessine une liste d'objets. Le dernier élément d'un objet peut être { style, … } ; style : 1 à 4, 'fin', 'tirets', 'correction', 'refuse'.
  const dessinerObjets = MEP.objetsRepere = function (parent, c, objets, style) {
    let rang = 0;
    (objets || []).forEach(function (o) {
      const l = o.slice(1), dernier = l[l.length - 1];
      const options = dernier && typeof dernier === 'object' && !Array.isArray(dernier) && !NOMBRE(dernier) ? l.pop() : {};
      if (!DESSINS[o[0]] || o[0] === 'ligne') throw new Error('Repère : objet inconnu « ' + o[0] + ' »');
      if (/^(courbe|droite|verticale|horizontale)$/.test(o[0]) && options.style === undefined) rang++;
      const s = options.style || style || (/^(courbe|droite|verticale|horizontale)$/.test(o[0]) ? 1 + (rang - 1) % 4 : /^(vecteur|segment|cercle)$/.test(o[0]) ? 1 : 0);
      DESSINS[o[0]](parent, c, l, options, s ? ' rep-s' + s : '');
    });
  };

  const dessinerFond = MEP.fondRepere = function (svg, c) {
    const d = c.description, x = c.x, y = c.y, b = c.bords, z = c.ecran(c.croisement[0], c.croisement[1]);
    c.svg = svg;
    MEP.svg('rect', { x: b[0], y: b[1], width: b[2] - b[0], height: b[3] - b[1] }, MEP.svg('clipPath', { id: c.id + '-c' }, MEP.svg('defs', {}, svg)));
    const g = MEP.svg('g', { 'class': 'rep-fond' }, svg);
    const lignes = function (a, pas, vertical, court) {
      let t = '';
      const p = reel(pas);
      for (let i = Math.ceil(a.min / p - 1e-9); i <= a.max / p + 1e-9; i++) {
        const m = vertical ? c.ecran(i * p, 0)[0] : c.ecran(0, i * p)[1];
        t += vertical ? court ? 'M' + m + ' ' + (z[1] - court) + 'v' + 2 * court : 'M' + m + ' ' + b[1] + 'V' + b[3] : court ? 'M' + (z[0] - court) + ' ' + m + 'h' + 2 * court : 'M' + b[0] + ' ' + m + 'H' + b[2];
      }
      return t;
    };
    if (d.quadrillage === 'fin') MEP.svg('path', { 'class': 'rep-grille rep-fine', d: (x.petit ? lignes(x, x.petit, true) : '') + (y.petit ? lignes(y, y.petit, false) : '') || 'M0 0' }, g);
    if (d.quadrillage !== false) MEP.svg('path', { 'class': 'rep-grille', d: lignes(x, x.pas, true) + lignes(y, y.pas, false) }, g);
    MEP.svg('path', { 'class': 'rep-axe', d: 'M' + (b[0] - 6) + ' ' + z[1] + 'H' + (b[2] + 14) + 'm-9 -5l9 5l-9 5M' + z[0] + ' ' + (b[3] + 6) + 'V' + (b[1] - 14) + 'm-5 9l5 -9l5 9' }, g);
    MEP.svg('path', { 'class': 'rep-axe', d: lignes(x, x.pas, true, 5) + lignes(y, y.pas, false, 5) }, g);
    if (x.petit || y.petit) MEP.svg('path', { 'class': 'rep-axe rep-petites', d: (x.petit ? lignes(x, x.petit, true, 3) : '') + (y.petit ? lignes(y, y.petit, false, 3) : '') }, g);
    const h = MEP.svg('g', { 'class': 'rep-nombres' }, svg);
    let zero = false;
    const origine = c.croisement[0] === 0 && c.croisement[1] === 0;
    // Graduations serrées : le premier nombre écrit sous l'origine, sur l'axe vertical, touche celui de l'axe horizontal (« −1 » et « −1 »).
    // La ligne du haut remonte un peu, le nombre du bas descend un peu, toujours en face de sa graduation.
    const sous = function (n) { const e = c.ecran(0, n[0])[1] - z[1]; return !n[2] && e > 0 && e < 40; };
    const serre = y.nombres.some(sous) && x.nombres.some(function (n) { const e = z[0] - c.ecran(n[0], 0)[0]; return !n[2] && e > 0 && e < 48; });
    x.nombres.forEach(function (n) {
      if (n[2] && origine) { zero = n[1]; return; }
      // Le chiffre est centré sous sa graduation, sans compter le signe : « −1 » ne touche pas le « O » de l'origine.
      MEP.svg('text', { 'class': 'legende rep-nombre', x: c.ecran(n[0], 0)[0] - (/^−/.test(n[1]) ? 5 : 0), y: z[1] + (serre ? 16 : 18), dy: '.35em' }, h, n[1]);
    });
    y.nombres.forEach(function (n) {
      if (n[2] && origine) { zero = zero === false ? n[1] : zero; return; }
      MEP.svg('text', { 'class': 'legende rep-nombre a-droite', x: z[0] - 9, y: c.ecran(0, n[0])[1] + (serre && sous(n) ? 5 : 0), dy: '.35em' }, h, n[1]);
    });
    if (d.origine !== undefined) zero = d.origine;
    // Graduation serrée : le zéro remonte vers l'axe pour ne pas toucher le nombre écrit juste au-dessous.
    const dessous = Math.min.apply(null, y.nombres.filter(function (n) { return !n[2]; }).map(function (n) { return c.ecran(0, n[0])[1] - z[1]; }).filter(function (e) { return e > 0; }).concat(99));
    if (zero !== false && zero !== '') MEP.svg('text', { 'class': 'legende rep-nombre a-droite', x: z[0] - 6, y: z[1] + Math.max(10, Math.min(18, dessous - 18)), dy: '.35em' }, h, zero);
    const long = function (n) { return n.length > 3; };
    if (x.nom) MEP.svg('text', { 'class': 'legende rep-nom-axe' + (long(x.nom) ? ' a-droite' : ''), x: long(x.nom) ? b[2] + 14 : b[2] + 20, y: long(x.nom) ? c.haute - 14 : z[1] - 17, dy: '.35em' }, h, x.nom);
    if (y.nom) MEP.svg('text', { 'class': 'legende rep-nom-axe' + (long(y.nom) ? z[0] - b[0] > 160 ? '' : ' a-gauche' : ''), x: long(y.nom) ? z[0] - b[0] > 160 ? z[0] : 8 : z[0] + 18, y: long(y.nom) ? 14 : b[1] - 12, dy: '.35em' }, h, y.nom);
    const o = MEP.svg('g', { 'class': 'rep-objets' }, svg);
    dessinerObjets(o, c, d.objets);
    return o;
  };
  // Les noms s'écartent des traits et des nombres ; il faut que le dessin soit dans la page.
  const ecarter = MEP.ecarterNoms = function (svg) {
    if (!svg.getScreenCTM || !svg.getScreenCTM() || !svg.querySelector('[data-ancre],[data-ligne]')) return;
    let dessus = svg.querySelector('.rep-dessus');
    if (!dessus) dessus = MEP.svg('g', { 'class': 'noms rep-dessus' }, svg);
    MEP.placerNoms(svg, { exclure: '.rep-grille,.rep-petites,.rep-loupe,.toucher,.guide', dessus: dessus });
  };

  // Dessin seul. ecran(x, y) : le point en unités du dessin, pour MEP.surFigure ; ajouter(objets, style) : dessine par-dessus.
  MEP.dessinerRepere = function (zone, description) {
    const c = cadre(description), svg = MEP.svg('svg', { viewBox: '0 0 ' + c.large + ' ' + c.haute, role: 'img', 'aria-label': description.titre || 'Repère du plan' }, zone);
    const g = dessinerFond(svg, c);
    setTimeout(function () { ecarter(svg); }, 0);
    return { svg: svg, ecran: c.ecran, cadre: c, ajouter: function (objets, style) { const n = MEP.svg('g', {}, g); dessinerObjets(n, c, objets, style); ecarter(svg); return n; } };
  };

  MEP.repereInterne = { lire: lire, exact: exact, reel: reel, ecrire: ecrire, francais: francais, couple: couple, chemin: chemin, cartouche: cartouche, hachures: hachures, pointe: pointe };
  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
