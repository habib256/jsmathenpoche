/*
 * 4N2s5etapes.js — calculs de fractions détaillés étape par étape (4N2, séries 6 et 7)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « exercices/communs/4N2s5calculs ».
// Un calcul est un arbre : fraction [n, d], somme { s: ['+', '−', …], t: [arbres] }, produit ou quotient { o: '×' | '÷' | '/', g, d } ; « / » est une grande barre.
(function (racine) {
  'use strict';
  const MEP = racine.MEP, D = MEP.divisions4N2;
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const feuille = function (x) { return Array.isArray(x); };
  const ppcm = function (a, b) { return a * b / D.pgcd(a, b); };

  const E = MEP.etapes4N2 = {
    // E.somme(a, '−', b, '+', c)
    somme: function () { const l = Array.prototype.slice.call(arguments); return { s: ['+'].concat(l.filter(function (x, i) { return i % 2; })), t: l.filter(function (x, i) { return i % 2 === 0; }) }; },
    produit: function (g, d) { return { o: '×', g: g, d: d }; },
    quotient: function (g, d) { return { o: '÷', g: g, d: d }; },
    barre: function (g, d) { return { o: '/', g: g, d: d }; },
    ppcm: ppcm,

    ecrire: function (x) {
      if (feuille(x)) return D.fr(x);
      if (x.t) return x.t.map(function (t, i) { const e = E.ecrire(t), par = i && (t.t || feuille(t) && t[1] === 1 && t[0] < 0); return (i ? x.s[i] : '') + (par ? '(' + e + ')' : e); }).join('');
      const g = E.ecrire(x.g), d = E.ecrire(x.d);
      if (x.o === '/') return '(' + g + ')/(' + d + ')';
      return (x.g.t ? '(' + g + ')' : g) + x.o + (feuille(x.d) ? D.facteur(x.d) : x.d.o === '/' ? d : '(' + d + ')');
    },
    // Valeur exacte [n, d] simplifiée ; null pour une division par 0.
    valeur: function (x) {
      if (feuille(x)) return D.reduire(x);
      const l = (x.t || [x.g, x.d]).map(E.valeur);
      if (l.some(function (v) { return !v; })) return null;
      if (x.t) return l.reduce(function (a, b, i) { return D.reduire([a[0] * b[1] + (x.s[i] === '−' ? -1 : 1) * b[0] * a[1], a[1] * b[1]]); }, [0, 1]);
      if (x.o === '×') return D.reduire([l[0][0] * l[1][0], l[0][1] * l[1][1]]);
      return l[1][0] ? D.reduire([l[0][0] * l[1][1], l[0][1] * l[1][0]]) : null;
    },
    inverse: function (f) { return f[0] < 0 ? [-f[1], -f[0]] : [f[1], f[0]]; },
    // Un résultat à simplifier avant de continuer : { brut: [n, d] } n'existe que pendant un pas.
    pas: function (x) {
      if (feuille(x)) return x.brut ? D.reduire(x) : x;
      const enfants = x.t || [x.g, x.d], commun = function (l) { return l.reduce(function (a, f) { return ppcm(a, f[1]); }, 1); };
      // Dans une somme, on ne simplifie pas une fraction qui a déjà le dénominateur commun le plus simple.
      const prets = enfants.every(feuille) && (enfants.every(function (e) { return !(e.brut && E.reductible(e)); }) || !!x.t && commun(enfants) === commun(enfants.map(D.reduire)));
      if (!prets) {
        const l = enfants.map(E.pas);
        return x.t ? { s: x.s, t: l } : { o: x.o, g: l[0], d: l[1] };
      }
      let r;
      if (x.t) {
        const m = x.t.reduce(function (a, f) { return ppcm(a, f[1]); }, 1);
        if (!x.t.every(function (f) { return f[1] === m; })) return { s: x.s, t: x.t.map(function (f) { return [f[0] * m / f[1], m]; }) };
        r = [x.t.reduce(function (a, f, i) { return a + (x.s[i] === '−' ? -1 : 1) * f[0]; }, 0), m];
      } else if (x.o === '×') r = [x.g[0] * x.d[0], x.g[1] * x.d[1]];
      else return { o: '×', g: x.g, d: E.inverse(x.d) };
      r.brut = true;
      return r;
    },
    reductible: function (f) { return D.pgcd(f[0], f[1]) !== 1 && f[1] !== 1; },
    // Toutes les écritures successives, de l'expression au résultat simplifié.
    suite: function (x) {
      const l = [E.ecrire(x)];
      for (let i = 0; i < 30; i++) {
        x = E.pas(x);
        const t = feuille(x) ? D.n(x[0]) + (x[1] === 1 ? '' : '/' + x[1]) : E.ecrire(x);
        if (t !== l[l.length - 1]) l.push(t);
        if (feuille(x) && !E.reductible(x)) break;
      }
      const fin = D.simple(E.valeur(x));
      if (l[l.length - 1] !== fin) l.push(fin);
      return l;
    },
    /* ---------- Étape à trous : fractions à compléter dans un calcul ---------- */

    // e : { titre, consigne, texte: '({a}/{b}+{c}/{d})×2/3', l: [[case du numérateur, case du dénominateur, valeur [n, d], bonne écriture [n, d]], …],
    //       communs: cases des dénominateurs à rendre égaux, produit: [i, j] fractions jugées par leur seul produit, moins: touche − }
    lireCase: function (t) { return t.replace(/−/g, '-').split('×').reduce(function (a, x) { return a * Number(x); }, 1); },
    juger: function (e, r) {
      const noms = [];
      e.l.forEach(function (f) { noms.push(f[0], f[1]); });
      const vides = noms.filter(function (n) { return !r || !r[n]; }), garder = function (motif) { return noms.filter(function (n) { return motif(r[n]); }); };
      if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      const mal = garder(function (t) { return !/^−?\d+(×\d+)*$/.test(t); }), zeros = garder(function (t) { return /(^|\D)0\d/.test(t); });
      if (mal.length) return { code: 'ecriture', fautes: mal };
      if (zeros.length) return { code: 'zeros', fautes: zeros };
      const v = {}, nulles = [];
      noms.forEach(function (n) { v[n] = E.lireCase(r[n]); });
      e.l.forEach(function (f) { if (!v[f[1]]) nulles.push(f[1]); });
      if (nulles.length) return { code: 'denominateur_nul', fautes: nulles };
      const seuls = e.produit || [], fautes = [];
      e.l.forEach(function (f, i) { if (seuls.indexOf(i) < 0 && !D.egales(v[f[0]], v[f[1]], f[2])) fautes.push(f[0], f[1]); });
      if (seuls.length) {
        const x = e.l[seuls[0]], y = e.l[seuls[1]];
        if (!D.egales(v[x[0]] * v[y[0]], v[x[1]] * v[y[1]], [x[2][0] * y[2][0], x[2][1] * y[2][1]])) fautes.push(x[0], x[1], y[0], y[1]);
      }
      if (fautes.length) return { code: 'faux', fautes: fautes };
      if (e.communs && e.communs.some(function (n) { return v[n] !== v[e.communs[0]]; })) return { code: 'communs', fautes: e.communs };
      return { code: 'juste', fautes: [] };
    },
    remplir: function (e, r) { return e.texte.replace(/\{(\w+)\}/g, function (t, n) { return /^\d+$/.test(r[n]) ? r[n] : '(' + r[n] + ')'; }); },
    bonne: function (e) { const r = {}; e.l.forEach(function (f) { r[f[0]] = D.n(f[3][0]); r[f[1]] = D.n(f[3][1]); }); return r; },
    tempsTrous: function (nom, e) {
      const champs = {}, bon = E.bonne(e);
      e.l.forEach(function (f, i) { champs[f[0]] = { etiquette: 'Numérateur ' + (i + 1), passe: { '/': f[1] } }; champs[f[1]] = { etiquette: 'Dénominateur ' + (i + 1) }; });
      return {
        titre: e.titre, echec: 'clore', essais: 2,
        remarques: { vide: 'Il faut compléter le calcul !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
        messages: { denominateur_nul: D.MESSAGES.denominateur_nul, communs: 'Faux ! Les fractions doivent avoir un dénominateur commun !', faux: 'Faux !' },
        consigne: function (q, champ) { return [D.p(e.consigne), h('p', {}, [nom + ' = ', MEP.formule(e.texte, champ)])]; },
        saisie: { type: 'champs', touches: D.CHIFFRES.concat('×', e.moins ? ['−'] : []), max: 6, champs: champs },
        verifier: function (q, r) { return E.juger(e, r).code; },
        fautes: function (q, r) { return E.juger(e, r).fautes; },
        solution: function () { return bon; },
        autresJustes: function () {
          const r = Object.assign({}, bon);
          e.l.forEach(function (f, i) { if (!e.communs || e.communs.indexOf(f[1]) >= 0) { r[f[0]] = D.n(2 * f[3][0]); r[f[1]] = '2×' + f[3][1]; } });
          return e.l.some(function (f) { return f[3][1] < 0; }) ? [] : [r];
        },
        exemples: function () {
          const change = function (o) { return Object.assign({}, bon, o); }, f = e.l[0], g = e.l[e.l.length - 1], l = [];
          const o = {}; o[f[0]] = D.n(f[3][0] + (f[3][0] === -1 ? 2 : 1)); l.push([change(o), 'faux']);
          const z = {}; z[f[1]] = '0'; l.push([change(z), 'denominateur_nul']);
          const v = {}; v[g[1]] = ''; l.push([change(v), 'incomplet']);
          const y = {}; y[f[0]] = '0' + Math.abs(f[3][0]); l.push([change(y), 'zeros']);
          const x = {}; x[f[0]] = '×'; l.push([change(x), 'ecriture']);
          if (e.communs) { const c = {}; c[f[0]] = D.n(2 * f[3][0]); c[f[1]] = D.n(2 * f[3][1]); l.push([change(c), 'communs']); }
          return l;
        },
        explication: function () { return [e.raison ? D.p(e.raison) : '', D.bloc(nom + '=' + E.remplir(e, bon))]; }
      };
    },

    /* ---------- Un seul résultat à écrire : { x, nom } ---------- */

    // Fonctions communes aux exercices dont la réponse est la valeur simplifiée de q.x.
    verifier: function (q, r) { return D.verifierResultat(r, E.valeur(q.x)); },
    solution: function (q) { return D.simple(E.valeur(q.x)); },
    autresJustes: function (q) { const f = E.valeur(q.x), d = D.decimal(f); return (d ? [d] : []).concat(f[0] < 0 && f[1] !== 1 ? ['−(' + -f[0] + '/' + f[1] + ')'] : []); },
    exemples: function (q) { return D.exemplesResultat(E.valeur(q.x)); },

    /* ---------- Une fraction dans deux cases ---------- */

    // f : [n, d], r : { num, den }
    verifierFraction: function (f, r) {
      const s = D.reduire(f);
      return D.cases(r, ['num', 'den'], function (v) { return { code: !v.den ? 'denominateur_nul' : !D.egales(v.num, v.den, s) ? 'faux' : v.den === s[1] ? 'juste' : 'non_simplifie' }; }).code;
    },
    solutionFraction: function (f) { const s = D.reduire(f); return { num: String(s[0]), den: String(s[1]) }; },
    exemplesFraction: function (f) {
      const s = D.reduire(f), r = function (n, d) { return { num: String(n), den: String(d) }; };
      return [[r(s[0], ''), 'incomplet'], [r(s[0], 0), 'denominateur_nul'], [r(3 * s[0], 3 * s[1]), 'non_simplifie'], [r(s[0] + 1, s[1]), 'faux'], [r('0' + s[0], s[1]), 'zeros']];
    },
    saisieFraction: function () { return { type: 'champs', touches: D.CHIFFRES, max: 4, champs: { num: { etiquette: 'Numérateur', passe: { '/': 'den' } }, den: { etiquette: 'Dénominateur' } } }; },

    aideProblemes: function (zone) {
      const p = D.p, e = D.ensemble;
      zone.append(p('Lis bien de quoi on prend une fraction : de la quantité totale, ou seulement du reste.'),
        p(['La quantité totale correspond à 1. Si on en a pris ', e('5/13'), ', il en reste ', e('1−5/13=8/13'), '.']),
        p(['Prendre une fraction d’une quantité, c’est multiplier. ', e('3/7'), ' de ce reste, c’est ', e('3/7×8/13=24/91'), ' de la quantité totale.']),
        p(['Avec des pourcentages, c’est pareil : ', e('23 "%"=23/100'), ', et 10 % de 40 %, c’est ', e('10/100×40/100=4/100'), ', c’est-à-dire 4 %.']));
    },
    aideCalculs: function (zone) {
      const p = D.p, l = MEP.lignesFormules;
      zone.append(p('On calcule d’abord les parenthèses, puis les multiplications et les divisions, et enfin les additions et les soustractions. Dans une fraction, on calcule d’abord le numérateur et le dénominateur.'),
        p('Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux :'), l([['K', '3/13×5/14'], ['', '15/182']]),
        p('Pour diviser par une fraction, on multiplie par son inverse :'), l([['L', '3/13÷5/14'], ['', '3/13×14/5']]),
        p('Pour additionner ou soustraire deux fractions, on les réduit au même dénominateur :'), l([['M', '3/13−5/26'], ['', '6/26−5/26'], ['', '1/26']]));
    },

    // Les mêmes, en lignes alignées, après d'autres écritures éventuelles (« avant »).
    lignes: function (nom, x, avant) { return MEP.lignesFormules((avant || []).concat(E.suite(x)).map(function (t, i) { return [i ? '' : nom, t]; })); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
