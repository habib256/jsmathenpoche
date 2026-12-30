/*
 * 3N2s4equations.js — équations A × B = 0 (3N2, séries 5 à 7)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Écran et textes : ceux de 3N2s1calculs.js (MEP.identites3N2). q : { e: '(x+3)(x−4) = 0', s: ['−3', '4'], facteurs: ['x+3', 'x−4'], phrase, note, etapes: [texte, …] }
(function (racine) {
  'use strict';
  const MEP = racine.MEP, MOINS = '−';
  const I = function () { return MEP.identites3N2; };
  const ECRITURE = {
    vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les zones de saisie !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Tu ne peux pas diviser par 0 !',
    entier: 'Une réponse peut s’écrire sous la forme d’un nombre entier !', non_simplifie: 'Simplifie ta fraction !', moins_un: 'Simplifie ta fraction par −1 !', denominateur: 'Modifie ta fraction afin d’obtenir un dénominateur positif !'
  };
  const FORME = ['entier', 'non_simplifie', 'moins_un', 'denominateur'];
  const E = MEP.equations3N2 = {
    REMARQUES: ECRITURE,
    MESSAGES: {
      faux: 'Ta réponse n’est pas solution de l’équation !', manque: 'Ta réponse est une solution de l’équation, mais il y a une deuxième solution !', deux: 'Ta réponse n’est pas solution de l’équation ! De plus, l’équation a deux solutions !',
      double: 'Tu as donné deux fois la même solution !', une_seule: 'L’équation a une seule solution !', premiere: 'La première réponse n’est pas solution de l’équation !', deuxieme: 'La deuxième réponse n’est pas solution de l’équation !', aucune: 'Aucune de tes réponses n’est solution de l’équation !',
      approche: 'Attention ! Ce n’est pas la valeur EXACTE !', approches: 'Tu as donné des valeurs approchées à la place des valeurs exactes !'
    },
    // Solution de ax + b = 0, écrite simplement : « 4 », « 1,5 » ou « −2/3 »
    zero: function (a, b) { return E.quotient(-b, a); },
    quotient: function (n, d) { return MEP.reel('(' + String(n).replace('-', MOINS) + ')/(' + String(d).replace('-', MOINS) + ')').texte(); },
    // Un nombre écrit par l'élève : juste, un code d'écriture, approche (à moins de 0,02) ou faux
    nombre: function (v, attendu) {
      let c = MEP.comparerFractions(v, MEP.reel(attendu).exact());
      if (/^(juste|vide|ecriture|zeros|denominateur_nul)$/.test(c) || FORME.indexOf(c) >= 0) return c;
      if (c === 'incomplet') return 'ecriture';
      const x = MEP.reel(v);
      if (x.erreur) return 'ecriture';
      const d = x.moins(MEP.reel(attendu)), petit = MEP.reel('0,02');
      return d.compare(petit) < 0 && d.compare(MEP.reel(MOINS + '0,02')) > 0 ? 'approche' : 'faux';
    },
    // r : { nombre: '1' ou '2', s1, s2 } ; s : une ou deux solutions, dans un ordre libre
    juger: function (r, s) { // { code, fautes }
      const rendre = function (c, f) { return { code: c, fautes: f || [] }; };
      if (!r.nombre) return rendre('vide');
      const noms = r.nombre === '1' ? ['s1'] : ['s1', 's2'], pleins = noms.filter(function (n) { return !!(r[n] || '').trim(); });
      if (pleins.length < noms.length) return rendre(pleins.length ? 'incomplet' : 'vide');
      const lus = noms.map(function (n) {
        const codes = s.map(function (x) { return E.nombre(r[n], x); }), k = codes.indexOf('juste');
        return k >= 0 ? 'juste' : codes.filter(function (c) { return c !== 'faux' && c !== 'approche'; })[0] || (codes.indexOf('approche') >= 0 ? 'approche' : 'faux');
      });
      const mal = lus.filter(function (c) { return c in ECRITURE; })[0];
      if (mal) return rendre(mal, noms.filter(function (n, i) { return lus[i] === mal; }));
      if (noms.length === 2 && MEP.reel(r.s1).egale(MEP.reel(r.s2))) return rendre('double', ['s2']);
      const faux = noms.filter(function (n, i) { return lus[i] !== 'juste'; }), approche = lus.filter(function (c) { return c === 'approche'; }).length;
      if (noms.length !== s.length) return noms.length === 2 ? rendre('une_seule', ['nombre']) : rendre(!faux.length ? 'manque' : approche ? 'approche' : 'deux', ['nombre'].concat(faux));
      if (!faux.length) return rendre('juste');
      if (approche === faux.length) return rendre(approche === 2 ? 'approches' : 'approche', faux);
      return rendre(s.length === 1 ? 'faux' : faux.length === 2 ? 'aucune' : faux[0] === 's1' ? 'premiere' : 'deuxieme', faux);
    },
    // Fraction égale au nombre : '4' -> '4/1', '1,5' -> '3/2'
    fraction: function (t) { const f = MEP.reel(t).exact(); return { n: String(f.num).replace('-', MOINS), d: String(f.den) }; },
    oppose: function (t) { return t[0] === MOINS ? t.slice(1) : MOINS + t; },
    double: function (t) { const f = E.fraction(t); return MEP.reel('2×(' + f.n + ')').texte() + '/' + MEP.reel('2×' + f.d).texte(); },

    /* ---------- Les fonctions de l'exercice ---------- */
    consigne: function (q, champ) {
      return [I().p(q.phrase || 'Résous l’équation suivante :'), MEP.html('p', {}, MEP.formule(q.e))].concat(q.note ? I().p(q.note) : [], champ('solutions'));
    },
    saisie: function () { return { type: 'equations:solutions', max: 2, aucune: false }; },
    verifier: function (q, r) { return E.juger(r, q.s).code; },
    fautes: function (q, r) { return E.juger(r, q.s).fautes; },
    solution: function (q) { return { nombre: String(q.s.length), s1: q.s[0], s2: q.s[1] || '' }; },
    autresJustes: function (q) {
      const s = E.solution(q), f = E.fraction(q.s[0]), l = f.d === '1' ? [] : [Object.assign({}, s, { s1: f.n + '/' + f.d })];
      return q.s.length === 2 ? l.concat([{ nombre: '2', s1: q.s[1], s2: q.s[0] }]) : l;
    },
    exemples: function (q) {
      const s = q.s, r = function (n, a, b) { return { nombre: n, s1: a, s2: b || '' }; }, f = E.fraction(s[0]), autre = s[1] || '', n = String(s.length), pres = MEP.reel(s[0] + '+0,01').arrondi(3).texte();
      const l = [[r(n, '', ''), 'vide'], [r(n, s[0] + ',', autre), 'ecriture'], [r(n, '3/0', autre), 'denominateur_nul'], [r(n, E.double(s[0]), autre), f.d === '1' ? 'entier' : 'non_simplifie'], [r(n, '01', autre), 'zeros']];
      if (f.d !== '1') l.push([r(n, E.oppose(f.n) + '/' + MOINS + f.d, autre), s[0][0] === MOINS ? 'denominateur' : 'moins_un']);
      if (s.length === 1) return l.concat([[r('1', '137'), 'faux'], [r('2', s[0], '137'), 'une_seule'], [r('1', pres), 'approche'], [r('2', s[0], s[0]), 'double']]);
      return l.concat([[r('1', s[0]), 'manque'], [r('1', '137'), 'deux'], [r('2', s[0], s[0]), 'double'], [r('2', '137', s[1]), 'premiere'], [r('2', s[0], '137'), 'deuxieme'], [r('2', '137', '138'), 'aucune'], [r('2', pres, s[1]), 'approche'], [r('2', pres, MEP.reel(s[1] + '−0,01').arrondi(3).texte()), 'approches'], [r('2', s[0]), 'incomplet']]);
    },
    explication: function (q) {
      const p = I().p, f = q.facteurs, l = (q.etapes || []).map(p);
      if (f.length === 1) l.push(p('$' + f[0] + '=0$'), p('$x=' + q.s[0] + '$'));
      else l.push(p('Si un produit est nul, alors l’un au moins de ses facteurs est nul :'), p('$' + f[0] + '=0$ ou $' + f[1] + '=0$'), p('$x=' + q.s[0] + '$ ou $x=' + q.s[1] + '$'));
      l.push(p(q.s.length === 1 ? 'L’équation a une seule solution : $' + q.s[0] + '$.' : 'L’équation a deux solutions : $' + q.s[0] + '$ et $' + q.s[1] + '$.'));
      return l;
    },

    /* ---------- Tirages ---------- */
    // Les facteurs [[a, b], [c, d]] de 3N2s5ex2 et 3N2s5ex3 : (ax+b)(cx+d) = 0 ; textes : leur écriture
    tirerProduit: function (numero, alea) {
      const P = MEP.lignesLitterales, pgcd = I().pgcd, e = function (a, b) { return alea.entier(a, b); }, avec = function (a) { return I().jusqua(function () { return e(1, 9); }, function (n) { return pgcd(a, n) === 1; }); };
      const deux = function (l) { return alea.parmi(2, l); };
      let f, envers = [false, false];
      if (numero === 1) { const a = e(2, 9); f = [[1, a], [1, -I().jusqua(function () { return e(2, 9); }, function (n) { return n !== a; })]]; }
      else if (numero === 2) { const a = alea.un([2, 4, 5]); f = [[a, -avec(a)], [1, e(1, 9)]]; }
      else if (numero === 3) { const c = deux([2, 4, 5]); f = [[c[0], avec(c[0])], [-c[1], avec(c[1])]]; envers = [false, true]; }
      else if (numero === 4) { const a = alea.un([3, 6, 7, 9]), c = alea.un([5, 8, 10]); f = [[a, -avec(a)], [c, avec(c)]]; }
      else { const c = deux([3, 6, 7, 9]); f = [[-c[0], avec(c[0])], [c[1], -avec(c[1])]]; }
      return E.produit(f, f.map(function (t, i) { const l = [[t[0], 'x'], [t[1], '']]; return P.S(envers[i] ? l.reverse() : l); }));
    },
    produit: function (f, textes) { return { e: textes.map(function (t) { return '(' + t + ')'; }).join('') + ' = 0', facteurs: textes, s: f.map(function (t) { return E.zero(t[0], t[1]); }) }; }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
