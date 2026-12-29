/*
 * nombres-reels.js — nombres au-delà des décimaux : π, racines carrées, cosinus, puissances, fractions relatives
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples : guide-composants/nombres-reels.md. Essais : node tests/paquets/nombres-reels.js
// Un réel est gardé sous deux formes :
//   somme     Σ q × √b × π^k (q fraction exacte, b entier sans facteur carré) quand c'est possible : égalité et signe sont alors certains ;
//   encadrer  fonction p -> [min, max], entiers à 10^−p près, qui encadre toujours la valeur (cos(35)…). Aucun nombre à virgule flottante.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('nombres-reels', { requiert: ['syntaxe', 'nombres', 'champs', 'formules', 'nombres-reels-comparer'], styles: ['nombres-reels'] });

  /* ---------- Grands entiers et encadrements ---------- */

  const B = BigInt, ZERO = B(0), UN = B(1), DEUX = B(2);
  const LIMITE = 480; // décimales calculées au plus avant de tenir deux valeurs pour égales
  const abs = function (n) { return n < ZERO ? -n : n; };
  const max = function (a, b) { return a > b ? a : b; };
  const min = function (a, b) { return a < b ? a : b; };
  const pgcd = function (a, b) { a = abs(a); b = abs(b); while (b) { const r = a % b; a = b; b = r; } return a; };
  const pui = function (b, n) { let r = UN; while (n > 0) { if (n % 2) r *= b; b *= b; n = Math.floor(n / 2); } return r; };
  const dix = (function () { const vus = {}; return function (n) { return vus[n] || (vus[n] = pui(B(10), n)); }; })();
  const bas = function (a, b) { if (b < ZERO) { a = -a; b = -b; } const q = a / b; return a < ZERO && q * b !== a ? q - UN : q; };
  const haut = function (a, b) { return -bas(-a, b); };
  // Racine n-ième entière, par défaut (Newton).
  const racineEntiere = function (v, n) {
    if (v < DEUX) return v;
    const k = B(n);
    let x = pui(DEUX, Math.floor(v.toString(16).length * 4 / n) + 1);
    for (;;) { const y = ((k - UN) * x + v / pui(x, n - 1)) / k; if (y >= x) return x; x = y; }
  };
  const carree = function (v) { return racineEntiere(v, 2); };

  const TROP_COURT = { tropCourt: true }; // pas assez de décimales pour conclure : on recommence avec le double
  const GARDE = 15, FLOU = B(1000000); // chiffres de réserve, et erreur admise (très large) sur ces chiffres
  const reduire = function (v, flou, p) { const g = dix(GARDE); return [bas(v[0] - flou, g), haut(v[1] + flou, g)]; };

  const pi = (function () { // π × 10^p, à quelques unités près
    const vus = {};
    const inverse = function (k, u) { let t = u / B(k), s = t, n = 1; const c = B(k * k); while (t) { t = -t / c; n += 2; s += t / B(n); } return s; };
    return function (p) { return vus[p] || (vus[p] = (B(16) * inverse(5, dix(p + 5)) - B(4) * inverse(239, dix(p + 5))) / dix(5)); };
  })();
  const encadrerPi = function (p) { const v = pi(p + GARDE); return reduire([v, v], FLOU, p); };

  const cosinus = function (m, p) { // m : degrés × 10^p
    const u = dix(p), tour = B(360) * u;
    m = abs(m) % tour;
    if (m > B(180) * u) m = tour - m;
    const signe = m > B(90) * u ? -UN : UN;
    if (signe < ZERO) m = B(180) * u - m;
    const sinus = m > B(45) * u;
    const x = (sinus ? B(90) * u - m : m) * pi(p) / (B(180) * u), c = x * x / u;
    let t = sinus ? x : u, s = t, n = sinus ? 1 : 0;
    while (t) { t = -t * c / u / B((n + 1) * (n + 2)); n += 2; s += t; }
    return signe * s;
  };
  const arcTangente = function (x, p) { // x × 10^p, positif -> degrés × 10^p
    const u = dix(p), grand = x > u;
    if (grand) x = u * u / x;
    for (let i = 0; i < 3; i++) x = x * u / (u + carree(u * u + x * x));
    const c = x * x / u;
    let t = x, s = x, n = 1;
    while (t) { t = -t * c / u; n += 2; s += t / B(n); }
    s = s * B(8 * 180) * u / pi(p);
    return grand ? B(90) * u - s : s;
  };
  const surTangente = function (f) { // fonction croissante des degrés, appliquée aux deux bouts de l'encadrement
    return function (v, p) { return [f(v[0], p) - FLOU, f(v[1], p) + FLOU]; };
  };
  const encadrerAtan = surTangente(function (x, p) { return x < ZERO ? -arcTangente(-x, p) : arcTangente(x, p); });
  const encadrerAcos = function (v, p) { // acos x = 2 atan √((1 − x) ÷ (1 + x))
    const u = dix(p), a = [max(ZERO, u - v[1]), max(ZERO, u - v[0])], b = [u + v[0], u + v[1]];
    if (b[0] <= ZERO) throw TROP_COURT;
    const t = encadrerAtan([carree(a[0] * u * u / b[1]), carree(a[1] * u * u / b[0]) + UN], p);
    return [DEUX * t[0], DEUX * t[1]];
  };

  const produit = function (a, b, p) {
    const l = [a[0] * b[0], a[0] * b[1], a[1] * b[0], a[1] * b[1]], u = dix(p);
    return [bas(l.reduce(min), u), haut(l.reduce(max), u)];
  };
  const quotientI = function (a, b, p) {
    if (b[0] <= ZERO && b[1] >= ZERO) throw TROP_COURT;
    const u = dix(p), l = [];
    a.forEach(function (x) { b.forEach(function (y) { l.push([bas(x * u, y), haut(x * u, y)]); }); });
    return [l.map(function (x) { return x[0]; }).reduce(min), l.map(function (x) { return x[1]; }).reduce(max)];
  };

  /* ---------- Racines carrées exactes ---------- */

  // n = a² × b, b sans facteur carré ; null si n est trop grand pour que ce soit certain.
  const extraire = (function () {
    const vus = new Map();
    return function (n) {
      const cle = String(n);
      if (vus.has(cle)) return vus.get(cle);
      let a = UN, b = UN, r = n;
      const retirer = function (d) { let e = 0; while (r % d === ZERO) { r /= d; e++; } a *= pui(d, Math.floor(e / 2)); if (e % 2) b *= d; };
      let d = 2, sur = true;
      for (; d < 1000 && B(d * d * d) <= r; d += d === 2 ? 1 : 2) if (r % B(d) === ZERO) retirer(B(d));
      if (r <= B(Number.MAX_SAFE_INTEGER)) {
        for (let m = Number(r); d * d * d <= m; d += 2) if (m % d === 0) { retirer(B(d)); m = Number(r); }
      } else sur = false;
      const c = carree(r); // il reste 1, un nombre premier, le produit de deux, ou un carré
      if (c * c === r) { a *= c; sur = true; } else b *= r;
      const x = sur ? { a: a, b: b } : null;
      if (vus.size > 5000) vus.clear();
      vus.set(cle, x);
      return x;
    };
  })();

  /* ---------- Sommes de q × √b × π^k ---------- */

  const Q = function (a, b) { return MEP.quotient(a, b); };
  const frac = function (a, b) { return MEP.quotient(B(a), B(b === undefined ? 1 : b)); };
  const terme = function (q, b, k) { return { q: q, b: b === undefined ? UN : B(b), k: k || 0 }; };
  const reunir = function (l) { // termes semblables réunis, termes nuls enlevés, ordre fixe
    const m = {}, noms = [];
    l.forEach(function (t) { const c = t.k + '|' + t.b; if (m[c]) m[c] = terme(m[c].q.plus(t.q), t.b, t.k); else { m[c] = t; noms.push(c); } });
    return noms.map(function (c) { return m[c]; }).filter(function (t) { return t.q.num !== ZERO; })
      .sort(function (x, y) { return x.k - y.k || (x.b < y.b ? -1 : x.b > y.b ? 1 : 0); });
  };
  const fois = function (x, y) {
    const l = [];
    x.forEach(function (s) { y.forEach(function (t) { const g = pgcd(s.b, t.b); l.push(terme(s.q.fois(t.q).fois(Q(g, UN)), s.b * t.b / (g * g), s.k + t.k)); }); });
    return reunir(l);
  };
  const facteurPremier = function (b) { let d = 2; const n = Number(b); while (d * d <= n) { if (n % d === 0) return B(d); d++; } return b; };
  const inverser = function (x) { // null si l'inverse ne s'écrit pas sous cette forme
    const k = x[0].k;
    if (x.some(function (t) { return t.k !== k || t.b > B(1e10); })) return null;
    let num = [terme(frac(1))], den = x.map(function (t) { return terme(t.q, t.b); });
    for (;;) {
      const irrationnel = den.filter(function (t) { return t.b !== UN; })[0];
      if (!irrationnel) break;
      const d = facteurPremier(irrationnel.b); // quantité conjuguée
      const c = den.length === 1 ? [terme(frac(1), irrationnel.b)] : den.every(function (t) { return t.b % d === ZERO; }) ? [terme(frac(1), d)]
        : den.map(function (t) { return t.b % d === ZERO ? terme(t.q.fois(-1), t.b) : t; });
      num = fois(num, c);
      den = fois(den, c);
    }
    return num.map(function (t) { return terme(t.q.divise(den[0].q), t.b, -k); });
  };
  const encadrerSomme = function (l, p) {
    const w = p + GARDE, u = dix(w), s = [ZERO, ZERO];
    l.forEach(function (t) {
      const r = t.b === UN ? u : carree(t.b * u * u);
      let v = [r, t.b === UN ? r : r + UN];
      if (t.k) { const x = encadrerPi(w); for (let i = 0; i < Math.abs(t.k); i++) v = t.k > 0 ? produit(v, x, w) : quotientI(v, x, w); }
      if (t.q.num < ZERO) v = [v[1], v[0]];
      s[0] += bas(v[0] * t.q.num, t.q.den);
      s[1] += haut(v[1] * t.q.num, t.q.den);
    });
    return reduire(s, ZERO, p);
  };

  /* ---------- Réels ---------- */

  function Reel(somme, encadrer, erreur) {
    const vus = {};
    this.somme = somme || null;
    this.erreur = erreur || '';
    this.encadrer = function (p) { return vus[p] || (vus[p] = somme ? encadrerSomme(somme, p) : encadrer(p)); };
  }
  const exact = function (l) { return new Reel(reunir(l)); };
  const opaque = function (f) { return new Reel(null, f); };
  const rationnel = function (x) { return !x.somme ? null : !x.somme.length ? frac(0) : x.somme.length === 1 && x.somme[0].b === UN && !x.somme[0].k ? x.somme[0].q : null; };
  const deQ = function (q) { return exact([terme(q)]); };
  // f([min, max], p) rend une décision, ou undefined s'il faut plus de décimales.
  const decider = function (x, f) {
    for (let p = 30; p <= LIMITE; p *= 2) {
      try { const r = f(x.encadrer(p), p); if (r !== undefined) return r; } catch (e) { if (e !== TROP_COURT) throw e; }
    }
    return undefined;
  };
  const signe = function (x) {
    if (x.somme && !x.somme.length) return 0;
    if (x.somme && x.somme.length === 1) return x.somme[0].q.num < ZERO ? -1 : 1;
    return decider(x, function (v) { return v[0] > ZERO ? 1 : v[1] < ZERO ? -1 : undefined; }) || 0;
  };
  const refuser = function (code) { throw { reel: code }; };

  const somme2 = function (x, y) {
    if (x.somme && y.somme) return exact(x.somme.concat(y.somme));
    return opaque(function (p) { const a = x.encadrer(p), b = y.encadrer(p); return [a[0] + b[0], a[1] + b[1]]; });
  };
  const oppose = function (x) {
    if (x.somme) return exact(x.somme.map(function (t) { return terme(t.q.fois(-1), t.b, t.k); }));
    return opaque(function (p) { const a = x.encadrer(p); return [-a[1], -a[0]]; });
  };
  const produit2 = function (x, y) {
    if (x.somme && y.somme) return new Reel(fois(x.somme, y.somme));
    if (x.somme && !x.somme.length || y.somme && !y.somme.length) return deQ(frac(0));
    return opaque(function (p) { return produit(x.encadrer(p), y.encadrer(p), p); });
  };
  const divise2 = function (x, y) {
    if (!signe(y)) refuser('zero');
    const i = y.somme && inverser(y.somme);
    if (i) return produit2(x, new Reel(i));
    return opaque(function (p) { return quotientI(x.encadrer(p), y.encadrer(p), p); });
  };
  const racine2 = function (x) {
    const s = signe(x), l = x.somme;
    if (s < 0) refuser('racine');
    if (!s) return deQ(frac(0));
    const q = rationnel(x);
    if (q) {
      const e = extraire(q.num * q.den);
      if (e) return exact([terme(Q(e.a, q.den), e.b)]);
      return opaque(function (p) { const u = dix(2 * p); return [carree(bas(q.num * u, q.den)), carree(haut(q.num * u, q.den)) + UN]; });
    }
    if (l && l.length === 1 && l[0].b === UN && l[0].k % 2 === 0) return produit2(racine2(deQ(l[0].q)), new Reel([terme(frac(1), 1, l[0].k / 2)]));
    if (l && l.length === 2 && l[0].b === UN && !l[0].k && !l[1].k && l[0].q.num > ZERO) { // √(7 + 4√3) = 2 + √3
      const a = l[0].q, d = rationnel(racine2(deQ(a.fois(a).moins(l[1].q.fois(l[1].q).fois(Q(l[1].b, UN))))));
      if (d) {
        const m = racine2(deQ(a.plus(d).fois(frac(1, 2)))), n = racine2(deQ(a.moins(d).fois(frac(1, 2))));
        if (m.somme && n.somme) return somme2(m, l[1].q.num < ZERO ? oppose(n) : n);
      }
    }
    return opaque(function (p) { const v = x.encadrer(p), u = dix(p); return [carree(max(ZERO, v[0]) * u), carree(v[1] * u) + UN]; });
  };
  // Nombre de chiffres binaires, à peu près, du plus grand entier de l'écriture de x.
  const taille = function (x) {
    const bits = function (n) { return abs(n).toString(16).length * 4 - 3; };
    if (!x.somme) return decider(x, function (v) { return Math.max(1, bits(v[0]) - 100, bits(v[1]) - 100); }) || 1;
    return x.somme.reduce(function (m, t) { return Math.max(m, bits(t.q.num), bits(t.q.den), bits(t.b)); }, 1);
  };
  const puissance2 = function (x, y) {
    const e = rationnel(y);
    if (!e || abs(e.num) > B(1000) || e.den > B(100)) refuser('domaine');
    let n = Number(e.num);
    const d = Number(e.den);
    if (!signe(x)) { if (n > 0) return x; refuser(n ? 'zero' : 'domaine'); }
    if (d > 1 && signe(x) < 0) refuser('domaine');
    if (n < 0) { x = divise2(deQ(frac(1)), x); n = -n; }
    if (taille(x) * n > 60000) refuser('domaine'); // ((9^999)^999)^999 : bien trop de chiffres
    if (x.somme && x.somme.length > 1 && n > 30) { const y = x; x = opaque(function (p) { return y.encadrer(p); }); } // (1+π)^999 : trop de termes
    let r = deQ(frac(1));
    for (let b = x; n; n = Math.floor(n / 2)) { if (n % 2) r = produit2(r, b); if (n > 1) b = produit2(b, b); }
    if (d === 1) return r;
    if (d === 2) return racine2(r);
    const q = rationnel(r);
    if (q) { const a = racineEntiere(q.num, d), b = racineEntiere(q.den, d); if (pui(a, d) === q.num && pui(b, d) === q.den) return deQ(Q(a, b)); }
    return opaque(function (p) { const v = r.encadrer(p), u = pui(dix(p), d - 1); return [racineEntiere(max(ZERO, v[0]) * u, d), racineEntiere(v[1] * u, d) + UN]; });
  };

  // Angles, en degrés, dont le cosinus ou la tangente s'écrit avec des racines carrées. Tous ceux qui donnent un nombre
  // rationnel y sont : les autres valeurs ne tombent donc jamais juste au milieu de deux arrondis.
  const COS = { 0: [[1, 1, 1]], 15: [[1, 4, 2], [1, 4, 6]], 30: [[1, 2, 3]], 36: [[1, 4, 1], [1, 4, 5]], 45: [[1, 2, 2]], 60: [[1, 2, 1]], 72: [[-1, 4, 1], [1, 4, 5]], 75: [[-1, 4, 2], [1, 4, 6]], 90: [] };
  const TAN = { 0: [], 15: [[2, 1, 1], [-1, 1, 3]], 22.5: [[-1, 1, 1], [1, 1, 2]], 30: [[1, 3, 3]], 45: [[1, 1, 1]], 60: [[1, 1, 3]], 67.5: [[1, 1, 1], [1, 1, 2]], 75: [[2, 1, 1], [1, 1, 3]] };
  const angle = function (a) { return Q(B(Number(a) * 2), DEUX); };
  const chercher = function (table, q) { // valeur exacte pour l'angle q
    const n = Object.keys(table).filter(function (a) { return angle(a).egale(q); })[0];
    return n === undefined ? null : exact(table[n].map(function (t) { return terme(frac(t[0], t[1]), t[2]); }));
  };
  const remonter = function (table, x) { // angle dont x est la valeur exacte
    const n = Object.keys(table).filter(function (a) { return !somme2(chercher(table, angle(a)), oppose(x)).somme.length; })[0];
    return n === undefined ? null : deQ(angle(n));
  };
  const modulo = function (q, m) { return q.moins(Q(bas(q.num, q.den * B(m)) * B(m), UN)); };
  const cos = function (x) {
    let q = rationnel(x);
    if (q) {
      q = modulo(q, 360);
      if (q.compare(180) > 0) q = frac(360).moins(q);
      const c = q.compare(90) > 0 ? chercher(COS, frac(180).moins(q)) : chercher(COS, q);
      if (c) return q.compare(90) > 0 ? oppose(c) : c;
    }
    return opaque(function (p) {
      const w = p + GARDE, v = x.encadrer(w), c = cosinus((v[0] + v[1]) / DEUX, w), u = dix(p);
      const r = reduire([c, c], FLOU + v[1] - v[0], p); // la pente du cosinus est inférieure à 1
      return [max(-u, r[0]), min(u, r[1])];
    });
  };
  const complement = function (x) { return somme2(deQ(frac(90)), oppose(x)); };
  const sin = function (x) { return cos(complement(x)); };
  const tan = function (x) {
    let q = rationnel(x);
    if (q) {
      q = modulo(q, 180);
      if (q.egale(90)) refuser('domaine');
      const t = q.compare(90) > 0 ? chercher(TAN, frac(180).moins(q)) : chercher(TAN, q);
      if (t) return q.compare(90) > 0 ? oppose(t) : t;
    }
    const c = cos(x);
    if (!signe(c)) refuser('domaine');
    return divise2(sin(x), c);
  };
  const auDessus = function (x, f) { // calcul avec des chiffres de réserve
    return opaque(function (p) { return reduire(f(x.encadrer(p + GARDE), p + GARDE), ZERO, p); });
  };
  const acos = function (x) {
    const un = deQ(frac(1));
    if (signe(somme2(un, oppose(x))) < 0 || signe(somme2(un, x)) < 0) refuser('domaine');
    if (x.somme) {
      const a = remonter(COS, x), b = !a && remonter(COS, oppose(x));
      if (a) return a;
      if (b) return somme2(deQ(frac(180)), oppose(b));
    }
    return auDessus(x, encadrerAcos);
  };
  const asin = function (x) { return complement(acos(x)); };
  const atan = function (x) {
    if (x.somme) {
      const a = remonter(TAN, x), b = !a && remonter(TAN, oppose(x));
      if (a) return a;
      if (b) return oppose(b);
    }
    return auDessus(x, encadrerAtan);
  };
  const FONCTIONS = { cos: cos, sin: sin, tan: tan, acos: acos, asin: asin, atan: atan };

  /* ---------- Du texte au réel ---------- */

  const evaluer = function (n, lettres) {
    const ev = function (m) { return evaluer(m, lettres); };
    switch (n.t) {
      case 'nombre': return deQ(Q(MEP.nb(n.v)));
      case 'lettre': case 'nom':
        if (Object.prototype.hasOwnProperty.call(lettres, n.v)) { const r = MEP.reel(lettres[n.v]); if (r.erreur) refuser(r.erreur); return r; }
        if (n.v === 'π') return new Reel([terme(frac(1), 1, 1)]);
        return refuser('lettres');
      case 'paren': return ev(n.n);
      case 'oppose': return oppose(ev(n.n));
      case 'somme': return n.l.map(function (x) { return x.s === '−' ? oppose(ev(x.n)) : ev(x.n); }).reduce(somme2);
      case 'produit': { // le × sous-entendu passe avant × et ÷ : 6÷2π est 6÷(2π)
        const blocs = [];
        n.l.forEach(function (x, i) { const v = ev(x.n); if (i && !x.s) blocs[blocs.length - 1].v = produit2(blocs[blocs.length - 1].v, v); else blocs.push({ s: x.s, v: v }); });
        return blocs.slice(1).reduce(function (r, b) { return b.s === '÷' ? divise2(r, b.v) : produit2(r, b.v); }, blocs[0].v);
      }
      case 'fraction': return divise2(ev(n.num), ev(n.den));
      case 'puissance': return puissance2(ev(n.base), ev(n.exp));
      case 'racine': return racine2(ev(n.n));
      case 'fonction': return FONCTIONS[n.v](ev(n.n));
      default: return refuser('ecriture');
    }
  };
  const memoire = new Map();
  // Texte (écriture en ligne de syntaxe.js), arbre, nombre exact, fraction exacte, entier JavaScript ou réel -> réel.
  // options.lettres : { x: '3', AB: '√2' }. Sans lettres, un texte déjà vu n'est pas recalculé.
  const reel = MEP.reel = function (v, options) {
    if (v instanceof Reel) return v;
    const lettres = (options || {}).lettres;
    if (typeof v !== 'object' && typeof v !== 'string') v = MEP.nb(v);
    if (v instanceof MEP.Nombre) return deQ(Q(v));
    if (v && v.num !== undefined && typeof v.num === 'bigint') return deQ(v);
    const texte = typeof v === 'string';
    if (texte && !lettres && memoire.has(v)) return memoire.get(v);
    let r;
    const lu = texte ? MEP.lireFormule(v) : { code: '', arbre: v };
    if (lu.code) r = new Reel([], null, lu.code === 'vide' ? 'vide' : 'ecriture');
    else {
      try { r = evaluer(lu.arbre, lettres || {}); } catch (e) { if (!e || !e.reel) throw e; r = new Reel([], null, e.reel); }
    }
    if (texte && !lettres) { if (memoire.size > 3000) memoire.clear(); memoire.set(v, r); }
    return r;
  };

  const auRang = function (x, rang, arrondir) {
    if (x.erreur) return null;
    const entier = function (num, den) { // num ÷ den, vers zéro ou au plus proche (5 vers l'extérieur)
      const a = abs(num), e = arrondir ? (DEUX * a + den) / (DEUX * den) : a / den;
      return num < ZERO ? -e : e;
    };
    const haut10 = dix(Math.max(0, rang)), bas10 = dix(Math.max(0, -rang)), q = rationnel(x);
    let n;
    if (q) n = entier(q.num * haut10, q.den * bas10);
    else {
      let bornes;
      n = decider(x, function (v, p) {
        bornes = v.map(function (e) { return entier(e * haut10, dix(p) * bas10); });
        return bornes[0] === bornes[1] ? bornes[0] : undefined;
      });
      if (n === undefined) n = abs(bornes[0]) > abs(bornes[1]) ? bornes[0] : bornes[1]; // valeur égale à la limite, à 10^−480 près
    }
    return rang > 0 ? MEP.decimal(n, rang) : MEP.decimal(n * bas10, 0);
  };
  const ecrireTerme = function (t, fraction) { // sans le signe
    const n = abs(t.q.num), d = t.q.den, dec = !fraction && t.b === UN && t.k >= 0 && d !== UN && MEP.quotient(n, d).decimal();
    const exp = function (k) { return k === 1 ? 'π' : k === 2 ? 'π²' : 'π^(' + k + ')'; };
    const suite = (t.k > 0 ? exp(t.k) : '') + (t.b === UN ? '' : '√' + t.b);
    if (dec && dec.decimales <= 12) return dec.texte(0, false) + suite;
    const haut1 = n === UN && suite ? suite : n + suite, bas1 = (d === UN && t.k < 0 ? '' : String(d)) + (t.k < 0 ? exp(-t.k) : '');
    if (d === UN && t.k >= 0) return haut1;
    const seul = function (s) { return /^(\d+|π|√\d+)$/.test(s) ? s : '(' + s + ')'; };
    return seul(haut1) + '/' + seul(bas1);
  };
  Reel.prototype = {
    constructor: Reel,
    arrondi: function (rang) { return auRang(this, rang || 0, true); },
    tronque: function (rang) { return auRang(this, rang || 0, false); },
    signe: function () { return signe(this); },
    compare: function (v) { return signe(somme2(this, oppose(reel(v)))); },
    egale: function (v) { v = reel(v); return !this.erreur && !v.erreur && this.compare(v) === 0; },
    plus: function (v) { return somme2(this, reel(v)); },
    moins: function (v) { return somme2(this, oppose(reel(v))); },
    fois: function (v) { return produit2(this, reel(v)); },
    oppose: function () { return oppose(this); },
    exact: function () { return this.erreur ? null : rationnel(this); }, // fraction exacte, ou null
    nombre: function () { const q = this.exact(); return q && q.decimal(); }, // nombre décimal exact, ou null
    // Écriture en ligne de la valeur exacte simplifiée (2√3 ; 3+2√5 ; (32π)/3 ; 12,5π), ou null. fraction: true : jamais de virgule.
    texte: function (options) {
      if (!this.somme || this.erreur) return null;
      const f = (options || {}).fraction;
      return this.somme.map(function (t, i) { return (t.q.num < ZERO ? '−' : i ? '+' : '') + ecrireTerme(t, f); }).join('') || '0';
    },
    toString: function () { return this.erreur ? 'erreur : ' + this.erreur : this.texte() || '≈ ' + this.arrondi(6).texte(); },
    toJSON: function () { return this.toString(); }
  };

  MEP.arrondiReel = function (calcul, rang) { return attendre(calcul).arrondi(rang); };
  const attendre = function (v) { const r = reel(v); if (r.erreur) throw new Error('Calcul impossible (' + r.erreur + ') : ' + v); return r; };
  const absolu = function (x) { return signe(x) < 0 ? oppose(x) : x; };
  // Vrai si le calcul est assez loin du milieu de deux arrondis (et, avec tronque: true, d'une valeur ronde) : tirage sans ambiguïté.
  // marge : part d'une unité du rang, 1/20 par défaut.
  MEP.loinDuMilieu = function (calcul, rang, options) {
    const o = options || {}, x = absolu(attendre(calcul)), unite = Q(dix(Math.max(0, -rang)), dix(Math.max(0, rang)));
    const e = x.moins(deQ(Q(x.tronque(rang)))), marge = attendre(o.marge || '1/20').fois(deQ(unite)); // ce qui dépasse, entre 0 et 1 unité
    const loin = function (part) { return absolu(e.moins(deQ(unite.fois(part)))).compare(marge) >= 0; };
    return loin(frac(1, 2)) && (!o.tronque || loin(frac(0)) && loin(frac(1)));
  };

  const petit = function (n) { return n <= B(Number.MAX_SAFE_INTEGER) ? Number(n) : n; };
  // √n = a√b : MEP.simplifierRacine(72) -> { a: 6, b: 2, texte: '6√2' }
  MEP.simplifierRacine = function (n) {
    const v = MEP.nb(n);
    if (v.decimales || v.entier < ZERO) throw new Error('Entier positif attendu : ' + n);
    if (!v.entier) return { a: 0, b: 1, texte: '0' };
    const e = extraire(v.entier);
    if (!e) throw new Error('Nombre trop grand : ' + n);
    return { a: petit(e.a), b: petit(e.b), texte: e.b === UN ? String(e.a) : (e.a === UN ? '' : e.a) + '√' + e.b };
  };

  /* ---------- Puissances de 10 ---------- */

  MEP.foisDix = function (n, k) { const v = MEP.nb(n); return v.fois(k >= 0 ? MEP.decimal(dix(k), 0) : MEP.decimal(UN, -k)); };
  const exposant = function (n) { return '10^(' + (n < 0 ? '−' + -n : n) + ')'; };
  MEP.ecrirePuissanceDeDix = function (facteur, n) { return MEP.nb(facteur).texte(0, false) + '×' + exposant(n); };
  // MEP.scientifique('0,000 32') -> { mantisse: 3,2 (nombre exact), exposant: -4, texte: '3,2×10^(−4)' }
  MEP.scientifique = function (n) {
    const v = n instanceof MEP.Nombre ? n : attendre(n).nombre();
    if (!v) throw new Error('Pas de valeur décimale : ' + n);
    const e = v.entier ? String(abs(v.entier)).length - 1 - v.decimales : 0, m = MEP.foisDix(v, -e);
    return { mantisse: m, exposant: e, texte: MEP.ecrirePuissanceDeDix(m, e) };
  };
  // Phrase de correction : « 3,2 × 10^(−4) = 0,000 32 : on déplace la virgule de 4 rangs vers la gauche. »
  MEP.phraseDecalage = function (facteur, n) {
    const r = Math.abs(n);
    return [MEP.formule(MEP.ecrirePuissanceDeDix(facteur, n)), ' = ' + MEP.foisDix(facteur, n).texte() + ' : ',
      n ? 'on déplace la virgule de ' + r + (r > 1 ? ' rangs' : ' rang') + (n > 0 ? ' vers la droite.' : ' vers la gauche.') : 'multiplier par 1 ne change rien.'];
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
