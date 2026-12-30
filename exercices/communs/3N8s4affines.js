/*
 * 3N8s4affines.js — fonctions linéaires et affines : tarifs, calculs, tracés, figures (3N8, séries 4 à 6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Questions décrites comme dans 3N4s1systemes.js (q.bas, q.champs, q.corr…), avec en plus :
//   q.compte : les erreurs sont comptées (codes e1, e2…) ; q.image : valeur obtenue si l'on calcule l'image au lieu de l'antécédent ;
//   q.avec, q.sans : touches du pavé ; q.reduireGratuit : une expression juste mais non réduite ne coûte pas d'essai.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const ORDINAUX = ['', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !', 'Cinq erreurs !'];
  const GRATUITS = ['incomplet', 'zeros', 'calculer', 'nul', 'entier', 'non_simplifie', 'moins_un', 'denominateur', 'reduire'];
  const PLUS = {
    reduire: 'Ton expression est correcte, mais il faut la développer et la réduire !', precis: 'Réponse incomplète ! Il faut être plus précis !', parentheses: 'Il manque des parenthèses !', operation: 'Écris le calcul, pas seulement son résultat !',
    memes: 'Il faut choisir deux valeurs différentes pour x !', domaine: 'x doit être compris entre −7 et 9 !', placer: 'Choisis une autre valeur de x : tu ne pourrais pas placer ce point précisément sur le quadrillage !', tracer: 'Il faut tracer la représentation graphique de f !'
  };
  const MESSAGES = {
    image: function (q) { return 'Tu as calculé l’image de ' + q.k + ' !'; }, t2: 'Le tableau de valeurs est faux !', t1: 'Il y a une erreur dans le tableau de valeurs !', trace: 'Le tracé de la droite est faux !',
    plus_precis: 'Sois plus précis pour le type de la fonction f !', pas_lineaire: 'f n’est pas une fonction linéaire !', non_reduite: 'Réduis correctement ton expression !', non_developpee: 'Développe et réduis ton expression !', expression: 'L’expression de f(x) est fausse !'
  };

  const A = MEP.affines3N8s4 = {
    jusqua: function (f, bon) { let t; do t = f(); while (t === null || bon && !bon(t)); return t; },
    remarques: function () { return Object.assign(S().remarques(GRATUITS), PLUS); },
    messages: function (codes) { return codes.reduce(function (o, c) { const e = /^e(\d)$/.exec(c); o[c] = e ? ORDINAUX[e[1]] : MESSAGES[c] || S().messages([c])[c]; return o; }, {}); },
    gratuit: function (c) { return c === 'vide' || c === 'ecriture' || GRATUITS.indexOf(c) >= 0 || c in PLUS; },

    /* ---------- Vérification et tests ---------- */
    juger: function (q, r) {
      if (q.prix && /^\d+,\d\d$/.test(r.r || '')) r = Object.assign({}, r, { r: r.r.replace(/,?0+$/, '') }); // un prix s'écrit aussi avec deux décimales : 5,50
      const d = S().juger(q, r);
      if (d.code === 'juste' || A.gratuit(d.code)) return d;
      if (q.compte) return { code: 'e' + d.fautes.length, fautes: d.fautes };
      if (q.image && S().egales(r[q.champs[0].n], q.image)) return { code: 'image', fautes: d.fautes };
      return d;
    },
    verifier: function (q, r) { return A.juger(q, r).code; },
    fautes: function (q, r) { return A.juger(q, r).fautes; },
    solution: function (q) { return S().solution(q); },
    autresJustes: function (q) { const l = S().autresJustes(q); return q.prix && /^\d+(,\d)?$/.test(q.champs[0].v) ? l.concat({ r: q.champs[0].v + (/,/.test(q.champs[0].v) ? '0' : ',00') }) : l; },
    exemples: function (q) {
      const l = S().exemples(q).filter(function (e) { return !/juste|image/.test(A.verifier(q, e[0])); }), s = A.solution(q);
      if (q.image) { const r = {}; r[q.champs[0].n] = q.image; if (A.verifier(q, r) !== 'juste') l.push([r, 'image']); }
      if (!q.compte) return l;
      const t = {}, plusieurs = [];
      Object.keys(s).forEach(function (n, i) { t[n] = '−97'; if (i) plusieurs.push([Object.assign({}, s, t), 'e' + (i + 1)]); });
      return l.map(function (e) { return [e[0], A.gratuit(e[1]) ? e[1] : 'e1']; }).concat(Object.keys(s).some(function (n) { return s[n] === '−97'; }) ? [] : plusieurs.length ? plusieurs : [[t, 'e1']]);
    },
    consigne: function (q, champ) { return S().consigne(q, champ); },
    explication: function (q) { return S().explication(q); },
    saisie: function (q) {
      const s = S().saisie(q);
      if (q.sans) s.sans = q.sans;
      if (!q.choix && !q.nombres && !q.lettres) s.lettres = ['x'];
      return s;
    },
    aide: function (zone, l) { S().aide(zone, l); },

    /* ---------- Tarifs (s4ex1, s5ex3) ---------- */
    // Tirages d'origine ; les prix sont en centimes, un pourcentage p vaut p centièmes.
    tarif: function (alea, type, forfait, enX) {
      const e = function (a, b) { return alea.entier(a, b); }, s = S();
      const t = { 1: function () { return { n: 50 * e(2, 12), c: 50 * (forfait ? e(3, 6) : e(5, 9)), f: 25 * e(4, 8) }; }, 2: function () { return { n: forfait ? e(10, 15) : e(3, 8), c: 100 * (forfait ? e(3, 6) : e(12, 18)), f: 5 * e(14, 18) }; },
        3: function () { return { n: e(2, 13), c: forfait ? 10 * e(5, 9) : 50 * e(4, 7), f: e(12, 20) }; }, 4: function () { return { n: e(2, 20), c: 50 * (forfait ? e(10, 16) : e(10, 20)), f: e(15, 23) }; },
        5: function () { return { n: 50 * (forfait ? e(10, 20) : e(20, 30)), c: 5 * (forfait ? e(4, 6) : e(7, 11)), f: 50 * e(16, 21) }; } }[type]();
      if (!forfait) t.f = 0;
      const p = s.euros(t.c), f = MEP.decimal(t.f, 0).texte() + ' €', n = MEP.decimal(t.n, 0).texte();
      const T = { 1: ['Une société de transport propose à ses clients la formule suivante pour la livraison de leurs produits :', forfait ? 'un forfait fixe de ' + f + ' et ' + p + ' par kilomètre parcouru.' : p + ' par kilomètre parcouru.', 'Quel est le prix du transport pour ' + n + ' km parcourus ?', 'On désigne par $x$ le nombre de kilomètres parcourus. Exprime, en fonction de $x$, le prix à payer (en €).'],
        2: ['Une crèche propose le tarif suivant pour la garde d’un enfant :', forfait ? 'un forfait mensuel de ' + f + ', plus ' + p + ' par jour de garde.' : p + ' par jour de garde.', 'Quelle est la dépense pour Émilien, qui a fréquenté la crèche ' + n + ' jours ce mois-ci ?', 'Émilien a fréquenté la crèche $x$ jours ce mois-ci. Exprime, en fonction de $x$, la dépense (en €).'],
        3: ['Un vidéoclub propose à ses clients le tarif suivant :', forfait ? 'un abonnement mensuel de ' + f + ' et ' + p + ' par film loué.' : p + ' par film loué.', 'Quel est le prix payé par un client qui a loué ' + n + ' films en un mois ?', 'On désigne par $x$ le nombre de films loués en un mois. Exprime, en fonction de $x$, le prix payé (en €) par un client.'],
        4: ['Un marchand vend des jus de fruits au tarif suivant :', forfait ? p + ' la bouteille, avec en plus un forfait de transport de ' + f + '.' : p + ' la bouteille, transport compris.', 'Quel est le prix payé pour ' + n + ' bouteilles achetées ?', 'On désigne par $x$ le nombre de bouteilles achetées. Exprime, en fonction de $x$, le prix payé (en €).'],
        5: ['Le salaire mensuel d’un commercial se calcule de la manière suivante :', forfait ? f + ', auxquels s’ajoutent ' + t.c + ' % du bénéfice réalisé grâce à ses ventes mensuelles.' : t.c + ' % du bénéfice réalisé grâce à ses ventes mensuelles.', 'Quel est le salaire de ce commercial si le bénéfice réalisé grâce à ses ventes est de ' + n + ' € ?', 'On désigne par $x$ le bénéfice (en €) réalisé grâce à ses ventes mensuelles. Exprime, en fonction de $x$, le salaire mensuel (en €) de ce commercial.'] }[type];
      const c = s.d(t.c, 2), taux = type === 5 ? [t.c + ' % = ' + t.c + ' ÷ 100 = ' + c, 'Prendre ' + t.c + ' % d’un nombre, c’est le multiplier par ce nombre décimal.'] : [], nom = type === 5 ? 'Salaire' : type === 2 ? 'Dépense' : 'Prix';
      const q = { type: type, reduireGratuit: true, bas: [T[0], '• ' + T[1], T[enX ? 3 : 2]] };
      if (!enX) {
        const total = s.d(t.c * t.n + 100 * t.f, 2).replace(/\s/g, '');
        q.nombres = q.prix = true;
        q.bas.push('Réponse : {r} €');
        q.champs = [{ n: 'r', g: 'n', v: total, e: 'Réponse en euros', f: 'faux', max: 8 }];
        q.corr = taux.concat('$' + (t.f ? t.f + '+' : '') + c + '×' + t.n + ' = ' + total + '$', nom + ' : ' + MEP.decimal(t.c * t.n + 100 * t.f, 2).texte(t.c * t.n % 100 ? 2 : undefined) + ' €.');
      } else {
        const e1 = s.l([[c, 'x'], [t.f, '']]);
        q.bas.push(nom + ' (en €) : {r}');
        q.champs = [{ n: 'r', g: 'e', v: e1, e: nom + ' en fonction de x', f: 'faux', max: 12 }];
        q.corr = taux.concat((type === 5 ? 'Pour un bénéfice de $x$ euros' : 'Pour $x$ ' + { 1: 'kilomètres', 2: 'jours', 3: 'films', 4: 'bouteilles' }[type]) + ', on calcule $' + (t.f ? t.f + '+' : '') + c + '×x$.', nom + ' en fonction de $x$ : $' + e1 + '$');
      }
      return q;
    },
    preparerTarifs: function (alea, forfaits) { return { types: alea.melange([1, 2, 3, 4]).concat(5), forfaits: forfaits ? alea.melange([0, 0, 1, 1, 1]) : [0, 0, 0, 0, 0] }; },
    tirerTarif: function (numero, alea, serie) { const i = (numero - 1) % 5; return A.tarif(alea, serie.types[i], serie.forfaits[i], numero > 5); },

    /* ---------- Image d'un nombre (s4ex3, s5ex6) ---------- */
    image: function (numero, alea, a, b, n) {
      const s = S(), f = s.l([[a, 'x'], [b, '']]), v = a * n + b, reste = b ? (b > 0 ? '+' : '−') + Math.abs(b) : '', N = s.n(n), forme = numero < 3 ? 3 : numero % 3;
      const image = { n: 'y', g: 'n', v: s.n(v), e: 'Image', f: 'faux', max: 5 }, nombre = { n: 'x', g: 'n', v: N, e: 'Nombre', f: 'faux', max: 4 };
      const phrase = { 3: 'L’image du nombre ' + N + ' par la fonction $f$ est $f(' + N + ') = ' + s.n(a) + '×{x}' + reste + ' = {y}$.', 0: 'L’image du nombre ' + N + ' par la fonction $f$ se note $f({x})$ et ce nombre est {y}.', 1: 'L’image du nombre ' + N + ' par la fonction $f$ est le nombre $f({x}) = {y}$.', 2: 'Le nombre ' + N + ' a pour image par $f$ le nombre $f(' + N + ') = {y}$.' }[forme];
      return { nombres: true, compte: true, champs: forme === 2 ? [image] : [nombre, image], bas: ['Soit $f$ la fonction ' + (b ? 'affine' : 'linéaire') + ' définie par $f(x) = ' + f + '$.', phrase],
        corr: [{ l: [['f(' + N + ')', s.n(a) + '×' + s.par(n) + reste]].concat(b ? [['', s.n(a * n) + reste]] : [], [['', s.n(v)]]) }, 'Le nombre ' + N + ' a donc pour image ' + s.n(v) + ' par $f$.'] };
    },

    /* ---------- Antécédents et intersections (s4ex5, s5ex11, s5ex12) ---------- */
    // Résolution de ax + b = cx + d, étape par étape
    resoudre: function (a, b, c, d) {
      const s = S(), k = a - c, m = d - b, g = s.l([[a, 'x'], [b, '']]), l = [[null, g + ' = ' + s.l([[c, 'x'], [d, '']])]], sol = s.ecrit(m, k), t = [];
      if (c) t.push(c > 0 ? 'on soustrait ' + s.mono(c, 'x') : 'on ajoute ' + s.mono(-c, 'x'));
      if (b) t.push(b > 0 ? 'on soustrait ' + b : 'on ajoute ' + -b);
      if (t.length) l.push([null, s.mono(a, 'x') + (c ? (c > 0 ? '−' + s.mono(c, 'x') : '+' + s.mono(-c, 'x')) : '') + ' = ' + s.l([[d, '']]) + (b ? (b > 0 ? '−' + b : '+' + -b) : ''), t.join(', ')]);
      if (t.length && k !== 1) l.push([null, s.mono(k, 'x') + ' = ' + s.n(m)]);
      if (k !== 1) l.push([null, 'x = (' + s.n(m) + ')/(' + s.n(k) + ')', 'on divise par ' + s.n(k)]);
      if (!(m % k) || /,/.test(sol) || s.pgcd(m, k) > 1 || k < 0) l.push([null, 'x = ' + sol]);
      return { l: l.filter(function (e, i) { return !i || e[1] !== l[i - 1][1]; }) };
    },
    // k : nombre dont on cherche l'antécédent ; « rang » choisit le tirage d'origine de la question 1 à 5
    tirerAntecedent: function (rang, alea, affine) {
      const s = S(), e = function (a, b) { return alea.entier(a, b); }, b = function (signe) { return affine ? (signe ? alea.signe() : 1) * e(1, 9) : 0; };
      if (rang === 1) { const a = e(1, 6), o = b(false); return { a: a, b: o, k: o + a * e(1, 6) }; }
      if (rang === 2) { const a = alea.signe() * e(1, 6), o = b(true); return { a: a, b: o, k: o + a * e(1, 6) * alea.signe() }; }
      return A.jusqua(function () { return { a: alea.signe() * (rang === 3 ? e(1, 6) : e(3, 9)), b: b(true), k: alea.signe() * e(1, 6) }; }, function (t) {
        const m = t.k - t.b;
        return rang === 3 ? m % t.a && 10 * m % t.a === 0 : /\//.test(s.ecrit(m, t.a));
      });
    },
    antecedent: function (t, demande) {
      const s = S(), K = s.n(t.k), m = t.k - t.b;
      return { nombres: true, avec: [',', '/'], k: K, image: s.n(t.a * t.k + t.b), champs: [{ n: 'r', g: 'q', v: [m, t.a], e: 'Valeur de x', f: 'faux', max: 7 }],
        bas: ['Soit $f$ la fonction ' + (t.b ? 'affine' : 'linéaire') + ' définie par $f(x) = ' + s.l([[t.a, 'x'], [t.b, '']]) + '$.', demande.replace('K', K), '$x =$ {r}', 'Donne un nombre entier, un nombre décimal ou une fraction simplifiée.'],
        corr: ['On cherche le nombre $x$ tel que $f(x) = ' + K + '$ :', A.resoudre(t.a, t.b, 0, t.k)] };
    },
    aideAntecedent: ['Chercher l’antécédent de 12 par une fonction $g$, c’est chercher le nombre $x$ tel que $g(x) = 12$ : on résout une équation.'],

    /* ---------- Tableau de valeurs et droite (s4ex4, s5ex8) ---------- */
    // q : { n, d (coefficient n/d), b, x: [x1, x2] ou null, pas }
    tirerDroite: function (numero, alea, partie, affine) {
      const e = function (a, b) { return alea.entier(a, b); }, s = S(), lineaire = partie.serie.lineaire;
      if (numero < 3) {
        const n = numero === 1 ? 2 * e(1, 3) : alea.signe() * e(1, 5);
        return A.jusqua(function () { return { n: n / s.pgcd(n, 2), d: 2 / s.pgcd(n, 2), b: affine ? alea.signe() * e(1, 4) : 0, x: [0, numero === 1 ? e(2, 5) : 2 * e(1, 3)], pas: 1 }; }, function (q) { return Math.abs(q.n * q.x[1] / q.d + q.b) < 8; });
      }
      const b = affine && (numero > 5 || numero !== lineaire) ? alea.signe() * e(1, 4) : 0;
      if (numero < 6) { const n = numero === 3 ? 2 * e(1, 3) : alea.signe() * e(1, 5); return { n: n / s.pgcd(n, 2), d: 2 / s.pgcd(n, 2), b: b, x: null, pas: .5 }; }
      return A.jusqua(function () { return { n: alea.signe() * e(1, 9), d: e(2, 9), b: b, x: null, pas: .5 }; }, function (q) { return s.pgcd(q.n, q.d) === 1 && Math.abs(q.n) < 4 * q.d; });
    },
    preparerDroites: function (alea) { return { lineaire: alea.entier(3, 5) }; },
    coefficient: function (q) { return q.d === 1 ? S().n(q.n) : q.x || q.d === 2 ? S().ecrit(q.n, q.d) : S().ecrit(q.n, q.d, true); },
    formuleDroite: function (q) { return S().l([[A.coefficient(q), 'x'], [q.b, '']]); },
    demis: function (v) { return S().d(5 * v, 1); }, // v demis
    // Ordonnée du point d'abscisse X demis, en demis ; null si elle n'est pas sur le quadrillage
    ordonnee: function (q, X) { const y = q.n * X + 2 * q.b * q.d; return y % q.d || Math.abs(y / q.d) > 14 ? null : y / q.d; },
    lireDemis: function (texte) { const t = MEP.lireRelatif(texte).valeur.fois(2).texte(0, false).replace('−', '-'); return /^-?\d+$/.test(t) ? Number(t) : null; },
    champsDroite: function (q) { return q.x ? ['y1', 'y2'] : ['x1', 'y1', 'x2', 'y2']; },
    droite: {
      analyser: function (q, r) {
        const noms = A.champsDroite(q), pleins = noms.filter(function (n) { return r[n]; });
        if (pleins.length < noms.length) return { code: pleins.length ? 'incomplet' : 'vide', fautes: [] };
        const mal = noms.map(function (n) { const c = S().nombre(r[n], '0'); return [c === 'juste' || c === 'faux' ? '' : c, n]; }).filter(function (c) { return c[0]; });
        if (mal.length) return { code: mal[0][0], fautes: [mal[0][1]] };
        const v = function (n) { return MEP.lireRelatif(r[n]).valeur; };
        let X = q.x && q.x.map(function (x) { return 2 * x; });
        if (!X) {
          if (v('x1').egale(v('x2'))) return { code: 'memes', fautes: ['x2'] };
          const hors = ['x1', 'x2'].filter(function (n) { return v(n).compare('-7') < 0 || v(n).compare('9') > 0; });
          if (hors.length) return { code: 'domaine', fautes: hors };
          X = ['x1', 'x2'].map(function (n) { return A.lireDemis(r[n]); });
          const non = ['x1', 'x2'].filter(function (n, i) { return X[i] === null || A.ordonnee(q, X[i]) === null; });
          if (non.length) return { code: 'placer', fautes: non };
        }
        if (!r.droite) return { code: 'tracer', fautes: [] };
        const faux = ['y1', 'y2'].filter(function (n, i) { return !v(n).fois(2).egale(A.ordonnee(q, X[i])); });
        if (faux.length) return { code: 't' + faux.length, fautes: faux };
        return MEP.fautesDroite(r.droite, A.droite.but(q)) === 'juste' ? { code: 'juste', fautes: [] } : { code: 'trace', fautes: ['droite'] };
      },
      but: function (q) { return MEP.droiteRepere(MEP.quotient(q.n, q.d), q.b); },
      verifier: function (q, r) { return A.droite.analyser(q, r).code; },
      fautes: function (q, r) { return A.droite.analyser(q, r).fautes; },
      // Deux abscisses qui tombent sur le quadrillage : 0, puis la plus éloignée, entière si possible
      abscisses: function (q) {
        if (q.x) return q.x.map(function (x) { return 2 * x; });
        const l = [];
        for (let X = -14; X <= 18; X++) if (X && A.ordonnee(q, X) !== null) l.push(X);
        const entiers = l.filter(function (X) { return X % 2 === 0 && A.ordonnee(q, X) % 2 === 0; });
        return [0, (entiers.length ? entiers : l).sort(function (u, v) { return Math.abs(Math.abs(u) - 7) - Math.abs(Math.abs(v) - 7) || v - u; })[0]];
      },
      reponse: function (q, X) {
        const o = {};
        X.forEach(function (x, i) { if (!q.x) o['x' + (i + 1)] = A.demis(x); o['y' + (i + 1)] = A.demis(A.ordonnee(q, x)); });
        o.droite = A.droite.but(q);
        return o;
      },
      solution: function (q) { return A.droite.reponse(q, A.droite.abscisses(q)); },
      autresJustes: function (q) { return q.x ? [] : [A.droite.reponse(q, A.droite.abscisses(q).reverse())]; },
      exemples: function () { return []; }, // voir tests/constructions
      consigne: function (q, champ) {
        const f = ['Soit $f$ la fonction ' + (q.b ? 'affine' : 'linéaire') + ' définie par $f(x) = ' + A.formuleDroite(q) + '$.', q.x ? 'Complète le tableau de valeurs, puis trace la représentation graphique de cette fonction.' : 'Remplis le tableau de valeurs en choisissant deux valeurs de $x$, puis trace la représentation graphique de cette fonction.'];
        const c = function (n) { return champ(n); }, x = q.x ? q.x.map(function (v) { return String(v); }) : [c('x1'), c('x2')];
        return f.map(function (t) { return S().bloc(t, champ); }).concat(MEP.tableauDonnees([[MEP.formule('x')].concat(x), [MEP.formule('f(x)'), c('y1'), c('y2')]], { entetes: 'colonne' }));
      },
      explication: function (q) {
        const s = S(), X = A.droite.abscisses(q), a = A.coefficient(q), P = X.map(function (x) { return [A.demis(x), A.demis(A.ordonnee(q, x))]; });
        return P.map(function (p) { return s.bloc('$f(' + p[0] + ') = ' + s.mono(a, '').replace(/$/, '×' + s.par(p[0])) + (q.b ? (q.b > 0 ? '+' : '−') + Math.abs(q.b) : '') + ' = ' + p[1] + '$'); })
          .concat(s.bloc('La représentation graphique de $f$ est ' + (q.b ? 'la droite' : 'une droite qui passe par l’origine ; c’est la droite') + ' qui passe par les points de coordonnées (' + P[0].join(' ; ') + ') et (' + P[1].join(' ; ') + ').'));
      },
      saisie: function (q) {
        const o = {};
        A.champsDroite(q).forEach(function (n) { o[n] = { max: 5, etiquette: (n[0] === 'x' ? 'Valeur de x, ' : 'Image, ') + (n[1] === '1' ? 'première' : 'seconde') + ' colonne' }; });
        return [{ type: 'champs', touches: '1234567890'.split('').concat(',', '−'), champs: o },
          { type: 'repere:droite', etiquette: '(d)', finesse: q.pas, repere: { x: { min: -7, max: 9, pas: 1, nom: 'x' }, y: { min: -7, max: 7, pas: 1, nom: 'y' }, norme: true },
            correction: A.droite.abscisses(q).map(function (x) { return ['point', x / 2, A.ordonnee(q, x) / 2]; }) }];
      },
      figure: function (q, zone, champ) { zone.append(champ('repere')); }
    },

    /* ---------- Solides en perspective (s5ex5, s6ex1) ---------- */
    prisme: function (ab, ac, hauteur, coteHauteur) {
      return { l: 460, h: 330, titre: 'Prisme droit ABCDEF, de bases les triangles rectangles ABC et DEF', aires: [[[[130, 110], [330, 110], [230, 50]]], [[[130, 270], [330, 270], [330, 110], [130, 110]]]],
        traits: [[130, 270, 230, 210, 1], [230, 210, 330, 270, 1], [230, 210, 230, 50, 1]], droits: [[130, 270, 18, 0, 15, -9]], noms: [[112, 288, 'A'], [348, 288, 'B'], [250, 206, 'C'], [112, 108, 'D'], [348, 108, 'E'], [230, 38, 'F']],
        cotes: [[134, 292, 326, 292, ab, 230, 318]].concat(coteHauteur === 'gauche' ? [[85, 114, 85, 266, hauteur, 60, 197]] : [[375, 114, 375, 266, hauteur, 415, 197]]), textes: [[150, 68, ac]] };
    },
    maison: function (ab, bc, bf, so) { // pavé droit surmonté d'une pyramide de sommet S
      const dehors = so !== 'x'; // une mesure écrite dans la pyramide cacherait ses arêtes
      return { l: dehors ? 590 : 470, h: 350, g: 20, titre: 'Pavé droit ABCDEFGH surmonté d’une pyramide de sommet S et de base EFGH', aires: [[[[90, 200], [290, 200], [235, 40]]], [[[290, 200], [380, 145], [235, 40]]], [[[90, 300], [290, 300], [290, 200], [90, 200]]], [[[290, 300], [380, 245], [380, 145], [290, 200]]]],
        traits: [[90, 300, 180, 245, 1], [180, 245, 380, 245, 1], [180, 245, 180, 145, 1], [90, 200, 180, 145, 1], [180, 145, 380, 145, 1], [235, 40, 180, 145, 1], [235, 40, 235, 172, 1]], noms: [[72, 312, 'A'], [298, 324, 'B'], [398, 256, 'C'], [196, 266, 'D'], [72, 200, 'E'], [306, 222, 'F'], [398, 142, 'G'], [164, 150, 'H'], [235, 30, 'S'], [251, 190, 'O']],
        cotes: [[94, 322, 286, 322, ab, 190, 347], [48, 204, 48, 296, bf, 8, 258]].concat(dehors ? [[430, 44, 430, 168, 'SO = ' + so, 508, 114]] : []), textes: [[366, 296, bc]].concat(dehors ? [] : [[224, 118, so]]) };
    },
    cylindre: function (rayon, hauteur, cone) {
      return { l: 460, h: 350, titre: cone ? 'Cylindre auquel on a retiré un cône de même base' : 'Cylindre de révolution', traits: [[120, 80, 120, 250], [320, 80, 320, 250]].concat(cone ? [[120, 250, 220, 140, 1], [320, 250, 220, 140, 1], [220, 250, 220, 140, 1]] : [[220, 250, 320, 250, 1]]),
        ellipses: [[220, 80, 100, 28], [220, 250, 100, 28, 1]], cotes: [[222, 298, 318, 298, rayon, 270, 324], [350, 84, 350, 246, hauteur, 390, 173]], textes: cone ? [[236, 212, 'x']] : [] };
    },

    /* ---------- Figures codées à la main ---------- */
    // d : { l, h, titre, aires: [[points, couleur]], traits: [[x, y, X, Y, 'tirets']], noms: [[x, y, texte]], cotes: [[x, y, X, Y, texte, tx, ty]], droits: [[x, y, dx, dy, ex, ey]], ellipses: [[x, y, a, b, 'bas']] }
    dessiner: function (zone, d) {
      const s = MEP.svg('svg', { viewBox: -(d.g || 0) + ' 0 ' + (d.l + (d.g || 0)) + ' ' + d.h, width: '100%', role: 'img', 'aria-label': d.titre, style: 'display:block;max-width:' + d.l * 1.15 + 'px;margin:0 auto' });
      const trait = function (p, plus) { MEP.svg('path', Object.assign({ d: p, fill: 'none', stroke: '#1c2733', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, plus), s); };
      const chemin = function (l) { return 'M' + l.map(function (p) { return p.join(' '); }).join('L'); };
      const texte = function (x, y, t, plus) { MEP.svg('text', Object.assign({ x: x, y: y, 'text-anchor': 'middle', 'font-size': 23, 'font-family': 'inherit', fill: '#1c2733' }, plus), s).textContent = t; };
      (d.aires || []).forEach(function (a) { trait(chemin(a[0]) + 'Z', { fill: a[1] || '#f3f7fb', stroke: a[2] || '#1c2733' }); });
      (d.traits || []).forEach(function (t) { trait('M' + t[0] + ' ' + t[1] + 'L' + t[2] + ' ' + t[3], t[4] ? { 'stroke-dasharray': '7 6', 'stroke-width': 2 } : {}); });
      (d.ellipses || []).forEach(function (e) {
        const arc = function (k) { return 'M' + (e[0] - e[2]) + ' ' + e[1] + 'A' + e[2] + ' ' + e[3] + ' 0 0 ' + k + ' ' + (e[0] + e[2]) + ' ' + e[1]; };
        trait(arc(1), e[4] ? { 'stroke-dasharray': '7 6', 'stroke-width': 2 } : {}); trait(arc(0));
      });
      (d.droits || []).forEach(function (o) { trait(chemin([[o[0] + o[2], o[1] + o[3]], [o[0] + o[2] + o[4], o[1] + o[3] + o[5]], [o[0] + o[4], o[1] + o[5]]]), { 'stroke-width': 1.8 }); });
      (d.cotes || []).forEach(function (c) {
        const u = Math.hypot(c[2] - c[0], c[3] - c[1]), i = (c[2] - c[0]) / u, j = (c[3] - c[1]) / u, p = { stroke: '#8a4b00', 'stroke-width': 1.8 };
        trait('M' + c[0] + ' ' + c[1] + 'L' + c[2] + ' ' + c[3], p);
        [[c[0], c[1], 1], [c[2], c[3], -1]].forEach(function (b) { [1, -1].forEach(function (k) { trait('M' + b[0] + ' ' + b[1] + 'L' + (b[0] + b[2] * 10 * i + k * 5 * j) + ' ' + (b[1] + b[2] * 10 * j - k * 5 * i), p); }); });
        texte(c[5], c[6], c[4], { fill: '#6b3500', 'font-weight': 'bold', 'font-style': c[4] === 'x' ? 'italic' : 'normal' });
      });
      (d.textes || []).forEach(function (n) { texte(n[0], n[1], n[2], { fill: '#6b3500', 'font-weight': 'bold', 'font-style': n[2] === 'x' ? 'italic' : 'normal' }); });
      (d.noms || []).forEach(function (n) { texte(n[0], n[1], n[2], { 'font-weight': 'bold' }); });
      zone.append(s, MEP.html('p', {}, 'La figure n’est pas à l’échelle.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = A;
})(typeof window !== 'undefined' ? window : global);
