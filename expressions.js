/*
 * expressions.js — polynômes exacts, comparaison et saisie d’expressions, d’égalités et de noms
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples : guide-composants/expressions.md. Écriture des formules : syntaxe.js.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  MEP.declarer('expressions', { requiert: ['syntaxe', 'nombres', 'formules', 'champs'] });

  /* ---------- Polynômes exacts ---------- */

  // Un terme : c (coefficient, MEP.quotient) et e ({ variable: exposant compté en demis }).
  // Les demis servent aux racines : √x est x à la puissance 1 demi. Variables particulières :
  // « #2 » (nombre premier 2, seulement sous une racine) et « √texte » (racine d'une somme, voir RADICANDES).
  const RADICANDES = {}; // « √texte » -> polynôme sous la racine
  const MAX_TERMES = 300, MAX_CHIFFRES = 400;
  const B = function (n) { return BigInt(n); };
  const UN = function () { return MEP.quotient(1); };
  const nul = function (q) { return q.num === B(0); };
  const abs = function (b) { return b < B(0) ? -b : b; };
  const pgcd = function (a, b) { a = abs(a); b = abs(b); while (b) { const r = a % b; a = b; b = r; } return a; };
  function Refus(code) { this.code = code; } // 'zero' (division par zéro) ou 'autre' (hors du calcul littéral)
  const refuser = function (code) { throw new Refus(code || 'autre'); };
  const essayer = function (f) { try { return f(); } catch (e) { if (e instanceof Refus) return null; throw e; } };

  const cleDe = function (e) { return Object.keys(e).sort().map(function (v) { return v + '^' + e[v]; }).join(' '); };
  function Polynome(termes) { this.termes = termes; }
  const vide = function () { return new Polynome({}); };
  const ajouter = function (p, c, e) { // modifie p
    if (nul(c)) return;
    const k = cleDe(e), t = p.termes[k], s = t ? t.c.plus(c) : c;
    if (nul(s)) delete p.termes[k]; else p.termes[k] = { c: s, e: e };
  };
  const constante = function (q) { const p = vide(); ajouter(p, MEP.quotient(q), {}); return p; };
  const variable = function (nom, demis) { const p = vide(), e = {}; e[nom] = demis || 2; ajouter(p, UN(), e); return p; };
  const liste = function (p) { return Object.keys(p.termes).map(function (k) { return p.termes[k]; }); };
  const puissanceDe = function (q, n) { let r = UN(); for (let i = 0; i < n; i++) r = r.fois(q); return r; };
  const produitDeTermes = function (a, b) { // polynôme (une racine d'une somme, au carré, redevient cette somme)
    const e = {};
    let c = a.c.fois(b.c), suite = null;
    [a.e, b.e].forEach(function (x) { Object.keys(x).forEach(function (v) { e[v] = (e[v] || 0) + x[v]; }); });
    Object.keys(e).forEach(function (v) {
      const n = Math.floor(e[v] / 2);
      if (n && v[0] === '#') { c = c.fois(puissanceDe(MEP.quotient(B(v.slice(1)), B(1)), n)); e[v] -= 2 * n; }
      if (n && v[0] === '√') { suite = (suite || constante(1)).fois(RADICANDES[v].puissance(n)); e[v] -= 2 * n; }
      if (!e[v]) delete e[v];
    });
    if (String(c.num).length + String(c.den).length > MAX_CHIFFRES) refuser();
    const p = vide();
    ajouter(p, c, e);
    return suite ? p.fois(suite) : p;
  };
  const poly = function (v) {
    if (v instanceof Polynome) return v;
    if (v instanceof Fraction) return v.den.estConstante() ? v.num : null;
    if (typeof v === 'string' || v && v.t) return MEP.polynome(v);
    return constante(v);
  };
  const estLettre = function (v) { return v[0] !== '#' && v[0] !== '√' && !/\(/.test(v); };
  const lettresDe = function (e) { // les variables du terme, celles des racines et des fonctions comprises
    return Object.keys(e).reduce(function (l, v) {
      if (v[0] === '#') return l;
      if (v[0] === '√') return l.concat(RADICANDES[v].lettres());
      return l.concat(estLettre(v) ? v : MEP.jetonsFormule(v).filter(function (j) { return j.t === 'lettre' || j.t === 'nom'; }).map(function (j) { return j.v; }));
    }, []);
  };

  Polynome.prototype = {
    constructor: Polynome,
    plus: function (v) {
      const p = vide();
      liste(this).concat(liste(poly(v))).forEach(function (t) { ajouter(p, t.c, t.e); });
      return p;
    },
    oppose: function () { return this.fois(-1); },
    moins: function (v) { return this.plus(poly(v).oppose()); },
    fois: function (v) {
      const p = vide(), a = liste(this), b = liste(poly(v));
      if (a.length * b.length > MAX_TERMES * 10) refuser();
      a.forEach(function (x) { b.forEach(function (y) { liste(produitDeTermes(x, y)).forEach(function (t) { ajouter(p, t.c, t.e); }); }); });
      if (Object.keys(p.termes).length > MAX_TERMES) refuser();
      return p;
    },
    puissance: function (n) { let p = constante(1); for (let i = 0; i < n; i++) p = p.fois(this); return p; },
    egale: function (v) { const p = poly(v); return !!p && this.moins(p).estNul(); },
    estNul: function () { return !Object.keys(this.termes).length; },
    estConstante: function () { const l = liste(this); return !l.length || l.length === 1 && !Object.keys(l[0].e).length; },
    constante: function () { const t = this.termes['']; return t ? t.c : MEP.quotient(0); }, // terme sans lettre
    lettres: function () { // sans répétition, dans l'ordre alphabétique
      const vues = {};
      liste(this).forEach(function (t) { lettresDe(t.e).forEach(function (v) { vues[v] = true; }); });
      return Object.keys(vues).sort();
    },
    // Degré total, ou degré par rapport à une lettre ; -1 pour le polynôme nul.
    degre: function (lettre) {
      return liste(this).reduce(function (m, t) {
        const d = Object.keys(t.e).reduce(function (s, v) { return estLettre(v) && (!lettre || v === lettre) ? s + t.e[v] / 2 : s; }, 0);
        return Math.max(m, d);
      }, -1);
    },
    // Coefficient (MEP.quotient) d'un terme : terme('x²'), terme('ab'), terme('') pour la constante, ou terme(2) s'il n'y a qu'une lettre.
    terme: function (quoi) {
      if (typeof quoi === 'number') quoi = quoi ? (this.lettres()[0] || 'x') + '^' + quoi : '';
      if (quoi === '') return this.constante();
      const ici = this.termes[cleDe(liste(MEP.polynome(quoi))[0].e)];
      return ici ? ici.c : MEP.quotient(0);
    },
    // Remplace des lettres : remplacer({ x: '−2', y: 'a+1' }) -> polynôme ; valeur({ x: '−2' }) -> MEP.quotient, ou null s'il reste une lettre.
    remplacer: function (valeurs) {
      let r = constante(0);
      liste(this).forEach(function (t) {
        let m = constante(t.c);
        Object.keys(t.e).forEach(function (v) {
          const connue = estLettre(v) && Object.prototype.hasOwnProperty.call(valeurs, v) && t.e[v] % 2 === 0;
          m = m.fois(connue ? poly(valeurs[v]).puissance(t.e[v] / 2) : variable(v, t.e[v]));
        });
        r = r.plus(m);
      });
      return r;
    },
    valeur: function (valeurs) { const p = this.remplacer(valeurs); return p.estConstante() ? p.constante() : null; },
    // Écriture en ligne, réduite et ordonnée : 2x²−0,5x+1 ; { fractions: true } : 2x²−1/2x+1
    texte: function (options) {
      return liste(this).sort(ordreDesTermes).map(function (t, i) {
        const s = texteTerme(t, options || {});
        return s[0] === '−' || !i ? s : '+' + s;
      }).join('') || '0';
    },
    toString: function () { return this.texte(); },
    toJSON: function () { return this.texte(); }
  };

  const ordonner = function (e) { // lettres du terme, π d'abord puis l'ordre alphabétique
    return Object.keys(e).filter(function (v) { return v[0] !== '#' && v[0] !== '√'; }).sort(function (a, b) { return a === 'π' ? -1 : b === 'π' ? 1 : a < b ? -1 : 1; });
  };
  const ordreDesTermes = function (a, b) {
    const d = function (t) { return Object.keys(t.e).reduce(function (s, v) { return v[0] === '#' || v === 'π' ? s : s + t.e[v]; }, 0); };
    if (d(a) !== d(b)) return d(b) - d(a);
    const m = function (t) { return ordonner(t.e).filter(function (v) { return v !== 'π'; }).map(function (v) { return v.repeat(t.e[v]); }).join(''); };
    const x = m(a), y = m(b);
    if (x !== y) return x < y ? -1 : 1;
    const irrationnel = function (t) { return Object.keys(t.e).some(function (v) { return !estLettre(v) || v === 'π'; }) ? 1 : 0; };
    return irrationnel(a) - irrationnel(b);
  };
  const expo = function (n) { return n === 1 ? '' : n === 2 ? '²' : n === 3 ? '³' : '^(' + n + ')'; };
  const texteQuotient = function (q, fractions) {
    const d = fractions ? null : q.decimal();
    if (q.den === B(1) || !d) return (q.num < B(0) ? '−' : '') + abs(q.num) + (q.den === B(1) ? '' : '/' + q.den);
    return d.texte(0, false);
  };
  const coller = function (s, suite) { // « × » seulement où il est indispensable : AB×AC, B×H
    return s + (/[A-Z]’*$/.test(s) && /^[A-Z]/.test(suite) ? '×' : '') + suite;
  };
  const texteTerme = function (t, options) {
    const dehors = [];
    let nombre = B(1), dedans = '', autres = '';
    ordonner(t.e).forEach(function (v) {
      const n = Math.floor(t.e[v] / 2);
      if (n) dehors.push(v + expo(n));
      if (t.e[v] % 2) dedans = coller(dedans, v);
    });
    Object.keys(t.e).sort().forEach(function (v) {
      if (v[0] === '#') nombre *= B(v.slice(1));
      if (v[0] === '√') autres += '√(' + RADICANDES[v].texte(options) + ')';
    });
    if (nombre !== B(1)) dedans = nombre + dedans;
    const radicandes = Object.keys(t.e).filter(function (v) { return v[0] === '√'; });
    if (dedans && radicandes.length === 1) { // √2 × √(x+1) s'écrit √(2x+2)
      autres = '√(' + RADICANDES[radicandes[0]].fois(MEP.polynome(dedans)).texte(options) + ')';
      dedans = '';
    }
    const radical = (dedans ? '√' + (/^(\d+|[a-zA-Z])$/.test(dedans) ? dedans : '(' + dedans + ')') : '') + autres;
    const lettres = dehors.reduce(coller, '') + radical;
    if (!lettres) return texteQuotient(t.c, options.fractions);
    const signe = t.c.num < B(0) ? '−' : '', num = abs(t.c.num), den = t.c.den;
    if (radical && den !== B(1)) return signe + (num === B(1) ? '' : num) + lettres + '/' + den;
    const c = texteQuotient(MEP.quotient(num, den), options.fractions);
    return signe + (c === '1' ? '' : c) + lettres;
  };

  /* ---------- Division, facteurs communs ---------- */

  const comparerMonomes = function (a, b) { // ordre lexicographique, compatible avec le produit
    const v = Object.keys(a).concat(Object.keys(b)).sort();
    for (let i = 0; i < v.length; i++) { const d = (a[v[i]] || 0) - (b[v[i]] || 0); if (d) return d; }
    return 0;
  };
  const tete = function (p) { return liste(p).reduce(function (m, t) { return !m || comparerMonomes(t.e, m.e) > 0 ? t : m; }, null); };
  const diviserTerme = function (a, b) { // terme, ou null
    const e = Object.assign({}, a.e);
    const ok = Object.keys(b.e).every(function (v) { e[v] = (e[v] || 0) - b.e[v]; const bon = e[v] >= 0; if (!e[v]) delete e[v]; return bon; });
    return ok ? { c: a.c.divise(b.c), e: e } : null;
  };
  const enPolynome = function (t) { const p = vide(); ajouter(p, t.c, t.e); return p; };
  const euclide = function (a, b) { // quotient et reste par rapport au terme de tête
    const tb = tete(b);
    let r = a, q = vide();
    for (let i = 0; i < 200 && !r.estNul(); i++) {
      const t = diviserTerme(tete(r), tb);
      if (!t) break;
      q = q.plus(enPolynome(t));
      r = r.moins(b.fois(enPolynome(t)));
    }
    return [q, r];
  };
  const diviseExact = function (a, b) { const d = euclide(a, b); return d[1].estNul() ? d[0] : null; }; // null si ce n'est pas exact
  // Contenu : plus grand facteur numérique positif commun aux coefficients (MEP.quotient).
  const contenu = function (p) {
    return liste(p).reduce(function (g, t) { return g ? MEP.quotient(pgcd(g.num * t.c.den, t.c.num * g.den), g.den * t.c.den) : MEP.quotient(abs(t.c.num), t.c.den); }, null) || MEP.quotient(0);
  };
  const sansContenu = function (p) { return p.estNul() ? p : p.fois(UN().divise(contenu(p))); };
  const monomeCommun = function (p) { // lettres présentes dans tous les termes
    const l = liste(p), e = {};
    if (l.length) Object.keys(l[0].e).forEach(function (v) {
      const n = Math.min.apply(null, l.map(function (t) { return t.e[v] || 0; }));
      if (n && v[0] !== '#' && v[0] !== '√') e[v] = n;
    });
    return e;
  };
  const pgcdPolynomes = function (a, b) { // une seule lettre, sans racine ; sinon 1
    const vues = {};
    let simple = true;
    liste(a).concat(liste(b)).forEach(function (t) { Object.keys(t.e).forEach(function (v) { vues[v] = true; if (t.e[v] % 2 || !estLettre(v)) simple = false; }); });
    if (!simple || Object.keys(vues).length !== 1) return constante(1);
    while (!b.estNul()) { const r = sansContenu(euclide(a, b)[1]); a = b; b = r; }
    return a.estConstante() ? constante(1) : sansContenu(a);
  };

  /* ---------- Fractions littérales ---------- */

  function Fraction(num, den) { this.num = num; this.den = den; }
  const fraction = function (num, den) { // simplifiée autant que possible, dénominateur positif en tête
    if (den.estNul()) refuser('zero');
    if (num.estNul()) return new Fraction(num, constante(1));
    const td = liste(den);
    if (td.length === 1 && Object.keys(td[0].e).length && Object.keys(td[0].e).every(function (v) { return v[0] === '#'; })) { // 1/√2 = √2/2
      const m = enPolynome({ c: UN(), e: td[0].e });
      num = num.fois(m); den = den.fois(m);
    }
    const mn = monomeCommun(num), md = monomeCommun(den), e = {};
    Object.keys(mn).forEach(function (v) { if (md[v]) e[v] = Math.min(mn[v], md[v]); });
    if (Object.keys(e).length) { const m = enPolynome({ c: UN(), e: e }); num = diviseExact(num, m); den = diviseExact(den, m); }
    if (!den.estConstante()) {
      const g = pgcdPolynomes(num, den);
      if (!g.estConstante()) { num = diviseExact(num, g); den = diviseExact(den, g); }
      else { const q = diviseExact(num, den); if (q) { num = q; den = constante(1); } }
    }
    let k = contenu(den);
    if (tete(den).c.num < B(0)) k = k.fois(-1);
    if (den.estConstante()) return new Fraction(num.fois(UN().divise(k)), constante(1));
    const f = contenu(num).divise(k); // coefficients entiers en haut et en bas
    return new Fraction(sansContenu(num).fois(MEP.quotient(f.num, B(1))), den.fois(UN().divise(k)).fois(MEP.quotient(f.den, B(1))));
  };
  const frac = function (v) { return v instanceof Fraction ? v : typeof v === 'string' || v && v.t ? MEP.fractionLitterale(v) : new Fraction(poly(v), constante(1)); };
  Fraction.prototype = {
    constructor: Fraction,
    plus: function (v) { const f = frac(v); return fraction(this.num.fois(f.den).plus(f.num.fois(this.den)), this.den.fois(f.den)); },
    oppose: function () { return new Fraction(this.num.oppose(), this.den); },
    moins: function (v) { return this.plus(frac(v).oppose()); },
    fois: function (v) { const f = frac(v); return fraction(this.num.fois(f.num), this.den.fois(f.den)); },
    divise: function (v) { const f = frac(v); return fraction(this.num.fois(f.den), this.den.fois(f.num)); },
    puissance: function (n) { return n < 0 ? fraction(this.den.puissance(-n), this.num.puissance(-n)) : fraction(this.num.puissance(n), this.den.puissance(n)); },
    egale: function (v) { const f = frac(v); return !!f && this.num.fois(f.den).egale(f.num.fois(this.den)); },
    estPolynome: function () { return this.den.estConstante(); },
    lettres: function () { return this.num.fois(this.den).lettres(); },
    texte: function (options) {
      const d = contenu(this.num).den, barre = options && options.barre && this.den.estConstante() && d > B(1); // { barre: true } : (3x+2)/6
      if (this.den.estConstante() && !barre) return this.num.texte(options);
      const seul = function (p) { const t = p.texte(options); return /^([a-zα-ω]|\d+)$/.test(t) ? t : '(' + t + ')'; };
      return barre ? seul(this.num.fois(MEP.quotient(d, B(1)))) + '/' + d : seul(this.num) + '/' + seul(this.den);
    },
    toString: function () { return this.texte(); },
    toJSON: function () { return this.texte(); }
  };
  const entiere = function (p) { return new Fraction(p, constante(1)); };

  /* ---------- De l'arbre de syntaxe.js à la valeur ---------- */

  const nue = function (n) { while (n.t === 'paren') n = n.n; return n; };
  const pointsDe = function (nom) { return nom.match(/[A-Z]’*/g) || []; };
  const nomDeLongueur = function (nom) { const p = pointsDe(nom); return p.length === 2 ? p.sort().join('') : nom; }; // BA et AB : la même longueur
  const cleNom = function (n) { // BA = AB ; angle CBA = angle ABC ; mais vecteur BA et vecteur AB sont différents
    if (!n.genre) return nomDeLongueur(n.v);
    const p = pointsDe(n.v);
    return n.genre + '(' + (n.genre === 'ang' && p.length === 3 && p[0] > p[2] ? p.reverse().join('') : n.v) + ')';
  };
  const quotientDe = function (v) { return MEP.quotient(MEP.nb(v)); };
  const facteurCarre = function (n) { // n = a² × b, b sans facteur carré : [a, b] ; null si n est trop grand
    let a = B(1), b = B(1);
    if (n > B('1000000000000')) return null;
    for (let p = B(2); p * p <= n; p++) while (n % p === B(0)) { n /= p; if (n % p === B(0)) { n /= p; a *= p; } else b *= p; }
    return [a, b * n];
  };
  const premiers = function (n) { const l = []; for (let p = B(2); p * p <= n; p++) while (n % p === B(0)) { l.push(p); n /= p; } if (n > B(1)) l.push(n); return l; };
  const racineDe = function (f) {
    if (!f.den.estConstante()) return fraction(racineDe(entiere(f.num)).num, racineDe(entiere(f.den)).num);
    const l = liste(f.num);
    if (!l.length) return f;
    if (l.length === 1 && Object.keys(l[0].e).every(function (v) { return estLettre(v) && l[0].e[v] % 2 === 0; })) {
      const c = l[0].c;
      if (c.num < B(0)) refuser();
      const d = facteurCarre(c.num * c.den), e = {}; // √(n/d) = √(nd)/d ; les lettres sont supposées positives
      if (!d) refuser();
      Object.keys(l[0].e).forEach(function (v) { e[v] = l[0].e[v] / 2; });
      premiers(d[1]).forEach(function (p) { e['#' + p] = 1; });
      return entiere(enPolynome({ c: MEP.quotient(d[0], c.den), e: e }));
    }
    // √(4x+4) = 2√(x+1) ; √(x²+x²y) = x√(1+y) : ce qui est commun à tous les termes sort de la racine.
    const k = contenu(f.num), commun = monomeCommun(f.num), dehors = {}, moitie = {};
    Object.keys(commun).forEach(function (v) { const n = commun[v] - commun[v] % 2; if (n) { dehors[v] = n; moitie[v] = n / 2; } });
    const d = facteurCarre(k.num * k.den), facteur = { c: d ? k : UN(), e: dehors };
    const reste = f.num.fois(1).termes, dedans = vide();
    Object.keys(reste).forEach(function (c) { const t = diviserTerme(reste[c], facteur); ajouter(dedans, t.c, t.e); });
    if (d) premiers(d[1]).forEach(function (p) { moitie['#' + p] = 1; });
    const nom = '√' + dedans.texte({ fractions: true });
    RADICANDES[nom] = dedans;
    return entiere(enPolynome({ c: d ? MEP.quotient(d[0], k.den) : UN(), e: moitie }).fois(variable(nom, 1)));
  };
  const nombreDe = function (f) { return f && f.den.estConstante() && f.num.estConstante() ? f.num.constante() : null; }; // MEP.quotient, ou null
  const entierDe = function (f) { const q = nombreDe(f); return q && q.den === B(1) ? Number(q.num) : null; };
  const valeurDe = function (n) { // Fraction ; lève un Refus si l'arbre n'est pas un calcul littéral
    switch (n.t) {
      case 'paren': return valeurDe(n.n);
      case 'nombre': return entiere(constante(quotientDe(n.v)));
      case 'lettre': return entiere(variable(n.v));
      case 'nom': return entiere(variable(cleNom(n)));
      case 'oppose': return valeurDe(n.n).oppose();
      case 'somme': return n.l.reduce(function (s, x) { const v = valeurDe(x.n); return x.s === '−' ? s.moins(v) : s.plus(v); }, entiere(constante(0)));
      case 'produit': return n.l.reduce(function (s, x) { const v = valeurDe(x.n); return x.s === '÷' ? s.divise(v) : s.fois(v); }, entiere(constante(1)));
      case 'fraction': return valeurDe(n.num).divise(valeurDe(n.den));
      case 'puissance': {
        const b = valeurDe(n.base), e = entierDe(valeurDe(n.exp));
        if (e === null || Math.abs(e) > 60) refuser();
        return b.puissance(e);
      }
      case 'racine': return racineDe(valeurDe(n.n));
      case 'fonction': return entiere(variable(n.v + '(' + valeurDe(n.n).texte({ fractions: true }) + ')'));
      default: return refuser();
    }
  };
  const arbreDe = function (v) { return typeof v === 'string' ? MEP.lireFormule(v).arbre : v; };
  const valeur = function (arbre) { return arbre ? essayer(function () { return valeurDe(arbre); }) : null; }; // null si illisible

  // Texte ou arbre -> polynôme exact, ou null (écriture fausse, lettre au dénominateur, exposant littéral).
  MEP.polynome = function (v) {
    if (v instanceof Polynome) return v;
    const f = v instanceof Fraction ? v : valeur(arbreDe(v));
    return f && f.den.estConstante() ? f.num : null;
  };
  // Texte ou arbre -> { num, den }, polynômes simplifiés, ou null.
  MEP.fractionLitterale = function (v) { return v instanceof Fraction ? v : v instanceof Polynome ? entiere(v) : valeur(arbreDe(v)); };
  // Écriture développée, réduite et ordonnée : MEP.developper('(x+3)²') -> 'x²+6x+9'
  MEP.developper = function (v, options) { return MEP.fractionLitterale(v).texte(options); };

  /* ---------- Forme d'une écriture ---------- */

  const estSomme = function (n) { return n.t === 'somme' && n.l.length > 1; };
  const termesDe = function (n) { return n.t === 'somme' ? n.l : n.t === 'oppose' ? [{ s: '−', n: n.n }] : [{ s: '+', n: n }]; }; // [{ s, n }]
  const facteursDe = function (n) { return n.t === 'produit' ? n.l : [{ s: '', n: n }]; };
  const contientSomme = function (n) { // une somme entre parenthèses reste-t-elle à développer ?
    switch (n.t) {
      case 'paren': return estSomme(nue(n)) || contientSomme(n.n);
      case 'oppose': return contientSomme(n.n);
      case 'somme': case 'produit': return n.l.some(function (x) { return contientSomme(x.n); });
      case 'fraction': return estSomme(nue(n.num)) || contientSomme(MEP.sansParentheses(n.num)) || contientSomme(MEP.sansParentheses(n.den));
      case 'puissance': return contientSomme(n.base);
      default: return false;
    }
  };
  const majuscule = function (n) { return n.t === 'puissance' ? majuscule(n.base) : n.t === 'nom' || n.t === 'lettre' && /^[A-Z]/.test(n.v); };
  const LOURD = { non_developpee: 5, non_reduite: 4, zero: 3, un: 2, signe_fois: 1, '': 0 };
  const pire = function (a, b) { return LOURD[b] > LOURD[a] ? b : a; };
  const entierNaturel = function (n) { return n.t === 'nombre' && /^\d+$/.test(n.v) ? B(n.v) : null; };
  const cleLettre = function (n) { return n.t === 'nom' ? cleNom(n) : n.t === 'fonction' ? n.v + JSON.stringify(n.n) : n.v; };
  const sansFacteurCarre = function (n) { const e = entierNaturel(n), d = e !== null && e > B(1) && facteurCarre(e); return !!d && d[0] === B(1); };

  // Un terme est-il écrit le plus simplement possible ? '' ou le code du défaut ; seul : il est toute l'écriture.
  const defautTerme = function (n, seul) {
    const l = facteursDe(n), vues = {}, coefs = []; // coefs : [numérateur ou null, dénominateur]
    let code = '';
    const noter = function (c) { code = pire(code, c); };
    const lettre = function (cle) { if (vues[cle]) noter('non_reduite'); vues[cle] = true; };
    l.forEach(function (x, i) {
      const f = x.n, avant = i ? l[i - 1].n : null;
      if (x.s === '÷') noter('non_reduite');
      if (x.s === '×' && f.t !== 'racine' && !(majuscule(avant) && majuscule(f))) noter('signe_fois');
      if (f.t === 'nombre') {
        const q = quotientDe(f.v);
        if (i) noter('non_reduite');
        coefs.push([q, B(1)]);
        if (l.length > 1 || !seul) { if (nul(q)) noter('zero'); }
        if (l.length > 1 && q.egale(1)) noter('un');
      } else if (f.t === 'lettre' || f.t === 'nom' || f.t === 'fonction') lettre(cleLettre(f));
      else if (f.t === 'racine') {
        const r = MEP.sansParentheses(f.n);
        lettre('√');
        if (estSomme(r)) {
          const p = MEP.polynome(r), carre = p && !p.estNul() && facteurCarre(contenu(p).num);
          noter(carre && carre[0] !== B(1) ? 'non_reduite' : defautSomme(r));
        }
        else if (facteursDe(r).every(function (y) { return y.n.t === 'nombre' ? sansFacteurCarre(y.n) : y.n.t === 'lettre' || y.n.t === 'nom'; })) noter(defautTerme(r, true));
        else noter('non_reduite');
      } else if (f.t === 'puissance') {
        const e = entierNaturel(MEP.sansParentheses(f.exp)), b = f.base;
        if (b.t === 'paren' && contientSomme(b)) noter('non_developpee');
        else if (!/^(lettre|nom|fonction)$/.test(b.t) || e === null || e < B(2)) noter('non_reduite');
        else lettre(cleLettre(b));
      } else if (f.t === 'fraction') noter(defautFraction(f, l.length === 1 && seul, coefs, lettre));
      else noter(contientSomme(f) ? 'non_developpee' : 'non_reduite');
    });
    // Un seul coefficient : 3, 3/4, ou 3 … /4 (3x/4) ; la fraction est irréductible.
    const nombres = coefs.filter(function (c) { return c[0] !== null; }), diviseurs = coefs.filter(function (c) { return c[1] !== B(1); });
    if (nombres.length > 1 || diviseurs.length > 1) noter('non_reduite');
    else if (diviseurs.length && nombres.length) {
      const q = nombres[0][0];
      if (q.den !== B(1) || pgcd(q.num, diviseurs[0][1]) !== B(1)) noter('non_reduite');
    }
    return code;
  };
  const defautFraction = function (f, seule, coefs, lettre) {
    const num = MEP.sansParentheses(f.num), den = MEP.sansParentheses(f.den), d = entierNaturel(den);
    if (/^(paren|oppose)$/.test(num.t) || /^(paren|oppose)$/.test(den.t)) return 'non_reduite';
    if (d !== null && !estSomme(num)) { // monôme sur entier
      const l = facteursDe(num), nombre = l[0].n.t === 'nombre';
      l.forEach(function (x) { const b = x.n.t === 'puissance' ? x.n.base : x.n; if (/^(lettre|nom|fonction)$/.test(b.t)) lettre(cleLettre(b)); if (b.t === 'racine') lettre('√'); });
      coefs.push([nombre ? quotientDe(l[0].n.v) : null, d]);
      return d < B(2) ? 'non_reduite' : defautTerme(num, true);
    }
    if (!seule) return estSomme(num) ? 'non_developpee' : 'non_reduite';
    const c = pire(defautSomme(num), defautSomme(den));
    if (c) return c;
    // Quotient de deux expressions réduites : rien à simplifier entre le haut et le bas.
    const a = MEP.polynome(num), b = MEP.polynome(den);
    if (!a || !b || b.estNul() || a.estNul()) return 'non_reduite';
    const ca = contenu(a), cb = contenu(b), ma = monomeCommun(a), mb = monomeCommun(b);
    if (ca.den !== B(1) || cb.den !== B(1) || pgcd(ca.num, cb.num) !== B(1) || Object.keys(ma).some(function (v) { return mb[v]; })) return 'non_reduite';
    if (b.estConstante()) return b.egale(1) ? 'non_reduite' : '';
    return pgcdPolynomes(a, b).estConstante() && !diviseExact(a, b) ? '' : 'non_reduite';
  };
  // Somme réduite : chaque terme simplifié, pas de termes semblables (sauf si semblables vaut true).
  const defautSomme = function (n, semblables) {
    if (n.t === 'paren') return 'non_reduite';
    const l = termesDe(n), vus = {};
    return l.reduce(function (code, x) {
      const v = valeur(x.n);
      let c = defautTerme(x.n, l.length === 1);
      if (!v) return pire(code, 'non_reduite');
      if (!semblables && !v.num.estNul()) {
        const cle = sansContenu(v.num).texte() + '/' + sansContenu(v.den).texte();
        if (vus[cle]) c = pire(c, 'non_reduite');
        vus[cle] = true;
      }
      return pire(code, c);
    }, '');
  };

  // Facteurs non constants d'une écriture : [arbre], une puissance comptant plusieurs fois ; null si ce n'est pas un produit.
  const facteursLitteraux = function (n) {
    const l = [];
    let bon = true;
    const lire = function (y) {
      const x = nue(y);
      if (x.t === 'oppose') lire(x.n);
      else if (x.t === 'somme' && x.l.length === 1) lire(x.l[0].n);
      else if (x.t === 'produit') x.l.forEach(function (z) { if (z.s === '÷' && nombreDe(valeur(z.n)) === null) bon = false; lire(z.n); });
      else if (x.t === 'puissance') {
        const e = entierDe(valeur(x.exp));
        if (e === null || e < 0) bon = false;
        else for (let i = 0; i < e; i++) lire(x.base);
      } else if (x.t === 'fraction') { if (nombreDe(valeur(x.den)) === null) bon = false; lire(x.num); }
      else {
        const p = MEP.polynome(x);
        if (!p) bon = false; else if (!p.estConstante()) l.push(x);
      }
    };
    lire(n);
    return bon ? l : null;
  };
  const seFactorise = function (p) { return contenu(p).compare(1) > 0 || Object.keys(monomeCommun(p)).length > 0; }; // facteur commun évident
  // Forme factorisée comparée à celle attendue ; facteurs : 'reduits', 'developpes' (sans parenthèses à l'intérieur) ou 'libres'.
  const defautFactorisee = function (n, attendue, facteurs) {
    const but = facteursLitteraux(attendue), l = facteursLitteraux(n), a = nue(attendue);
    if (!but || !l) return 'non_factorisee';
    if (estSomme(nue(n)) && (!estSomme(a) || seFactorise(MEP.polynome(a)))) return 'non_factorisee';
    const p = l.map(function (x) { return MEP.polynome(x); }), q = but.map(function (x) { return MEP.polynome(x); });
    if (p.some(function (f) { return !q.some(function (g) { return diviseExact(g, f); }); })) return 'non_factorisee'; // un facteur se factorise encore
    const c = function (facteurs) { return facteurs.reduce(function (s, f) { return s.fois(contenu(f)); }, UN()); };
    if (c(p).compare(c(q)) > 0) return 'non_factorisee'; // 2(2x+4) pour 4(x+2)
    if (facteurs === 'libres') return '';
    const interne = l.some(function (x) { return contientSomme(x); });
    if (facteurs === 'developpes') return interne ? 'non_developpee' : '';
    if (interne || l.some(function (x) { return LOURD[defautSomme(x)] > 1; })) return 'non_reduite';
    return defautCoefficient(n);
  };
  const defautCoefficient = function (n) { // 2×3(x+1), 2(3(x+1)), (1+2)(x+1), x×x(x+1), 6(x+1)/4 : non_reduite ; 1(x+1) : un
    const nombres = [], diviseurs = [], lettres = {};
    let moins = 0, bon = true;
    const lire = function (y) {
      const x = nue(y), q = nombreDe(valeur(x));
      if (x.t === 'oppose') { moins++; lire(x.n); }
      else if (x.t === 'somme' && x.l.length === 1) { if (x.l[0].s === '−') moins++; lire(x.l[0].n); }
      else if (q) { nombres.push(q); if (x.t !== 'nombre' && x.t !== 'fraction') bon = false; }
      else if (x.t === 'produit') x.l.forEach(function (z) { if (z.s === '÷') diviseurs.push(nombreDe(valeur(z.n))); else lire(z.n); });
      else if (x.t === 'fraction') { diviseurs.push(nombreDe(valeur(x.den))); lire(x.num); }
      else if (x.t === 'puissance' && !/^(lettre|nom)$/.test(nue(x.base).t)) { if (!estSomme(nue(x.base))) bon = false; }
      else if (/^(lettre|nom|puissance)$/.test(x.t)) {
        const cle = cleLettre(x.t === 'puissance' ? nue(x.base) : x);
        if (lettres[cle]) bon = false;
        lettres[cle] = true;
      }
    };
    lire(n);
    if (!bon || moins > 1 || nombres.length > 1 || diviseurs.length > 1) return 'non_reduite';
    if (diviseurs.length && (diviseurs[0].egale(1) || nombres.length && (nombres[0].den !== B(1) || pgcd(nombres[0].num, diviseurs[0].num) !== B(1)))) return 'non_reduite';
    return nombres.length && nombres[0].egale(1) ? 'un' : '';
  };

  /* ---------- Un calcul est-il le même qu'un autre ? ---------- */

  // Écriture normale d'un calcul, sans l'effectuer : { s: signe, c: texte }. Ordre des termes et des facteurs indifférent.
  // strict : 5+(−3) et 5−3 sont deux calculs différents ; sinon c'est le même.
  const ecrit = function (r) { return r.s < 0 ? '~' + r.c : r.c; };
  const normal = function (arbre, strict) {
    const n = nue(arbre);
    const autour = function (nom, l) { return { s: 1, c: nom + '{' + l.map(function (x) { return ecrit(normal(x, strict)); }).join(';') + '}' }; };
    switch (n.t) {
      case 'nombre': return { s: 1, c: texteQuotient(quotientDe(n.v)) };
      case 'lettre': return { s: 1, c: n.v };
      case 'nom': return { s: 1, c: cleNom(n) };
      case 'puissance': return autour('^', [n.base, n.exp]);
      case 'racine': return autour('√', [n.n]);
      case 'fonction': return autour(n.v, [n.n]);
      case 'relation': return { s: 1, c: 'R{' + n.l.map(function (x, i) { return ecrit(normal(x, strict)) + (n.s[i] || ''); }).join('') + '}' };
      case 'fraction': return normal({ t: 'produit', l: [{ s: '', n: n.num }, { s: '÷', n: n.den }] }, strict);
      case 'oppose': {
        const p = nue(n.n);
        if (strict && p.t === 'produit') return normal({ t: 'produit', l: [{ s: '', n: { t: 'oppose', n: p.l[0].n } }].concat(p.l.slice(1)) }, strict); // −2×3 : le premier facteur est −2
        const r = normal(n.n, strict);
        return { s: -1, c: r.s < 0 ? '(~' + r.c + ')' : r.c };
      }
      case 'produit': return normalProduit(n, strict);
      case 'somme': return normalSomme(n, strict);
      default: return { s: 1, c: JSON.stringify(n) };
    }
  };
  const normalProduit = function (n, strict) {
    const haut = [], bas = [];
    const verser = function (x, ou) { // les parenthèses d'un produit dans un produit ne changent rien, sauf après ÷
      const y = nue(x);
      if (y.t === 'produit' && ou === haut) y.l.forEach(function (z) { verser(z.n, z.s === '÷' ? bas : haut); });
      else if (y.t === 'fraction' && ou === haut) { verser(y.num, haut); verser(y.den, bas); }
      else ou.push(normal(y, strict));
    };
    n.l.forEach(function (x) { verser(x.n, x.s === '÷' ? bas : haut); });
    const moins = haut.concat(bas).filter(function (r) { return r.s < 0; });
    let s = 1;
    if (!strict && moins.length === 1) { s = -1; moins[0].s = 1; }
    return { s: s, c: '×{' + haut.map(ecrit).sort().join(';') + '|' + bas.map(ecrit).sort().join(';') + '}' };
  };
  const normalSomme = function (n, strict) {
    const l = [];
    if (n.l.length === 1) return normal(n.l[0].s === '−' ? { t: 'oppose', n: n.l[0].n } : n.l[0].n, strict);
    const verser = function (x, rang) {
      const y = nue(x.n);
      if (x.s === '+' && estSomme(y)) { y.l.forEach(function (z, i) { verser(z, rang + i); }); return; }
      if (strict) {
        if (x.s === '−' && !rang) l.push('+' + ecrit(normal({ t: 'oppose', n: x.n }, strict)));
        else l.push(x.s + ecrit(normal(x.n, strict)));
        return;
      }
      const r = normal(x.n, strict);
      l.push(x.s === '−' ? '−' + ecrit(r) : (r.s < 0 ? '−' : '+') + r.c);
    };
    n.l.forEach(verser);
    return { s: 1, c: '+{' + l.sort().join(';') + '}' };
  };
  const cleCalcul = function (n, strict) { return ecrit(normal(n, strict)); };

  // Suite des signes écrits, « × » toujours présent, ÷ et / confondus, sans « + » au début : deux écritures identiques à l'œil.
  const suite = function (texte, sansParentheses) {
    const l = [];
    let avant = null;
    MEP.jetonsFormule(texte.replace(/²/g, '^(2)').replace(/³/g, '^(3)').replace(/\^(\d+)/g, '^($1)')).forEach(function (j) {
      if (avant && /^(nombre|lettre|nom|ouvre|racine|fonction)$/.test(j.t) && /^(nombre|lettre|nom|ferme)$/.test(avant.t)) l.push('×');
      if (!(sansParentheses && (j.t === 'ouvre' || j.t === 'ferme'))) l.push(j.t === 'nombre' && !/,$/.test(j.v) ? texteQuotient(quotientDe(j.v)) : j.t === 'expo' ? '^' : j.v === '/' ? '÷' : j.v);
      avant = j;
    });
    if (l[0] === '+') l.shift();
    return l.join(' ');
  };
  const aParentheses = function (texte) { return /[([]/.test(texte.replace(/(\^|√)\(/g, '')); };
  const feuilles = function (n, l) { // les nombres écrits, dans l'ordre : [texte]
    if (n.t === 'nombre') l.push(n.v);
    ['n', 'num', 'den', 'base', 'exp'].forEach(function (c) { if (n[c] && n[c].t) feuilles(n[c], l); });
    if (n.l) n.l.forEach(function (x) { feuilles(x.t ? x : x.n, l); });
    return l;
  };
  const operationSimple = function (arbre) { // a op b, sans autre opération : [op, a, b]
    let n = nue(arbre);
    if (n.t === 'oppose' && nue(n.n).t === 'produit') { const p = nue(n.n).l; n = { t: 'produit', l: [{ s: '', n: { t: 'oppose', n: p[0].n } }].concat(p.slice(1)) }; }
    if (n.t === 'fraction') n = { t: 'produit', l: [{ s: '', n: n.num }, { s: '÷', n: n.den }] };
    if (n.t !== 'somme' && n.t !== 'produit' || n.l.length !== 2) return null;
    if (n.l.some(function (x) { return /^(somme|produit|fraction)$/.test(nue(x.n).t); })) return null;
    const a = n.t === 'somme' && n.l[0].s === '−' ? { t: 'oppose', n: n.l[0].n } : n.l[0].n;
    return [n.l[1].s || '×', cleCalcul(a, true), cleCalcul(n.l[1].n, true)];
  };
  // Paires de parenthèses que l'on peut enlever sans changer le calcul (celles d'une barre de fraction, d'un exposant ou d'une racine ne se voient pas).
  const parenthesesInutiles = function (texte) {
    const j = MEP.jetonsFormule(texte), pile = [], paires = [];
    j.forEach(function (x, i) { if (x.t === 'ouvre') pile.push(i); else if (x.t === 'ferme' && pile.length) paires.push([pile.pop(), i]); });
    const reference = cleCalcul(MEP.lireFormule(texte).arbre, true);
    return paires.filter(function (p) {
      const avant = j[p[0] - 1], apres = j[p[1] + 1];
      if (avant && (/^(expo|racine|fonction)$/.test(avant.t) || avant.v === '/') || apres && apres.v === '/') return false;
      let reste = '', dernier = null;
      j.forEach(function (x, i) { // a(bc) sans parenthèses : a×bc
        if (i === p[0] || i === p[1]) return;
        const bord = i === p[0] + 1 || i === p[1] + 1;
        if (bord && dernier && /^(nombre|lettre|nom|ferme|expo)$/.test(dernier.t) && /^(nombre|lettre|nom|ouvre|racine|fonction)$/.test(x.t)) reste += '×';
        reste += texte.slice(x.i, x.i + x.n);
        dernier = x;
      });
      const a = MEP.lireFormule(reste).arbre;
      return !!a && cleCalcul(a, true) === reference;
    });
  };

  /* ---------- Lecture d'une réponse ---------- */

  const rendre = function (code, place) { return { code: code, place: place === undefined ? -1 : place }; };
  // Refuse en plus ce que la grammaire commune accepte mais qui ne s'écrit pas : x2, (L+l)2, x²3, 03.
  const lire = function (reponse) {
    const texte = String(reponse), r = MEP.lireFormule(texte), refus = function (j) { return { code: 'ecriture', arbre: null, place: j.i }; };
    if (r.code) return { code: r.code, arbre: null, place: r.place };
    const j = MEP.jetonsFormule(texte);
    for (let i = 0; i < j.length; i++) {
      const v = j[i - 1];
      if (j[i].t === 'champ' || j[i].t === 'texte') return refus(j[i]);
      if (j[i].t === 'nombre' && (/^0\d/.test(j[i].v) || v && (/^(lettre|nom|ferme)$/.test(v.t) || v.t === 'expo' && v.v))) return refus(j[i]);
    }
    return { code: '', arbre: r.arbre, place: -1 };
  };
  const placeLettre = function (texte, lettres) { // rang d'une lettre non permise, ou -1
    const longueurs = lettres.map(nomDeLongueur);
    const j = MEP.jetonsFormule(texte).filter(function (x) {
      if (x.t === 'lettre') return x.v !== 'π' && lettres.indexOf(x.v) < 0; // π est un nombre
      return x.t === 'nom' && longueurs.indexOf(nomDeLongueur(x.v)) < 0 && !pointsDe(x.v).every(function (p) { return lettres.indexOf(p) >= 0; });
    })[0];
    return j ? j.i : -1;
  };
  const attendu = function (texte) {
    const r = typeof texte === 'string' ? MEP.lireFormule(texte) : { code: '', arbre: texte };
    if (r.code) throw new Error('Expression attendue mal écrite : ' + texte);
    return r.arbre;
  };
  const PRECIS = { un: true, zero: true, signe_fois: true };
  const regrouper = function (code, o) { return PRECIS[code] && !o.precis ? 'non_reduite' : code; };
  const parmi = function (l) { // plusieurs réponses attendues : celle qui convient, sinon le code le plus utile
    return l.filter(function (r) { return r.code === 'juste'; })[0] || l.filter(function (r) { return r.code !== 'faux'; })[0] || l[0];
  };
  const chercherPiege = function (pieges, arbre, v, but) { // nom du piège reconnu, ou ''
    return Object.keys(pieges || {}).filter(function (nom) {
      return [].concat(pieges[nom]).some(function (t) {
        const a = attendu(t), p = valeur(a);
        if (a.t === 'relation' || arbre.t === 'relation') return a.t === arbre.t && !egalitesMembres(sens(arbre), sens(a));
        return !!p && !!v && p.egale(v) && !(but && p.egale(but)) || cleCalcul(a, true) === cleCalcul(arbre, true);
      });
    })[0] || '';
  };

  /* ---------- Comparer deux expressions ---------- */

  // options : forme 'libre' (défaut), 'reduite', 'developpee', 'termes', 'factorisee', 'calcul', 'identique'
  //   lettres (seules lettres permises), pieges ({ code: expression }), precis, facteurs, proportionnelle, relatifs, parentheses
  MEP.comparerExpressions = function (reponse, attendue, options) {
    const o = options || {}, forme = o.forme || 'libre';
    if (Array.isArray(attendue)) return parmi(attendue.map(function (a) { return MEP.comparerExpressions(reponse, a, o); }));
    const lu = lire(reponse), n = lu.arbre, but = attendu(attendue), texteBut = typeof attendue === 'string' ? attendue : '';
    if (lu.code) return rendre(lu.code, lu.place);
    if (n.t === 'relation' || n.t === 'liste') return rendre('ecriture', MEP.jetonsFormule(reponse).filter(function (j) { return j.t === 'rel'; })[0].i);
    if (o.lettres) { const p = placeLettre(reponse, o.lettres); if (p >= 0) return rendre('lettres', p); }
    const v = valeur(n), b = valeur(but);
    const faux = function (code) { return rendre(chercherPiege(o.pieges, n, v, b) || code); };
    if (!b) return cleCalcul(n) === cleCalcul(but) ? rendre('juste') : faux('faux'); // exposant littéral : le même calcul, à l'ordre près
    if (o.proportionnelle && v) return proportion(v, b) ? rendre('juste') : faux('faux');
    if (!v || !v.egale(b)) return faux(forme === 'calcul' || forme === 'identique' ? fauxCalcul(reponse, texteBut, n, but) : 'faux');
    const code = defautDeForme(n, but, forme, o, reponse, texteBut);
    if (code) return faux(regrouper(code, o));
    return rendre(o.parentheses === 'utiles' && parenthesesInutiles(reponse).length ? 'parentheses_inutiles' : 'juste');
  };
  const proportion = function (a, b) { // quotient constant non nul (MEP.quotient), ou null
    if (a.num.estNul() || b.num.estNul()) return null;
    return nombreDe(essayer(function () { return a.divise(b); }));
  };
  const defautDeForme = function (n, but, forme, o, texte, texteBut) {
    const moins = function () { return feuilles(n, []).length < feuilles(but, []).length || termesDe(n).length < termesDe(but).length || nue(n).t === 'nombre' ? 'effectue' : 'autre_calcul'; };
    switch (forme) {
      case 'libre': return '';
      case 'reduite': return n.t === 'paren' && !contientSomme(nue(n)) ? 'non_reduite' : contientSomme(n) && !fractionSeule(n) ? 'non_developpee' : defautSomme(n);
      case 'developpee': return contientSomme(n) || n.t === 'paren' ? 'non_developpee' : '';
      case 'factorisee': return defautFactorisee(n, but, o.facteurs || 'reduits');
      case 'termes': {
        if (contientSomme(n) || n.t === 'paren') return 'non_developpee';
        const d = defautSomme(n, true);
        if (d) return d;
        const cles = function (x) { return termesDe(x).map(function (t) { const f = valeur(t.n); return (t.s === '−' ? f.oppose() : f).texte(); }).sort(); };
        const a = cles(n), c = cles(but);
        return a.join(' ') === c.join(' ') ? '' : a.length < c.length ? 'effectue' : 'autre_calcul';
      }
      case 'calcul': return cleCalcul(n, o.relatifs === 'conserves') === cleCalcul(but, o.relatifs === 'conserves') ? '' : moins();
      case 'identique':
        if (suite(texte) === suite(texteBut)) return '';
        if (aParentheses(texte) && !aParentheses(texteBut)) return 'non_developpee';
        return cleCalcul(n) === cleCalcul(but) ? 'ordre' : moins();
      default: throw new Error('Forme inconnue : ' + forme);
    }
  };
  const fractionSeule = function (n) { // (3x+5)/2 ou (x+1)/(x−2) : la somme du numérateur n'est pas à développer
    const f = n.t === 'oppose' ? n.n : n;
    return f.t === 'fraction' && !contientSomme(MEP.sansParentheses(f.num)) && !contientSomme(MEP.sansParentheses(f.den));
  };
  const fauxCalcul = function (texte, texteBut, n, but) { // précise un calcul faux ; tous ces codes sont des erreurs
    if (aParentheses(texteBut) && suite(texte, true) === suite(texteBut, true)) return 'oubli_parentheses';
    const a = operationSimple(n), b = operationSimple(but);
    if (a && b) {
      const memes = a[1] === b[1] && a[2] === b[2], inverses = a[1] === b[2] && a[2] === b[1];
      if (a[0] === b[0] && inverses) return 'ordre';
      if (a[0] !== b[0] && (memes || inverses)) return 'operation';
    }
    const seul = nue(n.t === 'oppose' ? n.n : n);
    return seul.t === 'nombre' && nue(but).t !== 'nombre' ? 'sans_operation' : 'faux';
  };

  /* ---------- Égalités, équations, inégalités, encadrements ---------- */

  const OPPOSE = { '<': '>', '>': '<', '≤': '≥', '≥': '≤', '=': '=', '≠': '≠', '≈': '≈' };
  // Relation lue dans le sens croissant : { l: [arbres], s: ['<', …] } ; mixte : signes de sens contraires.
  const sens = function (n) {
    const bas = n.s.some(function (s) { return s === '<' || s === '≤'; }), haut = n.s.some(function (s) { return s === '>' || s === '≥'; });
    if (!haut || bas) return { l: n.l, s: n.s, mixte: haut && bas };
    return { l: n.l.slice().reverse(), s: n.s.slice().reverse().map(function (s) { return OPPOSE[s]; }), mixte: false };
  };
  const memeValeur = function (a, b) { const x = valeur(a), y = valeur(b); return x && y ? x.egale(y) : cleCalcul(a) === cleCalcul(b); };
  const larges = function (x) { return x.s.map(function (s) { return s === '≤' ? '<' : s; }).join(''); };
  const toutes = function (x, signe) { return x.s.every(function (s) { return s === signe; }); };
  // '' si les membres sont les mêmes (ceux d'une égalité dans n'importe quel ordre), sinon le défaut ; paires : membres mis en face.
  const egalitesMembres = function (r, a, paires) {
    if (r.l.length !== a.l.length || r.mixte) return 'faux';
    const symetrique = toutes(a, '=') || toutes(a, '≠') || toutes(a, '≈');
    if (symetrique) {
      const reste = a.l.slice(), prendre = function (x, meme) {
        const i = reste.findIndex(function (y) { return meme(x, y); });
        if (i < 0) return false;
        if (paires) paires.push([x, reste[i]]);
        reste.splice(i, 1);
        return true;
      };
      // D'abord les membres écrits pareil, puis ceux de même valeur : dans 3×(7+4)=3×7+3×4, tous les membres sont égaux.
      const autres = r.l.filter(function (x) { return !prendre(x, function (y, z) { return cleCalcul(y) === cleCalcul(z); }); });
      const ok = autres.every(function (x) { return prendre(x, memeValeur); });
      return !ok ? 'faux' : r.s.join('') === a.s.join('') ? '' : 'relation';
    }
    if (r.l.every(function (x, i) { if (paires) paires.push([x, a.l[i]]); return memeValeur(x, a.l[i]); })) return r.s.join('') === a.s.join('') ? '' : larges(r) === larges(a) ? 'stricte' : 'relation';
    return r.l.every(function (x, i) { return memeValeur(x, a.l[a.l.length - 1 - i]); }) ? larges(r) === larges(a) ? 'sens' : 'relation' : 'faux';
  };
  const differences = function (x) { // pour chaque signe : second membre moins premier membre ; null si un membre est illisible
    const l = x.s.map(function (s, i) { const a = valeur(x.l[i]), b = valeur(x.l[i + 1]); return { s: s, d: a && b ? essayer(function () { return b.moins(a); }) : null }; });
    return l.every(function (y) { return y.d; }) ? l : null;
  };
  const equivalentes = function (r, a) { // '' ou le défaut
    const x = differences(r), y = differences(a);
    if (!x || !y || x.length !== y.length) return 'faux';
    const reste = y.slice(), egalite = function (s) { return s === '=' || s === '≠' || s === '≈'; };
    let defaut = '';
    const ok = x.every(function (u) {
      const i = reste.findIndex(function (w) {
        if (egalite(u.s) !== egalite(w.s) || egalite(u.s) && u.s !== w.s) return false;
        if (egalite(u.s)) return !!proportion(entiere(u.d.num), entiere(w.d.num));
        const k = proportion(u.d, w.d);
        if (!k) return false;
        if (k.num < B(0)) defaut = 'sens'; else if (u.s !== w.s) defaut = defaut || 'stricte';
        return true;
      });
      if (i >= 0) reste.splice(i, 1);
      return i >= 0;
    });
    return ok ? defaut : 'faux';
  };
  const imprecise = function (r, a) { // une seule inégalité, vraie mais moins forte que celle attendue : x−3<9 pour x−3<5
    const x = differences(r), y = differences(a);
    if (!x || !y || x.length !== 1 || y.length !== 1 || !/[<≤]/.test(x[0].s) || !/[<≤]/.test(y[0].s) || nombreDe(x[0].d)) return false;
    const e = nombreDe(essayer(function () { return x[0].d.moins(y[0].d); }));
    return !!e && e.num > B(0);
  };

  // options : mode 'membres' (défaut) ou 'equivalente' ; forme des membres (comme comparerExpressions) ; lettres, pieges, precis
  MEP.comparerEgalites = function (reponse, attendue, options) {
    const o = options || {};
    if (Array.isArray(attendue)) return parmi(attendue.map(function (a) { return MEP.comparerEgalites(reponse, a, o); }));
    const lu = lire(reponse), n = lu.arbre;
    if (lu.code) return rendre(lu.code, lu.place);
    if (n.t !== 'relation') return rendre(n.t === 'liste' ? 'ecriture' : 'relation');
    if (o.lettres) { const p = placeLettre(reponse, o.lettres); if (p >= 0) return rendre('lettres', p); }
    const r = sens(n), a = sens(attendu(attendue)), paires = [];
    if (r.mixte) return rendre('sens');
    const membres = egalitesMembres(r, a, paires);
    const repetee = function (x) { return x.s[0] === '=' && x.l.every(function (y) { return cleCalcul(y) === cleCalcul(x.l[0]); }); };
    if (!membres && repetee(r) && !repetee(a)) return rendre('identite'); // ka+kb=ka+kb pour k(a+b)=ka+kb
    if (!membres) { // les bons membres : leur forme convient-elle ?
      const forme = o.forme === 'identique' ? 'calcul' : o.forme || 'libre';
      return rendre(regrouper(paires.reduce(function (c, p) { return c || defautDeForme(p[0], p[1], forme, o, '', ''); }, ''), o) || 'juste');
    }
    const piege = chercherPiege(o.pieges, n, null, null);
    if (piege) return rendre(piege);
    if (membres !== 'faux') return rendre(membres);
    const e = equivalentes(r, a);
    if (!e) return rendre(o.mode === 'equivalente' ? 'juste' : 'equivalente');
    if (e !== 'faux') return rendre(e);
    const d = differences(r);
    if (d && d.some(function (x) { return x.d.num.estNul(); })) return rendre('identite'); // les deux membres sont égaux : 2x = 2x
    return rendre(imprecise(r, a) ? 'imprecise' : 'faux');
  };

  /* ---------- Longueurs et noms ---------- */

  // Vrai si les deux écritures valent la même chose quand AB = BA : produits, sommes ou carrés de longueurs.
  MEP.memeProduitDeLongueurs = function (a, b) {
    const x = MEP.lireFormule(a).arbre, y = MEP.lireFormule(b).arbre;
    return !!x && !!y && x.t !== 'relation' && y.t !== 'relation' && memeValeur(x, y);
  };

  const pointDouble = function (p) { return p.filter(function (x, i) { return p.indexOf(x) !== i; })[0]; };
  // AB² = AC²+BC², MR+RM’ : reconnaît le carré oublié, l'hypoténuse mal placée, le signe faux. Mêmes options que comparerEgalites.
  MEP.comparerLongueurs = function (reponse, attendue, options) {
    if (Array.isArray(attendue)) return parmi(attendue.map(function (a) { return MEP.comparerLongueurs(reponse, a, options); }));
    const but = attendu(attendue), egalite = but.t === 'relation';
    const r = egalite ? MEP.comparerEgalites(reponse, attendue, options) : MEP.comparerExpressions(reponse, attendue, options);
    if (/^(juste|vide|ecriture|parenthese|signes|relation|lettres)$/.test(r.code)) return r;
    const double = MEP.jetonsFormule(reponse).filter(function (j) { return j.t === 'nom' && pointDouble(pointsDe(j.v)); })[0];
    if (double) return rendre('double', double.i);
    const d = egalite && r.code === 'faux' && differences(sens(lire(reponse).arbre)), db = egalite && differences(sens(but));
    if (!d || !db || d.length !== 1 || db.length !== 1) return r;
    const x = d[0].d.num, y = db[0].d.num;
    if (x.lettres().join(' ') !== y.lettres().join(' ')) return r;
    if (y.degre() === 2 && liste(x).some(function (t) { return Object.keys(t.e).length === 1 && t.e[Object.keys(t.e)[0]] === 2; })) return rendre('carre');
    // Mêmes carrés : un signe ou une place changés.
    const carres = liste(x).length === liste(y).length && liste(x).every(function (t) { return y.termes[cleDe(t.e)] && t.c.fois(t.c).egale(1); });
    return carres ? rendre(/−/.test(reponse) !== /−/.test(attendue) ? 'signe' : 'hypotenuse') : r;
  };

  const NOTATION = { droite: '()', segment: '[]', 'demi-droite': '[)' }; // ailleurs, ni parenthèses ni crochets
  const GENRES = ['longueur', 'droite', 'segment', 'demi-droite', 'triangle', 'polygone', 'angle', 'point'];
  // genre : longueur, droite, segment, demi-droite, triangle, polygone (tour dans les deux sens), angle (sommet au milieu), point.
  // attendu : 'AB', ou '(AB)' si l'élève doit écrire aussi les parenthèses ou les crochets. options : lettres (points de la figure), points (points alignés sur la droite).
  MEP.comparerNoms = function (reponse, attenduNom, genre, options) {
    const o = options || {}, net = function (t) { return String(t).replace(/['′]/g, '’'); };
    if (GENRES.indexOf(genre) < 0) throw new Error('Genre de nom inconnu : ' + genre);
    if (Array.isArray(attenduNom)) return parmi(attenduNom.map(function (a) { return MEP.comparerNoms(reponse, a, genre, o); }));
    const texte = net(reponse), serre = texte.replace(/\s/g, '');
    if (!serre) return rendre('vide', 0);
    const m = /^([([]?)((?:[A-Z]’*)+)([)\]]?)$/.exec(serre), b = /^([([]?)(.*?)([)\]]?)$/.exec(net(attenduNom).replace(/\s/g, ''));
    if (!m) return rendre('ecriture', Math.max(0, texte.search(/[^A-Z’()[\]\s]/)));
    const p = pointsDe(m[2]), q = pointsDe(b[2]);
    const inconnue = o.lettres && p.filter(function (l) { return o.lettres.indexOf(l) < 0; })[0], deux = pointDouble(p);
    if (inconnue) return rendre('lettres', texte.indexOf(inconnue));
    if (deux) return rendre('double', texte.lastIndexOf(deux));
    if (p.length !== q.length) return rendre('nombre'); // il manque une lettre, ou il y en a trop
    const meme = function (x) { return x.join(' ') === q.join(' '); }, retourne = function (x) { return x.slice().reverse(); };
    const memesPoints = p.slice().sort().join(' ') === q.slice().sort().join(' ');
    let ok = meme(p);
    if (genre === 'longueur' || genre === 'segment' || genre === 'triangle') ok = memesPoints;
    if (genre === 'droite') ok = memesPoints || !!o.points && p.every(function (x) { return o.points.indexOf(x) >= 0; });
    if (genre === 'angle') ok = meme(p) || meme(retourne(p));
    if (genre === 'polygone') ok = p.some(function (x, i) { const t = p.slice(i).concat(p.slice(0, i)); return meme(t) || meme(retourne(t)); });
    if (!ok) return rendre(memesPoints && genre === 'polygone' ? 'ordre' : memesPoints && genre === 'angle' ? 'sommet' : 'faux');
    const signes = m[1] + m[3], permis = b[1] + b[3];
    return rendre(permis ? signes === permis ? 'juste' : 'crochets' : signes && signes !== NOTATION[genre] ? 'crochets' : 'juste');
  };

  /* ---------- Calculs numériques ---------- */

  // Ce qu'il faut savoir d'un calcul tapé. code : '' vide ecriture parenthese signes zero (division par zéro).
  // valeur (MEP.quotient, null s'il reste une lettre ou une racine), nombres ([MEP.quotient]), operations (['+', '×']), paires et inutiles
  // (parenthèses), termes et facteurs ([{ signe, valeur }], signe '÷' pour un diviseur).
  MEP.analyserCalcul = function (texte) {
    const lu = lire(texte), r = { code: lu.code, place: lu.place, valeur: null, nombres: [], operations: [], paires: 0, inutiles: 0, termes: [], facteurs: [] };
    if (lu.code) return r;
    try { r.valeur = nombreDe(valeurDe(lu.arbre)); } catch (e) {
      if (!(e instanceof Refus)) throw e;
      r.code = e.code === 'zero' ? 'zero' : 'ecriture';
      return r;
    }
    const jetons = MEP.jetonsFormule(texte);
    let n = nue(lu.arbre);
    r.nombres = feuilles(lu.arbre, []).map(quotientDe);
    r.operations = jetons.filter(function (j, i) { const v = jetons[i - 1]; return j.t === 'op' && v && (/^(nombre|lettre|nom|ferme)$/.test(v.t) || v.t === 'expo' && v.v); }).map(function (j) { return j.v === '/' ? '÷' : j.v; });
    r.paires = jetons.filter(function (j) { return j.t === 'ouvre'; }).length;
    r.inutiles = parenthesesInutiles(texte).length;
    r.termes = termesDe(n).map(function (x) { const q = nombreDe(valeur(x.n)); return { signe: x.s, valeur: q && x.s === '−' ? q.fois(-1) : q }; });
    if (n.t === 'oppose' && nue(n.n).t === 'produit') { const p = nue(n.n).l; n = { t: 'produit', l: [{ s: '', n: { t: 'oppose', n: p[0].n } }].concat(p.slice(1)) }; }
    if (n.t === 'puissance') { const e = entierDe(valeur(n.exp)), l = []; for (let i = 0; e > 1 && e <= 10 && i < e; i++) l.push({ s: i ? '×' : '', n: n.base }); if (l.length) n = { t: 'produit', l: l }; } // 6² = 6×6
    r.facteurs = (n.t === 'fraction' ? [{ s: '', n: n.num }, { s: '÷', n: n.den }] : facteursDe(n)).map(function (x) { return { signe: x.s, valeur: nombreDe(valeur(x.n)) }; });
    return r;
  };
  const enQuotient = function (x) { return x && x.den ? x : typeof x === 'string' ? nombreDe(valeur(attendu(x.replace(/^-/, '−')))) : MEP.quotient(MEP.nb(x)); };

  // « Le compte est bon » : MEP.verifierCompte('(5+3)×2', { nombres: [5, 3, 2, 7], resultat: 16, paires: 1, tous: false }) -> { code, valeur }
  // Codes : juste vide ecriture parenthese signes zero etranger (nombre non proposé) repete manque (tous: true) paires parentheses_inutiles faux
  MEP.verifierCompte = function (texte, options) {
    const r = MEP.analyserCalcul(texte), dire = function (code) { return { code: code, place: r.place, valeur: r.valeur }; };
    if (r.code || !r.valeur) return dire(r.code || 'ecriture');
    if (MEP.jetonsFormule(texte).some(function (j) { return /^(expo|racine|fonction)$/.test(j.t); })) return dire('ecriture'); // seulement + − × ÷
    const tous = options.nombres.map(enQuotient), reste = tous.slice();
    if (r.nombres.some(function (x) { return !tous.some(function (y) { return y.egale(x); }); })) return dire('etranger');
    if (r.nombres.some(function (x) { const i = reste.findIndex(function (y) { return y.egale(x); }); if (i >= 0) reste.splice(i, 1); return i < 0; })) return dire('repete');
    if (options.tous && reste.length) return dire('manque');
    if (options.paires !== undefined && r.paires > options.paires) return dire('paires');
    if (r.inutiles && !options.inutiles) return dire('parentheses_inutiles');
    return dire(r.valeur.egale(enQuotient(options.resultat)) ? 'juste' : 'faux');
  };

  // Un nombre écrit comme un produit : MEP.comparerProduit('6×7', { valeur: 42, facteurs: [7] }) ; quotient: true accepte aussi 42÷7 ; nombre: nombre de facteurs.
  // Codes : juste vide ecriture parenthese signes effectue (résultat seul) un (× 1 ou ÷ 1) sans_facteur faux
  MEP.comparerProduit = function (texte, options) {
    const r = MEP.analyserCalcul(texte), dire = function (code) { return rendre(code, r.place); };
    if (r.code) return dire(r.code === 'zero' ? 'faux' : r.code);
    const but = enQuotient(options.valeur), utiles = (options.facteurs || []).map(enQuotient), f = r.facteurs;
    const contient = function (l, x) { return l.some(function (u) { return u.egale(x); }); };
    if (!r.valeur || f.some(function (x) { return !x.valeur; })) return dire('faux');
    if (f.length === 1) return dire(r.termes.length === 1 && (r.valeur.egale(but) || options.quotient && utiles.some(function (u) { return r.valeur.fois(u).egale(but); })) ? 'effectue' : 'faux');
    if (f.some(function (x) { return x.signe === '÷'; })) {
      if (!options.quotient || f.length !== 2 || !f[0].valeur.egale(but)) return dire('faux');
      if (f[1].valeur.egale(1)) return dire('un');
      return dire(!utiles.length || contient(utiles, f[1].valeur) ? 'juste' : r.valeur.den === B(1) ? 'sans_facteur' : 'faux');
    }
    const un = f.some(function (x) { return x.valeur.egale(1); });
    if (!r.valeur.egale(but)) return dire('faux');
    if (utiles.length && !f.some(function (x) { return contient(utiles, x.valeur); })) return dire(un ? 'un' : 'sans_facteur');
    if (un && !contient(utiles, MEP.quotient(1))) return dire('un');
    return dire(options.nombre && f.length !== options.nombre ? 'sans_facteur' : 'juste');
  };

  // Opérateur d'une flèche : MEP.comparerOperateur('×0,6', ['×0,6']). Codes : juste vide sans_operation ecriture equivalent (même effet, autre opération) operation faux
  MEP.comparerOperateur = function (texte, attendus) {
    const SIGNES = { '-': '−', '*': '×', ':': '÷', '/': '÷' };
    const lireOp = function (t) {
      const m = /^\s*([+−\-×*÷:/])\s*(.*)$/.exec(t);
      return m ? { op: SIGNES[m[1]] || m[1], v: nombreDe(valeur(lire(m[2]).arbre)) } : null;
    };
    const calcul = function (n) { // une opération dans ce qui suit le signe ; un nombre relatif ou une fraction n'en est pas une
      return estSomme(n) || n.t === 'produit' || ['n', 'num', 'den', 'base', 'exp'].some(function (c) { return !!n[c] && !!n[c].t && calcul(n[c]); });
    };
    if (!texte.trim()) return rendre('vide', 0);
    const r = lireOp(texte), l = [].concat(attendus).map(lireOp);
    if (!r) return rendre(lire(texte).code ? 'ecriture' : 'sans_operation', 0);
    if (!r.v || calcul(lire(/^\s*.(.*)$/.exec(texte)[1]).arbre)) return rendre('ecriture', 0); // ×11+1 : un seul nombre après le signe
    const memeEffet = function (a, b) { // ÷5 et ×0,2 ; −3 et +(−3)
      const additif = function (x) { return /[+−]/.test(x.op); }, u = function (x) { return x.op === '−' ? x.v.fois(-1) : x.op === '÷' ? UN().divise(x.v) : x.v; };
      if (a.op === '÷' && nul(a.v) || b.op === '÷' && nul(b.v)) return false;
      return additif(a) === additif(b) && u(a).egale(u(b));
    };
    if (l.some(function (a) { return a.op === r.op && a.v.egale(r.v); })) return rendre('juste');
    if (l.some(function (a) { return memeEffet(a, r); })) return rendre('equivalent');
    return rendre(l.some(function (a) { return a.v.egale(r.v); }) ? 'operation' : 'faux');
  };

  // Nombre relatif dans un calcul : (−3) après un signe, −3 en premier. n : entier, texte ou nombre exact.
  MEP.ecrireRelatif = function (n, premier) {
    const t = texteQuotient(enQuotient(n));
    return t[0] === '−' && !premier ? '(' + t + ')' : t;
  };
  // premier: true si la case est au début du calcul. Codes : juste vide ecriture parenthese signes oubli_parentheses parentheses_inutiles faux
  MEP.comparerRelatif = function (reponse, attenduRelatif, options) {
    const lu = lire(reponse);
    if (lu.code) return rendre(lu.code, lu.place);
    const entoure = lu.arbre.t === 'paren', n = nue(lu.arbre), signe = n.t === 'oppose' || n.t === 'somme' && n.l.length === 1;
    const nombre = nue(n.t === 'oppose' ? n.n : signe ? n.l[0].n : n), v = nombreDe(valeur(n));
    if (!v || !/^(nombre|fraction|puissance)$/.test(nombre.t)) return rendre('ecriture', 0);
    if (!entoure && signe && !(options && options.premier)) return rendre('oubli_parentheses');
    if (entoure && (!signe || lu.arbre.n.t === 'paren')) return rendre('parentheses_inutiles');
    return rendre(v.egale(enQuotient(attenduRelatif)) ? 'juste' : 'faux');
  };

  /* ---------- Saisie ---------- */

  // { type: 'expressions', lettres: ['x'], avec: ['/', '='], sans: ['²'], touches, max, champs } : options de champs.js, pavé et mise en forme tout prêts.
  const LIBELLES = { '^': ['^(', 'xⁿ', 'exposant'], '/': ['/', 'a/b', 'barre de fraction'] };
  MEP.touchesExpression = function (options) {
    const o = options || {}, avec = o.avec || [], sans = o.sans || [];
    const l = (o.chiffres === false ? [] : '1234567890'.split('')).concat(o.lettres || [], ['+', '−', '×', '(', ')', '²'], avec.reduce(function (s, t) { return s.concat(t === '[' ? ['[', ']'] : [LIBELLES[t] || t]); }, []));
    return l.filter(function (t, i) { return sans.indexOf(t) < 0 && l.indexOf(t) === i; });
  };
  const CLAVIER = { "'": '’', '′': '’', ':': '÷' };
  MEP.saisies.expressions = function (options, question, changer) {
    const val = function (v) { return typeof v === 'function' ? v(question) : v; };
    const touches = val(options.touches) || MEP.touchesExpression({ lettres: val(options.lettres), avec: val(options.avec), sans: val(options.sans), chiffres: options.chiffres });
    const jetons = touches.map(function (t) { return Array.isArray(t) ? t[0] : t; });
    const montrer = options.montrer === false ? undefined : options.montrer || function (t, place, l) { return MEP.montrerFormule(t, place, l); };
    const c = MEP.saisies.champs(Object.assign({ max: 14, curseur: true }, options, { type: 'champs', touches: touches, montrer: montrer }), question, changer);
    const clavier = c.clavier;
    c.clavier = function (e) {
      let k = e.key;
      if (k.length === 1 && jetons.indexOf(k) < 0) {
        if (jetons.indexOf(CLAVIER[k]) >= 0) k = CLAVIER[k];
        else if (jetons.indexOf(k.toUpperCase()) >= 0) k = k.toUpperCase();
        else if (jetons.indexOf(k.toLowerCase()) >= 0) k = k.toLowerCase(); // la casse suit le pavé
      }
      return clavier({ key: k });
    };
    return c;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
