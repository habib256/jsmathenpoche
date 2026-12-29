/*
 * syntaxe.js — lecture commune des écritures mathématiques (une seule grammaire pour l’affichage, la saisie et le calcul)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Écriture en ligne, la même dans le code des exercices et dans les champs (data-valeur) :
//   3,5   x   AB   A’B’   π      + − × ÷   ( ) [ ]      = ≠ < > ≤ ≥ ≈   ;
//   a/b fraction : (x+1)/(x−2) ; les parenthèses qui entourent un terme entier ne sont pas affichées, ((x+1))/2 les montre
//   x²  x³  10^3  10^(−3)  x^n      √8  √(x+1)      cos(35)  sin  tan  acos  asin  atan      vec(AB)  ang(ABC)  "texte"  {champ}
// Deux minuscules côte à côte sont deux facteurs (ab = a × b) ; des majuscules côte à côte sont un seul nom (AB).
//   MEP.jetonsFormule(texte)  [{ t, v, i, n }] sans jamais échouer (saisie en cours) ; t : nombre lettre nom texte champ op rel ouvre ferme expo racine fonction inconnu
//   MEP.lireFormule(texte)    { code, arbre, place } ; code : '' vide ecriture parenthese signes ; place : rang du caractère en cause
// Arbre :
//   { t: 'nombre', v: '3,5' } { t: 'lettre', v: 'x' } (π compris) { t: 'nom', v: 'AB', genre: '' | 'vec' | 'ang' } { t: 'champ', v } { t: 'texte', v }
//   { t: 'somme', l: [{ s: '+' | '−', n }] }   { t: 'produit', l: [{ s: '' | '×' | '÷', n }] } (premier : '' ; ensuite '' = × sous-entendu)
//   { t: 'oppose', n }  { t: 'fraction', num, den }  { t: 'puissance', base, exp }  { t: 'racine', n }  { t: 'fonction', v: 'cos', n }
//   { t: 'paren', v: '(' | '[', n }  { t: 'relation', l: [n, …], s: ['=', …] }  { t: 'liste', l: [n, …] } (séparés par « ; »)
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const FONCTIONS = ['acos', 'asin', 'atan', 'cos', 'sin', 'tan'];
  const NORMAL = { '-': '−', '–': '−', '*': '×', '·': '×', ':': '÷', "'": '’', '′': '’' };

  MEP.jetonsFormule = function (texte) {
    const l = [];
    let i = 0;
    const jeton = function (t, v, n) { l.push({ t: t, v: v, i: i, n: n }); i += n; };
    while (i < texte.length) {
      const reste = texte.slice(i), c = NORMAL[reste[0]] || reste[0];
      let m;
      if (/\s/.test(c)) { i++; continue; }
      if ((m = /^\d+(?:\s\d{3}(?!\d))*(?:,\d*(?:\s\d+)*)?/.exec(reste))) jeton('nombre', m[0].replace(/\s/g, ''), m[0].length); // milliers séparés : 12 345
      else if ((m = /^\{(\w+)\}/.exec(reste))) jeton('champ', m[1], m[0].length);
      else if ((m = /^"([^"]*)"/.exec(reste))) jeton('texte', m[1], m[0].length);
      else if ((m = /^(vec|ang)\(([^()]*)\)/.exec(reste))) { jeton('nom', m[2].replace(/['′]/g, '’'), m[0].length); l[l.length - 1].genre = m[1]; }
      else if ((m = /^(cos|sin|tan)(⁻¹|\^\(−1\))/.exec(reste))) jeton('fonction', 'a' + m[1], m[0].length);
      else if ((m = new RegExp('^(' + FONCTIONS.join('|') + ')').exec(reste))) jeton('fonction', m[0], m[0].length);
      else if ((m = /^[A-Z]['’′]*(?:[A-Z]['’′]*)*/.exec(reste))) {
        const nom = m[0].replace(/['′]/g, '’');
        jeton(nom.replace(/’/g, '').length > 1 ? 'nom' : 'lettre', nom, m[0].length);
        if (l[l.length - 1].t === 'nom') l[l.length - 1].genre = '';
      } else if ((m = /^[a-zα-ω]['’′]*/.exec(reste))) jeton('lettre', m[0].replace(/['′]/g, '’'), m[0].length);
      else if (/[+−×÷/]/.test(c)) jeton('op', c, 1);
      else if (/[=≠<>≤≥≈;]/.test(c)) jeton('rel', c, 1);
      else if (/[([]/.test(c)) jeton('ouvre', c, 1);
      else if (/[)\]]/.test(c)) jeton('ferme', c, 1);
      else if (c === '²' || c === '³') jeton('expo', c === '²' ? '2' : '3', 1); // exposant tout fait
      else if (c === '^') jeton('expo', '', 1); // l'exposant suit
      else if (c === '√') jeton('racine', '√', 1);
      else jeton('inconnu', c, 1);
    }
    return l;
  };

  function Erreur(code, place) { this.code = code; this.place = place; }

  MEP.lireFormule = function (texte) {
    const jetons = MEP.jetonsFormule(texte), fin = { t: 'fin', v: '', i: texte.length, n: 0 };
    let k = 0;
    const vu = function () { return jetons[k] || fin; };
    const est = function (t, v) { return vu().t === t && (v === undefined || v.indexOf(vu().v) >= 0); };
    const refuser = function (code) { throw new Erreur(code || 'ecriture', vu().i); };
    const debut = function () { return /^(nombre|lettre|nom|champ|texte|ouvre|racine|fonction)$/.test(vu().t); };

    const groupe = function () {
      const o = vu();
      k++;
      const n = somme();
      if (!est('ferme')) refuser(est('fin') ? 'parenthese' : 'ecriture');
      if (vu().v !== (o.v === '(' ? ')' : ']')) refuser('parenthese');
      k++;
      return { t: 'paren', v: o.v, n: n };
    };
    const atome = function () {
      const j = vu();
      if (!debut()) refuser(est('op') && k && jetons[k - 1].t === 'op' ? 'signes' : 'ecriture');
      if (j.t === 'ouvre') return groupe();
      k++;
      if (j.t === 'racine') return { t: 'racine', n: atome() };
      if (j.t === 'fonction') return { t: 'fonction', v: j.v, n: atome() };
      if (j.t === 'nombre' && /,$/.test(j.v)) throw new Erreur('ecriture', j.i);
      if (j.t === 'nom') return { t: 'nom', v: j.v, genre: j.genre };
      return { t: j.t, v: j.v };
    };
    const puissance = function () {
      let n = atome();
      while (est('expo')) {
        const e = vu();
        k++;
        let exp;
        if (e.v) exp = { t: 'nombre', v: e.v };
        else if (est('op', '−')) { k++; exp = { t: 'oppose', n: atome() }; } else exp = atome();
        n = { t: 'puissance', base: n, exp: exp };
      }
      return n;
    };
    const fraction = function () {
      let n = puissance();
      while (est('op', '/')) {
        k++;
        const moins = est('op', '−');
        if (moins) k++;
        const d = puissance();
        n = { t: 'fraction', num: n, den: moins ? { t: 'oppose', n: d } : d };
      }
      return n;
    };
    const produit = function () {
      const l = [{ s: '', n: fraction() }];
      for (;;) {
        if (est('op', '×÷')) { const s = vu().v; k++; l.push({ s: s, n: fraction() }); }
        else if (debut()) {
          if (est('nombre') && jetons[k - 1].t === 'nombre') refuser(); // 12 34
          l.push({ s: '', n: fraction() });
        } else break;
      }
      return l.length > 1 ? { t: 'produit', l: l } : l[0].n;
    };
    const somme = function () {
      const l = [], signe = est('op', '+−') ? vu().v : '';
      if (signe) k++;
      l.push({ s: signe || '+', n: produit() });
      while (est('op', '+−')) { const s = vu().v; k++; l.push({ s: s, n: produit() }); }
      if (l.length > 1) return { t: 'somme', l: l, plus: signe === '+' }; // plus : « + » écrit devant le premier terme
      return signe === '−' ? { t: 'oppose', n: l[0].n } : signe ? { t: 'somme', l: l, plus: true } : l[0].n;
    };
    const relation = function () {
      const l = [somme()], s = [];
      while (est('rel', '=≠<>≤≥≈')) { s.push(vu().v); k++; l.push(somme()); }
      return s.length ? { t: 'relation', l: l, s: s } : l[0];
    };
    if (!jetons.length) return { code: 'vide', arbre: null, place: 0 };
    try {
      const l = [relation()];
      while (est('rel', ';')) { k++; l.push(relation()); }
      if (!est('fin')) refuser(est('ferme') ? 'parenthese' : 'ecriture');
      return { code: '', arbre: l.length > 1 ? { t: 'liste', l: l } : l[0], place: -1 };
    } catch (e) {
      if (!(e instanceof Erreur)) throw e;
      return { code: e.code, arbre: null, place: e.place };
    }
  };

  // Enlève les parenthèses qui entourent toute l'écriture : à appeler sur num, den, exp, n d'une racine ou d'une fonction.
  MEP.sansParentheses = function (n) { return n && n.t === 'paren' ? n.n : n; };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
