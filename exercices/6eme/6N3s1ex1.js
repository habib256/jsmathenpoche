/*
 * 6N3s1ex1.js — « Vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Mots des étiquettes : [genre, pluriel] ; sans genre, le mot reste tel quel.
  const MOTS = { plus: [], moins: [], fois: [], mille: [], terme: ['m', 'termes'], facteur: ['m', 'facteurs'], somme: ['f', 'sommes'], 'différence': ['f', 'différences'], produit: ['m', 'produits'],
    quotient: ['m', 'quotients'], addition: ['f', 'additions'], soustraction: ['f', 'soustractions'], multiplication: ['f', 'multiplications'], division: ['f', 'divisions'], diviseur: ['m'], dividende: ['m'], reste: ['m'],
    quart: ['m'], tiers: ['m'], triple: ['m'], double: ['m'], 'moitié': ['f'], fraction: ['f'], 'centième': ['m'], 'millième': ['m'], 'dixième': ['m'] };
  const ARTICLES = { un: { m: 'un ', f: 'une ' }, le: { m: 'le ', f: 'la ' }, Le: { m: 'Le ', f: 'La ' }, son: { m: 'son ', f: 'sa ' } };
  // Phrases : {place} ; [x], [y], [z]… : nombres. places : { nom: [mot attendu, article] }.
  const PHRASES = [
    { mots: ['plus', 'terme', 'somme', 'facteur', 'produit', 'addition'], places: { a: ['somme', 'un'], b: ['terme', 'les'], c: ['addition', 'un'] },
      texte: '[x] + [y] est {a}. [x] et [y] s’appellent {b} et le résultat [z] s’obtient en effectuant {c}.' },
    { mots: ['moins', 'terme', 'somme', 'facteur', 'différence', 'soustraction'], places: { a: ['différence', 'un'], b: ['terme', 'les'], c: ['soustraction', 'un'] },
      texte: '[x] − [y] est {a}. [x] et [y] s’appellent {b} et le résultat [z] s’obtient en effectuant {c}.' },
    { mots: ['fois', 'terme', 'somme', 'facteur', 'produit', 'multiplication'], places: { a: ['produit', 'un'], b: ['facteur', 'les'], c: ['multiplication', 'un'] },
      texte: '[x] × [y] est {a}. [x] et [y] s’appellent {b} et le résultat [z] s’obtient en effectuant {c}.' },
    { mots: ['diviseur', 'terme', 'dividende', 'division', 'reste', 'quotient'], places: { a: ['quotient', 'un'], b: ['dividende', 'le'], c: ['diviseur', 'le'], d: ['division', 'un'] },
      texte: '[x] ÷ [y] est {a}. [x] s’appelle {b}, [y] s’appelle {c} et le résultat [z] s’obtient en effectuant {d}.' },
    { mots: ['quart', 'produit', 'tiers', 'triple', 'double', 'moitié'], places: { a: ['moitié', 'le'], b: ['double', 'Le'], c: ['triple', 'son'] },
      texte: '[x] est {a} de [z]. {b} de [y] est [u] et {c} est [v].' },
    { mots: ['fraction', 'mille', 'centième', 'millième', 'dixième', 'moitié'], places: { a: ['dixième', 'le'], b: ['millième', 'Le'] },
      texte: '[z] est {a} de [x]. {b} de [x] est [u].' }
  ];
  const NOMBRES = ['', '', 'deux', 'trois', 'quatre'], FAUTES = ['', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !'];
  const OPERATIONS = { '+': ['somme', 'La somme de [a] et de [b]'], '−': ['différence', 'La différence entre [a] et [b]'], '×': ['produit', 'Le produit de [a] par [b]'], '÷': ['quotient', 'Le quotient de [a] par [b]'] };

  const exo = {
    id: '6N3s1ex1',
    titre: 'Vocabulaire',
    essais: 2,
    modules: ['etiquettes', 'champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: {
      vide: function (q) { return q.phrase === undefined ? 'Il faut écrire une réponse !' : 'Complète les ' + NOMBRES[Object.keys(PHRASES[q.phrase].places).length] + ' espaces vides !'; },
      incomplet: 'Réponse incomplète !',
      ecriture: 'Il faut écrire une opération avec les deux nombres !',
      aucun: 'Aucun des deux nombres n’apparaît dans ton opération !',
      sansA: function (q) { return 'Le nombre ' + MEP.nb(q.a).texte() + ' n’apparaît pas dans ton opération !'; },
      sansB: function (q) { return 'Le nombre ' + MEP.nb(q.b).texte() + ' n’apparaît pas dans ton opération !'; }
    },
    messages: { faux: function (q, r) { return q.phrase === undefined ? 'Faux !' : FAUTES[exo.fautes(q, r).length]; } },
    preparer: function (alea) { return alea.melange(['+', '−', '×', '÷']); }, // ordre des questions 7 à 10
    tirer: function (numero, alea, partie) {
      const D = function (n, d) { return MEP.decimal(n, d).texte(0, false); }, t = function (e0, e1) { return alea.entier(e0, e1) * 10 + alea.entier(1, 9); }; // dixièmes, jamais un entier
      let x, y;
      if (numero <= 6) {
        if (numero === 1) do { x = t(1, 9); y = t(1, 9); } while (x + y < 100 || (x + y) % 10 === 0 || x === y);
        if (numero === 2) do { x = t(10, 99); y = t(1, 9); } while (x + y > 999 || (x + y) % 10 === 0);
        if (numero === 3) do { x = t(0, 9); y = t(0, 9); } while (x * y > 999 || x * y % 10 === 0 || x === y);
        if (numero === 4) do { x = t(0, 9); y = alea.entier(11, 99); } while (x * y <= 1000 || x * y % 10 === 0);
        if (numero === 5) { do x = t(5, 9); while (2 * x % 10 === 0); do y = t(5, 9); while (2 * y % 10 === 0 || x === y); }
        if (numero === 6) do x = alea.entier(100, 999); while (x % 10 === 0);
        const nombres = [
          function () { return { x: D(x, 1), y: D(y, 1), z: D(x + y, 1) }; }, function () { return { x: D(x + y, 1), y: D(y, 1), z: D(x, 1) }; }, function () { return { x: D(x, 1), y: D(y, 1), z: D(x * y, 2) }; },
          function () { return { x: D(x * y, 1), y: D(y, 0), z: D(x, 1) }; }, function () { return { x: D(x, 1), y: D(y, 1), z: D(2 * x, 1), u: D(2 * y, 1), v: D(3 * y, 1) }; }, function () { return { x: D(x, 0), z: D(x, 1), u: D(x, 3) }; }
        ][numero - 1]();
        return { phrase: numero - 1, nombres: nombres, ordre: alea.melange(PHRASES[numero - 1].mots) };
      }
      const op = partie.serie[numero - 7];
      let a, b;
      do {
        a = op === '÷' ? D(alea.entier(100, 999), alea.entier(0, 2)) : D(alea.entier(1, 999), alea.entier(0, 3));
        b = op === '÷' ? D(alea.entier(3, 99), 0) : D(alea.entier(1, 999), alea.entier(0, 3));
      } while (MEP.nb(a).egale(b) || op === '−' && MEP.nb(a).compare(b) < 0);
      return { op: op, a: a, b: b };
    },
    verifier: function (q, r) {
      if (q.phrase !== undefined) {
        const noms = Object.keys(PHRASES[q.phrase].places), vides = noms.filter(function (n) { return !r[n]; }).length;
        return vides ? vides === noms.length ? 'vide' : 'incomplet' : exo.fautes(q, r).length ? 'faux' : 'juste';
      }
      if (!r.trim()) return 'vide';
      const m = /^([\d,]+)([+−×÷])([\d,]+)$/.exec(r.replace(/ /g, ''));
      if (!m) return 'ecriture';
      const x = MEP.decimaux.lire(m[1]).valeur, y = MEP.decimaux.lire(m[3]).valeur;
      if (!x || !y) return 'ecriture';
      const a = x.egale(q.a) || y.egale(q.a), b = x.egale(q.b) || y.egale(q.b);
      if (!a || !b) return a ? 'sansB' : b ? 'sansA' : 'aucun';
      return m[2] === q.op && (x.egale(q.a) || q.op === '+' || q.op === '×') ? 'juste' : 'faux';
    },
    fautes: function (q, r) {
      if (q.phrase === undefined) return ['reponse'];
      const p = PHRASES[q.phrase].places;
      return Object.keys(p).filter(function (n) { return r[n] !== p[n][0]; });
    },
    solution: function (q) {
      if (q.phrase === undefined) return q.a + ' ' + q.op + ' ' + q.b;
      const p = PHRASES[q.phrase].places, s = {};
      Object.keys(p).forEach(function (n) { s[n] = p[n][0]; });
      return s;
    },
    explication: function (q) {
      if (q.phrase === undefined) return (q.op === '−' || q.op === '÷' ? 'L’ordre des nombres compte. ' : 'On peut aussi changer l’ordre des nombres. ') + (OPERATIONS[q.op][0] === 'somme' || q.op === '−' ? 'Une ' : 'Un ') + OPERATIONS[q.op][0] + ' s’écrit avec le signe ' + q.op + '.';
      return ['Dans une somme ou une différence, les nombres sont les termes.', 'Dans une somme ou une différence, les nombres sont les termes.', 'Dans un produit, les nombres sont les facteurs.', 'On divise le dividende par le diviseur.',
        'Le double, c’est 2 fois ; le triple, 3 fois ; la moitié, c’est diviser par 2.', 'Le dixième, c’est diviser par 10 ; le millième, diviser par 1 000.'][q.phrase];
    },
    libelle: function (q, mot, place) {
      const article = PHRASES[q.phrase].places[place][1], m = MOTS[mot];
      if (!m[0]) return mot;
      return article === 'les' ? 'les ' + m[1] : ARTICLES[article][m[0]] + mot;
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      if (q.phrase === undefined) {
        const texte = OPERATIONS[q.op][1].replace('[a]', MEP.nb(q.a).texte()).replace('[b]', MEP.nb(q.b).texte());
        return [h('p', {}, 'Écris l’opération correspondante (pas le résultat).'), h('p', {}, [texte + ' est : ', champ('reponse')])];
      }
      const phrase = PHRASES[q.phrase].texte.replace(/\[(\w)\]/g, function (m, n) { return MEP.nb(q.nombres[n]).texte(); });
      return [h('p', {}, 'Complète avec les étiquettes.'), h('p', { 'class': 'phrase' }, phrase.split(/\{(\w)\}/).map(function (t, i) { return i % 2 ? champ(t) : t; }))];
    },
    saisie: function (q) {
      if (q.phrase === undefined) return { type: 'champs', touches: '1234567890, +−×÷'.split(''), max: 17, curseur: true };
      return { type: 'etiquettes', cibles: Object.keys(PHRASES[q.phrase].places), etiquettes: q.ordre.map(function (m) { return [m, m]; }), libelle: function (m, place) { return exo.libelle(q, m, place); } };
    },
    autresJustes: function (q) { return q.op === '+' || q.op === '×' ? [q.b + ' ' + q.op + ' ' + q.a] : []; },
    exemples: function (q) {
      if (q.phrase !== undefined) {
        const s = exo.solution(q), libres = PHRASES[q.phrase].mots.filter(function (m) { return !Object.keys(s).some(function (n) { return s[n] === m; }); });
        return [[Object.assign({}, s, { a: s.b, b: s.a }), 'faux'], [Object.assign({}, s, { a: libres[0] }), 'faux'], [Object.assign({}, s, { a: '' }), 'incomplet']];
      }
      const inverse = q.b + ' ' + q.op + ' ' + q.a, autre = q.op === '+' ? '×' : '+';
      return [[inverse, q.op === '+' || q.op === '×' ? 'juste' : 'faux'], [q.a + autre + q.b, 'faux'], [q.a + q.op + q.a, 'sansB'], [q.b + q.op + q.b, 'sansA'], ['0,12345' + q.op + '0,54321', 'aucun'], [q.a, 'ecriture'], [q.a + q.op, 'ecriture'], [q.a + '++' + q.b, 'ecriture']];
    },
    aide: function (zone) {
      const h = MEP.html, l = function (b, t) { return h('tr', {}, t.map(function (x) { return h(b, {}, x); })); };
      zone.append(h('table', { 'class': 'tableau' }, [l('th', ['Opération', 'Exemple', 'Le résultat est', 'Les nombres']),
        l('td', ['addition', '12,5 + 5 = 17,5', 'une somme', '12,5 et 5 : les termes']), l('td', ['soustraction', '12,5 − 5 = 7,5', 'une différence', '12,5 et 5 : les termes']),
        l('td', ['multiplication', '12,5 × 5 = 62,5', 'un produit', '12,5 et 5 : les facteurs']), l('td', ['division', '12,5 ÷ 5 = 2,5', 'un quotient', '12,5 : le dividende ; 5 : le diviseur'])]),
        h('ul', {}, ['Le double de 7 est 2 × 7 = 14 ; son triple est 3 × 7 = 21.', 'La moitié de 14 est 14 ÷ 2 = 7 ; son quart est 14 ÷ 4 = 3,5.', 'Le dixième de 250 est 250 ÷ 10 = 25 ; son centième est 250 ÷ 100 = 2,5 ; son millième est 250 ÷ 1 000 = 0,25.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
