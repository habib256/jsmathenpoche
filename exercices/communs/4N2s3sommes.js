/*
 * 4N2s3sommes.js — sommes et différences de fractions relatives (4N2, série 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const p = function (c) { return h('p', {}, c); };
  // À charger avec « formules », « nombres-reels » et « deroulement ».
  // Un calcul : { nom, t: [[numérateur, dénominateur], …], s: [1, 1 ou −1, …] } ; dénominateur 1 : un entier.

  const S = MEP.sommes4N2 = {
    p: p,
    LETTRES: 'ABCDEFGHJKLMNPQRSTUVWXYZ'.split(''), // ni I ni O, qui ressemblent à 1 et à 0
    pgcd: function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const r = a % b; a = b; b = r; } return a; },
    ppcm: function (l) { return l.reduce(function (m, d) { return m / S.pgcd(m, d) * d; }, 1); },
    jusqua: function (tirage, condition) { for (;;) { const t = tirage(); if (t && condition(t)) return t; } },
    premier: function (n) { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; },
    irreductibles: function (t) { return t.every(function (f) { return S.pgcd(f[0], f[1]) === 1; }); },
    signer: function (alea, t) { return t.map(function (f) { return [f[0] * alea.signe(), f[1]]; }); },

    /* ---------- Écriture ---------- */

    nb: function (n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ' '); },
    e: function (n) { return n < 0 ? '−' + S.nb(-n) : S.nb(n); },
    par: function (n) { return n < 0 ? '(' + S.e(n) + ')' : S.nb(n); },
    fr: function (n, d) { return d === 1 ? S.e(n) : S.par(n) + '/' + S.nb(d); },
    signe: function (s) { return s < 0 ? ' − ' : ' + '; },
    // Suite de termes : ecrire(terme, rang) donne le texte de chacun.
    suite: function (q, ecrire) { return q.t.map(function (f, i) { return (i ? S.signe(q.s[i]) : '') + ecrire(f, i); }).join(''); },
    calcul: function (q) { return S.suite(q, function (f, i) { return i && f[1] === 1 ? S.par(f[0]) : S.fr(f[0], f[1]); }); },
    pm: function (q) { return S.ppcm(q.t.map(function (f) { return f[1]; })); },
    total: function (q) { const m = S.pm(q); return q.t.reduce(function (x, f, i) { return x + q.s[i] * f[0] * (m / f[1]); }, 0); },
    reduite: function (q) { const n = S.total(q), m = S.pm(q), g = S.pgcd(n, m); return [n / g, m / g]; },
    lister: function (l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]; },
    lignes: function (nom, l, champ) { return h('div', { 'class': 'calcul5' }, MEP.lignesFormules(l.map(function (t, i) { return Array.isArray(t) ? [i ? '' : nom, t[0], t[1]] : [i ? '' : nom, t]; }), champ)); },

    // Du calcul avec les produits jusqu'au résultat simplifié ; de : première ligne voulue.
    redaction: function (q, de) {
      const m = S.pm(q), n = S.total(q), g = S.pgcd(n, m);
      const l = [S.calcul(q), S.suite(q, function (f) { const k = m / f[1]; return k === 1 ? S.fr(f[0], m) : '(' + S.e(f[0]) + '×' + k + ')/(' + f[1] + '×' + k + ')'; }),
        '(' + S.suite(q, function (f, i) { const v = f[0] * (m / f[1]); return i ? S.par(v) : S.e(v); }) + ')/' + m, S.par(n) + '/' + m];
      if (g > 1) l.push(S.fr(n / g, m / g));
      return l.slice(de || 0);
    },
    phraseSimplification: function (q) {
      const g = S.pgcd(S.total(q), S.pm(q));
      return g > 1 ? p('On a simplifié la dernière fraction en divisant le numérateur et le dénominateur par ' + g + '.') : null;
    },
    // Le plus petit multiple commun, et les suivants.
    phraseMultiple: function (q) {
      const ds = q.t.map(function (f) { return f[1]; }).filter(function (d, i, l) { return d !== 1 && l.indexOf(d) === i; }), m = S.pm(q);
      const produits = ds.filter(function (d) { return d !== m; }).map(function (d) { return d + ' × ' + m / d + ' = ' + m; });
      return 'Le plus petit multiple commun aux dénominateurs ' + S.lister(ds) + ' est ' + m + (produits.length ? ' : ' + S.lister(produits) : '') + '. Les multiples communs suivants sont ' + [2, 3, 4].map(function (k) { return S.nb(k * m); }).join(', ') + '… (il en existe une infinité).';
    },
    expliquer: function (q) { return [p(S.phraseMultiple(q)), S.lignes(q.nom, S.redaction(q))].concat(S.phraseSimplification(q) || []); },

    /* ---------- Calcul à compléter ---------- */

    // Un entier, ou un calcul d'entiers : { v: entier, simple } ; null si c'est mal écrit.
    lire: function (texte) {
      const t = String(texte).replace(/\s/g, '').replace(/-/g, '−');
      if (/^[+−]?\d+$/.test(t)) return { v: Number(t.replace('−', '-')), simple: true };
      const r = MEP.reel(t.replace(/^\+/, ''));
      if (r.erreur) return null;
      const x = r.exact();
      return x && x.den === BigInt(1) ? { v: Number(x.num), simple: false } : null;
    },
    // o.genre : 'facteurs' (5 × {k0} sur 7 × {j0}) ou 'fractions' ({n0} sur {d0}) ; o.suite : une ligne facultative pour simplifier.
    cases: function (q, o) {
      const l = [], m = S.pm(q);
      q.t.forEach(function (f, i) { if (o.genre === 'fractions') l.push('n' + i, 'd' + i); else if (f[1] !== m) l.push('k' + i, 'j' + i); });
      return l;
    },
    juger: function (q, r, o) {
      const cases = S.cases(q, o), noms = cases.concat('num', 'den'), sup = o.suite ? ['num2', 'den2'] : [], tous = noms.concat(sup), v = {}, m = S.pm(q), N = S.total(q);
      const non = function (code, fautes) { return { code: code, fautes: fautes || [] }; }, vide = function (n) { return !r[n]; };
      if (tous.every(vide)) return non('vide');
      const suite = sup.length > 0 && !sup.every(vide);
      if (noms.some(vide) || suite && sup.some(vide)) return non('incomplet');
      const lus = suite ? tous : noms, mal = lus.filter(function (n) { v[n] = S.lire(r[n]); return !v[n]; });
      if (mal.length) return non('ecriture', mal);
      const nuls = lus.filter(function (n) { return /^[djk]/.test(n) && v[n].v === 0; });
      if (nuls.length) return non('zero', nuls);
      // Deuxième ligne : chaque fraction, réécrite.
      const t = q.t.map(function (f, i) {
        if (o.genre === 'fractions') return { n: v['n' + i].v, d: v['d' + i].v, cn: 'n' + i, cd: 'd' + i };
        return f[1] === m ? { n: f[0], d: m } : { n: f[0] * v['k' + i].v, d: f[1] * v['j' + i].v, cn: 'k' + i, cd: 'j' + i };
      });
      if (t.some(function (x) { return x.d !== t[0].d || x.d % m; })) return non('denos', t.filter(function (x) { return x.cd && x.d !== m; }).map(function (x) { return x.cd; }));
      const rangs = t.map(function (x, i) { return i; });
      let fautes = null;
      const essayer = function (place, reste) { // deux termes de même signe peuvent être échangés
        if (!reste.length) {
          const f = t.filter(function (x, i) { const a = q.t[place[i]]; return x.n * a[1] !== x.d * a[0]; }).map(function (x) { return x.cn; });
          if (!fautes || f.length < fautes.length) fautes = f;
          return;
        }
        reste.forEach(function (k) {
          const i = place.length;
          if (k === i || o.genre === 'fractions' && q.s[k] === q.s[i]) essayer(place.concat(k), reste.filter(function (x) { return x !== k; }));
        });
      };
      essayer([], rangs);
      if (fautes.length) return non('meme', fautes);
      const bon = function (a, b) { return v[a].v * m === N * v[b].v; }, a = suite ? 'num2' : 'num', b = suite ? 'den2' : 'den', s = S.reduite(q);
      const faux = function (a, b) { return Math.abs(v[b].v) === m || Math.abs(v[b].v) === s[1] ? [a] : [a, b]; };
      if (suite && !bon('num', 'den')) return non('intermediaire', faux('num', 'den'));
      if (!bon(a, b)) return non('resultat', faux(a, b));
      if (!v[a].simple || !v[b].simple) return non('calcul');
      if (S.pgcd(v[a].v, v[b].v) > 1) return non('non_simplifie', [a, b]);
      return v[b].v < 0 ? non('denominateur') : non('juste');
    },
    solution: function (q, o) {
      const m = S.pm(q), s = S.reduite(q), r = {}, N = S.total(q), brut = o.suite && s[1] !== m;
      q.t.forEach(function (f, i) { const k = m / f[1]; if (o.genre === 'fractions') { r['n' + i] = S.saisi(f[0] * k); r['d' + i] = String(m); } else if (k !== 1) { r['k' + i] = String(k); r['j' + i] = String(k); } });
      r.num = S.saisi(brut ? N : s[0]); r.den = String(brut ? m : s[1]);
      if (o.suite) { r.num2 = brut ? S.saisi(s[0]) : ''; r.den2 = brut ? String(s[1]) : ''; }
      return r;
    },
    saisi: function (n) { return n < 0 ? '−' + -n : String(n); },
    exemples: function (q, o) {
      const j = S.solution(q, o), s = S.reduite(q), cases = S.cases(q, o), avec = function (x) { return Object.assign({}, j, x); }, un = function (n, v) { const x = {}; x[n] = v; return avec(x); };
      const fin = function (a, b) { return avec(o.suite ? { num: S.saisi(a), den: S.saisi(b), num2: '', den2: '' } : { num: S.saisi(a), den: S.saisi(b) }); };
      const l = [[fin(s[0] + 1, s[1]), 'resultat'], [un(cases[0], S.saisi(Number(j[cases[0]].replace('−', '-')) + 1)), 'meme'], [un(cases[1], String(Number(j[cases[1]]) + 1)), 'denos'], [un('num', ''), 'incomplet'], [un('num', '−'), 'ecriture'], [un('den', '0'), 'zero'],
        [fin(2 * s[0], 2 * s[1]), 'non_simplifie'], [fin(-s[0], -s[1]), 'denominateur']];
      if (o.suite) l.push([avec({ num2: S.saisi(s[0]), den2: '' }), 'incomplet'], [avec({ num: S.saisi(S.total(q) + 1), den: String(S.pm(q)), num2: S.saisi(s[0]), den2: String(s[1]) }), 'intermediaire'],
        [avec({ num: S.saisi(S.total(q) - 1) + '+1', den: String(S.pm(q)), num2: '', den2: '' }), 'calcul']);
      return l;
    },
    autresJustes: function (q, o) {
      const j = S.solution(q, o), s = S.reduite(q), m = S.pm(q), l = [];
      if (o.suite) {
        l.push(Object.assign({}, j, { num: S.saisi(s[0]), den: String(s[1]), num2: '', den2: '' }));
        l.push(Object.assign({}, j, { num: S.saisi(S.total(q) - 1) + '+1', den: String(m), num2: S.saisi(s[0]), den2: String(s[1]) }));
      }
      if (S.cases(q, o).length === 2 * q.t.length) { // un multiple commun plus grand
        const d = Object.assign({}, j);
        S.cases(q, o).forEach(function (n) { d[n] = S.saisi(2 * Number(j[n].replace('−', '-'))); });
        l.push(d);
      }
      if (o.genre === 'fractions') q.s.forEach(function (x, i) { if (i && x === q.s[0] && l.length < 4) { const d = Object.assign({}, j); d.n0 = j['n' + i]; d['n' + i] = j.n0; l.push(d); } });
      return l;
    },
    saisie: function (q, o) {
      const c = {}, noms = { n: 'numérateur', d: 'dénominateur', k: 'facteur du numérateur', j: 'facteur du dénominateur' };
      S.cases(q, o).forEach(function (n) { c[n] = { max: o.genre === 'fractions' ? 8 : 4, etiquette: 'Fraction ' + (Number(n[1]) + 1) + ', ' + noms[n[0]] }; });
      c.num = { max: 8, etiquette: 'Numérateur du résultat' }; c.den = { max: o.genre === 'fractions' ? 8 : 5, etiquette: 'Dénominateur du résultat' }; // le produit de quatre dénominateurs peut dépasser 99 999
      if (o.suite) { c.num2 = { max: 6, facultatif: true, etiquette: 'Numérateur simplifié, facultatif' }; c.den2 = { max: 5, facultatif: true, etiquette: 'Dénominateur simplifié, facultatif' }; }
      return { type: 'champs', touches: '1234567890'.split('').concat(o.touches || '−'), champs: c };
    },
    grille: function (q, o, champ) {
      const m = S.pm(q);
      const l = [S.calcul(q), S.suite(q, function (f, i) { return o.genre === 'fractions' ? '{n' + i + '}/{d' + i + '}' : f[1] === m ? S.fr(f[0], m) : '(' + S.e(f[0]) + '×{k' + i + '})/(' + f[1] + '×{j' + i + '})'; }), '{num}/{den}'];
      if (o.suite) l.push(['{num2}/{den2}', '(si nécessaire)']);
      return S.lignes(q.nom, l, champ);
    },

    REMARQUES: { vide: 'Il faut compléter les cases !', incomplet: 'Réponse incomplète ! Il faut compléter toutes les cases !', ecriture: 'Un nombre est mal écrit !',
      denominateur: 'C’est égal, mais écris ton résultat avec un dénominateur positif !', calcul: 'Effectue les calculs de ton résultat !' },
    MESSAGES: { zero: 'Faux ! Un dénominateur ne peut pas être égal à 0 !', denos: 'Faux ! Les dénominateurs de la deuxième ligne ne conviennent pas : il faut un même multiple commun !', meme: 'La mise au même dénominateur est fausse !',
      resultat: 'Le résultat final n’est pas correct !', non_simplifie: 'Le résultat n’a pas été simplifié au maximum !' },
    // Le calcul, puis une remarque si le dénominateur commun choisi n'est pas le plus petit.
    temps: function (q, o, consigne) {
      const choisi = function (reponses) { const r = reponses[0], n = S.cases(q, o)[1]; return o.genre === 'fractions' ? S.lire(r[n]).v : S.lire(r[n]).v * q.t[Number(n[1])][1]; };
      return [
        { remarques: S.REMARQUES, messages: Object.assign({}, S.MESSAGES, o.suite ? { intermediaire: 'Le résultat intermédiaire est faux !' } : {}),
          consigne: function (q, champ) { return consigne.map(p).concat(S.grille(q, o, champ)); },
          saisie: function () { return S.saisie(q, o); },
          verifier: function (q, r) { return S.juger(q, r, o).code; }, fautes: function (q, r) { return S.juger(q, r, o).fautes; },
          solution: function () { return S.solution(q, o); }, explication: function () { return S.expliquer(q); },
          exemples: function () { return S.exemples(q, o); }, autresJustes: function () { return S.autresJustes(q, o); } },
        { observer: true, si: function (q, reponses) { return choisi(reponses) !== S.pm(q); },
          consigne: function (q, champ, reponses) { return p('Le calcul est juste. Tu noteras que tu n’avais pas choisi le plus petit multiple commun : c’est ' + S.pm(q) + ', et non ' + S.e(choisi(reponses)) + '.'); } }
      ];
    },

    /* ---------- Multiple commun, puis transformation (exercices 3 à 5) ---------- */

    NOMS: ['A', 'B', 'C', 'D'],
    nommer: function (q) { return q.t.map(function (f, i) { return (i ? q.s[i] < 0 ? '−' : '+' : '') + S.NOMS[i]; }).join(''); },
    tempsMultiple: function (q) {
      const m = S.pm(q), noms = S.NOMS.slice(0, q.t.length);
      return [{
        remarques: { vide: 'Il faut compléter la case !', nul: '0 est un multiple de tous les nombres, mais il ne peut pas être un dénominateur. Propose un autre multiple !' }, messages: { faux: 'Faux !' },
        consigne: function (q, champ) {
          return [p('Propose un multiple commun aux dénominateurs des fractions ' + S.lister(noms) + ' :'),
            p(q.t.reduce(function (l, f, i) { return l.concat(i ? ' ; ' : '', h('span', { style: 'white-space:nowrap' }, MEP.formule(noms[i] + ' = ' + S.fr(f[0], f[1])))); }, [])), p(['Multiple commun : ', champ('reponse')])];
        },
        saisie: { type: 'champs', touches: '1234567890'.split(''), max: 6 },
        verifier: function (q, r) { return !r ? 'vide' : Number(r) === 0 ? 'nul' : Number(r) % m ? 'faux' : 'juste'; },
        solution: function () { return String(m); }, explication: function () { return p(S.phraseMultiple(q)); },
        exemples: function () { return [['0', 'nul'], [String(m + 1), 'faux'], [String(3 * m), 'juste']]; }, autresJustes: function () { return [String(2 * m)]; }
      }];
    },
    tempsTransformer: function (q) {
      const o = { genre: 'facteurs' }, m = S.pm(q), nom = S.nommer(q), cases = S.cases(q, o);
      const fausses = function (r) { return cases.filter(function (n) { return Number(r[n]) * q.t[Number(n[1])][1] !== m; }); };
      const rangs = function (r) { return q.t.map(function (f, i) { return i; }).filter(function (i) { return fausses(r).some(function (n) { return n[1] === String(i); }); }); };
      const operation = q.t.length > 2 ? 'effectuer ce calcul' : q.s[1] > 0 ? 'ajouter ces deux fractions' : 'soustraire ces deux fractions';
      const messages = { plusieurs: function (q, r) { return 'Les fractions ' + S.lister(rangs(r).map(function (i) { return S.NOMS[i]; })) + ' n’ont pas été correctement réécrites !'; } };
      q.t.forEach(function (f, i) { if (f[1] !== m) messages['fraction' + S.NOMS[i]] = 'La fraction ' + S.NOMS[i] + ' n’a pas été correctement réécrite !'; });
      return [
        { remarques: { vide: 'Il faut compléter les cases !', incomplet: 'Réponse incomplète ! Il faut compléter toutes les cases !' }, messages: messages,
          consigne: function (q, champ) {
            return [p('Pour ' + operation + ', le plus simple est de se ramener au cas où les fractions ont ' + m + ' comme dénominateur commun. Effectue cette transformation. Ensuite, tu verras la fin du calcul.'),
              S.lignes(nom, [S.calcul(q), S.suite(q, function (f, i) { return f[1] === m ? S.fr(f[0], m) : '(' + S.e(f[0]) + '×{k' + i + '})/(' + f[1] + '×{j' + i + '})'; })], champ)];
          },
          saisie: function () { const c = S.saisie(q, o); delete c.champs.num; delete c.champs.den; c.touches = '1234567890'.split(''); return c; },
          verifier: function (q, r) {
            const vides = cases.filter(function (n) { return !r[n]; }).length;
            if (vides) return vides === cases.length ? 'vide' : 'incomplet';
            const f = rangs(r);
            return !f.length ? 'juste' : f.length > 1 ? 'plusieurs' : 'fraction' + S.NOMS[f[0]];
          },
          fautes: function (q, r) { return fausses(r); },
          solution: function () { const r = S.solution(q, o); delete r.num; delete r.den; return r; },
          explication: function () {
            return p(q.t.map(function (f, i) { return f[1] === m ? S.NOMS[i] + ' a déjà ' + m + ' pour dénominateur.' : S.NOMS[i] + ' : ' + f[1] + ' × ' + m / f[1] + ' = ' + m + ', donc on multiplie le numérateur et le dénominateur par ' + m / f[1] + '.'; }).join(' '));
          },
          exemples: function () {
            const j = S.solution(q, o), tout = {}, un = {}, manque = Object.assign({}, j);
            delete j.num; delete j.den; delete manque.num; delete manque.den; manque[cases[1]] = '';
            cases.forEach(function (n) { tout[n] = String(Number(j[n]) + 1); });
            un[cases[0]] = tout[cases[0]];
            return [[Object.assign({}, j, un), 'fraction' + S.NOMS[Number(cases[0][1])]], [manque, 'incomplet']].concat(cases.length > 2 ? [[tout, 'plusieurs']] : []);
          } },
        { titre: 'Fin du calcul', observer: true, consigne: function () { return [S.lignes(nom, S.redaction(q, 1))].concat(S.phraseSimplification(q) || []); } }
      ];
    },
    // Cinq calculs pour dix questions : le multiple commun, puis la transformation.
    paire: function (numero, partie, signes) { const t = partie.serie[Math.ceil(numero / 2) - 1]; return { genre: numero % 2 ? 'multiple' : 'transformer', t: t, s: numero % 2 ? t.map(function () { return 1; }) : signes }; },

    /* ---------- Tirages communs ---------- */

    nom: function (alea) { return alea.un(S.LETTRES); },
    // Deux fractions positives. genre : premiers entre eux, multiple, commun (ni l'un ni l'autre), libre.
    deux: function (alea, genre, max, condition) {
      const petits = genre === 'premiers';
      return S.jusqua(function () { return [[alea.entier(1, max), alea.entier(2, petits ? 25 : 60)], [alea.entier(1, max), alea.entier(2, petits ? 30 : 60)]]; }, function (t) {
        const f = t[0][1], g = t[1][1], m = S.ppcm([f, g]), x = m === f || m === g;
        return f !== g && S.irreductibles(t) && (genre === 'multiple' ? x : m < 100) && (genre === 'premiers' ? m === f * g : genre === 'commun' ? m !== f * g && !x : true) && (!condition || condition(t));
      });
    },
    // Trois ou quatre fractions ; relatifs : avec des signes ; bon(calcul) : condition sur le résultat.
    plusieurs: function (alea, genre, relatifs, bon) {
      const D = function (t) { return S.ppcm(t.map(function (f) { return f[1]; })); }, n = function (max) { return alea.entier(1, max) * (relatifs ? alea.signe() : 1); }, g = S.pgcd;
      const tirages = {
        premiers: function () { // trois dénominateurs premiers entre eux deux à deux
          const petits = [2, 3, 4, 5, 7, 8, 9, 11], f = alea.un(petits), k = alea.un(petits);
          if (f * k >= 36 || g(f, k) > 1) return null;
          const d = alea.entier(2, Math.floor(130 / (f * k) - 1) + 1);
          return g(d, f) === 1 && g(d, k) === 1 ? [[n(12), f], [n(12), k], [n(12), d]] : null;
        },
        multiple: function () { // un dénominateur est multiple des autres
          const f = alea.entier(2, 48), k = alea.entier(2, 100), d = alea.entier(2, 120), m = D([[1, f], [1, k]]), t = [[n(12), f], [n(12), k], [n(12), d]], M = D(t);
          return !S.premier(f) && (m === f || m === k) && (M === f || M === k || M === d) && f !== k && f !== d && k !== d ? t : null;
        },
        commun: function () { // aucun dénominateur n'est multiple des autres
          const f = alea.entier(2, 19), k = alea.entier(2, 19), d = alea.entier(2, 60), t = [[n(12), f], [n(12), k], [n(12), d]], M = D(t);
          return !S.premier(f) && !S.premier(k) && f !== k && M < 100 && M !== f && M !== k && M !== d && g(f, k) > 1 && g(f, d) > 1 && g(k, d) > 1 ? t : null;
        },
        quatre: function () { // produits de 2, t, u et v
          const a = 2, b = alea.entier(2, 3), u = alea.entier(2, 3), v = alea.un([3, 5, 7]), t = [[n(12), a * b], [n(18) , u * v], [n(12), a * b * u], [n(18), b * u * v]];
          t[1][0] += t[1][0] < 0 ? -1 : 1; t[3][0] += t[3][0] < 0 ? -1 : 1;
          return D(t) < 101 ? t : null;
        },
        libres: function () {
          const l = [2, alea.entier(2, 3), alea.un([3, 7, 11]), alea.un([3, 5, 7])];
          const d = l.map(function (x) { return Math.max(l.reduce(function (y, z) { return alea.entier(0, 1) ? y * z : y; }, 1), x); });
          const t = [[n(12), d[0]], [n(18), d[1]], [n(12), d[2]], [n(18), d[3]]];
          t[1][0] += t[1][0] < 0 ? -1 : 1; t[3][0] += t[3][0] < 0 ? -1 : 1;
          return D(t) < (bon && bon.max || 101) && d[0] !== d[1] && d[1] !== d[2] ? t : null;
        }
      };
      return S.jusqua(tirages[genre], function (t) { return S.irreductibles(t) && (!bon || bon(t)); });
    },
    // Vrai si le résultat est un nombre entier.
    entier: function (t, s) { const q = { t: t, s: s }; return S.total(q) % S.pm(q) === 0; },

    /* ---------- Aides ---------- */

    aideRegle: function (zone) {
      zone.append(p('Pour additionner (ou soustraire) des fractions de même dénominateur, on calcule la somme (ou la différence) des numérateurs et on conserve le dénominateur commun.'));
    },
    exemple: function (zone, titre, q, apres) { zone.append(p(titre), S.lignes(q.nom || 'A', S.redaction(q))); if (apres) zone.append(p(apres)); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
