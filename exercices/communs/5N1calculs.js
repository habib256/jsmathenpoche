/*
 * 5N1calculs.js — expressions numériques du chapitre 5N1 : écrire, réduire ligne à ligne, compléter, corriger
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « champs » et « nombres ».
// Une expression est un texte sans espace : '53,5−[24÷(20÷4−3)×9−4]'. Tous les calculs sont exacts.
// Une question est { lettre, expr, lignes, sol, … } :
//   lignes      ce que l'élève complète, sans la lettre : '{n1}×5' ; par défaut, une seule case
//   sol         { n1: '7', reponse: '35' } ; une seule case nommée « reponse » donne une réponse simple
//   autres      autres réponses justes, de même forme que sol
//   detail      lignes de la solution détaillée ; par défaut, les règles de priorité appliquées à expr
//   note        phrase écrite avant la solution détaillée
//   piege       résultat obtenu avec une erreur de priorité (fraction exacte, écrite '7/3')
//   global      true : après une erreur, toutes les cases sont marquées (plusieurs réponses possibles)
//   vue         écriture montrée à la place de expr : textes et couples [numérateur, dénominateur]
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const BLANC = String.fromCharCode(160);
  const OPERATION = /(\d+(?:,\d+)?)([×÷+−])(\d+(?:,\d+)?)/;
  const NOMBRES = ['', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept'];

  const C = MEP.calculs = {
    // Nombre d'unités du dernier rang vers l'écriture interne : ec(125, 1) donne '12,5'.
    ec: function (n, d) { return MEP.decimal(n, d || 0).texte(0, false); },
    demi: function (n) { return C.ec(n * 5, 1); }, // n moitiés

    /* ---------- Calcul exact ---------- */

    operer: function (a, op, b) {
      const x = MEP.nb(a), y = MEP.nb(b), r = op === '+' ? x.plus(y) : op === '−' ? x.moins(y) : op === '×' ? x.fois(y) : x.divise(y);
      if (!r) throw new Error('Quotient non décimal : ' + a + op + b);
      return r.texte(0, false);
    },
    // Valeur en fraction exacte, ou null si l'on divise par zéro.
    valeur: function (expr) {
      const l = expr.match(/\d+(?:,\d+)?|[+−×÷()[\]]/g);
      let i = 0;
      const facteur = function () {
        const t = l[i++];
        if (t !== '(' && t !== '[') return MEP.quotient(MEP.nb(t), 1);
        const v = somme();
        i++;
        return v;
      };
      const produit = function () {
        let v = facteur();
        while (l[i] === '×' || l[i] === '÷') {
          const op = l[i++], w = facteur();
          if (op === '÷' && w && w.compare(0) === 0) v = null;
          else v = v && w && (op === '×' ? v.fois(w) : v.divise(w));
        }
        return v;
      };
      const somme = function () {
        let v = produit();
        while (l[i] === '+' || l[i] === '−') { const op = l[i++], w = produit(); v = v && w && (op === '+' ? v.plus(w) : v.moins(w)); }
        return v;
      };
      return somme();
    },
    // Une étape : les calculs prioritaires dans les parenthèses les plus intérieures, sinon dans toute l'expression.
    etape: function (expr) {
      const une = function (s) { return s.replace(OPERATION, function (t, a, op, b) { return C.operer(a, op, b); }); };
      const reduire = function (s) { // sans parenthèses
        if (!/[×÷]/.test(s)) return une(s);
        return s.split(/([+−])/).map(function (t) { return /[×÷]/.test(t) ? une(t) : t; }).join('');
      };
      let r;
      if (/[(\[]/.test(expr)) {
        r = expr.replace(/[(\[]([^()[\]]*)[)\]]/g, function (t, dedans) { const d = reduire(dedans); return /[+−×÷]/.test(d) ? '(' + d + ')' : d; });
      } else r = reduire(expr);
      return r.replace(/\[([^()[\]]*)\]/g, '($1)');
    },
    lignes: function (expr) {
      const l = [expr];
      while (/[+−×÷]/.test(l[l.length - 1])) l.push(C.etape(l[l.length - 1]));
      return l;
    },
    resultat: function (expr) { return C.lignes(expr).pop(); },

    /* ---------- Écriture ---------- */

    // Écriture pour l'élève ; une ligne trop longue ne peut se couper que devant + ou −.
    montrer: function (expr) {
      return expr.replace(/\d+(?:,\d+)?/g, function (n) { return MEP.nb(n).texte((n.split(',')[1] || '').length); })
        .replace(/[×÷]/g, function (s) { return BLANC + s + BLANC; }).replace(/[+−]/g, function (s) { return ' ' + s + BLANC; });
    },
    // Solution détaillée : une ligne par étape.
    redaction: function (lettre, lignes) {
      return MEP.html('span', { style: 'display:block;margin-top:6px;line-height:1.6' }, lignes.map(function (l) {
        return MEP.html('span', { style: 'display:block' }, lettre + ' = ' + C.montrer(l));
      }));
    },
    fractions: function (vue) { // textes et couples [numérateur, dénominateur]
      return vue.map(function (v) {
        if (typeof v !== 'string') return MEP.fraction(C.montrer(v[0]), C.montrer(v[1]));
        if (v === '(' || v === ')') return MEP.html('span', { style: 'font-size:2.2em;line-height:1;vertical-align:middle;font-weight:normal' }, v);
        return C.montrer(v);
      });
    },

    /* ---------- Lecture ---------- */

    // Règles de l'original : 1250 et 1 250 sont acceptés, ainsi que 0,1234 et 0,123 4.
    lire: function (texte) {
      const t = texte.trim();
      if (!t) return { code: 'vide', valeur: null };
      const p = t.split(','), e = p[0], f = p[1];
      if (p.length > 2 || !/^(\d+|\d{1,3}( \d{3})+)$/.test(e) || f !== undefined && !/^(\d+|(\d{3} )+\d{1,3})$/.test(f)) return { code: 'ecriture', valeur: null };
      return { code: /^0[\d ]/.test(e) || f !== undefined && /0$/.test(f) ? 'zeros' : '', valeur: MEP.nb(t) };
    },
    noms: function (q) { return Object.keys(q.sol); },
    objet: function (r) { return typeof r === 'string' ? { reponse: r } : r; },
    // Noms des cases fausses, par rapport à la réponse juste la plus proche.
    fautes: function (q, reponse) {
      const r = C.objet(reponse);
      return [q.sol].concat(q.autres || []).map(function (s) {
        return C.noms(q).filter(function (n) { const lu = C.lire(r[n]); return !lu.valeur || !lu.valeur.egale(s[n]); });
      }).reduce(function (a, b) { return b.length < a.length ? b : a; });
    },
    verifier: function (q, reponse) {
      const r = C.objet(reponse), codes = C.noms(q).map(function (n) { return C.lire(r[n]).code; });
      const vides = codes.filter(function (c) { return c === 'vide'; }).length;
      if (vides) return vides === codes.length ? 'vide' : 'incomplet';
      if (codes.indexOf('ecriture') >= 0) return 'ecriture';
      if (codes.indexOf('zeros') >= 0) return 'zeros';
      if (!C.fautes(q, reponse).length) return 'juste';
      return q.piege && C.estPiege(q, C.lire(r.reponse).valeur) ? 'priorite' : 'faux';
    },
    // Le résultat de l'erreur de priorité, exact ou arrondi au millième.
    estPiege: function (q, n) {
      const f = q.piege.split('/'), p = MEP.quotient(MEP.nb(f[0]), MEP.nb(f[1])), d = p.decimal();
      if (d) return n.egale(d);
      const arrondi = MEP.nb(p.num).fois(2000).plus(MEP.nb(p.den)).euclide(MEP.nb(p.den).fois(2))[0]; // en millièmes
      return n.egale(MEP.decimal(arrondi.entier, 3));
    },
    piege: function (expr) { // '7/3', ou undefined si le calcul est impossible ou négatif
      const v = C.valeur(expr);
      return v && v.compare(0) > 0 ? v.num + '/' + v.den : undefined;
    },

    /* ---------- Champs communs des exercices ---------- */

    vide: function (q) { const n = C.noms(q).length; return n > 1 ? 'Il faut compléter les ' + NOMBRES[n] + ' cases !' : 'Il faut écrire une réponse !'; },
    faux: function (q, r) {
      const n = C.noms(q).length > 1 && !q.global ? C.fautes(q, r).length : 0;
      return !n ? 'Faux !' : (n === 1 ? 'Une erreur' : NOMBRES[n][0].toUpperCase() + NOMBRES[n].slice(1) + ' erreurs') + ' !';
    },
    saisie: function (q) {
      const champs = {}, l = C.noms(q);
      l.forEach(function (n, i) { champs[n] = { max: 9, etiquette: l.length > 1 ? 'Case ' + (i + 1) : 'Ta réponse' }; });
      return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs };
    },
    // Une ligne avec ses cases : '{n1}×5'.
    ligne: function (debut, texte, champ) {
      return MEP.html('p', { style: 'margin:8px 0' }, [debut].concat(texte.split(/\{(\w+)\}/).map(function (t, i) {
        return i % 2 ? champ(t) : C.montrer(t).replace(/[(\[]$/, '$&' + BLANC).replace(/^[)\]]/, BLANC + '$&'); // une parenthèse ne touche pas la case
      }))
        .filter(function (t) { return t !== ''; }));
    },
    consigne: function (texte) {
      return function (q, champ) {
        const l = [MEP.html('p', {}, typeof texte === 'function' ? texte(q) : texte)];
        l.push(MEP.html('p', { style: 'margin:8px 0' }, [q.lettre + ' = '].concat(q.vue ? C.fractions(q.vue) : C.montrer(q.expr))));
        return l.concat((q.lignes || ['{reponse}']).map(function (t) { return C.ligne(q.lettre + ' = ', t, champ); }));
      };
    },
    solution: function (q) {
      const s = {};
      C.noms(q).forEach(function (n) { s[n] = MEP.saisi(q.sol[n]); });
      return C.noms(q).length === 1 ? s.reponse : s;
    },
    autresJustes: function (q) {
      return (q.autres || []).map(function (a) { const s = {}; C.noms(q).forEach(function (n) { s[n] = MEP.saisi(a[n]); }); return s; });
    },
    explication: function (q) { return (q.note ? [q.note] : []).concat(C.redaction(q.lettre, q.detail || C.lignes(q.expr))); },
    exemples: function (q) {
      const s = C.solution(q), mal = [[',5', 'ecriture'], ['12 5', 'ecriture'], ['5,', 'ecriture'], ['05', 'zeros'], ['5,0', 'zeros'], ['98765', 'faux']];
      if (typeof s === 'string') {
        const l = mal.concat([[s.replace(/ /g, ''), 'juste']]);
        if (q.piege && C.verifier(q, C.resultatPiege(q)) !== 'juste') l.push([C.resultatPiege(q), 'priorite']);
        return l;
      }
      const l = [], n = C.noms(q);
      mal.forEach(function (m) { const r = Object.assign({}, s); r[n[0]] = m[0]; l.push([r, m[1]]); });
      const r = Object.assign({}, s), f = {};
      r[n[1]] = '';
      n.forEach(function (x) { f[x] = '98765'; });
      return l.concat([[r, 'incomplet'], [f, 'faux']], C.autresJustes(q).map(function (a) { return [a, 'juste']; }));
    },
    resultatPiege: function (q) {
      const f = q.piege.split('/'), p = MEP.quotient(MEP.nb(f[0]), MEP.nb(f[1])), d = p.decimal();
      return MEP.saisi(d || MEP.decimal(MEP.nb(p.num).fois(2000).plus(MEP.nb(p.den)).euclide(MEP.nb(p.den).fois(2))[0].entier, 3));
    },
    // Toutes les questions d'une partie : expressions, ou questions incomplètes.
    serie: function (liste) {
      return liste.map(function (q, i) {
        q = typeof q === 'string' ? { expr: q } : q;
        q.lettre = 'ABCDEFGHIJ'[i];
        if (!q.sol) q.sol = { reponse: C.resultat(q.expr) };
        return q;
      });
    },
    marquees: function (q, r) { return q.global ? C.noms(q) : C.fautes(q, r); },

    /* ---------- Aide ---------- */

    // l : textes, ou exemples [lettre, lignes ou expression, commentaire].
    aide: function (l) {
      return function (zone) {
        l.forEach(function (x) {
          if (typeof x === 'string') { zone.append(MEP.html('p', {}, x)); return; }
          zone.append(MEP.html('div', { style: 'margin:10px 0;padding:6px 12px;border-left:4px solid #1f4e79' },
            [C.redaction(x[0], typeof x[1] === 'string' ? C.lignes(x[1]) : x[1])].concat(x[2] ? MEP.html('p', { style: 'margin:6px 0 0' }, x[2]) : [])));
        });
      };
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
