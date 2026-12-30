/*
 * 4N4litteral.js — ce que partagent les exercices de calcul littéral (4N4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Écritures : '-2x² + {3/4}x' ; {haut/bas} est une fraction, les lettres minuscules sont en italique.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const MOINS = '−';
  const pgcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const r = a % b; a = b; b = r; } return a; };

  const morceaux = function (t) { // lettres en italique, vrai signe moins
    return t.replace(/-/g, MOINS).split(/([a-z])/).filter(function (m) { return m; }).map(function (m) { return /^[a-z]$/.test(m) ? h('i', {}, m) : m; });
  };

  // Les parenthèses qui entourent une fraction deviennent < et > : elles seront dessinées plus hautes.
  const hautes = function (t) {
    const c = t.split(''), ouvertes = [];
    c.forEach(function (s, i) {
      if (s === '(') ouvertes.push(i);
      if (s === ')') { const o = ouvertes.pop(); if (t.slice(o, i).indexOf('{') >= 0) { c[o] = '<'; c[i] = '>'; } }
    });
    return c.join('');
  };

  const L = MEP.litteral = {
    pgcd: pgcd,
    // Expression affichée, d'un seul tenant sur la ligne.
    E: function (t) {
      return h('span', { style: 'white-space:nowrap' }, hautes(t).split(/(\{[^{}]*\}|<|>[²³]?)/).reduce(function (l, m) {
        if (m === '<' || m[0] === '>') return l.concat(h('span', { style: 'display:inline-block;margin:0 2px;transform:scaleY(2.1)' }, m === '<' ? '(' : ')'), m[1] ? h('span', { style: 'position:relative;top:-.7em' }, m[1]) : []);
        if (m[0] !== '{') return l.concat(morceaux(m));
        const p = m.slice(1, -1).split('/');
        return l.concat(MEP.fraction(morceaux(p[0]), morceaux(p[1])));
      }, []));
    },
    p: function (contenu) { return h('p', {}, contenu); },
    // Calcul présenté ligne par ligne, dans une correction ou dans l'aide.
    lignes: function (l) { return l.map(function (t) { return h('span', { style: 'display:block;margin:4px 0' }, [L.E(t)]); }); },
    liste: function (l) { return h('ul', {}, l.map(function (t) { return h('li', {}, t); })); },

    // Lettre qui désigne le nombre inconnu, puis nom du calcul (jamais O, ni la même lettre en majuscule).
    lettre: function (alea) { return alea.un(['a', 'b', 'c', 'x', 'y', 'z']); },
    nom: function (alea, sauf) { return alea.un('ABCDEFGHIJKLMNPQRSTUVWXYZ'.split('').filter(function (n) { return (sauf || []).indexOf(n.toLowerCase()) < 0; })); },
    // Recommence le tirage jusqu'à ce que la condition soit vraie.
    jusqua: function (tirage, condition) { let t; do t = tirage(); while (!condition(t)); return t; },

    par: function (n) { return n < 0 ? '(' + n + ')' : String(n); },          // (-3) dans un calcul
    plus: function (n) { return n < 0 ? ' - ' + -n : ' + ' + n; },            // terme ajouté : + 3 ou - 3
    monome: function (k, lettres) { return k === 1 ? lettres : k === -1 ? '-' + lettres : k + lettres; }, // x, -x, 3x

    // Entier relatif écrit par l'élève -> { code: 'vide' | 'ecriture' | '', valeur (nombre exact) }.
    // Parenthèses facultatives, 1234 et 1 234 acceptés, zéros du début sans importance.
    entier: function (brut) {
      const t = brut.trim(), m = /^\((.*)\)$/.exec(t);
      if (!t) return { code: 'vide', valeur: null };
      const lu = MEP.lireNombre(m ? m[1] : t);
      return !lu.valeur || lu.code === 'espaces' || /,/.test(t) ? { code: 'ecriture', valeur: null } : { code: '', valeur: lu.valeur };
    },
    // Plusieurs entiers à la fois : { champ: attendu } -> { code, fautes }.
    entiers: function (r, attendus) {
      const noms = Object.keys(attendus), lus = {};
      noms.forEach(function (n) { lus[n] = L.entier(r[n]); });
      const mal = function (c) { return noms.filter(function (n) { return lus[n].code === c; }); };
      if (mal('vide').length) return { code: mal('vide').length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      if (mal('ecriture').length) return { code: 'ecriture', fautes: mal('ecriture') };
      const fautes = noms.filter(function (n) { return !lus[n].valeur.egale(attendus[n]); });
      return { code: fautes.length ? 'faux' : 'juste', fautes: fautes };
    },
    saisir: function (n) { return MEP.saisi(MEP.nb(n)); },

    /* ---------- Fractions (série 1, exercices 4 et 5) ---------- */

    // Quotient exact -> écriture ; f(q, true) : entre parenthèses s'il est négatif.
    f: function (q, par) {
      const t = q.den === BigInt(1) ? String(q.num) : '{' + q.num + '/' + q.den + '}';
      return par && q.num < BigInt(0) ? '(' + t + ')' : t;
    },
    // a/b et c/d au même dénominateur (le plus petit) : [écriture de a/b, écriture de c/d]
    memeDen: function (p, q) {
      const g = pgcd(Number(p.den), Number(q.den)), d = Number(p.den) / g * Number(q.den);
      return [p, q].map(function (v) { const n = Number(v.num) * (d / Number(v.den)); return d === 1 ? String(n) : '{' + n + '/' + d + '}'; });
    },
    // Réponse : un nombre { ent } ou une fraction { num, den }. attendu : quotient exact.
    nombreOuFraction: {
      verifier: function (r, attendu) {
        const e = r.ent.trim(), n = L.entier(r.num), d = L.entier(r.den);
        if (e && (n.code !== 'vide' || d.code !== 'vide')) return 'deux';
        if (e) {
          const lu = MEP.lireNombre(e);
          if (!lu.valeur || lu.code === 'espaces') return 'ecriture';
          return MEP.quotient(lu.valeur, 1).egale(attendu) ? 'juste' : 'faux';
        }
        if (n.code === 'vide' || d.code === 'vide') return n.code === d.code ? 'vide' : 'incomplet';
        if (n.code || d.code) return 'ecriture';
        if (d.valeur.signe() === 0) return 'zero';
        if (d.valeur.signe() < 0) return 'denominateur';
        if (!MEP.quotient(n.valeur, d.valeur).egale(attendu)) return 'faux';
        return d.valeur.egale(MEP.nb(attendu.den)) && attendu.den !== BigInt(1) ? 'juste' : 'simplifie';
      },
      solution: function (q) {
        const n = String(q.num).replace('-', MOINS);
        return q.den === BigInt(1) ? { ent: n, num: '', den: '' } : { ent: '', num: n, den: String(q.den) };
      },
      autresJustes: function (q) { // écriture décimale exacte
        const d = q.den === BigInt(1) ? null : q.decimal();
        return d ? [{ ent: d.texte(0, false), num: '', den: '' }] : [];
      },
      exemples: function (q) {
        const n = Number(q.num), d = Number(q.den), t = function (v) { return String(v).replace('-', MOINS); };
        const s = L.nombreOuFraction.solution(q), autres = L.nombreOuFraction.autresJustes(q).map(function (r) { return [r, 'juste']; });
        return autres.concat([[{ ent: '', num: t(2 * n), den: t(2 * d) }, 'simplifie'], [{ ent: '', num: t(n + d), den: t(d) }, 'faux'], [{ ent: t(n + 200), num: '', den: '' }, 'faux'],
          [{ ent: '', num: t(n), den: '' }, 'incomplet'], [{ ent: '3', num: t(n), den: t(d) }, 'deux'], [{ ent: '', num: t(-n), den: t(-d) }, 'denominateur'],
          [{ ent: '', num: '1', den: '0' }, 'zero'], [{ ent: '3' + MOINS, num: '', den: '' }, 'ecriture'], [s, 'juste']]);
      },
      lignes: function (nom, champ) {
        return [L.p('Complète une seule des deux réponses. Une fraction doit être simplifiée.'),
          h('div', { style: 'display:flex;flex-wrap:wrap;align-items:center' }, [
            h('p', { style: 'margin:6px 24px 6px 0' }, ['Un nombre : ' + nom + ' = ', champ('ent')]),
            h('p', { style: 'margin:6px 0' }, ['ou une fraction : ' + nom + ' = ', MEP.fraction(champ('num'), champ('den'))])
          ])];
      }
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
