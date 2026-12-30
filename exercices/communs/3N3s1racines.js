/*
 * 3N3s1racines.js — carrés et racines carrées (3N3, séries 1 à 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger avec « nombres », « nombres-reels », « formules », « champs », « choix », « deroulement ».
// Un exercice écrit decrire(q) -> {
//   enonce   textes ou fonctions(champ) ; {nom} : un champ ; $…$ : une formule, qui peut contenir des {champs}
//   att      { nom: { v: valeur, t: type, e: étiquette, … } }, voir codeDe
//   cas      { bon, ordre, options: { id: { t: libellé, phrase: texte avec {champs}, att } } } : une proposition à choisir, parfois à compléter
//   accepte  fonction(réponse) -> vrai pour une autre réponse juste ;   special  fonction(réponse) -> code d'une erreur reconnue
//   cor      textes de la correction ;   exemples, autres : pour les tests }
// puis R.brancher(exo), ou temps: q => [R.temps(exo.decrire(q)), …].
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const CHIFFRES = '1234567890'.split('');
  const REMARQUES = { vide: 1, incomplet: 1, ecriture: 1, zeros: 1 };
  const TRADUIRE = { virgule: 'ecriture', espaces: 'ecriture', signes: 'ecriture', plus: 'ecriture', parenthese: 'ecriture', denominateur_nul: 'ecriture', ecriture: 'ecriture', zeros: 'zeros', incomplet: 'incomplet', vide: 'incomplet', juste: 'juste', non_simplifie: 'non_simplifie', entier: 'non_simplifie' };
  const noms = Object.keys;

  const R = MEP.racines3N3 = {
    MODULES: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement'],
    REMARQUES: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },

    /* ---------- Calculs ---------- */

    pgcd: function (a, b) { return b ? R.pgcd(b, a % b) : Math.abs(a); },
    // Racine d'un entier positif si elle est entière, sinon 0.
    racine: function (n) { const r = Math.round(Math.sqrt(n)); return r * r === n ? r : 0; },
    n: function (x) { return String(x).replace('-', '−'); }, // −7, avec le signe de la page
    // Fraction a/b simplifiée, en écriture en ligne : « 3/4 », « 5 ».
    fraction: function (a, b) { const d = R.pgcd(a, b); return b / d === 1 ? R.n(a / d) : R.n(a / d) + '/' + b / d; },
    jusqua: function (tirer, bon) { for (;;) { const x = tirer(); if (bon(x)) return x; } },
    // Table de couples (a, b), a différent de b, dont les clés sont toutes différentes.
    differents: function (n, tirer, cle) {
      const l = [], vues = {};
      while (l.length < n) { const x = tirer(l.length + 1), c = cle(x); if (!vues[c]) { vues[c] = true; l.push(x); } }
      return l;
    },

    /* ---------- Textes ---------- */

    contenu: function (texte, champ) {
      return texte.split(/(\$[^$]+\$[.,]?|\{[^}]+\})/).filter(function (x) { return x; }).map(function (x) {
        if (x[0] === '{') return champ(x.slice(1, -1));
        if (x[0] !== '$') return MEP.typographie(x);
        const fin = x[x.length - 1] === '$' ? '' : x[x.length - 1], t = x.slice(1, fin ? -2 : -1), f = MEP.formule(t, champ);
        return t.length > 34 || t.indexOf('{') >= 0 ? MEP.html('span', {}, [f, fin]) : MEP.html('span', { style: 'white-space:nowrap' }, [f, fin]);
      });
    },
    p: function (texte, champ) { return MEP.html('p', {}, R.contenu(texte, champ).concat(' ')); },
    ps: function (textes, champ) { return textes.map(function (t) { return typeof t === 'function' ? t(champ) : typeof t === 'string' ? R.p(t, champ) : t; }); },
    aide: function (zone, textes) { R.ps(textes).forEach(function (n) { zone.append(n); }); },

    /* ---------- Types de réponses ---------- */

    // t : 'n' (défaut) nombre, signe: true pour « − », dec: true pour « , » ; 'f' fraction, simple: true si elle doit être simplifiée ;
    //     't' texte exact (autres: écritures acceptées), touches ; 'x' expression ; 'c' liste, choix ; 'm' mot, mots
    touches: function (a) {
      const t = a.t || 'n';
      if (a.touches) return a.touches.map(function (x) { return x === '²' ? ['²', '²', 'au carré'] : MEP.toucheFormule(x); });
      if (t === 'm') return MEP.TOUCHES.lettres;
      return CHIFFRES.concat(t === 'f' ? [MEP.toucheFormule('/')] : [], a.dec ? [','] : [], a.signe ? ['−'] : []);
    },
    champs: function (att) {
      const c = {};
      noms(att).forEach(function (n) {
        const a = att[n], t = a.t || 'n';
        if (t === 'c') { c[n] = { choix: a.choix, invite: '…', etiquette: a.e }; return; }
        c[n] = { max: a.max || (t === 'm' ? 14 : t === 'f' ? 9 : 5), etiquette: a.e, touches: R.touches(a) };
        if (t === 'm') c[n].classe = 'mot-libre';
        if (t === 'f' || t === 'x') { c[n].curseur = true; c[n].montrer = function (x, p, j) { return MEP.montrerFormule(x, p, j); }; }
      });
      return c;
    },
    codeDe: function (x, a) {
      const t = a.t || 'n';
      if (t === 'c') return x === a.v ? 'juste' : 'faux';
      if (t === 't') return x === a.v || (a.autres || []).indexOf(x) >= 0 ? 'juste' : 'faux';
      if (t === 'n' && /^−?0\d/.test(x)) return 'zeros';
      const c = t === 'm' ? MEP.comparerMot(x, a.mots) : t === 'x' ? MEP.comparerExpressions(x, a.v).code
        : t === 'f' ? MEP.comparerFractions(x, a.v, { forme: a.simple ? 'simplifiee' : 'libre' }) : MEP.comparerNombreRelatif(x, a.v);
      return TRADUIRE[c] || 'faux';
    },
    juger: function (r, att) {
      const l = noms(att), vides = l.filter(function (n) { return !r[n]; });
      if (vides.length) return { code: vides.length === l.length ? 'vide' : 'incomplet', fautes: [] };
      const codes = l.map(function (n) { return R.codeDe(r[n], att[n]); }), remarque = codes.filter(function (c) { return REMARQUES[c]; })[0];
      if (remarque) return { code: remarque, fautes: [] };
      const fautes = l.filter(function (n, i) { return codes[i] !== 'juste'; });
      return { code: !fautes.length ? 'juste' : fautes.length === 1 && l.length === 1 ? codes[0] : 'faux', fautes: fautes };
    },
    solutionDe: function (att) { const s = {}; noms(att).forEach(function (n) { s[n] = R.n(att[n].v); }); return s; },
    fausse: function (a) { const t = a.t || 'n'; return t === 'c' ? a.choix.map(function (c) { return c[0]; }).filter(function (v) { return v !== a.v; })[0] : t === 't' || t === 'x' ? a.faux : t === 'm' ? 'négatifs' : a.v === 97 || a.v === '97' ? '89' : '97'; },

    /* ---------- Un temps complet à partir de sa description ---------- */

    temps: function (d) {
      const cas = d.cas, options = cas ? cas.options : {}, tous = {};
      const attDe = function (id) { return options[id] && options[id].att || {}; };
      if (cas) noms(options).forEach(function (id) { Object.assign(tous, attDe(id)); }); else Object.assign(tous, d.att);
      const rendre = function (id, plus) { // réponse complète avec l'option id ; champs cachés vides
        const r = { c: id };
        noms(tous).forEach(function (n) { r[n] = ''; });
        return Object.assign(r, plus || R.solutionDe(attDe(id)));
      };
      const analyser = function (r) {
        if (cas) {
          if (!r.c) return { code: 'vide', fautes: [] };
          const a = attDe(r.c), j = noms(a).length ? R.juger(r, a) : { code: 'juste', fautes: [] };
          if (REMARQUES[j.code]) return j.code === 'vide' ? { code: 'incomplet', fautes: [] } : j;
          if (r.c !== cas.bon) return { code: options[r.c].code || 'faux', fautes: ['c'] };
          return j.code !== 'juste' && d.accepte && d.accepte(r) ? { code: 'juste', fautes: [] } : j;
        }
        const j = R.juger(r, d.att);
        if (REMARQUES[j.code]) return j;
        if (d.accepte && d.accepte(r)) return { code: 'juste', fautes: [] };
        const s = d.special && d.special(r);
        return s ? { code: s, fautes: j.fautes } : j;
      };
      return {
        essais: d.essais,
        consigne: function (q, champ) { return R.ps(d.enonce, champ).concat(cas ? [champ('c')] : []); },
        saisie: function () {
          const f = { type: 'champs', champs: R.champs(tous) };
          if (!cas) return f;
          const l = [{ type: 'choix', groupes: { c: { etiquette: 'Proposition' } }, choix: cas.ordre.map(function (id) { return [id, MEP.html('span', {}, R.contenu(options[id].t))]; }) }];
          if (!noms(tous).length) return l;
          f.selon = { champ: 'c', valeurs: {} };
          noms(options).forEach(function (id) { f.selon.valeurs[id] = options[id].att ? function (champ) { return R.contenu(options[id].phrase, champ); } : []; });
          return l.concat(f);
        },
        verifier: function (q, r) { return analyser(r).code; },
        fautes: function (q, r) { return analyser(r).fautes; },
        solution: function () { return cas ? rendre(cas.bon) : R.solutionDe(d.att); },
        explication: function () { return R.ps(d.cor); },
        autresJustes: function () { return (d.autres || []).map(function (r) { return cas ? rendre(cas.bon, r) : Object.assign(R.solutionDe(d.att), r); }); },
        exemples: function () {
          const l = [];
          if (cas) {
            cas.ordre.forEach(function (id) {
              if (id !== cas.bon) l.push([rendre(id), options[id].code || 'faux']);
              else noms(attDe(id)).forEach(function (n) { const x = rendre(id); x[n] = R.fausse(attDe(id)[n]); l.push([x, 'faux']); });
              if (options[id].att) l.push([rendre(id, {}), 'incomplet']);
            });
            return l.concat((d.exemples || []).map(function (e) { return [rendre(cas.bon, e[0]), e[1]]; }));
          }
          const bonne = R.solutionDe(d.att), clefs = noms(d.att);
          clefs.forEach(function (n) {
            const x = Object.assign({}, bonne), t = d.att[n].t || 'n';
            x[n] = R.fausse(d.att[n]);
            l.push([x, d.special && d.special(x) || 'faux']);
            if (t === 'n' && /^\d/.test(bonne[n])) { const z = Object.assign({}, bonne); z[n] = '0' + bonne[n].replace(',', ''); l.push([z, 'zeros']); }
          });
          if (clefs.length > 1) { const y = Object.assign({}, bonne); y[clefs[1]] = ''; l.push([y, 'incomplet']); }
          return l.concat((d.exemples || []).map(function (e) { return [Object.assign({}, bonne, e[0]), e[1]]; }));
        }
      };
    },
    brancher: function (exo) {
      ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
        exo[nom] = function (q) { return R.temps(exo.decrire(q))[nom].apply(null, arguments); };
      });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
