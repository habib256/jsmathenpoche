/*
 * 3N3s4radicaux.js — calculs avec des racines carrées (3N3, séries 4 à 6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Trois sortes de questions, données simples dans q :
//   trous : { val, lignes: [[nom, ligne, indication], …] } ; une ligne de R.ligne('√({}²×5)', [7]) : un nombre par {}, plusieurs listes si plusieurs réponses se valent ;
//           une ligne fausse coûte un essai ; une ligne vraie mais différente de celle attendue donne la remarque « egal » (texte : q.egal)
//   libre : { calcul } ; une réponse au clavier, comparée par MEP.comparerReels (forme simplifiée)
//   choix : { bons: écriture juste, choix: [[code, écriture], …], erreurs: { code: message } }
// Communs : phrase, nom, ecrit (écriture de départ), dire, correction: [[nom, écriture, indication], …].
(function (racine) {
  'use strict';
  const MEP = racine.MEP, MOINS = '−';
  const CHIFFRES = '1234567890'.split('');
  const signe = function (n) { return n < 0 ? MOINS + -n : String(n); };
  const nombre = function (v) { // « 12 », « −3 » ou « 7² » ; NaN sinon
    const m = /^(−?)(0|[1-9]\d*)(²?)$/.exec((v || '').replace(/\s/g, ''));
    return !m || m[1] && m[3] ? NaN : (m[1] ? -1 : 1) * (m[3] ? m[2] * m[2] : Number(m[2]));
  };
  const remplir = function (ligne, valeurs, calcul) { return ligne.noms.reduce(function (t, n, i) { return t.replace('{' + n + '}', function () { return calcul && valeurs[i] < 0 ? '(' + signe(valeurs[i]) + ')' : signe(valeurs[i]); }); }, ligne.t); };
  const egaux = function (a, b) { return a.every(function (x, i) { return x === b[i]; }); };

  const R = MEP.radicaux3N3s4 = {
    signe: signe,
    jusqua: function (f, bon) { let t; do t = f(); while (!bon(t)); return t; },
    pgcd: function (a, b) { while (b) { const r = a % b; a = b; b = r; } return Math.abs(a); },
    // Aucun carré parfait autre que 1 ne divise n
    simple: function (n) { for (let i = 2; i * i <= n; i++) if (n % (i * i) === 0) return false; return true; },
    // n = a² × b, b le plus petit possible
    extraire: function (n) { let a = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; a *= i; } return [a, n]; },
    // Somme de termes [coefficient, radicande] ; radicande absent : un entier
    S: function (l) {
      return l.map(function (t, i) {
        const k = Math.abs(t[0]), rac = t[1] ? '√(' + t[1] + ')' : '';
        return (t[0] < 0 ? MOINS : i ? '+' : '') + (k === 1 && rac ? '' : k) + rac;
      }).join('');
    },
    // Une ligne : chaque {} est une case ; les listes de nombres sont les façons justes de la remplir.
    ligne: function (t) { return { t: t, justes: Array.prototype.slice.call(arguments, 1) }; },
    trous: function (q) {
      let n = 0;
      q.genre = 'trous';
      q.lignes.forEach(function (l) {
        if (typeof l[1] === 'string') l[1] = R.ligne(l[1]);
        l[1].noms = [];
        const parts = l[1].t.split('|'); // « | » : suite à la ligne suivante
        l[1].coupe = parts[0].length < l[1].t.length ? parts[0].split('{}').length - 1 : 0;
        l[1].t = parts.join('').replace(/{}/g, function () { l[1].noms.push('c' + ++n); return '{c' + n + '}'; });
      });
      q.nombre = n;
      return q;
    },
    libre: function (q) { q.genre = 'libre'; if (!q.calcul) q.calcul = q.ecrit; return q; },
    choix: function (q, alea) { q.genre = 'choix'; q.choix = alea.melange(q.choix); return q; },
    cases: function (q) { return q.lignes.map(function (l) { return l[1]; }).filter(function (l) { return l.noms.length; }); },

    /* ---------- Textes communs ---------- */
    REMARQUES: {
      vide: function (q) { return q.genre === 'choix' ? 'Il faut choisir une réponse !' : q.nombre > 1 ? 'Il faut compléter les ' + q.nombre + ' zones de saisie !' : 'Il faut compléter la zone de saisie !'; },
      incomplet: function (q) { return 'Il faut compléter les ' + q.nombre + ' zones de saisie !'; },
      ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !',
      egal: function (q) { return q.egal; },
      non_simplifie: function (q) { return q.simplifie || 'Correct ! Mais tu n’as pas simplifié le plus possible. Achève la simplification.'; }
    },
    MESSAGES: {
      faux: function (q, r) { return q.erreurs && q.erreurs[r] || 'Faux !'; }, signe: 'Attention au signe !', valeur_exacte: 'Donne la valeur exacte, pas une valeur approchée !',
      petit: 'Ce produit contient un carré parfait, mais ce n’est pas le plus grand possible !', sans_carre: 'Ce produit est juste, mais aucun des deux facteurs n’est un carré parfait !'
    },
    textes: function (liste, codes) { return codes.reduce(function (o, c) { o[c] = liste[c]; return o; }, {}); },

    /* ---------- Vérification ---------- */
    jugerTrous: function (q, r) {
      const lignes = R.cases(q), noms = lignes.reduce(function (l, x) { return l.concat(x.noms); }, []);
      const plein = noms.filter(function (n) { return (r[n] || '').trim(); }).length;
      if (!plein) return { code: 'vide', fautes: [] };
      if (plein < noms.length) return { code: 'incomplet', fautes: [] };
      if (noms.some(function (n) { return isNaN(nombre(r[n])); })) return { code: noms.some(function (n) { return /^−?0\d+²?$/.test(r[n]); }) ? 'zeros' : 'ecriture', fautes: [] };
      const lus = lignes.map(function (l) {
        const v = l.noms.map(function (n) { return nombre(r[n]); });
        if (l.justes.some(function (j) { return egaux(j, v); })) return { code: 'juste', fautes: [] };
        // Cases à montrer : celles qui diffèrent de la bonne réponse la plus proche
        const proche = l.justes.map(function (j) { return l.noms.filter(function (n, i) { return j[i] !== v[i]; }); }).sort(function (a, b) { return a.length - b.length; })[0];
        const x = MEP.reel(remplir(l, v, true)), vrai = !x.erreur && x.egale(MEP.reel(q.val));
        return { code: vrai ? 'egal' : 'faux', fautes: proche };
      }).filter(function (x) { return x.code !== 'juste'; });
      if (!lus.length) return { code: 'juste', fautes: [] };
      const fausses = lus.filter(function (x) { return x.code === 'faux'; });
      return { code: fausses.length ? 'faux' : 'egal', fautes: fausses.reduce(function (l, x) { return l.concat(x.fautes); }, []) };
    },
    verifier: function (q, r) {
      if (q.genre === 'choix') return !r ? 'vide' : r === q.bon ? 'juste' : 'faux';
      if (q.genre === 'trous') return R.jugerTrous(q, r).code;
      return MEP.comparerReels(r, q.calcul, { forme: 'simplifiee', renommer: { denominateur: 'ecriture', denominateur_nul: 'ecriture', incomplet: 'ecriture', pi_oublie: 'faux' } });
    },
    fautes: function (q, r) { return q.genre === 'trous' ? R.jugerTrous(q, r).fautes : ['reponse']; },
    solution: function (q) {
      if (q.genre === 'choix') return q.bon;
      if (q.genre === 'libre') return MEP.reel(q.calcul).texte();
      return R.reponse(q, function (l) { return l.justes[0]; });
    },
    reponse: function (q, f) { return R.cases(q).reduce(function (o, l) { const v = f(l); l.noms.forEach(function (n, i) { o[n] = signe(v[i]); }); return o; }, {}); },
    autresJustes: function (q) {
      if (q.genre !== 'trous') return [];
      const l = R.cases(q), max = Math.max.apply(null, l.map(function (x) { return x.justes.length; })), res = [];
      for (let k = 1; k < max; k++) res.push(R.reponse(q, function (x) { return x.justes[k % x.justes.length]; }));
      return res.concat((q.justes || []).map(function (j) { return Object.assign(R.solution(q), j); }));
    },
    exemples: function (q) {
      if (q.genre === 'choix') return q.choix.filter(function (c) { return c[0] !== q.bon; }).map(function (c) { return [c[0], 'faux']; });
      const sol = R.solution(q);
      if (q.genre === 'trous') {
        const avec = function (o) { return Object.assign({}, sol, o); };
        return (q.nombre > 1 ? [[avec({ c1: '' }), 'incomplet']] : []).concat([[avec({ c1: sol.c1 + MOINS }), 'ecriture'], [avec({ c1: '0' + sol.c1.replace(MOINS, '') }), 'zeros']], (q.essais || []).map(function (e) { return [avec(e[0]), e[1]]; }));
      }
      const v = MEP.reel(q.calcul), l = [[sol + '+', 'ecriture'], ['√', 'ecriture'], ['0' + sol.replace(/^−/, ''), 'zeros'], [v.oppose().texte(), 'signe'], [sol + '+7', 'faux'], [sol + '+√4', 'faux']];
      if (/√/.test(sol)) l.push([MEP.saisi(v.arrondi(2)), 'valeur_exacte']);
      return l.concat((q.essais || []).map(function (e) { return [e[0], e[1]]; }));
    },

    /* ---------- Écran ---------- */
    // Texte où $…$ est une formule.
    texte: function (t) { return t.split('$').map(function (m, i) { return i % 2 ? MEP.formule(m) : m; }).filter(function (m) { return m !== ''; }); },
    p: function (t) { return MEP.html('p', {}, R.texte(t)); },
    lignes: function (l, champ) { return MEP.lignesFormules(l.map(function (x) { return x[2] ? [x[0], x[1], MEP.html('span', {}, R.texte(x[2]))] : [x[0], x[1]]; }), champ); },
    consigne: function (q, champ) {
      const h = [].concat(q.phrase).map(R.p);
      if (q.genre === 'choix') return h.concat(R.lignes([[q.nom, q.ecrit]]));
      if (q.genre === 'libre') return h.concat(R.lignes(q.nom ? [[q.nom, q.ecrit], ['', '{reponse}']] : [[q.ecrit, '{reponse}']], champ));
      return h.concat(R.lignes(q.lignes.reduce(function (t, l) {
        const i = l[1].coupe ? l[1].t.lastIndexOf('+', l[1].t.indexOf('{' + l[1].noms[l[1].coupe] + '}')) : 0;
        return t.concat(i ? [[l[0], l[1].t.slice(0, i)], [null, l[1].t.slice(i)]] : [[l[0], l[1].t]]);
      }, []), champ));
    },
    explication: function (q) {
      const l = q.correction || q.lignes.map(function (x) { return [x[0], x[1].noms.length ? remplir(x[1], x[1].justes[0]) : x[1].t]; });
      return [].concat(q.dire ? R.p(q.dire) : [], R.lignes(l));
    },
    saisie: function (q) {
      if (q.genre === 'choix') return { type: 'choix', choix: q.choix.map(function (c) { return [c[0], MEP.formule(q.nom + '=' + c[1])]; }), colonnes: 1 };
      if (q.genre === 'libre') return { type: 'champs', touches: MEP.touchesReel('√+−'), max: 16, curseur: true, montrer: function (t, p, j) { return MEP.montrerFormule(t, p, j); } };
      const champs = {};
      for (let i = 1; i <= q.nombre; i++) champs['c' + i] = { etiquette: 'Case ' + i };
      return { type: 'champs', touches: CHIFFRES.concat(MOINS, q.carre ? '²' : []), max: 5, champs: champs };
    },
    regles: function (zone) { zone.append(R.p('Pour écrire une racine carrée, utilise la touche √ : pour $12√(7)$, tape 1, 2, √ puis 7.')); },
    // Aide : textes et listes de lignes de calcul
    aide: function (zone, l) { l.forEach(function (e) { zone.append(typeof e === 'string' ? R.p(e) : MEP.html('p', {}, R.lignes(e))); }); },
    CARRES: 'Premiers carrés parfaits : 4 ; 9 ; 16 ; 25 ; 36 ; 49 ; 64 ; 81 ; 100 ; 121 ; 144 ; 169.',
    // Champs communs à tous les exercices ; ceux de l'exercice passent avant.
    brancher: function (exo) {
      ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return MEP.radicaux3N3s4[n](a, b); }; });
      return exo;
    },

    /* ---------- Série 4 : simplifier ---------- */
    // Dix triplets a, b, c avec a²b < 201 tous différents ; bon(a, rang) : condition de plus
    triplets: function (alea, n, bon) {
      const vus = [];
      for (let j = 1; j <= n; j++) {
        vus.push(R.jusqua(function () { return { a: alea.entier(2, 10), b: alea.entier(2, 9), c: alea.entier(2, 9) }; }, function (t) {
          return t.a !== t.b && t.a * t.a * t.b < 201 && [4, 8, 9].indexOf(t.b) < 0 && (!bon || bon(t.a, j)) && vus.every(function (v) { return v.a * v.a * v.b !== t.a * t.a * t.b; });
        }));
      }
      return vus;
    },
    // c√(n) = … jusqu'à la réponse, ligne par ligne ; depart : écriture sous la première racine
    decomposer: function (t, c, depart, suite) {
      const k = c ? String(c) : '', L = R.ligne, b = t.b;
      const l = [[k + '√(' + depart + ')', suite || L(k + '√({}²×' + b + ')', [t.a])]];
      if (suite) l.push(['', L(k + '√({}²×' + b + ')', [t.a])]);
      l.push(['', L(k + '√({}²)×√({})', [t.a, b])], ['', L((c ? c + '×' : '') + '{}√({})', [t.a, b])]);
      if (c) l.push(['', L('{}√({})', [t.a * c, b])]);
      return l;
    },

    /* ---------- Série 5 : sommes de radicaux (3N3s5ex3 et 3N3s5ex4) ---------- */
    // Chaque terme est [coefficient, carré a² extrait (a), b] : coefficient × √(a² × b) ; phrase(nom, b) : la consigne
    sommes: function (alea, phrase) {
      const S = R.S, serie = [], e = function (a, b) { return alea.entier(a, b); }, loin = function (n) { return Math.abs(n) > 1; }, relatif = function () { return e(2, 10) * alea.signe(); };
      let vus = [];
      for (let j = 1; j <= 10; j++) {
        if (j === 6) vus = [];
        const t = R.jusqua(function () {
          const u = { b: alea.un([2, 3, 5, 6, 7, 10]), a: j === 4 || j === 6 || j === 8 ? 1 : relatif(), c: j < 3 ? 1 : e(2, 9), d: j === 3 ? 1 : e(2, 10), e: j === 2 || j === 7 || j === 9 ? 1 : e(2, 10), f: e(2, 10), g: e(2, 10) };
          // l : termes à ajouter ou à retrancher tous ensemble, après le premier
          u.l = j < 6 ? [[u.e, u.d]] : j < 8 ? [[1, u.d], [-u.e, 1]] : j < 10 ? [[u.e, u.d], [-1, u.f]] : [[u.e, 1], [-1, u.d], [u.g, u.f]];
          return u;
        }, function (u) {
          const p = u.a * u.c, n = u.l.reduce(function (x, y) { return x + y[0] * y[1]; }, 0);
          return vus.indexOf(u.b) < 0 && loin(p + n) && loin(p - n) && u.c !== u.d && (j < 8 || u.c !== u.f && u.d !== u.f);
        });
        vus.push(t.b);
        const s = alea.signe(), b = t.b, nom = 'ABCDEFGHIJ'[j - 1], l = [[t.a, t.c]].concat(t.l.map(function (x) { return [s * x[0], x[1]]; })), total = l.reduce(function (n, x) { return n + x[0] * x[1]; }, 0);
        const joindre = function (f) { return l.map(function (x, i) { const m = f(x); return i && m[0] !== MOINS ? '+' + m : m; }).join(''); }, un = function (x) { return S([[x[0], 7]]).replace('√(7)', ''); };
        const ecrit = S(l.map(function (x) { return [x[0], x[1] * x[1] * b]; }));
        const lignes = [joindre(function (x) { return un(x) + (x[1] > 1 ? '√(' + x[1] * x[1] + '×' + b + ')' : '√(' + b + ')'); }), joindre(function (x) { return un(x) + (x[1] > 1 ? '√(' + x[1] * x[1] + ')×√(' + b + ')' : '√(' + b + ')'); })];
        if (l.some(function (x) { return x[1] > 1 && Math.abs(x[0]) > 1; })) lignes.push(joindre(function (x) { return x[1] > 1 ? (Math.abs(x[0]) > 1 ? un(x) + '×' : un(x)) + x[1] + '√(' + b + ')' : S([[x[0], b]]); }));
        if (l.some(function (x) { return x[1] > 1; })) lignes.push(S(l.map(function (x) { return [x[0] * x[1], b]; })));
        serie.push(R.libre({ phrase: phrase(nom, b), nom: nom, ecrit: ecrit, dire: 'On fait apparaître $√(' + b + ')$ dans chaque terme, puis on réduit :', simplifie: 'C’est juste, mais ce n’est pas la forme demandée : réduis et simplifie encore !',
          correction: [[nom, ecrit]].concat(lignes.concat(S([[total, b]])).map(function (x) { return ['', x]; })), essais: [[(total < 0 ? MOINS : '') + '√' + total * total * b, 'non_simplifie']] }));
      }
      return serie;
    },
    aideSommes: function (zone, debut) {
      R.aide(zone, [debut, R.CARRES, [['X', '√(99)−√(275)'], ['', '√(9×11)−√(25×11)'], ['', '√(9)×√(11)−√(25)×√(11)'], ['', '3√(11)−5√(11)'], ['', '−2√(11)']],
        'Si un nombre multiplie déjà un radical, on remet le signe × :', [['Y', '3√(44)+4√(11)'], ['', '3√(4)×√(11)+4√(11)'], ['', '3×2√(11)+4√(11)'], ['', '6√(11)+4√(11)'], ['', '10√(11)']]]);
    }
  };
  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
