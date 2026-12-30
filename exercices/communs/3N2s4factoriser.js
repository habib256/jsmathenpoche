/*
 * 3N2s4factoriser.js — factoriser ligne par ligne (3N2, séries 4 et 6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Écran, textes et identités : ceux de 3N2s1calculs.js (MEP.identites3N2) ; termes : ceux de 4N4s2lignes.js ([3, 'x²'], [-5, '']).
// F.question(nom, départ, étapes, options) fabrique q ; une étape est une ligne de calcul :
//   { n: 'l1' } un champ, { n: ['f', 'g'] } deux facteurs ou { n: [4 noms], justes } les cases d'une identité ; t : écriture de la ligne avec {champ} ;
//   sol : la réponse (ou les réponses) ; dire : l'indication ; attendue ; pieges: [[code, expression], …] ; faux, autre : codes d'une valeur fausse, d'une forme non attendue ; genre :
//   fact      produit ; facteurs: 'libres' | 'developpes' | rien (chaque facteur réduit) ; lineaire: true si chaque facteur doit être du premier degré
//   deux      les deux facteurs d'un produit, chacun dans son champ ; commun: true si le facteur commun va dans le premier
//   somme     a²+2ab+b² ou a²−b², toute somme égale ; un produit suivi d'une ligne finale juste est accepté
//   cases     cases d'une identité
//   dev       forme développée et réduite
// options.corriger : les lignes de la correction, si la réponse tient en une seule ligne.
//   astuce, produit, nombre   calculs sur des entiers : e.k et e.termes (k × (somme des termes)) ou e.facteurs: [[…], […]]
(function (racine) {
  'use strict';
  const MEP = racine.MEP, MOINS = '−';
  const I = function () { return MEP.identites3N2; };
  const REMARQUES = {
    vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Écriture incorrecte !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes se suivent : il manque des parenthèses !',
    un: 'C’est juste, mais on n’écrit pas le facteur 1 devant une lettre !', zero: 'Supprime le terme égal à 0 : il est inutile !', reduire: 'C’est juste, mais il faut réduire chaque facteur !', crochets: 'À cette ligne, il faut supprimer les parenthèses à l’intérieur des crochets !',
    inverse: 'Le facteur commun se place dans la première zone de saisie !', dernier: 'Le résultat final est demandé à la dernière ligne !', reduire_dev: 'Tu peux encore réduire ton expression !', calcul: 'Effectue le calcul pour donner le résultat !'
  };
  const MESSAGES = {
    faux: 'Ta factorisation est fausse !', autre: 'Ce n’est pas la réponse attendue : écris un produit de facteurs !', final: 'Ton expression finale est fausse !', autre_final: 'Ton expression finale n’est pas la réponse attendue : écris un produit de facteurs !',
    ligne1: 'La première ligne est fausse !', autre1: 'La première ligne n’est pas la réponse attendue !', ligne2: 'La deuxième ligne est fausse !', autre2: 'La deuxième ligne n’est pas la réponse attendue !', ligne3: 'La dernière ligne est fausse !', autre3: 'La dernière ligne n’est pas la réponse attendue !',
    partiel: 'Correct, mais tu peux mettre davantage en facteur !', carre: 'x² n’est pas un facteur commun !', moins: 'Attention au signe moins qui précède une parenthèse !', direct: 'Tu as donné directement la factorisation ! Écris d’abord l’étape demandée.',
    sans_calculer: 'Écris la factorisation sans calculer le contenu des parenthèses !', valeur: 'Le résultat final est faux !', dev: 'Ton développement est faux !', autre_dev: 'Tu as factorisé l’expression ! Il faut la développer.', dev_encore: 'Il reste des parenthèses à développer !'
  };
  const nettoyer = function (a) { while (a.t === 'paren') a = a.n; return a; };
  const lire = function (v) { const l = MEP.lireFormule(v); return l.code ? (l.code === 'vide' ? 'ecriture' : l.code) : MEP.polynome(v) ? '' : 'ecriture'; };
  const arbre = function (v) { return nettoyer(MEP.lireFormule(v).arbre); };
  const egale = function (a, b) { const p = MEP.polynome(a); return !!p && p.egale(b); };
  // Valeur d'un calcul sur des entiers ; NaN pour tout le reste.
  const valeur = function (a) {
    if (a.t === 'nombre') return /^\d+$/.test(a.v) ? Number(a.v) : NaN;
    if (a.t === 'paren') return valeur(a.n);
    if (a.t === 'oppose') return -valeur(a.n);
    if (a.t === 'somme') return a.l.reduce(function (s, x) { return x.s === MOINS ? s - valeur(x.n) : s + valeur(x.n); }, 0);
    if (a.t === 'produit') return a.l.reduce(function (p, x) { return x.s === '÷' ? NaN : p * valeur(x.n); }, 1);
    if (a.t === 'puissance') return valeur(a.exp) === 2 ? valeur(a.base) * valeur(a.base) : NaN;
    return NaN;
  };
  // Nombres d'une somme écrite sans aucun calcul : 40+60 -> [40, 60] ; null sinon.
  const nombres = function (a) {
    a = nettoyer(a);
    const seul = function (n, s) { n = nettoyer(n); if (n.t === 'oppose') { n = nettoyer(n.n); s = -s; } return n.t === 'nombre' ? s * valeur(n) : NaN; };
    const l = a.t === 'somme' ? a.l.map(function (x) { return seul(x.n, x.s === MOINS ? -1 : 1); }) : [seul(a, 1)];
    return l.some(isNaN) ? null : l;
  };
  const memes = function (a, b) { const t = function (l) { return l.slice().sort(function (x, y) { return x - y; }).join(' '); }; return t(a) === t(b); };
  const produit = function (a) { a = nettoyer(a); return a.t === 'oppose' ? produit(a.n) : a.t === 'produit' || a.t === 'puissance' && nettoyer(a.base).t === 'somme'; };
  // Le plus grand degré des facteurs d'un produit
  const degre = function (v) {
    const ecrire = function (a) { // facteurs d'un produit ; un carré compte pour deux facteurs égaux
      a = nettoyer(a);
      if (a.t === 'oppose') return ecrire(a.n);
      if (a.t === 'produit') return a.l.reduce(function (l, x) { return l.concat(ecrire(x.n)); }, []);
      if (a.t === 'puissance') return ecrire(a.base);
      return [a];
    };
    const deg = function (a) { // degré d'un arbre sans division
      a = nettoyer(a);
      if (a.t === 'somme') return Math.max.apply(null, a.l.map(function (x) { return deg(x.n); }));
      if (a.t === 'produit') return a.l.reduce(function (s, x) { return s + deg(x.n); }, 0);
      if (a.t === 'oppose') return deg(a.n);
      if (a.t === 'puissance') return 2 * deg(a.base);
      return a.t === 'nombre' ? 0 : 1;
    };
    return Math.max.apply(null, ecrire(arbre(v)).map(deg));
  };

  const F = MEP.factoriser3N2 = {
    remarques: function (codes) { return ['vide', 'incomplet', 'ecriture', 'parenthese', 'signes'].concat(codes || []).reduce(function (o, c) { o[c] = function (q) { return q.textes[c] || REMARQUES[c]; }; return o; }, {}); },
    messages: function (codes) { return codes.reduce(function (o, c) { o[c] = function (q) { return q.textes[c] || MESSAGES[c]; }; return o; }, {}); },
    // Deux nombres premiers entre eux, choisis dans des intervalles ; bon : condition de plus
    paire: function (alea, a, b, c, d, bon) { return I().jusqua(function () { return [alea.entier(a, b), alea.entier(c, d)]; }, function (t) { return I().pgcd(t[0], t[1]) === 1 && (!bon || bon(t)); }); },
    autre: function (alea, a, b, exclus) { return I().jusqua(function () { return alea.entier(a, b); }, function (n) { return exclus.indexOf(n) < 0; }); },
    // ax + b
    s: function (a, b) { return MEP.lignesLitterales.S([[a, 'x'], [b, '']]); },
    p: function (a, b) { return '(' + F.s(a, b) + ')'; },

    question: function (nom, depart, etapes, options) {
      const q = Object.assign({ nom: nom, lettres: ['x'], avec: ['['], lignes: [[nom, depart]], champs: {}, controles: [], solution: {}, justes: [], essais: [], correction: [[nom, depart]] }, options);
      q.textes = Object.assign({}, options.textes);
      etapes.forEach(function (e, i) {
        const noms = [].concat(e.n), sol = [].concat(e.sol), t = e.t || '{' + noms[0] + '}';
        noms.forEach(function (n, k) { q.champs[n] = (e.nom || 'Ligne ' + (i + 1)) + (noms.length > 1 ? ', case ' + (k + 1) : ''); q.solution[n] = sol[k]; });
        q.lignes.push(['', t, e.dire]);
        q.correction.push(['', e.montre || noms.reduce(function (s, n, k) { return s.replace('{' + n + '}', sol[k]); }, t)]);
        const c = Object.assign({ noms: noms }, e);
        ['t', 'n', 'sol', 'dire', 'nom', 'montre'].forEach(function (k) { delete c[k]; });
        q.controles.push(c);
      });
      if (q.corriger) { q.correction = [[nom, depart]].concat(q.corriger.map(function (l) { return ['', l]; })); delete q.corriger; }
      return q;
    },
    BROUILLON: ' Utilise un brouillon pour les étapes de calcul.',
    // Factorisation demandée en une seule ligne.
    direct: function (nom, depart, attendue, corriger, options) {
      options.essais = (options.essais || []).concat(options.ligne && options.ligne.lineaire === false ? [] : [[{ r: '(−1)×(' + MEP.developper('−(' + depart + ')') + ')' }, 'partiel']]);
      return F.question(nom, depart, [Object.assign({ n: 'r', genre: 'fact', sol: attendue, attendue: attendue, dire: 'Écris $' + nom + '$ sous la forme d’un produit.', nom: 'Forme factorisée', faux: 'faux', autre: 'autre', partiel: 'partiel', lineaire: true }, options.ligne)], Object.assign({ phrase: 'Factorise l’expression $' + nom + '$.' + F.BROUILLON, corriger: corriger }, options));
    },

    // Partie d'une expression, à factoriser seule : debut = {r}
    seul: function (debut, fin, etape, options) { return Object.assign(F.direct(debut, debut, fin, [], options), { lignes: [[debut, '{r}']], correction: [[debut, etape], ['', fin]] }); },
    // a²x² − b², à factoriser seule (3N2s4ex9 et 3N2s6ex4)
    difference: function (a, b, phrase, note) {
      const plus = F.p(a, b), moins = F.p(a, -b), etape = '(' + a + 'x)²' + MOINS + b + '²';
      return F.seul(MEP.lignesLitterales.S([[a * a, 'x²'], [-b * b, '']]), moins + plus, etape, {
        phrase: phrase, note: note, ligne: { pieges: [['identite', moins + '²'], ['carres', F.p(a * a, -b * b) + F.p(a * a, b * b)]] }, textes: { identite: 'Attention ! a²−b² = (a−b)(a+b)', carres: 'Attention ! ' + a * a + 'x² = (' + a + 'x)² et ' + b * b + ' = ' + b + '²' },
        dire: 'C’est une différence de deux carrés : $a²−b²=(a−b)(a+b)$ avec $a=' + a + 'x$ et $b=' + b + '$ :', justes: [{ r: plus + moins }], essais: [[{ r: etape }, 'autre'], [{ r: '(' + F.s(a, b) + '+0)' + moins }, 'reduire']]
      });
    },
    // Les cinq questions de 3N2s4ex3 (s : '+') et de 3N2s4ex4 (s : '−').
    tirerCarre: function (s, numero, alea) {
      const M = MEP.lignesLitterales, nom = 'ABCDE'[numero - 1], signe = s === '+' ? 1 : -1, modele = numero < 4;
      const t = numero === 1 || numero === 3 ? [1, alea.entier(3, 9)] : numero === 5 ? [1, alea.entier(1, 2)] : F.paire(alea, 3, 9, 2, 9, function (c) { return c[0] * c[1] < 40; });
      const a = t[0], b = t[1], A = M.mono([a, 'x']), B = String(b), carreA = I().carreDe([a, 'x']), termes = [[a * a, 'x²'], [2 * signe * a * b, 'x'], [b * b, '']];
      const depart = M.S(numero === 3 || numero === 5 ? [termes[0], termes[2], termes[1]] : termes), produitFinal = F.p(a, signe * b) + '²', conj = F.p(a, b) + F.p(a, -b), detail = carreA + s + '2×' + A + '×' + B + '+' + B + '²';
      const etapes = [], o = function (x) { return x[0] === MOINS ? x.slice(1) : MOINS + x; }, l = [];
      if (modele) {
        [0, 1].forEach(function (u) { [0, 1].forEach(function (v) { [0, 1].forEach(function (w) {
          const p = function (x, k) { return k ? o(x) : x; };
          [[A, B], [B, A]].forEach(function (c) { [[A, B], [B, A]].forEach(function (d) { l.push([p(c[0], u), p(d[0], w), p(d[1], w), p(c[1], v)]); }); });
        }); }); });
        etapes.push({ n: ['c1', 'c2', 'c3', 'c4'], genre: 'cases', t: '({c1})²' + s + '2×{c2}×{c3}+({c4})²', montre: detail, sol: l[0], justes: l, modele: '{1}²' + s + '2×{2}×{3}+{4}²', attendue: depart, dire: 'Réécris $' + nom + '$ sous la forme $a²' + s + '2×a×b+b²$.', nom: 'Première ligne', faux: 'ligne1', autre: 'autre1' });
      } else etapes.push({ n: 'l1', genre: 'somme', sol: detail, attendue: depart, dire: 'Écris l’étape intermédiaire.', nom: 'Étape intermédiaire', faux: 'ligne1' });
      etapes.push({ n: 'r', genre: 'fact', sol: produitFinal, attendue: produitFinal, dire: 'Écris la forme factorisée.', nom: 'Forme factorisée', faux: 'final', autre: 'autre_final', partiel: 'autre_final', lineaire: true, pieges: [['identite', conj]] });
      return F.question(nom, depart, etapes, {
        avec: [], phrase: 'Factorise l’expression $' + nom + '$.' + (numero < 3 ? ' On rappelle que $a²' + s + '2ab+b²=(a' + s + 'b)²$.' : numero === 3 ? ' Attention à l’ordre des termes !' : ''),
        textes: { identite: 'Attention ! a²' + s + '2ab+b² = (a' + s + 'b)²', autre1: modele ? 'La première ligne n’est pas la réponse attendue : repère a et b !' : 'La première ligne n’est pas la réponse attendue !' },
        dire: '$' + nom + '$ s’écrit $a²' + s + '2ab+b²$ avec $a=' + A + '$ et $b=' + B + '$. On sait que $a²' + s + '2ab+b²=(a' + s + 'b)²$ :',
        justes: (modele ? l.slice(1).map(function (c) { return { c1: c[0], c2: c[1], c3: c[2], c4: c[3] }; }) : [{ l1: produitFinal }, { l1: depart }, { l1: B + '²' + s + '2×' + B + '×' + A + '+' + carreA }]).concat([{ r: F.p(a, signe * b) + F.p(a, signe * b) }], s === '+' ? [{ r: '(' + b + '+' + A + ')²' }] : [{ r: '(' + b + MOINS + A + ')²' }]),
        essais: (modele ? [[{ c2: '1', c3: M.mono([a * b, 'x']) }, 'autre1']] : [[{ l1: produitFinal, r: conj }, 'direct']]).concat([[{ r: '(' + F.s(a, signe * b) + '+0)²' }, 'reduire'], [{ r: detail }, 'autre_final']])
      });
    },
    // Les cinq questions de 3N2s4ex5 : a² − b².
    tirerDifference: function (numero, alea) {
      const M = MEP.lignesLitterales, nom = 'ABCDE'[numero - 1], modele = numero < 4, envers = numero === 3 || numero === 5;
      const t = numero === 1 || numero === 3 ? [1, alea.entier(3, 9)] : F.paire(alea, 3, 9, numero === 2 ? 3 : 2, 9), a = t[0], b = t[1], A = [a, 'x'], B = [b, ''];
      const U = envers ? B : A, V = envers ? A : B, u = M.mono(U), v = M.mono(V), carre = function (x) { return x[1] ? M.mono([a * a, 'x²']) : String(b * b); }, depart = carre(U) + MOINS + carre(V), detail = I().carreDe(U) + MOINS + I().carreDe(V);
      const plus = '(' + u + '+' + v + ')', moins = '(' + u + MOINS + v + ')', oppose = function (x) { return MOINS + x; }, rate = function (x) { return x[1] ? M.mono([a, 'x²']) : b + '²'; };
      const premier = modele ? { n: ['c1', 'c2'], genre: 'cases', t: '({c1})²' + MOINS + '({c2})²', montre: detail, sol: [u, v], justes: [[u, v], [oppose(u), v], [u, oppose(v)], [oppose(u), oppose(v)]], modele: '{1}²' + MOINS + '{2}²', attendue: depart, dire: 'Réécris $' + nom + '$ sous la forme $a²−b²$.', nom: 'Première ligne', faux: 'ligne1', autre: 'autre1' }
        : { n: 'l1', genre: 'somme', sol: detail, attendue: depart, dire: 'Écris l’étape intermédiaire.', nom: 'Étape intermédiaire', faux: 'ligne1', pieges: [['carre_x', rate(U) + MOINS + rate(V)]] };
      return F.question(nom, depart, [premier, { n: 'r', genre: 'fact', sol: moins + plus, attendue: moins + plus, dire: 'Écris la forme factorisée.', nom: 'Forme factorisée', faux: 'final', autre: 'autre_final', partiel: 'autre_final', lineaire: true, pieges: [['identite', moins + '²']] }], {
        avec: [], phrase: 'Factorise l’expression $' + nom + '$.' + (numero < 4 ? ' On rappelle que $a²−b²=(a−b)(a+b)$.' : ''),
        textes: { identite: 'Attention ! a²−b² = (a−b)(a+b)', carre_x: 'Attention : ' + carre(A) + ' = (' + M.mono(A) + ')² !' },
        dire: '$' + nom + '$ est une différence de deux carrés, avec $a=' + u + '$ et $b=' + v + '$. On sait que $a²−b²=(a−b)(a+b)$ :',
        justes: (modele ? [{ c1: oppose(u) }, { c2: oppose(v) }] : [{ l1: moins + plus }, { l1: depart }]).concat([{ r: plus + moins }]),
        essais: (modele ? [] : [[{ l1: moins + plus, r: moins + moins }, 'direct']]).concat([[{ r: '(' + u + MOINS + v + '+0)' + plus }, 'reduire'], [{ r: detail }, 'autre_final']])
      });
    },

    /* ---------- Vérification ---------- */
    juger1: function (c, r) {
      // (2x+1)3x se lit (2x+1)×3x, comme dans l'original ; x3 et x²3 sont mal écrits
      const v = c.noms.map(function (n) { return r[n].replace(/\s/g, '').replace(/^\+/, '').replace(/([)\]])(?=\d)/g, '$1×'); }), mal = v.map(function (t) { return lire(t) || (/[a-z²]\d/.test(t) ? 'ecriture' : ''); }).filter(Boolean)[0];
      if (mal) return mal;
      if (/^(astuce|produit|nombre)$/.test(c.genre)) return F.numerique(c, v[0]);
      const lue = c.genre === 'deux' ? '(' + v[0] + ')×(' + v[1] + ')' : c.genre === 'cases' ? c.modele.replace(/\{(\d)\}/g, function (m, k) { return '(' + v[k - 1] + ')'; }) : v[0];
      const piege = function () { return (c.pieges || []).filter(function (x) { return egale(lue, x[1]); }).map(function (x) { return x[0]; })[0]; };
      if (c.genre === 'cases') {
        if (c.justes.some(function (l) { return l.every(function (a, i) { return egale(v[i], a); }); })) return v.some(function (x) { return /(^|[^0-9])1[a-z]/.test(x); }) ? 'un' : 'juste';
        return egale(lue, c.attendue) ? c.autre : c.faux;
      }
      if (c.commun && MEP.polynome(v[0]).degre() > 1 && !egale(lue, c.attendue)) return 'carre';
      if (!egale(lue, c.attendue)) return piege() || c.faux || 'faux';
      if (c.genre === 'somme') return produit(arbre(lue)) ? 'direct' : 'juste';
      if (c.genre === 'dev') {
        const d = MEP.comparerExpressions(lue, c.attendue, { forme: 'reduite', precis: true }).code;
        return d === 'juste' || d === 'un' || d === 'zero' ? d : d === 'non_developpee' ? (produit(arbre(lue)) ? c.autre : 'dev_encore') : 'reduire_dev';
      }
      const code = MEP.comparerExpressions(lue, c.attendue, { forme: 'factorisee', precis: true, facteurs: c.facteurs }).code;
      if (/(^|[^0-9,])0[a-z]/.test(lue)) return 'zero';
      if (c.genre === 'deux') {
        const p = v.map(function (x) { return MEP.polynome(x); });
        if (c.commun ? v.some(function (x) { return egale(x, '1') || egale(x, MOINS + '1'); }) : p.some(function (x) { return x.degre() !== 1; })) return c.autre;
        if (c.commun && code === 'juste' && arbre(v[0]).t === 'somme') return 'inverse';
      }
      if (/(^|[^0-9,])1[a-z]/.test(lue)) return 'un';
      if (code === 'juste' || code === 'un') return 'juste';
      if (code === 'non_developpee') return 'crochets';
      if (code === 'non_reduite' || code === 'signe_fois') return 'reduire';
      if (!produit(arbre(lue))) return c.autre || 'autre';
      return c.lineaire && degre(lue) < 2 ? 'reduire' : c.partiel || c.autre || 'autre';
    },
    // k × (somme des termes), ou (…)(…) quand c.facteurs est donné
    numerique: function (c, texte) {
      const a = arbre(texte), v = valeur(a), l = c.facteurs || [[c.k], c.termes], somme = function (t) { return t.reduce(function (s, n) { return s + n; }, 0); }, total = somme(l[0]) * somme(l[1]);
      if (c.genre === 'nombre') return v !== total ? c.faux : a.t === 'nombre' ? 'juste' : 'calcul';
      if (v !== total) return c.faux;
      if (a.t === 'nombre') return 'dernier';
      if (a.t !== 'produit' || a.l.length !== 2) return c.autre;
      const f = a.l.map(function (x) { return nombres(x.n); }), oppose = function (t) { return t.map(function (n) { return -n; }); };
      if (!f[0] || !f[1]) return c.autre;
      const pareil = function (m) { return [[0, 1], [1, 0]].some(function (o) { return memes(f[0], m[o[0]]) && memes(f[1], m[o[1]]); }); };
      if (c.genre === 'produit') return pareil([[somme(l[0])], [somme(l[1])]]) ? 'juste' : c.autre;
      return pareil(l) || pareil(l.map(oppose)) ? 'juste' : f[0].length === 1 && f[1].length === 1 ? 'sans_calculer' : c.autre;
    },
    juger: function (q, r) { // { code, fautes }
      const noms = q.controles.reduce(function (l, c) { return l.concat(c.noms); }, []), plein = function (n) { return !!(r[n] || '').trim(); };
      if (!noms.some(plein)) return { code: 'vide', fautes: [] };
      if (!noms.every(plein)) return { code: 'incomplet', fautes: [] };
      const codes = q.controles.map(function (c) { return F.juger1(c, r); }), dernier = codes[codes.length - 1];
      const lus = codes.map(function (c, i) { return { code: c === 'direct' && dernier === 'juste' ? 'juste' : c, noms: q.controles[i].noms }; }).filter(function (d) { return d.code !== 'juste'; });
      if (!lus.length) return { code: 'juste', fautes: [] };
      return { code: (lus.filter(function (d) { return d.code in REMARQUES; })[0] || lus[0]).code, fautes: lus.reduce(function (l, d) { return l.concat(d.noms); }, []) };
    },
    verifier: function (q, r) { return F.juger(q, r).code; },
    fautes: function (q, r) { return F.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    autresJustes: function (q) { return q.justes.map(function (r) { return Object.assign({}, q.solution, r); }); },
    // Cas d'essai : ceux de la question, puis pour chaque ligne une écriture incorrecte, une valeur fausse et les pièges.
    exemples: function (q) {
      const avec = function (o) { return Object.assign({}, q.solution, o); }, un = function (n, v) { const o = {}; o[n] = v; return avec(o); };
      const l = q.essais.map(function (e) { return [avec(e[0]), e[1]]; });
      const noms = Object.keys(q.solution);
      if (noms.length > 1) l.push([un(noms[noms.length - 1], ''), 'incomplet']);
      q.controles.forEach(function (c) {
        const n = c.noms[c.noms.length - 1], v = q.solution[n];
        l.push([un(n, v + '+'), 'ecriture'], [un(n, '(' + v), 'parenthese']);
        if (c.genre === 'cases') { l.push([un(n, '137'), c.faux]); return; }
        if (/^(astuce|produit|nombre)$/.test(c.genre)) { l.push([un(n, '137'), c.faux]); return; }
        l.push([un(n, v + '+137'), c.faux || 'faux']);
        if (c.genre === 'deux') { const o = {}; o[c.noms[0]] = '1'; o[n] = MEP.developper(c.attendue); if (c.autre) l.push([avec(o), c.autre]); return; }
        const vus = [c.attendue];
        (c.pieges || []).forEach(function (p) { if (!vus.some(function (x) { return egale(p[1], x); })) l.push([un(n, p[1]), p[0]]); vus.push(p[1]); });
        if (c.genre === 'fact') l.push([un(n, MEP.developper(c.attendue)), c.autre || 'autre']);
        if (c.genre === 'dev') l.push([un(n, v + '+2−2'), 'reduire_dev']);
      });
      return l;
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
