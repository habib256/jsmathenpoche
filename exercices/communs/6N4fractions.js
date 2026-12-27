/*
 * 6N4fractions.js — ce que partagent les exercices sur les fractions (6N4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres ». Les noms des champs sont ceux des exercices.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const texte = function (n) { return typeof n === 'number' || n instanceof MEP.Nombre ? MEP.nb(n).texte() : n; };

  const F = MEP.fractions = {
    texte: texte,
    // « 7 % » et « 12 € » ne se coupent pas en fin de ligne.
    coller: function (contenu) { return [].concat(contenu).map(function (c) { return typeof c === 'string' ? c.replace(/ (?=[%€])/g, String.fromCharCode(160)) : c; }); },
    p: function (contenu) { return h('p', {}, F.coller(contenu)); },
    liste: function (lignes) { return h('ul', {}, lignes.map(function (l) { return h('li', {}, l); })); },
    fr: function (haut, bas) { return MEP.fraction(texte(haut), texte(bas)); },
    // e/f = (a × g)/(b × g)
    produits: function (a, b, c, d) { return MEP.fraction(texte(a) + ' × ' + texte(b), texte(c) + ' × ' + texte(d)); },
    // Suite d'égalités qui ne se coupe pas en fin de ligne.
    ensemble: function (contenu) { return h('span', { style: 'white-space:nowrap' }, contenu); },
    pgcd: function (a, b) { while (b) { const r = a % b; a = b; b = r; } return a; },
    diviseurs: function (n) { const l = []; for (let i = 1; i <= n; i++) if (n % i === 0) l.push(i); return l; },
    // Recommence le tirage jusqu'à ce que la condition soit vraie.
    jusqua: function (tirage, condition) { let t; do t = tirage(); while (!condition(t)); return t; },

    // « quinzièmes », « tiers », « dix-millièmes »…
    nommer: function (den, pluriel) {
      if (den === 2) return pluriel ? 'demis' : 'demi';
      if (den === 3) return 'tiers';
      const base = den === 1 ? 'unième' : den === 4 ? 'quart' : den === 1000000 ? 'millionième'
        : MEP.enLettres(den).replace(/ /g, '-').replace(/cinq$/, 'cinqu').replace(/neuf$/, 'neuv').replace(/e$/, '') + 'ième';
      return base + (pluriel ? 's' : '');
    },

    // Lecture d'un nombre : classes séparées par un espace, pas de zéro inutile. code : 'vide', 'ecriture', 'zeros' ou ''.
    lire: function (brut) {
      const t = brut.trim();
      if (!t) return { code: 'vide', valeur: null };
      const p = t.split(','), e = p[0], f = p[1];
      if (p.length > 2 || !/^\d{1,3}( \d{3})*$/.test(e) || f !== undefined && !/^(\d+|(\d{3} )*\d{1,3})$/.test(f)) return { code: 'ecriture', valeur: null };
      return { code: /^0[\d ]/.test(e) || f && /0$/.test(f) ? 'zeros' : '', valeur: MEP.nb(t) };
    },
    verifierNombre: function (reponse, attendu) {
      const lu = F.lire(reponse);
      return lu.code || (lu.valeur.egale(attendu) ? 'juste' : 'faux');
    },
    // Prix en euros : 6,30 est accepté comme 6,3.
    verifierPrix: function (reponse, attendu) {
      const lu = F.lire(reponse), code = lu.code === 'zeros' && /^(0|[1-9][\d ]*),\d0$/.test(reponse.trim()) ? '' : lu.code;
      return code || (lu.valeur.egale(attendu) ? 'juste' : 'faux');
    },
    // Un prix décimal s'écrit avec deux chiffres au moins après la virgule : 6,30 ; un prix entier reste entier : 6.
    prix: function (n) { const v = MEP.nb(n); return v.decimales ? v.texte(2) : v.texte(); },
    saisirPrix: function (n) { return F.prix(n).split(String.fromCharCode(160)).join(' '); },
    exemplesNombre: function (attendu) {
      const n = MEP.nb(attendu), t = MEP.saisi(n), e = [[MEP.saisi(n.plus(1)), 'faux']];
      if (/ /.test(t)) e.push([t.replace(/ /g, ''), 'ecriture']); else e.push([(/^\d{3}(,|$)/.test(t) ? '0 ' : '0') + t, 'zeros']);
      return e;
    },

    // Fraction écrite { num, den }, comparée à haut/bas : toute fraction égale est acceptée.
    verifierFraction: function (r, haut, bas) {
      const n = F.lire(r.num), d = F.lire(r.den);
      if (n.code === 'vide' || d.code === 'vide') return n.code === d.code ? 'vide' : n.code === 'vide' ? 'sansNum' : 'sansDen';
      if (n.code === 'ecriture' || d.code === 'ecriture') return n.code === d.code ? 'ecriture' : n.code === 'ecriture' ? 'ecritureNum' : 'ecritureDen';
      if (n.code || d.code) return n.code === d.code ? 'zeros' : n.code ? 'zerosNum' : 'zerosDen';
      if (d.valeur.signe() === 0) return 'zero';
      return n.valeur.fois(bas).egale(d.valeur.fois(haut)) ? 'juste' : 'faux';
    },

    // Suite d'égalités à compléter. justes : les réponses possibles { champ: texte } ; fin : champs du résultat.
    chaine: function (r, justes, fin) {
      const noms = Object.keys(justes[0]), lus = {}, vides = noms.filter(function (n) { return !r[n].trim(); }), derniers = fin || ['res'];
      if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      noms.forEach(function (n) { lus[n] = F.lire(r[n]); });
      const mal = function (code) { return noms.filter(function (n) { return lus[n].code === code; }); };
      if (mal('ecriture').length) return { code: 'ecriture', fautes: mal('ecriture') };
      if (mal('zeros').length) return { code: 'zeros', fautes: mal('zeros') };
      let fautes = noms;
      justes.forEach(function (j) {
        const f = noms.filter(function (n) { return !lus[n].valeur.egale(j[n]); });
        if (f.length < fautes.length) fautes = f;
      });
      return { code: !fautes.length ? 'juste' : fautes.every(function (n) { return derniers.indexOf(n) >= 0; }) ? 'resultat' : 'faux', fautes: fautes };
    },
    ecrire: function (o) { // { x: nombre } -> { x: '1 200' }
      const r = {};
      Object.keys(o).forEach(function (n) { r[n] = MEP.saisi(o[n]); });
      return r;
    },
    exemplesChaine: function (justes, fin) {
      const s = justes[0], noms = Object.keys(s), avec = function (n, v) { const o = Object.assign({}, s); o[n] = v; return o; };
      const dernier = (fin || ['res'])[0], autre = function (n) { return MEP.saisi(MEP.nb(s[n]).plus(1)); };
      return [[avec(dernier, autre(dernier)), 'resultat'], [avec(noms[0], autre(noms[0])), 'faux'], [avec(noms[0], ''), 'incomplet'], [avec(noms[0], '1234'), 'ecriture'], [avec(noms[0], '012'), 'zeros']]
        .concat(justes.slice(1).map(function (j) { return [j, 'juste']; }));
    },
    champs: function (noms, max) { // { a: 'Premier facteur' } -> définitions du composant « champs »
      const r = {};
      Object.keys(noms).forEach(function (n) { r[n] = { max: max, etiquette: noms[n] }; });
      return r;
    },

    /* ---------- Rectangle partagé en parts égales ---------- */

    GRILLES: { 2: [2, 1], 3: [3, 1], 4: [2, 2], 5: [5, 1], 6: [3, 2], 8: [4, 2], 9: [3, 3], 10: [5, 2], 12: [4, 3], 14: [7, 2], 15: [5, 3], 16: [4, 4], 18: [6, 3], 20: [5, 4], 21: [7, 3] },
    // cases : rangs des parts coloriées, de gauche à droite puis de haut en bas
    rectangle: function (zone, colonnes, lignes, cases, titre, classe) {
      const c = 40, svg = MEP.svg('svg', { viewBox: '-4 -4 ' + (colonnes * c + 8) + ' ' + (lignes * c + 8), 'class': classe || '', role: 'img', 'aria-label': titre }, zone);
      for (let i = 0; i < colonnes * lignes; i++) {
        const x = i % colonnes * c, y = Math.floor(i / colonnes) * c, pleine = cases.indexOf(i) >= 0;
        MEP.svg('rect', { x: x, y: y, width: c, height: c, style: 'fill:' + (pleine ? '#f3b84b' : '#fff') + ';stroke:#1c2733;stroke-width:2;vector-effect:non-scaling-stroke' }, svg);
        if (pleine) MEP.svg('path', { d: 'M' + (x + 5) + ' ' + (y + c - 5) + 'L' + (x + c - 5) + ' ' + (y + 5), style: 'stroke:#8a4b00;stroke-width:2;vector-effect:non-scaling-stroke' }, svg);
      }
      return svg;
    },

    /* ---------- Simplification assistée : le diviseur commun est donné (série 2, exercices 1 et 2) ---------- */

    // q : { e, f, g } ; e/f = (a × g)/(c × g) = n/m
    assistee: {
      solution: function (q) { return F.ecrire({ a: q.e / q.g, c: q.f / q.g, n: q.e / q.g, m: q.f / q.g }); },
      examiner: function (q, r) { return F.chaine(r, [F.assistee.solution(q)], ['n', 'm']); },
      verifier: function (q, r) { return F.assistee.examiner(q, r).code; },
      fautes: function (q, r) { return F.assistee.examiner(q, r).fautes; },
      exemples: function (q) { return F.exemplesChaine([F.assistee.solution(q)], ['n', 'm']); },
      consigne: function (q, champ) {
        return [F.p('Complète les cases pour obtenir la fraction simplifiée :'),
          F.p([F.fr(q.e, q.f), ' = ', MEP.fraction([champ('a'), ' × ' + q.g], [champ('c'), ' × ' + q.g]), ' = ', MEP.fraction(champ('n'), champ('m'))])];
      },
      saisie: function () {
        return { type: 'champs', touches: MEP.TOUCHES.entier, ordre: ['a', 'c', 'n', 'm'], champs: F.champs({ a: 'Facteur du numérateur', c: 'Facteur du dénominateur', n: 'Numérateur simplifié', m: 'Dénominateur simplifié' }, 3) };
      },
      explication: function (q) {
        const a = q.e / q.g, c = q.f / q.g;
        return ['On divise le numérateur et le dénominateur par ' + q.g + ' : ' + q.e + ' ÷ ' + q.g + ' = ' + a + ' et ' + q.f + ' ÷ ' + q.g + ' = ' + c + '. ', F.ensemble([F.fr(q.e, q.f), ' = ', F.produits(a, q.g, c, q.g), ' = ', F.fr(a, c)].concat(F.entier(a, c)))];
      }
    },
    entier: function (a, c) { return c === 1 ? [' = ' + a] : a % c === 0 ? [' = ' + a / c] : []; },

    /* ---------- Fractions égales : un seul nombre à trouver (série 2, exercices 5 et 6 ; série 5, exercice 1) ---------- */

    // q : { a, b, g, trou: 'haut' ou 'bas', inverse } ; a/b = ag/bg, ou ag/bg = a/b
    egales: {
      attendu: function (q) { return (q.trou === 'haut' ? q.a : q.b) * q.g; },
      verifier: function (q, r) { return F.verifierNombre(r, F.egales.attendu(q)); },
      solution: function (q) { return MEP.saisi(F.egales.attendu(q)); },
      exemples: function (q) { return F.exemplesNombre(F.egales.attendu(q)); },
      consigne: function (q, champ) {
        const connue = F.fr(q.a, q.b), autre = q.trou === 'haut' ? MEP.fraction(champ('reponse'), F.texte(q.b * q.g)) : MEP.fraction(F.texte(q.a * q.g), champ('reponse'));
        return [F.p('Utilise les tables de multiplication et de division pour obtenir deux fractions égales :'), F.p(q.inverse ? [autre, ' = ', connue] : [connue, ' = ', autre])];
      },
      explication: function (q) {
        const c = q.trou === 'haut' ? ['dénominateur', q.b, 'numérateur', q.a] : ['numérateur', q.a, 'dénominateur', q.b];
        return ['On passe d’un ' + c[0] + ' à l’autre en multipliant par ' + q.g + ' : ' + c[1] + ' × ' + q.g + ' = ' + c[1] * q.g + '. On multiplie aussi le ' + c[2] + ' par ' + q.g + ' : ' + c[3] + ' × ' + q.g + ' = ' + c[3] * q.g + '. ',
          F.ensemble([F.fr(q.a, q.b), ' = ', F.produits(q.a, q.g, q.b, q.g), ' = ', F.fr(q.a * q.g, q.b * q.g)])].concat(q.a % q.b === 0 ? ['. Remarque : ces deux fractions sont égales à ' + q.a / q.b + '.'] : []);
      },
      aide: function (zone) {
        zone.append(F.p(['Une fraction ne change pas quand on multiplie, ou quand on divise, son numérateur ', h('strong', {}, 'et'), ' son dénominateur par un même nombre.']),
          F.p(['Exemple : ', F.fr(3, 11), ' = ', MEP.fraction('?', '44')]),
          F.liste(['On cherche par combien 11 a été multiplié : 11 × 4 = 44.', 'On multiplie donc aussi 3 par 4 : 3 × 4 = 12.', [F.fr(3, 11), ' = ', F.produits(3, 4, 11, 4), ' = ', F.fr(12, 44)]]));
      }
    },

    /* ---------- Simplification en une ou deux étapes (série 2, exercices 7 et 8 ; série 5, exercice 2) ---------- */

    // Étape 1 : e/f = (a × b)/(c × d) = n/m ; étape 2, facultative : mêmes noms suivis de 2.
    simplifier: {
      NOMS: ['a', 'b', 'c', 'd', 'n', 'm'],
      // Une étape : code et champs fautifs. 'fini' : fraction simplifiée ; 'poursuis' : elle peut encore l'être.
      etape: function (e, f, v) {
        const haut = v.a * v.b, bas = v.c * v.d;
        if (haut !== e || bas !== f) {
          if (bas && haut * f === bas * e) return ['autre', []];
          return ['faux', (haut === e ? [] : ['a', 'b']).concat(bas === f ? [] : ['c', 'd'])];
        }
        const communs = [v.a, v.b].filter(function (x) { return x === v.c || x === v.d; });
        if (!communs.length) return ['sansFacteur', []];
        if (Math.max.apply(null, communs) === 1) return ['un', []];
        if (!v.m || v.n * f !== v.m * e) return ['resultat', ['n', 'm']];
        if (v.n >= e) return ['inutile', []];
        return [F.pgcd(v.n, v.m) === 1 ? 'fini' : 'poursuis', []];
      },
      examiner: function (q, r) {
        const N = F.simplifier.NOMS, lire = function (s) { const v = {}; N.forEach(function (n) { v[n] = Number(r[n + s]); }); return v; };
        const vides = function (s) { return N.filter(function (n) { return !r[n + s]; }).length; };
        if (vides('') === 6 && vides('2') === 6) return { code: 'vide', fautes: [] };
        if (vides('')) return { code: 'incomplet', fautes: [] };
        const un = lire(''), e1 = F.simplifier.etape(q.e, q.f, un);
        if (e1[0] !== 'fini' && e1[0] !== 'poursuis') return { code: e1[0], fautes: e1[1] };
        if (vides('2') === 6) return { code: e1[0] === 'fini' ? 'juste' : 'poursuis', fautes: [] };
        if (e1[0] === 'fini') return { code: 'deja', fautes: [] };
        if (vides('2')) return { code: 'incomplet', fautes: [] };
        const e2 = F.simplifier.etape(un.n, un.m, lire('2'));
        return { code: e2[0] === 'fini' ? 'juste' : e2[0] === 'poursuis' ? 'encore' : e2[0], fautes: e2[1].map(function (n) { return n + '2'; }) };
      },
      verifier: function (q, r) { return F.simplifier.examiner(q, r).code; },
      fautes: function (q, r) { return F.simplifier.examiner(q, r).fautes; },
      ligne: function (e, f, g, s) { // simplification par g, écrite dans les champs de l'étape s
        const r = {}, v = [e / g, g, f / g, g, e / g, f / g];
        F.simplifier.NOMS.forEach(function (n, i) { r[n + s] = String(v[i]); });
        return r;
      },
      vide: function () { const r = {}; F.simplifier.NOMS.forEach(function (n) { r[n + '2'] = ''; }); return r; },
      facteur: function (g) { for (let p = 2; p < g; p++) if (g % p === 0) return p; return g; }, // plus petit diviseur, sauf 1
      solution: function (q) { return Object.assign(F.simplifier.ligne(q.e, q.f, q.g, ''), F.simplifier.vide()); },
      consigne: function (q, champ) {
        const ligne = function (s) { return [MEP.fraction([champ('a' + s), ' × ', champ('b' + s)], [champ('c' + s), ' × ', champ('d' + s)]), ' = ', MEP.fraction(champ('n' + s), champ('m' + s))]; };
        return [F.p('Simplifie la fraction le plus possible :'), F.p([F.fr(q.e, q.f), ' = '].concat(ligne(''))), F.p('Si la fraction obtenue peut encore être simplifiée, continue ici :'), F.p([' = '].concat(ligne('2')))];
      },
      saisie: function () {
        const S = F.simplifier, noms = ['Premier facteur du numérateur', 'Deuxième facteur du numérateur', 'Premier facteur du dénominateur', 'Deuxième facteur du dénominateur', 'Numérateur simplifié', 'Dénominateur simplifié'], c = {};
        S.NOMS.forEach(function (n, i) { c[n] = { max: 3, etiquette: noms[i] }; });
        S.NOMS.forEach(function (n, i) { c[n + '2'] = { max: 3, etiquette: noms[i] + ', deuxième étape', facultatif: true }; });
        return { type: 'champs', touches: MEP.TOUCHES.entier, champs: c };
      },
      explication: function (q) {
        const S = F.simplifier, a = q.e / q.g, c = q.f / q.g, p = S.facteur(q.g), r = q.g / p;
        const l = [q.e + ' et ' + q.f + ' sont divisibles par ' + q.g + '. ', F.ensemble([F.fr(q.e, q.f), ' = ', F.produits(a, q.g, c, q.g), ' = ', F.fr(a, c)].concat(F.entier(a, c)))];
        return r === 1 ? l : l.concat(['. On peut aussi simplifier par ' + p + ', puis par ' + r + ' : ', F.ensemble([F.fr(q.e, q.f), ' = ', F.fr(q.e / p, q.f / p), ' = ', F.fr(a, c)])]);
      },
      exemples: function (q) {
        const S = F.simplifier, s = S.solution(q), e = q.e, f = q.f, g = q.g, p = S.facteur(g), avec = function (o) { const r = Object.assign({}, s); Object.keys(o).forEach(function (n) { r[n] = String(o[n]); }); return r; };
        const l = [[avec({ a: e, b: 1, c: f, d: 1, n: e, m: f }), 'un'], [avec({ n: e, m: f }), 'inutile'], [avec({ b: 2 * g, d: 2 * g }), 'autre'], [avec({ n: e / g + 1 }), 'resultat'], [avec({ n: 0, m: 0 }), 'resultat'],
          [avec({ a: e / g + 1 }), 'faux'], [avec({ d: '' }), 'incomplet'], [Object.assign({}, s, S.ligne(e / g * 2, f / g * 2, 2, '2')), 'deja']];
        if (e !== g && f !== g && e !== 1 && f !== 1) l.push([avec({ c: 1, d: f }), 'sansFacteur']);
        if (p !== g) {
          const un = S.ligne(e, f, p, ''), deux = S.ligne(e / p, f / p, g / p, '2'), rang = S.facteur(g / p);
          l.push([Object.assign({}, un, S.vide()), 'poursuis'], [Object.assign({}, un, deux), 'juste'], [Object.assign({}, un, deux, { a2: '' }), 'incomplet'], [Object.assign({}, un, deux, { m2: String(f) }), 'resultat']);
          if (rang !== g / p) l.push([Object.assign({}, un, S.ligne(e / p, f / p, rang, '2')), 'encore']);
        }
        return l;
      },
      aide: function (zone) {
        zone.append(F.p('Pour simplifier une fraction, on cherche un nombre, autre que 1, qui divise à la fois le numérateur et le dénominateur.'),
          F.p(['Exemple : ', F.fr(60, 132)]),
          F.liste(['60 et 132 sont pairs : on peut simplifier par 2.', [F.fr(60, 132), ' = ', F.produits(30, 2, 66, 2), ' = ', F.fr(30, 66)],
            '30 et 66 sont divisibles par 6 : on continue.', [F.fr(30, 66), ' = ', F.produits(5, 6, 11, 6), ' = ', F.fr(5, 11)], 'Seul 1 divise à la fois 5 et 11 : la fraction est simplifiée le plus possible.']),
          F.p('Pense aux critères de divisibilité par 2, 3, 5, 9 et 10, et aux tables de multiplication.'));
      }
    },

    regles: function (zone, prix) {
      const exemple = function (bon, faux) { return ['On écrit ', h('strong', {}, MEP.nb(bon).texte()), ' et non ' + faux + '.']; };
      zone.append(F.liste(['Dans la partie entière, laisse un espace entre les groupes de trois chiffres, en partant de la droite.', exemple('25400', '25400'), 'N’écris pas de zéro inutile.', exemple('7,5', '07,5'), 'Les zéros à la fin de la partie décimale sont inutiles aussi : 7,5 et non 7,50.'].concat(prix ? ['Exception : pour un prix en euros, tu peux écrire deux chiffres après la virgule, par exemple 7,50 €.'] : [])));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
