/*
 * 2N8s5ex3.js — « Vers un problème concret »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = function () { return MEP.extremums2N8s5; };
  // Problème A : pavé de côtés a, x et b, avec x = m·b et 2(a + x) = P ; f(x) = (P/2 − x)·x²/m, maximum en P/3.
  // Problème B : rectangle AHMK d'aire constante a dans ABCD ; f(x) = √(x² + a²/x²) sur [1 ; a + √a], minimum √(2a) en √a = r.
  const calcul = function (q, x) { return q.B ? '√((' + x + ')²+' + q.a * q.a + '/(' + x + ')²)' : '(' + E().demi(q.P) + '−' + x + ')×(' + x + ')²/' + q.m; };
  const valeur = function (q, x) { return q.B ? Math.hypot(x, q.a / x) : (q.P / 2 - x) * x * x / q.m; }; // pour le dessin seulement
  const F = function (t) { return MEP.html('span', { style: 'white-space:nowrap' }, [MEP.formule(t)]); };
  const EXPR = function (q) { return F(q.B ? 'f(x) = √(x²+' + q.a * q.a + '/(x²))' : 'f(x) = (' + E().demi(q.P) + '−x)×(x²)/' + q.m); };
  const fraction = function (q) { return { '3-12': ['32', '3'], '3-15': ['125', '6'], '6-12': ['16', '3'], '6-24': ['128', '3'], '12-24': ['64', '3'], '12-48': ['512', '3'] }[q.m + '-' + q.P]; };
  // Écart permis pour les images lues, et ses mots
  const approximation = function (q) { const e = q.B ? { 4: '0,1', 36: '1' }[q.a] || '0,5' : { '3-12': '0,5', '3-15': '0,5', '6-12': '0,1', '6-24': '1', '12-24': '0,5', '12-48': '5' }[q.m + '-' + q.P]; return [e, e === '1' ? 'l’unité' : e]; };
  const bords = function (q) { return q.B ? ['1', String(q.r), String(q.L)] : ['0', String(q.P / 3), E().demi(q.P)]; };
  const attendu = function (q) {
    const x = bords(q), s = { nb: '2', x3: '', i3: '', v0: q.B ? 'descend' : 'monte', v1: q.B ? 'monte' : 'descend', v2: '' };
    x.forEach(function (v, i) { s['x' + i] = v; s['i' + i] = !q.B && i !== 1 ? '0' : MEP.arrondiReel(calcul(q, v), 6).texte().replace(/\s/g, ''); });
    return s;
  };
  const rang = function (q) { // images arrondies au pas demandé, pour la correction
    const e = { '0,1': [1, 1], '0,5': [2, 0], 1: [1, 0], 5: [5, 0] }[approximation(q)[0]], s = {};
    bords(q).forEach(function (v, i) {
      const c = calcul(q, v), t = e[0] === 1 ? MEP.arrondiReel(c, e[1]) : e[0] === 2 ? MEP.reel('(' + MEP.saisi(MEP.arrondiReel('2×(' + c + ')', 0)) + ')/2').nombre() : MEP.arrondiReel('(' + c + ')/5', 0).fois(5);
      s['i' + i] = t.texte().replace(/\s/g, '');
    });
    return s;
  };
  const tableau = function (q, r) { const e = approximation(q)[0]; return MEP.comparerTableau(r, attendu(q), { tolerance: q.B ? { i0: e, i1: e, i2: e } : { i1: e } }); };
  const repere = function (q) {
    const y = q.B ? { 4: [7, 1, .1], 9: [13, 1, .5], 16: [21, 5, 1], 25: [31, 5, 1], 36: [45, 5, 1] }[q.a] : { '3-12': [12, 2, .5], '3-15': [25, 5, 1], '6-12': [6, 1, .1], '6-24': [50, 10, 2], '12-24': [25, 5, 1], '12-48': [200, 20, 5] }[q.m + '-' + q.P];
    const L = q.B ? q.L : q.P / 2, p = L > 24 ? 5 : L > 12 ? 2 : 1;
    return { norme: false, x: { min: 0, max: L, pas: p, petit: p > 1 ? 1 : .5, nom: 'x (en cm)' }, y: { min: 0, max: y[0], pas: y[1], petit: y[2], nom: q.B ? 'longueur AM (en cm)' : 'volume (en cm³)' }, courbe: ['courbe', function (x) { return valeur(q, x); }, 'C_f', { de: q.B ? 1 : 0, a: L }] };
  };
  const releves = function (q) {
    const x = q.B ? { 4: [1, 2, 4, 6], 9: [1, 3, 6, 12], 16: [1, 4, 10, 20], 25: [1, 5, 10, 30], 36: [1, 6, 20, 42] }[q.a] : { 12: [1, 3, 4, 5], 15: [1, 3, 5, 7], 24: [2, 6, 8, 10], 48: [4, 10, 16, 20] }[q.P];
    return x.map(function (v) { return q.B ? { H: (v - 1) / (q.L - 1) } : { M: v / (q.P / 2) }; });
  };
  const manipuler = function (q) {
    const R = repere(q), nom = q.B ? 'AM' : 'volume', trait = { cache: true, inerte: true };
    const d = {
      mesures: [{ nom: 'x', valeur: function (g) { return q.B ? g.distance('A', 'H') : g.distance('O', 'M'); }, unite: 'cm' }, { nom: nom, calcul: function (v) { return calcul(q, MEP.saisi(v.x)); }, unite: q.B ? 'cm' : 'cm³', arrondi: 2 }],
      releves: { min: 4, max: 8, colonnes: ['x', nom], entetes: ['x (en cm)', q.B ? 'AM (en cm)' : 'Volume (en cm³)'], graphique: { norme: false, x: R.x, y: R.y, courbe: [R.courbe] } }
    };
    if (q.B) {
      const e = { 4: 75, 9: 33, 16: 18, 25: 12, 36: 8 }[q.a], p = { 4: .1, 9: .2, 16: .5, 25: .5, 36: 1 }[q.a], x0 = { 4: 3, 9: 5, 16: 7, 25: 10, 36: 14 }[q.a], X = function (v) { return 60 + v * e; }, h = function (g) { return g.distance('A', 'H') / e; };
      return Object.assign(d, { echelle: e, mobiles: ['H'], pas: { H: p * e }, objets: {
        A: ['point', 60, 370, { lettre: [-16, 14] }], B: ['point', X(q.L), 370, { lettre: [16, 14] }], C: ['point', X(q.L), 370 - q.a * e, { lettre: [16, -8] }], D: ['point', 60, 370 - q.a * e, { lettre: [-16, -8] }], u: ['point', X(1), 370, trait], s: ['segment', 'u', 'B', trait],
        c: ['polygone', 'A', 'B', 'C', 'D'], H: ['sur', 's', (x0 - 1) / (q.L - 1), { lettre: [0, 26] }], K: ['calcul', function (g) { return [60, 370 - q.a / h(g) * e]; }, { lettre: [-18, 4] }], M: ['calcul', function (g) { return [X(h(g)), 370 - q.a / h(g) * e]; }, { lettre: [14, -12] }],
        r: ['polygone', 'A', 'H', 'M', 'K', { style: '1' }], t: ['segment', 'A', 'M', { style: '2' }]
      } });
    }
    const e = 600 / q.P, p = q.P < 20 ? .1 : q.P < 40 ? .2 : .5, x0 = { 12: 2, 15: 2.8, 24: 5, 48: 11 }[q.P];
    const c = function (i, j, k) { return ['calcul', function (g) { const h = g.distance('O', 'M'); return [90 + i * (300 - h) + k * h * .19, 385 - j * h - k * h * .16]; }, trait]; };
    return Object.assign(d, { echelle: e, mobiles: ['M'], pas: { M: p * e }, objets: {
      O: ['point', 90, 385, trait], T: ['point', 90, 85, trait], s: ['segment', 'O', 'T', trait], M: ['sur', 's', x0 / (q.P / 2), { lettre: [-18, -4] }],
      R: c(1, 0, 0), S: c(1, 1, 0), R2: c(1, 0, 1), S2: c(1, 1, 1), M2: c(0, 1, 1), O2: c(0, 0, 1), xa: c(.5, 0, 0), xx: c(0, .5, 0), xb: c(1, 0, .5),
      f1: ['polygone', 'O', 'R', 'S', 'M', { style: '1' }], f2: ['polygone', 'M', 'S', 'S2', 'M2'], f3: ['polygone', 'R', 'R2', 'S2', 'S'],
      t1: ['segment', 'O', 'O2', { style: 'tirets' }], t2: ['segment', 'O2', 'R2', { style: 'tirets' }], t3: ['segment', 'O2', 'M2', { style: 'tirets' }],
      l1: ['texte', 'xa', 'a', { lettre: [0, 22] }], l2: ['texte', 'xx', ' x', { lettre: [-26, 0] }], l3: ['texte', 'xb', 'b', { lettre: [16, 14] }]
    } });
  };

  const exo = {
    id: '2N8s5ex3',
    titre: 'Vers un problème concret',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'fonctions-et-donnees', 'champs', 'choix', 'nombres-reels', 'formules', 'repere', 'exercices/communs/2N8s4courbes', 'exercices/communs/2N8s5extremums'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Toutes les cases doivent être complétées !', ecriture: 'Un nombre est mal écrit !', releves: 'Il faut quatre relevés différents !', irreductible: 'La fraction doit être irréductible !', radical: 'Donne la valeur exacte, avec un radical, sans calcul à terminer !', nombre0: 'Choisis d’abord le nombre de flèches !' },
    messages: {
      faux: 'Faux ! Réessaye !', colonnes: 'Le nombre de variations est incorrect !', sens: 'Faux ! Vérifie les flèches.', abscisses: 'Faux ! Vérifie la ligne des x.', images: 'Faux ! Vérifie les images.', approchee: 'C’est une valeur approchée : on demande la valeur exacte !',
      affirmations: function (q, r) { const n = [1, 2, 3, 4].filter(function (i) { return r['a' + i] !== exo.solution(q)['a' + i]; }).length; return n > 1 ? 'Il y a ' + n + ' mauvaises réponses !' : 'Il y a une mauvaise réponse !'; }
    },
    preparer: function (alea) { // un seul problème pour les cinq questions
      if (alea.entier(0, 1)) { const a = alea.un([4, 9, 16, 25, 36]); return { B: true, a: a, r: Math.sqrt(a), L: a + Math.sqrt(a) }; }
      const c = alea.un([alea.un([[3, 12], [3, 15]]), alea.un([[6, 12], [6, 24]]), alea.un([[12, 24], [12, 48]])]);
      return { m: c[0], P: c[1] };
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie, q = Object.assign({ numero: numero }, s), d = function (a, b, pas) { return E().demi(alea.entier(0, b) * (pas || 1) + 2 * a); }; // a + 0,5·(0 à b)
      if (numero === 3) {
        q.v = s.B ? { 4: function () { return alea.entier(3, 5); }, 9: function () { const v = alea.entier(3, 11); return v === 3 ? 2 : v; }, 16: function () { const v = 2 * alea.entier(2, 7); return v === 4 ? 2 : v; }, 25: function () { const v = 3 * alea.entier(1, 7); return v; }, 36: function () { return 4 * alea.entier(1, 8); } }[s.a]() + ''
          : alea.un({ '3-12': ['1,5', '3', '4,5'], '3-15': ['3', '4,5', '6'], '6-12': ['1,2', '3', '4,8'], '6-24': ['3', '6', '9'], '12-24': ['3', '6', '9'], '12-48': ['6', '9', '18'] }[s.m + '-' + s.P]);
        q.X = MEP.arrondiReel(calcul(s, q.v), 6).texte();
      }
      if (numero === 5) {
        const t = s.B ? { 4: [[3, 1], [1.5, 2]], 9: [[4.5, 2], [2.5, 2]], 16: [[7, 1, 2], [3, 2, 2]], 25: [[8, 2, 2], [5, 1, 2]], 36: [[10, 2, 2], [6, 1, 2]] }[s.a]
          : { '3-12': [[8, 3], [11, 3]], '3-15': [[17, 4], [22, 4]], '6-12': [[4, 2], [6, 2]], '6-24': [[38, 3, 2], [44, 3, 2]], '12-24': [[18, 4], [22, 4]], '12-48': [[154, 4, 4], [173, 4, 4]] }[s.m + '-' + s.P];
        q.bornes = [0, 1, 0, 1].map(function (i) { return d.apply(null, t[i]); });
        q.ordre = alea.un([[1, 2], [2, 1]]).concat(alea.un([[3, 4], [4, 3]]));
      }
      return q;
    },
    verifier: function (q, r) {
      if (q.numero === 1) {
        const c = MEP.verifierReleves(r.releves, 4);
        return c === 'vide' && !r.prop ? 'vide' : c !== 'juste' ? 'releves' : !r.prop ? 'incomplet' : r.prop === exo.solution(q).prop ? 'juste' : 'faux';
      }
      if (q.numero === 2) { const c = tableau(q, r).code; return c === 'vide' ? 'nombre0' : c; }
      if (q.numero === 3) { const v = MEP.nombreDonne(r.image || ''); return !r.image ? 'vide' : !v ? 'ecriture' : q.B ? E().proche({ x: q.X, tx: '0,01', strict: ['x'] }, 'x', v) ? 'juste' : 'faux' : v.egale(MEP.nombreDonne(q.X)) ? 'juste' : 'faux'; }
      if (q.numero === 4 && q.B) return r.image ? MEP.comparerReels(r.image, '√(' + 2 * q.a + ')', { forme: 'exacte', renommer: { non_simplifie: 'radical', valeur_exacte: 'approchee', zeros: 'ecriture', denominateur_nul: 'ecriture', denominateur: 'radical', incomplet: 'ecriture', signe: 'faux', pi_oublie: 'faux' } }) : 'vide';
      if (q.numero === 4) {
        if (!r.num && !r.den) return 'vide';
        if (!r.num || !r.den) return 'incomplet';
        if (!/^[0-9]+$/.test(r.num) || !/^[0-9]+$/.test(r.den)) return 'ecriture';
        const n = BigInt(r.num), d = BigInt(r.den), pgcd = function (a, b) { return b ? pgcd(b, a % b) : a; };
        if (pgcd(n, d) !== BigInt(1)) return 'irreductible';
        return r.num === fraction(q)[0] && r.den === fraction(q)[1] ? 'juste' : 'faux';
      }
      const l = [1, 2, 3, 4].map(function (i) { return r['a' + i]; });
      return l.every(function (t) { return !t; }) ? 'vide' : l.some(function (t) { return !t; }) ? 'incomplet' : l.join('') === 'FVFV' ? 'juste' : 'affirmations';
    },
    fautes: function (q, r) {
      if (q.numero === 1) return ['prop'];
      if (q.numero === 2) return tableau(q, r).fautes;
      const s = exo.solution(q);
      return Object.keys(s).filter(function (n) { return r[n] !== s[n]; });
    },
    solution: function (q) {
      if (q.numero === 1) return { figure: '', releves: MEP.releverFigure(manipuler(q), releves(q)), prop: q.B ? 'da' : 'ad' };
      if (q.numero === 2) return Object.assign(attendu(q), rang(q));
      if (q.numero === 3) return { image: q.B ? MEP.arrondiReel(calcul(q, q.v), 2).texte().replace(/\s/g, '') : q.X };
      if (q.numero === 4) return q.B ? { image: '√' + 2 * q.a } : { num: fraction(q)[0], den: fraction(q)[1] };
      return { a1: 'F', a2: 'V', a3: 'F', a4: 'V' };
    },
    autresJustes: function (q) {
      if (q.numero === 4 && q.B) return [{ image: q.r + '√2' }];
      if (q.numero === 3 && !q.B) return [];
      if (q.numero > 3 || q.numero === 1) return [];
      const s = exo.solution(q), l = [];
      Object.keys(s).filter(function (n) { return /^i/.test(n) && s[n]; }).forEach(function (n) { [s[n].replace(/\d(?=\D*$)/, function (d) { return String((Number(d) + 1) % 10); }), s[n] + '7', s[n] + '1'].forEach(function (v) { const r = Object.assign({}, s); r[n] = v; if (exo.verifier(q, r) === 'juste') l.push(r); }); });
      return l;
    },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); };
      if (q.numero === 1) return [];
      if (q.numero === 2) {
        const u = {};
        Object.keys(s).forEach(function (c) { u[c] = ''; });
        return [[a({ v0: s.v1, v1: s.v0 }), 'sens'], [a({ x1: '777' }), 'abscisses'], [a({ i1: '777' }), 'images'], [a({ x1: '777', i1: '777' }), 'faux'], [a({ i0: '' }), 'incomplet'], [a({ i0: '−' }), 'ecriture'], [Object.assign(u, { nb: '1', x0: s.x0, x1: s.x2, i0: s.i0, i1: s.i2, v0: 'monte' }), 'colonnes']];
      }
      if (q.numero === 3) return [[{ image: '777' }, 'faux'], [{ image: '−' }, 'ecriture']];
      if (q.numero === 4 && q.B) return [[{ image: '√' + q.a }, 'faux'], [{ image: '√' }, 'ecriture'], [{ image: MEP.arrondiReel('√(' + 2 * q.a + ')', 2).texte() }, 'approchee']];
      if (q.numero === 4) return [[a({ den: '7' }), 'faux'], [{ num: s.den, den: s.num }, 'faux'], [{ num: '2', den: '4' }, 'irreductible'], [a({ num: '' }), 'incomplet'], [a({ num: '1,5' }), 'ecriture']];
      return [[a({ a1: 'V' }), 'affirmations'], [{ a1: 'V', a2: 'F', a3: 'V', a4: 'F' }, 'affirmations'], [a({ a3: '' }), 'incomplet']];
    },
    consigne: function (q, champ) {
      const br = function () { return MEP.html('br'); }, P2 = q.B ? '' : E().demi(q.P);
      if (q.numero === 1) return [q.B ? 'En déplaçant le point H, donne à x quatre valeurs différentes : appuie sur « Relever » à chaque fois. On observe alors les variations correspondantes de la longueur AM.' : 'En déplaçant le point M, donne à x quatre valeurs différentes : appuie sur « Relever » à chaque fois. On observe alors les variations correspondantes du volume du parallélépipède.', br(), 'Quand x augmente, ' + (q.B ? 'la longueur AM' : 'le volume') + '… ', champ('prop')];
      if (q.numero === 2) return 'Construis le tableau de variations de la fonction f. On donnera une valeur approchée à ' + approximation(q)[1] + ' près ' + (q.B ? 'des images (la valeur exacte du minimum' : 'du maximum (la valeur exacte') + ' sera calculée par la suite). Tu peux utiliser la loupe.';
      if (q.numero === 3) return (q.B ? ['L’aire du rectangle AHMK est égale à AH × HM. On en déduit : ', F('HM = ' + q.a + '/(AH) = ' + q.a + '/x'), '. De plus, d’après le théorème de Pythagore dans le triangle AHM rectangle en H : ', F('AM² = AH²+HM² = x²+' + q.a * q.a + '/(x²)'), '. Donc ', EXPR(q), '.']
        : ['Le volume du parallélépipède vaut f(x) = a × x × b. Or x = ' + q.m + ' × b, donc ', F('b = x/' + q.m), '. De plus, 2 × (a + x) = ' + q.P + ', donc a = ' + P2 + ' − x. On obtient ', EXPR(q), '.']).concat(br(), 'Avec cette expression, calcule f(' + q.v + ') et donne ' + (q.B ? 'le résultat arrondi au centième.' : 'le résultat sous la forme d’un nombre décimal.'), br(), 'f(' + q.v + ') = ', champ('image'));
      if (q.numero === 4) return [EXPR(q), '. La fonction f atteint son ' + (q.B ? 'minimum pour x = ' + q.r : 'maximum pour x = ' + q.P / 3) + '. Donne la valeur exacte de ce ' + (q.B ? 'minimum, à l’aide d’un radical.' : 'maximum, sous la forme d’une fraction irréductible.'), br(), 'f(' + (q.B ? q.r : q.P / 3) + ') = '].concat(q.B ? champ('image') : MEP.fraction(champ('num'), champ('den')));
      const T = q.B ? function (i) { const b = q.bornes[i - 1] + ' cm.'; return [null, 'La longueur AM ne peut pas être inférieure à ' + b, 'Il n’existe pas de point H sur [AB], avec x ≥ 1, tel que la distance AM soit égale à ' + b, 'Pour tout x de l’intervalle [1 ; ' + q.L + '], la distance AM est supérieure à ' + b, 'Pour tout x de l’intervalle [1 ; ' + q.L + '], la distance AM est supérieure à ' + b][i]; }
        : function (i) { const b = q.bornes[i - 1] + ' cm³.'; return [null, 'Le volume du parallélépipède ne peut pas dépasser ' + b, 'Il n’existe pas de parallélépipède de ce type dont le volume est de ' + b, 'Pour tout x de l’intervalle [0 ; ' + P2 + '], le volume est inférieur à ' + b, 'Pour tout x de l’intervalle [0 ; ' + P2 + '], le volume est inférieur à ' + b][i]; };
      return ['Réponds par vrai (V) ou faux (F).'].concat(q.ordre.map(function (i) { return MEP.html('p', { style: 'margin:6px 0' }, [T(i) + ' ', champ('a' + i)]); }));
    },
    saisie: function (q) {
      if (q.numero === 1) return [Object.assign({ type: 'figure-dynamique' }, manipuler(q)), { type: 'champs', champs: { prop: { etiquette: 'Sens de variation', choix: [['a', 'augmente toujours'], ['d', 'diminue toujours'], ['ad', 'augmente puis diminue'], ['da', 'diminue puis augmente']] } } }];
      if (q.numero === 2) return { type: 'fonctions-et-donnees:variations', colonnes: 'libre', max: 3, fonction: 'f(x)' };
      if (q.numero === 3) return { type: 'champs', touches: MEP.touchesReel(','), max: 8, champs: { image: { max: 8, etiquette: 'Image de ' + q.v } } };
      if (q.numero === 4) return q.B ? { type: 'champs', touches: MEP.touchesReel(',√'), max: 6, champs: { image: { max: 6, etiquette: 'Minimum' } } } : { type: 'champs', max: 4, champs: { num: { max: 4, etiquette: 'Numérateur' }, den: { max: 3, etiquette: 'Dénominateur' } } };
      const c = {};
      q.ordre.forEach(function (i) { c['a' + i] = { etiquette: 'Affirmation', choix: [['V', 'V'], ['F', 'F']] }; });
      return { type: 'champs', champs: c };
    },
    figure: function (q, zone, champ) {
      zone.append(MEP.html('p', {}, q.B ? 'ABCD est un rectangle tel que AB = ' + q.L + ' cm et AD = ' + q.a + ' cm. H est un point du segment [AB] et K est un point de [AD] tels que le rectangle AHMK garde une aire constante de ' + q.a + ' cm². On pose AH = x. Soit f la fonction qui, à chaque valeur de x, associe la longueur AM exprimée en cm.'
        : 'Soit un parallélépipède rectangle dont les trois côtés mesurent a, b et x (en cm), tel que x soit égal à ' + { 3: 'trois', 6: 'six', 12: 'douze' }[q.m] + ' fois b. Le rectangle dont les côtés mesurent a et x a pour périmètre ' + q.P + ' cm. Soit f la fonction qui, à chaque valeur de x, associe le volume du parallélépipède, en cm³.'));
      if (q.numero === 1) return void zone.append(champ('figure'), champ('releves'));
      if (q.numero === 2) zone.append(champ('variations'));
      const R = repere(q), l = MEP.creerLecture(zone, { repere: Object.assign({}, R, { objets: [R.courbe] }), finesse: q.B ? q.L / 60 : q.P / 120, depart: q.B ? 1 : 0 });
      MEP.courbes2N8s4.reduire(l.svg, q.numero === 2 ? 380 : 430);
      return { corriger: function () { const x = q.B ? q.r : q.P / 3; l.corriger([['point', x, valeur(q, x)], ['pointilles', x, valeur(q, x)]]); }, bloquer: l.bloquer };
    },
    explication: function (q) {
      const x = q.B ? q.r : q.P / 3, a = q.B ? '1' : '0', b = q.B ? String(q.L) : E().demi(q.P), i = 'l’intervalle [' + a + ' ; ' + b + ']';
      if (q.numero === 1) return q.B ? 'La longueur AM diminue, puis elle augmente.' : 'Le volume augmente, puis il diminue.';
      if (q.numero === 2) return q.B ? 'La fonction f est décroissante sur [1 ; ' + x + '], puis croissante sur [' + x + ' ; ' + b + '].' : 'La fonction f est croissante sur [0 ; ' + x + '], puis décroissante sur [' + x + ' ; ' + b + '].';
      if (q.numero === 3) return ['On remplace x par ' + q.v + ' : ', MEP.formule(q.B ? 'f(' + q.v + ') = √(' + q.v + '²+' + q.a * q.a + '/(' + q.v + '²)) ≈ ' + exo.solution(q).image : 'f(' + q.v + ') = (' + b + '−' + q.v + ')×(' + q.v + '²)/' + q.m + ' = ' + q.X)];
      if (q.numero === 4) return [MEP.formule(q.B ? 'f(' + x + ') = √(' + x + '²+' + q.a * q.a + '/(' + x + '²)) = √(' + 2 * q.a + ') = ' + x + '√(2)' : 'f(' + x + ') = (' + b + '−' + x + ')×(' + x + '²)/' + q.m + ' = ' + fraction(q)[0] + '/' + fraction(q)[1])];
      return q.B ? 'Le minimum de f sur ' + i + ' est √' + 2 * q.a + ', environ ' + MEP.arrondiReel('√(' + 2 * q.a + ')', 2).texte() + '. La longueur AM peut donc valoir moins de ' + q.bornes[0] + ' cm et moins de ' + q.bornes[2] + ' cm, mais jamais ' + q.bornes[1] + ' cm, et elle est toujours supérieure à ' + q.bornes[3] + ' cm.'
        : 'Le maximum de f sur ' + i + ' est environ ' + MEP.arrondiReel(calcul(q, String(x)), 2).texte() + '. Le volume peut donc dépasser ' + q.bornes[0] + ' cm³ et ' + q.bornes[2] + ' cm³, mais il n’est jamais égal à ' + q.bornes[1] + ' cm³ et il est toujours inférieur à ' + q.bornes[3] + ' cm³.';
    },
    aide: function (zone) {
      zone.append(MEP.tableauVariations({ x: ['−4', '1', '5'], nom: 'g(x)', images: ['−1', '3', '0'], sens: ['monte', 'descend'] }),
        MEP.html('p', {}, 'La courbe de g monte sur [−4 ; 1], puis descend sur [1 ; 5]. Le tableau contient une flèche pour chaque intervalle où la courbe garde le même sens. On lit les images sur l’axe des ordonnées ; la loupe et le point mobile aident à lire.'),
        MEP.html('p', {}, 'Le maximum de g est 3, il est atteint en 1. Donc, pour tout x de [−4 ; 5], g(x) ≤ 3 : g(x) ne peut pas valoir 4, mais g(x) peut dépasser 2.'),
        MEP.html('p', {}, 'Pour calculer une image, remplace x par sa valeur partout dans l’expression, avec des parenthèses si nécessaire. Une valeur exacte ne s’arrondit pas : on garde la fraction ou le radical.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
