/*
 * 5N2fractions.js — ce que partagent les exercices sur les fractions de 5e (5N2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres » et « exercices/communs/6N4fractions ». Styles : 5N2fractions.css.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = MEP.fractions;
  const h = function (b, a, c) { return MEP.html(b, a, c); };

  const C = MEP.fractions5 = {
    SIGNES: ['<', '=', '>'],
    // Lettre qui nomme le calcul : A = … ; jamais I ni O, qui ressemblent à 1 et à 0.
    lettre: function (alea) { return alea.un('ABCDEFGHJKLMNPQRSTUVWXYZ'.split('')); },
    // Une ligne de calcul, qui ne se coupe pas.
    ligne: function (lettre, contenu) { return h('p', { 'class': 'calcul5' }, h('span', { style: 'white-space:nowrap' }, (lettre ? [lettre + ' = '] : []).concat(contenu))); },
    // Un terme : fraction, ou entier si le dénominateur est 1.
    terme: function (n, d) { return d === 1 ? F.texte(n) : F.fr(n, d); },
    signe: function (plus) { return plus ? ' + ' : ' − '; },
    egales: function (a, b, c, d) { return b !== 0 && d !== 0 && a * d === b * c; }, // a/b = c/d, en entiers
    // « = 3/4 » ou « = 5 » si a/b se simplifie, sinon rien.
    simplifiee: function (a, b) { const g = F.pgcd(a, b); return g === 1 ? [] : [' = ', C.terme(a / g, b / g)]; },

    /* ---------- Lecture d'un calcul à trous ---------- */

    REMARQUES: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    MESSAGES: { faux: 'Faux !', resultat: 'Le début est juste, mais pas le résultat !', zero: 'Faux ! Il est interdit de diviser par 0 !' },
    avec: function (a, b) { return Object.assign({}, a, b); },
    // noms : cases à lire ; bas : celles qui sont des dénominateurs ; fin : celles du résultat ;
    // regle(v) : { fautes: [noms des cases fausses], code: code propre, facultatif }.
    examiner: function (r, noms, bas, fin, regle) {
      const v = {}, vides = noms.filter(function (n) { return !r[n]; });
      if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      const zeros = noms.filter(function (n) { return /^0\d/.test(r[n]); });
      if (zeros.length) return { code: 'zeros', fautes: zeros };
      noms.forEach(function (n) { v[n] = Number(r[n]); });
      const nuls = bas.filter(function (n) { return v[n] === 0; });
      if (nuls.length) return { code: 'zero', fautes: nuls };
      const j = regle(v);
      if (!j.fautes.length) return { code: j.code || 'juste', fautes: [] };
      return { code: j.code || (noms.length > fin.length && j.fautes.every(function (n) { return fin.indexOf(n) >= 0; }) ? 'resultat' : 'faux'), fautes: j.fautes };
    },
    // Deux cases dont l'ordre ne compte pas (somme, produit) : celles qui sont fausses.
    paire: function (v, x, y, a, b, ordonne) {
      if (v[x] === a && v[y] === b || !ordonne && v[x] === b && v[y] === a) return [];
      const f = (v[x] === a ? [] : [x]).concat(v[y] === b ? [] : [y]);
      const g = ordonne ? f : (v[x] === b ? [] : [x]).concat(v[y] === a ? [] : [y]);
      return g.length < f.length ? g : f;
    },
    ecrire: function (o) { const r = {}; Object.keys(o).forEach(function (n) { r[n] = String(o[n]); }); return r; },
    saisie: function (noms, max) { return { type: 'champs', touches: MEP.TOUCHES.entier, champs: F.champs(noms, max || 3) }; },

    // Résultat n/d comparé à a/b : cases fausses.
    fin: function (v, n, d, a, b) { return C.egales(v[n], v[d], a, b) ? [] : v[d] === b ? [n] : v[n] === a ? [d] : [n, d]; },
    // « Remarque : … peut se simplifier », ou rien.
    remarque: function (nom, a, b) { return F.pgcd(a, b) === 1 ? [] : F.p(['Remarque : ', F.ensemble([nom, ' peut se simplifier : ', nom].concat(C.simplifiee(a, b))), '.']); },
    calculs: function (lettre, lignes) { return h('div', {}, lignes.map(function (l) { return C.ligne(lettre, l); })); },

    /* ---------- Règles à compléter avec des étiquettes ---------- */

    NOMS: { den: 'dénominateur', nombre: 'nombre', quotient: 'quotient', num: 'numérateur', reste: 'reste', diviseur: 'diviseur', facteur: 'facteur' },
    // pluriels : { x: true, y: false } ; article écrit devant chaque place, dans la phrase.
    etiquettes: function (ordre, pluriels) {
      return { type: 'etiquettes', cibles: Object.keys(pluriels), etiquettes: ordre.map(function (n) { return [n, C.NOMS[n] + '(s)']; }),
        libelle: function (id, place) { return C.NOMS[id] + (pluriels[place] ? 's' : ''); } };
    },
    verifierPhrase: function (r, attendu) {
      const places = Object.keys(attendu), vides = places.filter(function (p) { return !r[p]; }).length;
      return vides ? vides === places.length ? 'videPhrase' : 'incompletPhrase' : places.every(function (p) { return r[p] === attendu[p]; }) ? 'juste' : 'faux';
    },
    REMARQUES_PHRASE: { videPhrase: 'Tu dois placer deux étiquettes !', incompletPhrase: 'La phrase est incomplète !' },

    /* ---------- Problèmes dont la réponse est une fraction { num, den } ---------- */

    fraction: {
      REMARQUES: { vide: 'Il faut écrire une réponse !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
      verifier: function (r, a, b) {
        if (!r.num || !r.den) return r.num ? 'sansDen' : r.den ? 'sansNum' : 'vide';
        if (/^0\d/.test(r.num) || /^0\d/.test(r.den)) return 'zeros';
        if (Number(r.den) === 0) return 'zero';
        return C.egales(Number(r.num), Number(r.den), a, b) ? 'juste' : 'faux';
      },
      vaut: function (r, a, b) { return C.egales(Number(r.num), Number(r.den), a, b); },
      saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { num: { max: 4, etiquette: 'Numérateur' }, den: { max: 4, etiquette: 'Dénominateur' } } },
      exemples: function (a, b) {
        const e = function (n, d) { return { num: String(n), den: String(d) }; };
        return [[e(a, 0), 'zero'], [e(2 * a, 2 * b), 'juste'], [e(a, ''), 'sansDen'], [e('', b), 'sansNum'], [e('0' + a, b), 'zeros']];
      }
    },

    /* ---------- Dessins ---------- */

    // Case d'un partage : blanche, ou coloriée et hachurée.
    part: function (parent, x, y, l, k, couleur, sens) {
      const COULEURS = { orange: ['#f3b84b', '#8a4b00'], bleu: ['#a9cdf2', '#12507f'], rouge: ['#f6b1ac', '#8c1c13'], clair: ['#fbe6bd', '#fbe6bd'] };
      const c = COULEURS[couleur], r = MEP.svg('rect', { x: x, y: y, width: l, height: k, style: 'fill:' + (c ? c[0] : '#fff') + ';stroke:#1c2733;stroke-width:2;vector-effect:non-scaling-stroke' }, parent);
      if (c && sens) MEP.svg('path', { d: sens === '/' ? 'M' + (x + 4) + ' ' + (y + k - 4) + 'L' + (x + l - 4) + ' ' + (y + 4) : 'M' + (x + 4) + ' ' + (y + 4) + 'L' + (x + l - 4) + ' ' + (y + k - 4), style: 'pointer-events:none;stroke:' + c[1] + ';stroke-width:2;vector-effect:non-scaling-stroke' }, parent);
      return r;
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
