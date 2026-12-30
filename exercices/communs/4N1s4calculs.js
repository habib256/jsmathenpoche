/*
 * 4N1s4calculs.js — calculs sur les relatifs (4N1, séries 4 et 5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const e = function (n) { return n < 0 ? '−' + -n : String(n); }; // −3
  const p = function (n) { return n < 0 ? '(' + e(n) + ')' : String(n); }; // (−3)
  const s = function (n) { return (n < 0 ? '−' : '+') + Math.abs(n); }; // + 3 ou − 3, à la suite d'un calcul
  const NOMBRES = ['', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !', 'Cinq erreurs !', 'Six erreurs !', 'Sept erreurs !'];

  // Tire a jusqu'à ce que la condition soit vraie.
  const jusqua = function (tirer, bon) { for (;;) { const x = tirer(); if (bon(x)) return x; } };

  const C = MEP.calculs4N1 = {
    e: e, p: p, s: s, jusqua: jusqua,
    REMARQUES: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    // Messages e1, e2… : nombre d'erreurs.
    ERREURS: NOMBRES.reduce(function (o, t, i) { if (i) o['e' + i] = t; return o; }, {}),
    TOUCHES: '1234567890'.split('').concat(['+', '−']),
    // Lit un nombre relatif : { code, valeur (entier JavaScript ou NaN) }.
    lire: function (texte) {
      const l = MEP.sommesRelatifs.lire(texte);
      return { code: l.code, valeur: l.valeur ? Number(MEP.saisi(l.valeur).replace('−', '-').replace(/\s/g, '').replace(',', '.')) : NaN };
    },
    // Un seul nombre attendu.
    verifier: function (r, v) { const l = C.lire(r); return l.code || (l.valeur === v ? 'juste' : 'faux'); },
    exemples: function (v) { return [[MEP.saisi(v + 1), 'faux'], [MEP.saisi(-v - 1), 'faux'], ['−−3', 'ecriture'], ['012', 'zeros']].concat(v > 0 ? [['+' + v, 'juste']] : []); },
    // Plusieurs nombres attendus, t : { nom: entier }. Codes : vide, incomplet, ecriture, zeros, e1, e2… ou juste.
    fautes: function (r, t) { return Object.keys(t).filter(function (n) { return C.lire(r[n]).valeur !== t[n]; }); },
    verifierTout: function (r, t) { return MEP.sommesRelatifs.lireTout(r, Object.keys(t)).code || MEP.sommesRelatifs.compter(C.fautes(r, t).length); },
    solutionDe: function (t) { return Object.keys(t).reduce(function (o, n) { o[n] = MEP.saisi(t[n]); return o; }, {}); },
    exemplesTout: function (t) {
      const j = C.solutionDe(t), noms = Object.keys(t), avec = function (o) { return Object.assign({}, j, o); }, faux = {};
      const seul = function (v) { const o = {}; o[noms[0]] = v; return avec(o); };
      return noms.map(function (n, i) { faux[n] = MEP.saisi(t[n] + 1); return [avec(faux), 'e' + (i + 1)]; }).concat([[seul(''), 'incomplet'], [seul('−−3'), 'ecriture'], [seul('012'), 'zeros']]);
    },
    // Une phrase par paragraphe.
    phrases: function (l) { return l.map(function (t) { return MEP.html('p', {}, t); }); },
    // Lignes d'un calcul, signes = alignés : le calcul, puis ses étapes.
    lignes: function (nom, etapes, champ) { return MEP.lignesFormules(etapes.map(function (t) { return [nom, t]; }), champ); },

    // Règles, avec un exemple par cas.
    regleSomme: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, h('strong', {}, 'Pour additionner deux nombres relatifs :')), h('ul', {}, [
        l('de même signe, on garde ce signe et on ajoute les distances à zéro : −13 + (−4) = −17 ;'),
        l('de signes contraires, on prend le signe du nombre qui a la plus grande distance à zéro et on soustrait les distances à zéro : −13 + (+4) = −9 et 13 + (−4) = 9.')]));
    },
    regleProduit: function (zone, quotient) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, h('strong', {}, 'Pour multiplier ' + (quotient ? 'ou diviser ' : '') + 'deux nombres relatifs, on ' + (quotient ? 'multiplie ou on divise' : 'multiplie') + ' les distances à zéro :')), h('ul', {}, [
        l('de même signe, le résultat est positif : −13 × (−4) = 52' + (quotient ? ' et −12 ÷ (−4) = 3' : '') + ' ;'),
        l('de signes contraires, le résultat est négatif : −13 × (+4) = −52' + (quotient ? ' et 12 ÷ (−4) = −3' : '') + '.')]));
    },
    reglePriorites: function (zone, carre) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, h('strong', {}, 'Ordre des opérations :')), h('ol', {}, [l('les calculs entre parenthèses, en commençant par les plus intérieures ;')].concat(carre ? l('les carrés : (−3)² = (−3) × (−3) = 9, mais −3² = −(3 × 3) = −9 ;') : [],
        l('les multiplications et les divisions, de gauche à droite ;'), l('les additions et les soustractions, de gauche à droite.'))));
    },

    // Somme ou produit de deux relatifs ; q : { a, b, op: '+' ou '×' }.
    ecrire: function (q, op) { return e(q.a) + ' ' + (op || q.op) + ' (' + s(q.b) + ')'; },
    valeur: function (q) { return q.op === '+' ? q.a + q.b : q.a * q.b; },
    // Dix nombres différents par liste : premiers de debut à debut + 9, seconds de 1 à 10.
    series: function (alea, debut) {
      const suite = function (d) { return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return i + d; }); };
      return { n: alea.melange(suite(debut)), m: alea.melange(suite(1)) };
    },
    paire: function (numero, alea, partie, distincts, op) {
      const m = partie.serie.m[numero - 1];
      let n = partie.serie.n[numero - 1];
      if (distincts && n === m) n = m + 1; // jamais une somme nulle
      return { a: n * alea.signe(), b: m * alea.signe(), op: op || alea.un(['+', '×']) };
    },
    expliquer: function (q) {
      if (q.op === '+') return 'C’est une addition. ' + MEP.sommesRelatifs.expliquerDeux(q.a, q.b);
      const a = Math.abs(q.a), b = Math.abs(q.b), m = q.a * q.b > 0;
      return 'C’est une multiplication. Les deux nombres sont ' + (m ? 'de même signe : le produit est positif' : 'de signes contraires : le produit est négatif') + '. On multiplie les distances à zéro : ' + a + ' × ' + b + ' = ' + a * b + '. Le résultat est ' + e(q.a * q.b) + '.';
    },
    // Erreur reconnue d'après la distance à zéro d, ou ''.
    confusion: function (q, d) {
      const a = Math.abs(q.a), b = Math.abs(q.b), meme = q.a * q.b > 0;
      if (q.op === '×') return d === a + b || d === Math.abs(a - b) ? 'confusion' : '';
      return d === a * b ? 'confusion' : meme && d === Math.abs(a - b) ? 'soustrait' : !meme && d === a + b ? 'ajoute' : '';
    },
    MESSAGES: { confusion: 'Attention de ne pas confondre l’addition et la multiplication !', soustrait: 'Tu soustrais les distances à zéro au lieu de les additionner !', ajoute: 'Tu additionnes les distances à zéro au lieu de les soustraire !' },

    // Calculs avec priorités, rangés par difficulté : 1 à 4, puis 5 à 8, puis 9 à 12. r(a, b) : entier au hasard.
    ordre: function (alea) { return [alea.entier(1, 4)].concat(alea.parmi(2, [5, 6, 7, 8]), alea.parmi(2, [9, 10, 11, 12])); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
