/*
 * formules-reponses.js — réponses en forme de puissance ou de vecteur, comparées exactement
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À citer dans « modules » : modules: ['formules-reponses']. Documentation : guide-composants/formules.md.
//   MEP.comparerPuissance(reponse, attendu, options)  juste vide incomplet ecriture parenthese signes parentheses calcul valeur egale echange signe exposant base faux
//   MEP.puissanceExacte(base, n)                      fraction exacte, ou null (zéro à un exposant négatif)
//   MEP.valeurExacte(texte ou arbre)                  fraction exacte d'un calcul sans lettre ni racine, ou null
//   MEP.comparerVecteurs(reponse, attendu, { points }) juste vide ecriture parenthese signes lettres simplifier sens faux
//   MEP.egaliteVecteurs(reponse, { points })          { code, cle } : juste vide incomplet ecriture… lettres evidente sens faux
//   MEP.valeurVecteur(texte, { points })              [x, y] en fractions exactes, ou null
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('formules-reponses', { requiert: ['syntaxe', 'nombres', 'formules'] });
  const nue = function (n) { while (n && n.t === 'paren') n = n.n; return n; };
  // Même texte pour deux écritures qui ne diffèrent que par des parenthèses inutiles, un × sous-entendu ou l'ordre des termes ou des facteurs.
  const ecrire = function (n) {
    n = nue(n);
    if (n.t === 'somme') return '(' + n.l.map(function (x) { return x.s + ecrire(x.n); }).sort().join('') + ')';
    if (n.t === 'oppose') return '(−' + ecrire(n.n) + ')';
    if (n.t === 'produit') {
      const l = n.l.map(function (x) { return (x.s === '÷' ? '÷' : '×') + ecrire(x.n); });
      return '(' + (l.some(function (x) { return x[0] === '÷'; }) ? l : l.sort()).join('') + ')';
    }
    return n.t + '<' + ['v', 'genre', 'num', 'den', 'base', 'exp', 'n'].map(function (c) { return !n[c] ? '' : typeof n[c] === 'string' ? n[c] : ecrire(n[c]); }).join('|') + (n.l ? n.l.map(ecrire).join(n.s ? n.s.join() : ';') : '') + '>';
  };

  /* ---------- Puissances ---------- */

  MEP.puissanceExacte = function (base, n) {
    let b = MEP.quotient(base), k = Math.abs(n), r = MEP.quotient(1);
    if (n < 0 && b.egale(0)) return null;
    for (; k; k = Math.floor(k / 2)) { if (k % 2) r = r.fois(b); if (k > 1) b = b.fois(b); }
    return n < 0 ? MEP.quotient(1).divise(r) : r;
  };
  function valeur(n) {
    n = nue(n);
    if (n.t === 'nombre') return MEP.quotient(n.v);
    if (n.t === 'oppose') { const v = valeur(n.n); return v && MEP.quotient(0).moins(v); }
    if (n.t === 'somme') return n.l.reduce(function (s, x) { const v = s && valeur(x.n); return v && (x.s === '−' ? s.moins(v) : s.plus(v)); }, MEP.quotient(0));
    if (n.t === 'produit') return n.l.reduce(function (p, x) { const v = p && valeur(x.n); return !v || x.s === '÷' && v.egale(0) ? null : x.s === '÷' ? p.divise(v) : p.fois(v); }, MEP.quotient(1));
    if (n.t === 'fraction') { const a = valeur(n.num), b = valeur(n.den); return a && b && !b.egale(0) ? a.divise(b) : null; }
    if (n.t === 'puissance') {
      const b = valeur(n.base), e = valeur(n.exp);
      return b && e && e.den === BigInt(1) && e.compare(999) <= 0 && e.compare(-999) >= 0 ? MEP.puissanceExacte(b, Number(e.num)) : null;
    }
    return null;
  }
  MEP.valeurExacte = function (n) { const a = typeof n === 'string' ? MEP.lireFormule(n).arbre : n; return a ? valeur(a) : null; };
  const memes = function (a, b) {
    const x = valeur(a), y = valeur(b);
    return x && y ? x.egale(y) : !x && !y && ecrire(nue(a)) === ecrire(nue(b));
  };
  const opposes = function (a, b) { const x = valeur(a), y = valeur(b); return !!x && !!y && x.plus(y).egale(0); };
  const simple = function (n) { // aucun calcul à faire : 6, −3, x, 2/3 (mais pas 6/2)
    n = nue(n);
    if (n.t === 'fraction') { const v = valeur(n); return simple(n.num) && simple(n.den) && !(v && v.den === BigInt(1)); }
    return n.t === 'oppose' ? simple(n.n) : n.t === 'somme' && n.l.length === 1 ? simple(n.l[0].n) : /^(nombre|lettre|champ)$/.test(n.t);
  };
  const sansPlus = function (n) { n = nue(n); return n.t === 'somme' && n.l.length === 1 ? sansPlus(n.l[0].n) : n; }; // « +5 »
  const enPuissance = function (n) { return n.t === 'puissance' ? n : { base: n, exp: { t: 'nombre', v: '1' } }; };
  // −3^(4), −2/3^(4), 3x^(2) : seul le dernier morceau porte l'exposant. Rend [exposant, la même écriture sans lui], ou null.
  const oubli = function (n) {
    n = nue(n);
    if (n.t === 'puissance') return [n.exp, n.base];
    const fin = n.t === 'oppose' ? n.n : n.t === 'fraction' && nue(n.num).t !== 'puissance' ? n.den : n.t === 'produit' ? n.l[n.l.length - 1].n : null, o = fin && oubli(fin);
    if (!o) return null;
    return [o[0], n.t === 'oppose' ? { t: 'oppose', n: o[1] } : n.t === 'fraction' ? { t: 'fraction', num: n.num, den: o[1] } : { t: 'produit', l: n.l.slice(0, -1).concat({ s: n.l[n.l.length - 1].s, n: o[1] }) }];
  };

  // reponse : texte « (−3)^(4) », ou { base, exposant } si ce sont deux champs. attendu : les mêmes formes.
  // options : egales: true accepte 4^(3) pour 2^(6) ; parentheses: false si l'exercice imprime lui-même les parenthèses de la base.
  MEP.comparerPuissance = function (reponse, attendu, options) {
    const o = options || {}, deux = typeof reponse === 'object';
    const but = typeof attendu === 'object' ? { base: MEP.lireFormule(String(attendu.base)).arbre, exp: MEP.lireFormule(String(attendu.exposant)).arbre } : MEP.lireFormule(attendu).arbre && enPuissance(sansPlus(MEP.lireFormule(attendu).arbre));
    if (!but || !but.base || !but.exp) throw new Error('Puissance attendue illisible : ' + JSON.stringify(attendu));
    const valeurBut = valeur({ t: 'puissance', base: but.base, exp: but.exp });
    let base, exp;
    if (deux) {
      const vides = [reponse.base, reponse.exposant].filter(function (t) { return !t.trim(); }).length;
      if (vides) return vides === 2 ? 'vide' : 'incomplet';
      const b = MEP.lireFormule(reponse.base), e = MEP.lireFormule(reponse.exposant);
      if (b.code || e.code) return b.code || e.code;
      base = b.arbre;
      exp = e.arbre;
      if (o.parentheses !== false && !/^(nombre|lettre|paren|nom)$/.test(base.t)) return 'parentheses'; // −3 écrit devant un exposant : seul 3 est à la puissance
    } else {
      const lu = MEP.lireFormule(reponse);
      if (lu.code) return lu.code;
      const n = sansPlus(lu.arbre);
      if (n.t !== 'puissance') {
        // −3^(4) au lieu de (−3)^(4), 2/3^(4) au lieu de (2/3)^(4), 3x^(2) au lieu de (3x)^(2)
        const p = n.t !== 'produit' || !simple(but.base) ? oubli(n) : null;
        if (p && memes(p[0], but.exp) && memes(p[1], but.base)) return 'parentheses';
        if (memes(n, but.base) && memes(but.exp, { t: 'nombre', v: '1' })) return 'juste';
        const v = valeur(n);
        return v && valeurBut && v.egale(valeurBut) ? 'valeur' : 'faux';
      }
      base = n.base;
      exp = n.exp;
    }
    const b = memes(base, but.base), e = memes(exp, but.exp);
    if (b && e) return simple(but.exp) && !simple(exp) || simple(but.base) && !simple(base) ? 'calcul' : 'juste';
    if (memes(base, but.exp) && memes(exp, but.base)) return 'echange';
    const v = valeur({ t: 'puissance', base: base, exp: exp });
    if (v && valeurBut && v.egale(valeurBut)) return o.egales ? 'juste' : 'egale';
    if (b && opposes(exp, but.exp)) return 'signe';
    return b ? 'exposant' : e ? 'base' : 'faux';
  };

  /* ---------- Vecteurs ---------- */

  // Chaque écriture est calculée avec les coordonnées exactes des points : toute écriture égale est donc reconnue.
  function Refus(code) { this.code = code; }
  const POINT = /[A-Z]’*/g;
  const nombre = function (v) { return MEP.quotient(v); };
  function calculer(n, o) { // { k } nombre, ou { v: [x, y] } vecteur
    n = nue(n);
    if (n.t === 'nom' && n.genre === 'vec') {
      n.v = n.v.replace(/\s/g, '');
      if (n.v === '0') return { v: [nombre(0), nombre(0)] };
      const u = (o.vecteurs || {})[n.v], p = n.v.match(POINT) || [];
      if (u) return { v: u.map(nombre) };
      if (p.join('') !== n.v || p.length !== 2) throw new Refus(/^[a-z]’*$/.test(n.v) || p.join('') === n.v ? 'lettres' : 'ecriture');
      const a = (o.points || {})[p[0]], b = (o.points || {})[p[1]];
      if (!a || !b) throw new Refus('lettres');
      return { v: [0, 1].map(function (i) { return nombre(b[i]).moins(nombre(a[i])); }) };
    }
    const fois = function (a, k) { return a.v ? { v: a.v.map(function (x) { return x.fois(k); }) } : { k: a.k.fois(k) }; };
    if (n.t === 'oppose') return fois(calculer(n.n, o), nombre(-1));
    if (n.t === 'somme') return n.l.map(function (x) { const c = calculer(x.n, o); return x.s === '−' ? fois(c, nombre(-1)) : c; }).reduce(function (a, b) {
      if (!a.v !== !b.v) throw new Refus('ecriture'); // un nombre plus un vecteur
      return a.v ? { v: [a.v[0].plus(b.v[0]), a.v[1].plus(b.v[1])] } : { k: a.k.plus(b.k) };
    });
    if (n.t === 'produit') return n.l.reduce(function (a, x) {
      const b = calculer(x.n, o);
      if (!a) return b;
      if (a.v && b.v || x.s === '÷' && (b.v || b.k.egale(0))) throw new Refus('ecriture');
      return x.s === '÷' ? fois(a, nombre(1).divise(b.k)) : b.v ? fois(b, a.k) : fois(a, b.k);
    }, null);
    if (n.t === 'fraction') {
      const a = calculer(n.num, o), b = calculer(n.den, o);
      if (b.v || b.k.egale(0)) throw new Refus('ecriture');
      return fois(a, nombre(1).divise(b.k));
    }
    const k = valeur(n);
    if (!k) throw new Refus('ecriture');
    return { k: k };
  }
  // « AB » tapé sous une flèche déjà dessinée vaut vec(AB).
  const flecher = function (t) { const s = t.replace(/\s/g, ''); return /^(?:[A-Z]['’]*)+$|^[a-z]['’]*$|^0$/.test(s) ? 'vec(' + s + ')' : t; };
  function lireVecteur(texte, o) { // { code, arbre, v }
    const lu = MEP.lireFormule(flecher(texte));
    if (lu.code) return { code: lu.code };
    try {
      const c = calculer(lu.arbre, o);
      return c.v ? { code: '', arbre: nue(lu.arbre), v: c.v } : { code: 'ecriture' };
    } catch (e) {
      if (!(e instanceof Refus)) throw e;
      return { code: e.code };
    }
  }
  const pareils = function (u, v) { return u[0].egale(v[0]) && u[1].egale(v[1]); };
  const contraires = function (u, v) { return u[0].plus(v[0]).egale(0) && u[1].plus(v[1]).egale(0); };
  const nul = function (a) { const p = a.t === 'nom' ? a.v.match(POINT) || [] : []; return p.length === 2 && p[0] === p[1]; }; // AA : le vecteur nul s'écrit 0

  MEP.valeurVecteur = function (texte, options) { return lireVecteur(texte, options || {}).v || null; };

  // attendu : texte ou [x, y]. options : points { A: [0, 0] }, vecteurs { u: [1, 2] }, libre: true accepte une somme (sinon un seul vecteur est attendu).
  MEP.comparerVecteurs = function (reponse, attendu, options) {
    const o = options || {}, r = lireVecteur(reponse, o);
    if (r.code) return r.code;
    const but = Array.isArray(attendu) ? attendu.map(nombre) : lireVecteur(attendu, o).v;
    if (!but) throw new Error('Vecteur attendu illisible : ' + attendu);
    if (!o.libre && (r.arbre.t !== 'nom' || nul(r.arbre))) return pareils(r.v, but) ? 'simplifier' : 'faux';
    return pareils(r.v, but) ? 'juste' : contraires(r.v, but) ? 'sens' : 'faux';
  };

  // Une égalité écrite par l'élève : « vec(AB) = vec(DC) », ou les deux membres [gauche, droite].
  // cle : la même pour AB = DC et DC = AB, pour refuser deux fois la même égalité.
  MEP.egaliteVecteurs = function (reponse, options) {
    const o = options || {}, l = (Array.isArray(reponse) ? reponse : reponse.split('=')).map(function (t) { return t.trim(); });
    const vides = l.filter(function (t) { return !t; }).length;
    if (vides === l.length) return { code: 'vide', cle: '' };
    if (l.length !== 2) return { code: 'ecriture', cle: '' };
    if (vides) return { code: 'incomplet', cle: '' };
    const a = lireVecteur(l[0], o), b = lireVecteur(l[1], o);
    if (a.code || b.code) return { code: a.code || b.code, cle: '' };
    const cle = [a.arbre, b.arbre].map(function (n) { return n.t === 'nom' ? 'vec(' + n.v + ')' : ecrire(n); }).sort().join('=');
    const rien = function (n) { return nul(n) || n.t === 'nom' && n.v === '0'; }; // AA = BB, AA = 0
    return { code: ecrire(a.arbre) === ecrire(b.arbre) || rien(a.arbre) && rien(b.arbre) ? 'evidente' : pareils(a.v, b.v) ? 'juste' : contraires(a.v, b.v) ? 'sens' : 'faux', cle: cle };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
