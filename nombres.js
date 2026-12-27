/*
 * nombres.js — nombres exacts : entiers, décimaux, fractions, écriture en lettres
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Aucun calcul sur des nombres à virgule flottante : un décimal est un entier (BigInt)
// et un nombre de chiffres après la virgule. MEP.nb('0,1').plus('0,2').egale('0,3') est vrai.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const BLANC = String.fromCharCode(160);
  const DIX = function (n) { return BigInt('1' + '0'.repeat(n)); };
  const ZERO = BigInt(0);
  const abs = function (b) { return b < ZERO ? -b : b; };

  function Nombre(entier, decimales) { // valeur = entier / 10^decimales, sans zéro inutile
    while (decimales > 0 && entier % BigInt(10) === ZERO) { entier /= BigInt(10); decimales--; }
    this.entier = entier;
    this.decimales = decimales;
    Object.freeze(this);
  }
  // Texte français ou entier JavaScript -> nombre exact. Un nombre à virgule JavaScript est refusé.
  const nb = MEP.nb = function (v) {
    if (v instanceof Nombre) return v;
    if (typeof v === 'bigint') return new Nombre(v, 0);
    if (typeof v === 'number') {
      if (!Number.isSafeInteger(v)) throw new Error('Écris ce nombre entre guillemets : ' + v);
      return new Nombre(BigInt(v), 0);
    }
    const m = /^([-−]?)(\d+)(?:,(\d+))?$/.exec(String(v).replace(/\s/g, ''));
    if (!m) throw new Error('Nombre illisible : ' + v);
    const n = BigInt(m[2] + (m[3] || ''));
    return new Nombre(m[1] ? -n : n, (m[3] || '').length);
  };
  // Nombre décimal d'après son nombre d'unités du dernier rang : MEP.decimal(1234, 2) est 12,34.
  MEP.decimal = function (entier, decimales) { return new Nombre(BigInt(entier), decimales || 0); };
  const accorder = function (a, b) { // mêmes décimales : [entier de a, entier de b, décimales]
    const d = Math.max(a.decimales, b.decimales);
    return [a.entier * DIX(d - a.decimales), b.entier * DIX(d - b.decimales), d];
  };
  Nombre.prototype = {
    constructor: Nombre,
    plus: function (v) { const c = accorder(this, nb(v)); return new Nombre(c[0] + c[1], c[2]); },
    moins: function (v) { const c = accorder(this, nb(v)); return new Nombre(c[0] - c[1], c[2]); },
    fois: function (v) { const b = nb(v); return new Nombre(this.entier * b.entier, this.decimales + b.decimales); },
    // Quotient exact, ou null s'il n'est pas décimal (ou si on divise par zéro).
    divise: function (v) {
      const c = accorder(this, nb(v));
      if (c[1] === ZERO) return null;
      const q = MEP.quotient(c[0], c[1]);
      let d = q.den, k = 0;
      [2, 5].forEach(function (p) { let n = 0; while (d % BigInt(p) === ZERO) { d /= BigInt(p); n++; } k = Math.max(k, n); });
      return d === BigInt(1) ? new Nombre(q.num * DIX(k) / q.den, k) : null;
    },
    // Quotient et reste entiers : MEP.nb(17).euclide(5) -> [3, 2] (nombres exacts)
    euclide: function (v) { const c = accorder(this, nb(v)); return [new Nombre(c[0] / c[1], 0), new Nombre(c[0] % c[1], c[2])]; },
    compare: function (v) { const c = accorder(this, nb(v)); return c[0] < c[1] ? -1 : c[0] > c[1] ? 1 : 0; },
    egale: function (v) { return this.compare(v) === 0; },
    signe: function () { return this.entier < ZERO ? -1 : this.entier > ZERO ? 1 : 0; },
    oppose: function () { return new Nombre(-this.entier, this.decimales); },
    // rang : 0 l'unité, 1 le dixième, 2 le centième… -1 la dizaine
    tronque: function (rang) { const e = DIX(Math.max(0, this.decimales - rang)); return new Nombre(this.entier / e * e, this.decimales); },
    arrondi: function (rang) { // au plus proche, 5 vers l'extérieur
      if (this.decimales <= rang) return this;
      const e = DIX(this.decimales - rang), s = this.entier < ZERO ? BigInt(-1) : BigInt(1);
      return new Nombre(s * ((abs(this.entier) + e / BigInt(2)) / e * e), this.decimales);
    },
    // Chiffre d'un rang : 0 unités, 1 dizaines, 2 centaines… -1 dixièmes, -2 centièmes…
    chiffre: function (rang) {
      const t = abs(this.entier).toString().padStart(this.decimales + 1, '0'), i = t.length - 1 - this.decimales - rang;
      return Number(t[i] || 0);
    },
    // Écriture française. decimales : nombre de chiffres imposé (12,50) ; groupes : false pour coller les chiffres.
    texte: function (decimales, groupes) {
      const d = Math.max(this.decimales, decimales || 0);
      const t = (abs(this.entier) * DIX(d - this.decimales)).toString().padStart(d + 1, '0');
      let e = t.slice(0, t.length - d), f = t.slice(t.length - d);
      if (groupes !== false) { e = e.replace(/\B(?=(\d{3})+$)/g, BLANC); f = f.replace(/(\d{3})(?=\d)/g, '$1' + BLANC); }
      return (this.entier < ZERO ? '−' : '') + e + (d ? ',' + f : '');
    },
    toString: function () { return this.texte(); },
    toJSON: function () { return this.texte(); }
  };
  MEP.Nombre = Nombre;

  // Le même texte avec des espaces ordinaires, comme l'élève le tape.
  MEP.saisi = function (n) { return nb(n).texte().split(BLANC).join(' '); };

  // Lecture de ce que l'élève écrit -> { code, valeur }.
  // code : 'vide' ; 'signes' (illisible) ; 'virgule' (partie manquante) ; 'espaces' (classes mal séparées) ;
  //        'colle' (plus de 3 chiffres sans espace) ; 'zeros' (zéros inutiles) ; '' si l'écriture est correcte.
  // valeur est donnée dès que le nombre est lisible.
  MEP.lireNombre = function (texte) {
    const t = texte.trim();
    if (!t) return { code: 'vide', valeur: null };
    if (!/^[-−]?[\d ]*(,[\d ]*)?$/.test(t) || !/\d/.test(t)) return { code: 'signes', valeur: null };
    const parties = t.replace(/^[-−] ?/, '').split(','), e = parties[0], f = parties[1];
    if (!e.trim() || f !== undefined && !f.trim()) return { code: 'virgule', valeur: null };
    const valeur = nb(t);
    const colle = !/ /.test(t) && (/\d{4}/.test(e) || /\d{4}/.test(f || ''));
    const espaces = / /.test(t) && (!/^\d{1,3}( \d{3})*$/.test(e) || f !== undefined && !/^(\d{3} )*\d{1,3}$/.test(f));
    const zeros = /^0[\d ]/.test(e) || f !== undefined && /0$/.test(f);
    return { code: espaces ? 'espaces' : colle ? 'colle' : zeros ? 'zeros' : '', valeur: valeur };
  };

  /* ---------- Fractions ---------- */

  const pgcd = function (a, b) { a = abs(a); b = abs(b); while (b) { const r = a % b; a = b; b = r; } return a; };
  function Quotient(num, den) { this.num = num; this.den = den; Object.freeze(this); }
  // Fraction simplifiée, dénominateur positif. MEP.quotient(6, 4) -> 3/2 ; accepte des décimaux exacts.
  const quotient = MEP.quotient = function (num, den) {
    if (num instanceof Quotient) return num;
    let a = typeof num === 'bigint' ? num : null, b = typeof den === 'bigint' ? den : null;
    if (a === null || b === null) { const c = accorder(nb(num), nb(den === undefined ? 1 : den)); a = c[0]; b = c[1]; }
    if (b === ZERO) throw new Error('Dénominateur nul');
    const g = pgcd(a, b) * (b < ZERO ? BigInt(-1) : BigInt(1));
    return new Quotient(a / g, b / g);
  };
  Quotient.prototype = {
    constructor: Quotient,
    plus: function (q) { q = quotient(q); return quotient(this.num * q.den + q.num * this.den, this.den * q.den); },
    moins: function (q) { q = quotient(q); return quotient(this.num * q.den - q.num * this.den, this.den * q.den); },
    fois: function (q) { q = quotient(q); return quotient(this.num * q.num, this.den * q.den); },
    divise: function (q) { q = quotient(q); return quotient(this.num * q.den, this.den * q.num); },
    compare: function (q) { q = quotient(q); const a = this.num * q.den, b = q.num * this.den; return a < b ? -1 : a > b ? 1 : 0; },
    egale: function (q) { return this.compare(q) === 0; },
    decimal: function () { return nb(this.num).divise(nb(this.den)); }, // null si ce n'est pas un décimal
    toString: function () { return this.den === BigInt(1) ? String(this.num) : this.num + '/' + this.den; }
  };

  /* ---------- Écriture en lettres ---------- */

  const UNITES = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf'.split(' ');
  const DIZAINES = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];
  const sousCent = function (n, final) {
    if (n < 20) return UNITES[n];
    const d = Math.floor(n / 10), u = d === 7 || d === 9 ? n % 10 + 10 : n % 10;
    if (!u) return DIZAINES[d] + (d === 8 && final ? 's' : '');
    return DIZAINES[d] + (d < 8 && u % 10 === 1 ? ' et ' : '-') + UNITES[u];
  };
  const sousMille = function (n, final) {
    const c = Math.floor(n / 100), r = n % 100;
    return (c > 1 ? UNITES[c] + ' ' : '') + (c ? 'cent' + (c > 1 && !r && final ? 's' : '') : '') + (c && r ? ' ' : '') + (r ? sousCent(r, final) : '');
  };
  // Entier de 0 à 999 999 999 999, orthographe traditionnelle ; rectifiee: true pour les traits d'union de 1990.
  MEP.enLettres = function (n, rectifiee) {
    if (n === 0) return 'zéro';
    const m = Math.floor(n / 1e9), k = Math.floor(n / 1e6) % 1000, t = Math.floor(n / 1000) % 1000, u = n % 1000, mots = [];
    if (m) mots.push(sousMille(m, true) + ' milliard' + (m > 1 ? 's' : ''));
    if (k) mots.push(sousMille(k, true) + ' million' + (k > 1 ? 's' : ''));
    if (t) mots.push((t > 1 ? sousMille(t, false) + ' ' : '') + 'mille');
    if (u) mots.push(sousMille(u, true));
    const texte = mots.join(' ');
    return rectifiee ? texte.replace(/ /g, '-') : texte;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
