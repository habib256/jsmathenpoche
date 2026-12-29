/*
 * 5N4litteral.js — réponses littérales : simplifier, développer, réduire (5N4, séries 2 et 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  /*
   * Une question : {
   *   enonce, note        textes ; « _a_ » : a en italique
   *   lignes              écritures en ligne (syntaxe.js) où {nom} est un champ
   *   champs              { nom: { v: attendu, genre } }, dans l'ordre de l'écran ; genres :
   *                       'nombre' (entier), 'facteur' (nombre ou lettre), 'produit' (ne pas développer), 'puissance' (ne pas calculer), 'libre' (toute écriture égale),
   *                       'decimal', 'rectangle' (nom, avec lettres) ; fois: true : signes × tolérés ;
   *                       sans genre : écriture développée et réduite
   *   echange             groupes de champs que l'on peut permuter : [['s1', 's2']]
   *   ensemble            calculs jugés ensemble : [{ noms: ['s1', 's2'], calcul: '{s1}×{s2}', v: '3×5' }]
   *   lettres, avec, sans touches du pavé
   *   correction          phrases ou écritures (« = … »)
   * }
   */
  const L = MEP.litteral5N4 = {
    LETTRES: ['a', 'b', 'c', 'x', 'y', 'z'],
    // Nom du calcul (jamais I, J, M ni O).
    nom: function (alea) { return alea.un('DEFGHKLNPQRSTUVW'.split('')); },
    jusqua: function (tirage, condition) { let t; do t = tirage(); while (!condition(t)); return t; },
    // Terme ajouté : +3 ou −3.
    plus: function (n) { return (n < 0 ? '−' : '+') + Math.abs(n); },

    // Somme écrite à partir de termes [coefficient, lettre] ; les termes nuls et les facteurs 1 disparaissent.
    somme: function (termes) {
      const t = termes.filter(function (m) { return m[0]; }).map(function (m, i) { return (m[0] < 0 ? '−' : i ? '+' : '') + (Math.abs(m[0]) === 1 && m[1] ? '' : Math.abs(m[0])) + m[1]; }).join('');
      return t || '0';
    },

    italique: function (t) { return t.split('_').map(function (s, i) { return i % 2 ? MEP.html('em', {}, s) : s; }); },
    p: function (t) { return MEP.html('p', {}, typeof t === 'string' ? L.italique(t) : t); },
    // « La lettre a désigne un nombre quelconque. »
    designe: function (l) {
      const n = l.map(function (c) { return c === 'π' || c !== c.toLowerCase() ? c : '_' + c + '_'; });
      return n.length > 1 ? 'Les lettres ' + n.slice(0, -1).join(', ') + ' et ' + n[n.length - 1] + ' désignent des nombres quelconques.' : 'La lettre ' + n[0] + ' désigne un nombre quelconque.';
    },

    valeurs: function (r) { return typeof r === 'string' ? { reponse: r } : r; },
    rendre: function (q, v) { return q.champs.reponse ? v.reponse : v; },
    solution: function (q) {
      const v = {};
      Object.keys(q.champs).forEach(function (n) { v[n] = q.champs[n].v; });
      return L.rendre(q, v);
    },
    // Réponse de test : la solution, où l'on change quelques champs.
    avec: function (q, change) { return L.rendre(q, Object.assign({}, L.valeurs(L.solution(q)), change)); },

    egales: function (a, b) { const p = MEP.polynome(a), s = MEP.polynome(b); return !!p && !!s && p.egale(s); },

    // Un champ : 'juste' ou un code.
    champ: function (t, c) {
      if (c.genre === 'nombre') return !/^\d+$/.test(t) || /^0\d/.test(t) ? 'ecriture' : t === c.v ? 'juste' : 'faux';
      if (c.genre === 'decimal') { const n = MEP.lireNombre(t); return !n.valeur || n.code === 'espaces' || /^0\d/.test(t) ? 'ecriture' : n.valeur.egale(MEP.nb(c.v)) ? 'juste' : 'faux'; }
      if (c.genre === 'rectangle') { const n = MEP.comparerNoms(t, c.v, 'polygone', { lettres: c.lettres }).code; return n === 'juste' || n === 'ecriture' ? n : 'faux'; }
      if (/[a-zA-Zπ)²³]\d/.test(t)) return 'envers';
      const lu = MEP.lireFormule(t).code;
      if (lu) return lu;
      if (c.genre === 'facteur') return L.egales(t, c.v) ? 'juste' : 'faux';
      if (c.genre === 'puissance') return t === c.v ? 'juste' : !L.egales(t, c.v) ? 'faux' : /^\d+$/.test(t) ? 'calcule' : t.indexOf('×') >= 0 ? 'signe' : 'faux'; // 4³ pour 8×8 : égal, mais ce n'est pas la notation demandée
      if (c.genre === 'libre') { const e = MEP.comparerExpressions(t, c.v, { forme: 'libre' }).code; return e === 'juste' || e === 'ecriture' ? e : 'faux'; }
      if (c.fois) t = t.replace(/×/g, ''); // le signe × est toléré : k×(a+b)
      const code = MEP.comparerExpressions(t, c.v, { forme: c.genre === 'produit' ? 'factorisee' : 'reduite', precis: true }).code;
      if (code === 'juste' && t.indexOf('×') >= 0) return 'signe';
      if (code === 'juste' || code === 'ecriture' || code === 'parenthese' || code === 'signes') return code;
      if (!L.egales(t, c.v)) return 'faux';
      if (code === 'un' || code === 'zero') return code;
      return t.indexOf('×') >= 0 ? 'signe' : code === 'non_factorisee' || code === 'non_developpee' ? code : 'non_reduite';
    },

    // { code, fautes } : code du premier champ faux, noms des champs faux.
    juger: function (q, reponse) {
      const r = L.valeurs(reponse), noms = Object.keys(q.champs), codes = {};
      const vides = noms.filter(function (n) { return !r[n]; });
      if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      noms.forEach(function (n) { codes[n] = L.champ(r[n], q.champs[n]); });
      const illisible = noms.filter(function (n) { return ['ecriture', 'parenthese', 'signes'].indexOf(codes[n]) >= 0; });
      if (illisible.length) return { code: codes[illisible[0]], fautes: illisible };
      (q.echange || []).forEach(function (g) {
        const trier = function (l) { return l.slice().sort().join(' '); };
        if (trier(g.map(function (n) { return r[n]; })) === trier(g.map(function (n) { return q.champs[n].v; }))) g.forEach(function (n) { codes[n] = 'juste'; });
      });
      (q.ensemble || []).forEach(function (e) {
        const calcul = e.calcul.replace(/\{(\w+)\}/g, function (t, n) { return r[n]; }), bon = L.egales(calcul, e.v);
        if (e.noms.every(function (n) { return codes[n] !== 'envers'; })) e.noms.forEach(function (n) { codes[n] = bon ? 'juste' : codes[n] === 'juste' ? 'juste' : 'faux'; });
      });
      const fautes = noms.filter(function (n) { return codes[n] !== 'juste'; });
      return { code: fautes.length ? codes[fautes[0]] : 'juste', fautes: fautes };
    },
    verifier: function (q, r) { return L.juger(q, r).code; },
    fautes: function (q, r) { return L.juger(q, r).fautes; },

    ligne: function (t, champ) { return MEP.html('p', {}, MEP.formule(t, champ)); },
    consigne: function (q, champ) {
      return [].concat(q.convention ? L.p(q.convention) : [], q.enonce ? L.p(q.enonce) : [], q.lignes.map(function (t) { return L.ligne(t, champ); }), q.note ? MEP.html('p', { 'class': 'mode' }, L.italique(q.note)) : []);
    },
    saisie: function (q) {
      const chiffres = '1234567890'.split(''), champs = {};
      Object.keys(q.champs).forEach(function (n) {
        const c = q.champs[n], court = c.genre === 'nombre' || c.genre === 'facteur';
        champs[n] = Object.assign({ max: court ? 5 : q.max || 16 }, court ? { touches: function () { return c.genre === 'nombre' ? chiffres : chiffres.concat(q.lettres); } } : {}, c.titre ? { etiquette: c.titre } : {});
      });
      return { type: 'expressions', lettres: q.lettres, avec: q.avec || [], sans: q.sans || [], champs: champs };
    },
    // Phrases, et écritures en ligne quand le texte commence par « = » ou contient « = ».
    explication: function (q) {
      return q.correction.map(function (t) { return typeof t === 'string' && t[0] === '$' ? MEP.formule(t.slice(1), null, { bloc: true }) : typeof t === 'string' ? L.p(t) : t; });
    },
    // Aide : phrases, et exemples [écriture, commentaire facultatif].
    aide: function (zone, textes) {
      textes.forEach(function (t) {
        zone.append(typeof t === 'string' ? L.p(t) : MEP.html('p', {}, [MEP.formule(t[0])].concat(t[1] ? ['  '].concat(L.italique(t[1])) : [])));
      });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
