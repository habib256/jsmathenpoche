/*
 * 3N2s1calculs.js — développer, réduire, identités remarquables (3N2, séries 1 à 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Termes et sommes : ceux de 4N4s2lignes.js ([3, 'x²'], [-5, '']). Écritures : celles de syntaxe.js.
// q : { nom, lettres, phrase, note, lignes: [[nom, écriture avec {champ}, indication], …], champs: { champ: étiquette }, controles, solution,
//       correction: [[nom, écriture, indication], …], dire, textes: { code: message }, justes: [réponse, …], essais: [[réponse, code], …], avec, sans, facultatifs }
// Contrôle : { n, genre, attendue, faux: code d'une valeur fausse, pieges: [[code, expression], …] } ; genres :
//   reduite     développée et réduite
//   dev         somme de produits, réduite ou non ; direct: code si elle est déjà réduite ; groupes: true admet (…)+(…) ; sansFois: true refuse le signe ×
//   libre       toute écriture égale ; autre: un produit de facteurs du premier degré est exigé, code si la réponse est une somme développée
//   factorisee  produit
//   cases       { noms, justes: [[…], …] } plusieurs cases à la fois
//   termes, calculs, astuce, nombre   calculs numériques avec q.A et q.B (3N2s3ex1)
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const M = function () { return MEP.lignesLitterales; };
  const REMARQUES = {
    vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Écriture incorrecte !', parenthese: 'Il manque une parenthèse !',
    signes: 'Deux signes se suivent : il manque des parenthèses !', un: 'C’est juste, mais on n’écrit pas le facteur 1 devant une lettre !', zero: 'Supprime le terme égal à 0 : il est inutile !',
    astuce: 'Ce calcul est juste, mais utilise le nombre rond le plus proche !'
  };
  const MESSAGES = {
    faux: 'Faux !', non_reduite: 'Réduis correctement ton expression !', non_developpee: 'Il faut développer pour obtenir une expression sans parenthèses !',
    ligne1: 'La première ligne est fausse !', ligne2: 'La deuxième ligne est fausse !', final: 'L’expression finale est fausse !', simplifier: 'Écris chaque terme plus simplement, sans signe × !',
    suppression: 'Attention à la suppression des parenthèses !', signe: 'Attention au signe !', double: 'Attention ! Tu as oublié le double produit !',
    direct: 'C’est bien, mais il faut voir les calculs détaillés à la première ligne !', effectue: 'Il faut seulement supprimer les parenthèses, sans réduire !'
  };
  const nettoyer = function (a) { while (a.t === 'paren') a = a.n; return a; };
  const enfants = function (a) { return [].concat((a.l || []).map(function (x) { return x.n || x; }), a.n || [], a.num || [], a.den || [], a.base || [], a.exp || []); };
  const aSomme = function (a) { return a.t === 'somme' && a.l.length > 1 || enfants(a).some(aSomme); };
  // Une somme de produits, sans parenthèses à développer ?
  const developpee = function (a, groupes) {
    if (!groupes && a.t === 'paren') return false;
    a = nettoyer(a);
    if (a.t !== 'somme') return !aSomme(a);
    return a.l.every(function (x) { return groupes ? developpee(x.n, true) : !aSomme(x.n); });
  };
  // Valeur d'un calcul sur des entiers ; NaN pour tout le reste.
  const valeur = function (a) {
    const v = function (x) { return valeur(x); };
    if (a.t === 'nombre') return /^\d+$/.test(a.v) ? Number(a.v) : NaN;
    if (a.t === 'paren') return v(a.n);
    if (a.t === 'oppose') return -v(a.n);
    if (a.t === 'somme') return a.l.reduce(function (s, x) { return x.s === MOINS ? s - v(x.n) : s + v(x.n); }, 0);
    if (a.t === 'produit') return a.l.reduce(function (p, x) { return x.s === '÷' ? NaN : p * v(x.n); }, 1);
    if (a.t === 'puissance') return v(a.exp) === 2 ? v(a.base) * v(a.base) : NaN;
    return NaN;
  };
  const MOINS = '−';
  // Termes d'une somme numérique : [{ valeur, nombre }] ; nombre : écrit sans calcul.
  const termes = function (a) {
    a = nettoyer(a);
    const seul = function (n) { n = nettoyer(n); if (n.t === 'oppose') n = nettoyer(n.n); return n.t === 'nombre'; };
    if (a.t !== 'somme') return [{ valeur: valeur(a), nombre: seul(a) }];
    return a.l.map(function (x) { return { valeur: (x.s === MOINS ? -1 : 1) * valeur(x.n), nombre: seul(x.n) }; });
  };
  const memes = function (a, b) { const t = function (l) { return l.slice().sort(function (x, y) { return x - y; }).join(' '); }; return t(a) === t(b); };
  const egale = function (a, b) { const p = MEP.polynome(a); return !!p && p.egale(b); };

  const I = MEP.identites3N2 = {
    REMARQUES: REMARQUES,
    remarques: function (codes) { return ['vide', 'ecriture', 'parenthese', 'signes'].concat(codes || []).reduce(function (o, c) { o[c] = REMARQUES[c]; return o; }, {}); },
    // Le texte d'un code : celui de la question, sinon le texte commun.
    messages: function (codes) { return codes.reduce(function (o, c) { o[c] = function (q) { return q.textes && q.textes[c] || MESSAGES[c]; }; return o; }, {}); },
    jusqua: function (f, bon) { let t; do t = f(); while (!bon(t)); return t; },
    pgcd: function (a, b) { while (b) { const r = a % b; a = b; b = r; } return a; },

    /* ---------- Identités ---------- */
    carreDe: function (t) { return t[1] && Math.abs(t[0]) > 1 ? '(' + M().mono(t) + ')²' : M().mono(t) + '²'; },
    // A et B : deux termes positifs. genre : '+' (A+B)² ; '−' (A−B)² ; 'c' (A−B)(A+B) ; 'd' (A+B)(A−B)
    identite: function (genre, A, B) {
      const m = M(), S = m.S, op = function (t) { return [-t[0], t[1]]; }, conj = genre === 'c' || genre === 'd', s = genre === '+' ? '+' : MOINS;
      const plus = m.P([A, B]), moins = m.P([A, op(B)]), d = [2 * A[0] * B[0] * (s === '+' ? 1 : -1), A[1] + B[1]], c = function (t, k) { return [k === undefined ? t[0] * t[0] : k, t[1] ? t[1] + '²' : '']; };
      const r = {
        ecrit: conj ? (genre === 'c' ? moins + plus : plus + moins) : (genre === '+' ? plus : moins) + '²',
        detail: conj ? I.carreDe(A) + MOINS + I.carreDe(B) : I.carreDe(A) + s + '2×' + m.mono(A) + '×' + m.mono(B) + '+' + I.carreDe(B),
        reduit: m.reduit(conj ? S([c(A), op(c(B))]) : S([c(A), d, c(B)])), pieges: [], textes: {}
      };
      const nombre = A[1] ? B : A, lettre = A[1] ? A : B, n = nombre[0], k = lettre[0];
      const avec = function (kn, kl) { const a = A[1] ? c(A, kl) : c(A, kn), b = B[1] ? c(B, kl) : c(B, kn); return m.reduit(conj ? S([a, op(b)]) : S([a, d, b])); };
      if (!conj) { r.pieges.push(['double', m.reduit(S([c(A), c(B)]))]); r.textes.double = MESSAGES.double; }
      r.pieges.push(['carre2', avec(2 * n)]); r.textes.carre2 = 'Attention ! Le carré de ' + n + ' est égal à ' + n * n + ' !';
      if (k > 1) { r.pieges.push(['carre1', avec(undefined, k)]); if (conj) r.pieges.push(['carre1', avec(undefined, 2 * k)]); r.textes.carre1 = 'Attention ! Le carré de ' + m.mono(lettre) + ' est égal à ' + k * k + lettre[1] + '² !'; }
      return r;
    },

    // Question en deux lignes : développement détaillé (ou cases du modèle), puis expression réduite.
    questionIdentite: function (genre, A, B, nom, modele) {
      const i = I.identite(genre, A, B), m = M(), a = m.mono(A), b = m.mono(B), conj = genre === 'c' || genre === 'd', op = function (t) { return t[0] === MOINS ? t.slice(1) : MOINS + t; };
      const forme = { '+': ['(a+b)²', 'a²+2ab+b²'], '−': ['(a−b)²', 'a²−2ab+b²'], c: ['(a−b)(a+b)', 'a²−b²'], d: ['(a+b)(a−b)', 'a²−b²'] }[genre], x = A[1] || B[1];
      const q = { nom: nom, lettres: [x], phrase: 'Développe $' + nom + '$ en utilisant une identité remarquable, puis réduis.' + (modele ? ' On rappelle que $' + forme.join('=') + '$.' : ''), solution: { r: i.reduit }, controles: [], champs: {}, textes: i.textes, justes: [], essais: [] };
      const coeff = A[1] ? A : B;
      let ligne;
      if (modele) {
        const noms = conj ? ['c1', 'c2'] : ['c1', 'c2', 'c3', 'c4'], l = [], s = [0, 1];
        ligne = conj ? '({c1})²−({c2})²' : '({c1})²' + (genre === '+' ? '+' : MOINS) + '2×{c2}×{c3}+({c4})²';
        // (−3x)² = (3x)² : les cases remplies avec les opposés sont justes aussi.
        s.forEach(function (u) { s.forEach(function (v) {
          const p = function (t, k) { return k ? op(t) : t; };
          if (conj) l.push([p(a, u), p(b, v)]);
          else [[a, b], [b, a]].forEach(function (c) { [[a, b], [b, a]].forEach(function (d) { s.forEach(function (w) { l.push([p(c[0], u), p(d[0], w), p(d[1], w), p(c[1], v)]); }); }); });
        }); });
        noms.forEach(function (n, k) { q.champs[n] = 'Case ' + (k + 1); q.solution[n] = l[0][k]; });
        q.controles.push({ genre: 'cases', noms: noms, justes: l, faux: 'ligne1' });
        l.slice(1).forEach(function (t) { q.justes.push(noms.reduce(function (o, n, k) { o[n] = t[k]; return o; }, {})); });
        q.textes.ligne1 = 'La première ligne est incorrecte ! Repère a et b dans l’identité.';
      } else {
        ligne = '{l1}'; q.champs.l1 = 'Développement détaillé'; q.solution.l1 = i.detail;
        const ab = [(genre === '+' ? 1 : -1) * A[0] * B[0], x], carres = [[A[0] * A[0], A[1] && A[1] + '²'], [B[0] * B[0], B[1] && B[1] + '²']];
        q.controles.push({ n: 'l1', genre: 'dev', attendue: i.detail, faux: 'ligne1', direct: 'direct', pieges: i.pieges.map(function (p) { return p[0] === 'carre1' ? ['parentheses', p[1]] : p; }), codes: { non_developpee: 'forme' } });
        q.textes.parentheses = 'Attention : il faut placer ' + m.mono(coeff) + ' entre parenthèses pour écrire son carré !';
        q.textes.forme = 'L’expression intermédiaire doit être de la forme ' + forme[1] + ' !';
        q.justes.push({ l1: conj ? m.S([carres[0], [-ab[0], x], ab, [-carres[1][0], carres[1][1]]]) : m.S([carres[0], ab, ab, carres[1]]) });
        if (!conj) q.justes.push({ l1: I.carreDe(B) + '+' + I.carreDe(A) + (genre === '+' ? '+' : MOINS) + 2 * A[0] * B[0] + '×' + x });
        q.essais.push([{ l1: i.ecrit }, 'forme']);
      }
      q.champs.r = 'Expression réduite';
      q.controles.push({ n: 'r', genre: 'reduite', attendue: i.reduit, faux: 'final', pieges: i.pieges });
      q.textes.non_reduite = 'Réduis correctement ton expression finale !';
      if (!modele) q.essais.push([{ r: i.detail }, 'non_reduite']);
      q.lignes = [[nom, i.ecrit], ['', ligne, modele ? 'Complète l’identité.' : 'Écris le développement détaillé.'], ['', '{r}', 'Écris l’expression réduite.']];
      q.dire = 'On reconnaît $' + forme[0] + '$ avec $a=' + a + '$ et $b=' + b + '$, et on sait que $' + forme.join('=') + '$ :';
      q.correction = [[nom, i.ecrit], ['', i.detail], ['', i.reduit]];
      return q;
    },
    codesIdentite: { r: ['incomplet', 'un', 'zero'], m: ['faux', 'ligne1', 'final', 'non_reduite', 'direct', 'forme', 'double', 'carre1', 'carre2', 'parentheses'] },
    // Couple de coefficients premiers entre eux, de produit inférieur à 40 (sauf si libre).
    couple: function (alea, min, libre) { return I.jusqua(function () { return [alea.entier(2, 9), alea.entier(min, 9)]; }, function (t) { return I.pgcd(t[0], t[1]) === 1 && (libre || t[0] * t[1] < 40); }); },
    // Deux entiers premiers entre eux, de a à b et de c à d.
    premiers: function (alea, a, b, c, d) { return I.jusqua(function () { return [alea.entier(a, b), alea.entier(c, d)]; }, function (t) { return I.pgcd(t[0], t[1]) === 1; }); },
    // Les cinq questions de 3N2s3ex2, ex3 et ex4.
    tirerIdentite: function (genre, numero, alea) {
      const x = 'x', nom = 'ABCDE'[numero - 1], conj = genre === 'c';
      if (numero === 1 || numero === 3) return I.questionIdentite(conj && numero === 3 ? 'd' : genre, [1, x], [alea.entier(3, 9), ''], nom, numero === 1);
      const t = I.couple(alea, numero === 2 ? 2 : 1, conj && numero > 3);
      return numero === 5 ? I.questionIdentite(conj ? 'd' : genre, [t[1], ''], [t[0], x], nom) : I.questionIdentite(genre, [t[0], x], [t[1], ''], nom, numero === 2);
    },
    // Deux développements réunis par le signe s (1 ou −1) : 3N2s3ex7 et ex8.
    // A et B : [genre, a, b] pour une identité, ou [U, V] pour un produit
    questionDouble: function (A, B, s, nom, dire) {
      const m = M(), S = m.S, facteur = function (F) {
        if (typeof F[0] === 'string') { const i = I.identite(F[0], F[1], F[2]); return { ecrit: i.ecrit, detail: i.detail, dev: i.reduit, double: i.pieges.filter(function (p) { return p[0] === 'double'; }).map(function (p) { return p[1]; })[0] }; }
        const d = m.dev(F[0], F[1]); return { ecrit: m.P(F[0]) + m.P(F[1]), detail: S(d), dev: S(d), signe: F[0][1][0] < 0 && F[1][1][0] < 0 ? S(d.slice(0, 3).concat([[-d[3][0], d[3][1]]])) : '' };
      };
      const a = facteur(A), b = facteur(B), signe = s < 0 ? MOINS : '+', liste = function (t) { return t.replace(/−/g, '+−').split('+').filter(Boolean); }, change = function (t) { return t[0] === MOINS ? t.slice(1) : MOINS + t; };
      const coller = function (l) { return l.map(function (t, i) { return i && t[0] !== MOINS ? '+' + t : t; }).join(''); }, lb = liste(b.dev), sans = coller(liste(a.dev).concat(s < 0 ? lb.map(change) : lb)), res = m.reduit(sans), depart = a.ecrit + signe + b.ecrit;
      const pa = a.double ? [['double1', a.double]] : [], pb = (b.double ? [['double2', b.double]] : []).concat(b.signe ? [['signe', b.signe]] : []);
      return { nom: nom, lettres: ['x'], phrase: 'Développe et réduis l’expression $' + nom + '$.', lignes: [[nom, depart], ['', '({l1})' + signe + '({l2})', dire], ['', '{l3}', 'Supprime les parenthèses.'], ['', '{r}', 'Réduis l’expression développée.']],
        champs: { l1: 'Premier développement', l2: 'Deuxième développement', l3: 'Expression sans parenthèses', r: 'Expression réduite' }, solution: { l1: a.dev, l2: b.dev, l3: sans, r: res }, justes: [{ l1: a.detail, l2: b.detail }, { l2: m.reduit(b.dev) }], essais: [[{ l3: '(' + a.dev + ')' + signe + '(' + b.dev + ')' }, 'non_developpee']],
        textes: { double1: 'Tu as oublié le double produit dans le premier développement !', double2: 'Tu as oublié le double produit dans le deuxième développement !', dev1: 'Le premier développement est faux !', dev2: 'Le deuxième développement est faux !', ligne2: 'La deuxième ligne est fausse !',
          effectue: 'Il faut seulement supprimer les parenthèses à la deuxième ligne, sans réduire !', signe: b.signe ? 'Attention au signe du produit ' + m.mono(B[0][1]) + '×(' + m.mono(B[1][1]) + ') !' : '', suppression: 'Attention à la suppression des parenthèses : le signe − change le signe de chaque terme !' },
        controles: [{ n: 'l1', genre: 'dev', attendue: a.dev, faux: 'dev1', pieges: pa }, { n: 'l2', genre: 'dev', attendue: b.dev, faux: 'dev2', pieges: pb },
          { n: 'l3', genre: 'dev', attendue: sans, faux: 'ligne2', direct: 'effectue', pieges: s < 0 ? [['suppression', coller(liste(a.dev).concat([change(lb[0])], lb.slice(1)))]] : [] }, { n: 'r', genre: 'reduite', attendue: res, faux: 'final' }],
        dire: s < 0 ? 'On développe, puis on change le signe de chaque terme de la deuxième parenthèse, car elle est précédée du signe − :' : 'On développe, puis on supprime les parenthèses sans changer les signes, car la deuxième est précédée du signe + :',
        correction: [[nom, depart], ['', '(' + a.dev + ')' + signe + '(' + b.dev + ')'], ['', sans], ['', res]] };
    },
    codesDouble: { r: ['incomplet', 'un', 'zero'], m: ['faux', 'double1', 'double2', 'dev1', 'dev2', 'signe', 'ligne2', 'effectue', 'suppression', 'non_developpee', 'non_reduite', 'final'] },
    // Les cinq questions de 3N2s3ex7 (s = 1) et de 3N2s3ex8 (s = −1, coefficients plus grands).
    tirerDouble: function (s, numero, alea) {
      const e = function (a, b) { return alea.entier(a, b); }, g = s < 0, x = function (k) { return [k, 'x']; }, n = function (k) { return [k, '']; }, nom = 'ABCDE'[numero - 1], un = 'Développe le carré et le produit de $' + nom + '$.', pr = function (a, b, c, d) { return I.premiers(alea, a, b, c, d); };
      let t, u;
      if (numero === 1) { u = pr(2, 5, 1, 5); return I.questionDouble(['+', x(1), n(e(2, 8))], [[x(u[0]), n(u[1])], [x(1), n(-e(1, 4))]], s, nom, un); }
      if (numero === 2) { t = pr(3, 5, 2, 6); u = pr(2, 5, 1, 5); return I.questionDouble([MOINS, x(t[0]), n(t[1])], [[x(1), n(-e(1, 5))], [x(u[0]), n(-u[1])]], s, nom, un); }
      if (numero === 3) { t = pr(3, g ? 7 : 5, 1, 5); u = pr(2, g ? 7 : 5, 1, 5); return I.questionDouble(['d', x(t[0]), n(t[1])], [[x(u[0]), n(-u[1])], [x(1), n(e(1, g ? 7 : 5))]], s, nom, 'Développe les deux produits de $' + nom + '$.'); }
      if (numero === 4) { t = pr(1, 6, 2, g ? 8 : 6); u = pr(2, g ? 7 : 5, 1, g ? 6 : 5); return I.questionDouble([MOINS, n(t[0]), x(t[1])], [[x(u[0]), n(u[1])], [x(1), n(-e(1, 4))]], s, nom, un); }
      t = pr(3, g ? 7 : 5, 1, g ? 6 : 5); u = pr(2, g ? 7 : 5, 1, 5);
      return I.questionDouble(['c', x(t[0]), n(t[1])], [MOINS, x(u[0]), n(u[1])], s, nom, 'Développe le produit et le carré de $' + nom + '$.');
    },

    /* ---------- Vérification ---------- */
    juger1: function (q, c, r) {
      if (c.genre === 'cases') return c.justes.some(function (l) { return l.every(function (a, i) { return egale(r[c.noms[i]], a); }); }) ? I.mal(c.noms.map(function (n) { return r[n]; })) || (c.noms.some(function (n) { return /(^|[^0-9])1[a-z]/.test(r[n]); }) ? 'un' : 'juste') : I.mal(c.noms.map(function (n) { return r[n]; })) || c.faux;
      const v = r[c.n].replace(/\s/g, '').replace(/^\+/, ''), lu = MEP.lireFormule(v);
      if (lu.code) return lu.code === 'vide' ? 'ecriture' : lu.code;
      const p = MEP.polynome(v);
      if (!p) return 'ecriture';
      if (/^(termes|calculs|astuce|nombre)$/.test(c.genre)) return I.numerique(q, c, lu.arbre);
      if (!p.egale(c.attendue)) {
        const piege = (c.pieges || []).filter(function (x) { return p.egale(x[1]); })[0];
        return piege ? piege[0] : c.faux || 'faux';
      }
      const code = function (t) { return c.codes && c.codes[t] || t; };
      if (c.genre === 'libre') {
        if (!c.autre) return 'juste';
        const haut = nettoyer(lu.arbre);
        if (haut.t === 'somme' && haut.l.length > 1) return developpee(haut) ? c.autre : 'inattendue';
        return /²/.test(v) ? 'inattendue' : 'juste';
      }
      const reduite = MEP.comparerExpressions(v, c.attendue, { forme: 'reduite', precis: true }).code;
      if (c.genre === 'factorisee') {
        const f = MEP.comparerExpressions(v, c.attendue, { forme: 'factorisee', precis: true }).code;
        return code(f === 'juste' || f === 'un' ? f : reduite === 'juste' ? 'recopie' : f === 'non_reduite' || f === 'signe_fois' ? 'non_reduite' : 'non_factorisee');
      }
      if (c.genre === 'reduite') return code(reduite === 'signe_fois' ? 'non_reduite' : reduite);
      if (/(^|[^0-9,])0[a-z]/.test(v)) return 'zero';
      if (/(^|[^0-9,])1[a-z]/.test(v)) return 'un';
      if (!developpee(lu.arbre, c.groupes)) return code('non_developpee');
      if (c.sansFois && (/×/.test(v))) return 'simplifier';
      return c.direct && reduite === 'juste' ? c.direct : 'juste';
    },
    mal: function (l) { // écriture incorrecte dans une des cases
      return l.map(function (v) { const c = MEP.lireFormule(v).code; return c || (MEP.polynome(v) ? '' : 'ecriture'); }).filter(function (c) { return c; })[0] || '';
    },
    numerique: function (q, c, arbre) {
      const A = q.A, B = q.B, d = A * B, total = q.type === 'c' ? A * A - B * B : (q.type === '+' ? A + B : A - B) * (q.type === '+' ? A + B : A - B);
      const s = q.type === '+' ? 1 : -1, v = valeur(arbre), a = nettoyer(arbre);
      if (c.genre === 'nombre') return v !== total ? 'resultat' : a.t === 'nombre' ? 'juste' : 'calculer';
      if (a.t === 'nombre' && v === total) return 'dernier';
      if (c.genre === 'astuce') {
        const paire = function (x) { x = nettoyer(x); return x.t === 'somme' ? termes(x).map(function (t) { return t.nombre ? t.valeur : NaN; }) : []; };
        const facteurs = a.t === 'puissance' && valeur(a.exp) === 2 ? [paire(a.base), paire(a.base)] : a.t === 'produit' && a.l.length === 2 ? a.l.map(function (x) { return paire(x.n); }) : [];
        const attendus = q.type === 'c' ? [[A, B], [A, -B]] : [[A, s * B], [A, s * B]];
        if (facteurs.length && [0, 1].some(function (i) { return memes(facteurs[0], attendus[i]) && memes(facteurs[1], attendus[1 - i]); })) return 'juste';
        if (v !== total) return 'astucieux';
        if (a.t === 'somme') return 'sans_calcul';
        return facteurs.length === 2 && facteurs.every(function (f) { return f.length > 1; }) ? 'astuce' : 'astucieux';
      }
      const l = termes(a), valeurs = l.map(function (t) { return t.valeur; });
      const formes = q.type === 'c' ? [[A * A, -B * B], [A * A, 0, -B * B], [A * A, d, -d, -B * B]] : [[A * A, 2 * s * d, B * B], [A * A, s * d, s * d, B * B]];
      const bon = !arbre.t || a.t === 'somme' && a.l.every(function (x) { return !aSomme(x.n); }) && formes.some(function (f) { return memes(f, valeurs); });
      if (c.genre === 'termes') return bon && l.every(function (t) { return !t.nombre || Math.abs(t.valeur) === 1; }) ? 'juste' : bon ? 'sans_calcul' : 'developper';
      return bon && l.every(function (t) { return t.nombre; }) ? 'juste' : !bon && l.every(function (t) { return t.nombre; }) ? 'mal_calcule' : 'chaque_terme';
    },
    noms: function (c) { return c.noms || [c.n]; },
    juger: function (q, r) { // { code, fautes }
      const libres = q.facultatifs || [], tous = q.controles.reduce(function (l, c) { return l.concat(I.noms(c)); }, []), exiges = tous.filter(function (n) { return libres.indexOf(n) < 0; });
      const plein = function (n) { return !!(r[n] || '').trim(); };
      if (!tous.some(plein)) return { code: 'vide', fautes: [] };
      if (!exiges.every(plein)) return { code: 'incomplet', fautes: [] };
      const lus = q.controles.filter(function (c) { return c.noms || plein(c.n); }).map(function (c) { return { code: I.juger1(q, c, r), noms: I.noms(c) }; }).filter(function (d) { return d.code !== 'juste'; });
      if (!lus.length) return { code: 'juste', fautes: [] };
      return { code: (lus.filter(function (d) { return d.code in REMARQUES; })[0] || lus[0]).code, fautes: lus.reduce(function (l, d) { return l.concat(d.noms); }, []) };
    },
    verifier: function (q, r) { return I.juger(q, r).code; },
    fautes: function (q, r) { return I.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },
    autresJustes: function (q) { return (q.justes || []).map(function (r) { return Object.assign({}, q.solution, r); }); },
    // Cas d'essai : ceux de la question, puis une valeur fausse, une écriture incorrecte et les pièges de chaque contrôle.
    exemples: function (q) {
      const avec = function (o) { return Object.assign({}, q.solution, o); }, un = function (n, v) { const o = {}; o[n] = v; return avec(o); };
      const l = (q.essais || []).map(function (e) { return [avec(e[0]), e[1]]; });
      const noms = q.controles.reduce(function (t, c) { return t.concat(I.noms(c)); }, []);
      if (noms.length > 1) l.push([un(noms[noms.length - 1], ''), 'incomplet']);
      q.controles.forEach(function (c) {
        const n = I.noms(c)[0], v = q.solution[n];
        l.push([un(n, v + '+'), 'ecriture'], [un(n, v + ')'), 'parenthese']);
        if (c.genre === 'cases') { l.push([un(n, '13'), c.faux]); return; }
        if (/^(termes|calculs|astuce|nombre)$/.test(c.genre)) return;
        const vus = [c.attendue];
        (c.pieges || []).forEach(function (p) { if (!vus.some(function (x) { return egale(p[1], x); })) l.push([un(n, p[1]), p[0]]); vus.push(p[1]); });
        const autre = c.attendue + '+137';
        if (!vus.some(function (x) { return egale(autre, x); })) l.push([un(n, autre), c.faux || 'faux']);
        const x = q.lettres[0];
        if (c.genre === 'reduite') l.push([un(n, v + '+1−1'), c.codes && c.codes.non_reduite || 'non_reduite'], [un(n, '0' + x + (v[0] === MOINS ? '' : '+') + v), 'zero']);
        if (c.genre === 'reduite' && /(^|[+−])[a-z]/.test(v)) l.push([un(n, v.replace(/(^|[+−])([a-z])/, '$11$2')), 'un']);
        if (c.genre === 'dev' && !c.groupes) l.push([un(n, '(' + v + ')'), c.codes && c.codes.non_developpee || 'non_developpee']);
        if (c.sansFois) l.push([un(n, v + '+2×3−6'), 'simplifier']);
        if (c.direct && !egale(c.attendue, '0')) l.push([un(n, MEP.developper(c.attendue)), c.direct]);
      });
      return l;
    },

    /* ---------- Écran ---------- */
    // Espace entre les classes d'un nombre : 11 000 (jamais dans ce que l'élève tape).
    milliers: function (t) { return String(t).replace(/\d{4,}/g, function (n) { return n.replace(/\B(?=(\d{3})+$)/g, ' '); }); },
    // Texte où $…$ est une formule.
    texte: function (t) { return t.split('$').map(function (m, i) { return i % 2 ? MEP.formule(m) : m; }).filter(function (m) { return m !== ''; }); },
    p: function (t) { return MEP.html('p', {}, I.texte(t)); },
    quelconque: function (l) { return l.length > 1 ? '$' + l[0] + '$ et $' + l[1] + '$ désignent deux nombres quelconques.' : '$' + l[0] + '$ désigne un nombre quelconque.'; },
    // « Aire », « Volume » : du texte, pas un produit de lettres.
    nomLigne: function (n) { return n && n.length > 1 ? '"' + n + '"' : n; },
    consigne: function (q, champ) {
      return [I.p(q.phrase)].concat(q.note === '' ? [] : I.p(q.note || I.quelconque(q.lettres)), MEP.lignesFormules(q.lignes.map(function (l) { return [I.nomLigne(l[0]), l[1]].concat(l[2] ? MEP.html('span', {}, I.texte(l[2])) : []); }), champ));
    },
    explication: function (q) { return [].concat(q.dire ? I.p(q.dire) : [], q.correction && q.correction.length ? MEP.lignesFormules(q.correction.map(function (l) { return [I.nomLigne(l[0]), I.milliers(l[1])].concat(l.slice(2)); })) : [], q.fin ? I.p(q.fin) : []); },
    saisie: function (q) {
      const champs = {};
      Object.keys(q.champs).forEach(function (n) { champs[n] = { etiquette: q.champs[n], max: 40 }; if ((q.facultatifs || []).indexOf(n) >= 0) champs[n].facultatif = true; });
      const s = { type: 'expressions', lettres: q.lettres, avec: q.avec || [], sans: q.sans || [], champs: champs };
      if (!q.lettres.length) s.montrer = function (t, place, l) { return place === -1 ? MEP.montrerFormule(I.milliers(t)) : MEP.montrerFormule(t, place, l); }; // place −1 : la correction, dans le champ
      return s;
    },
    // Aide : textes, et listes de lignes de calcul.
    aide: function (zone, l) { l.forEach(function (e) { zone.append(typeof e === 'string' ? I.p(e) : MEP.html('p', {}, MEP.lignesFormules(e))); }); },
    // Questions de 3N2s2ex1, ex2 et ex3 : dessin (nom de la figure, absent sans figure), ligne, contrôle.
    questionAire: function (dessin, phrase, ligne, controle, correction, textes, plus) {
      const n = controle.attendue;
      return Object.assign({ dessin: dessin, lettres: ['a', 'b'], phrase: phrase, note: dessin ? '$a$ et $b$ désignent deux nombres positifs' + (dessin === 'carre' ? '.' : ', avec $a$ plus grand que $b$.') : '$a$ et $b$ désignent maintenant deux nombres quelconques.',
        lignes: [ligne], champs: { r: 'Expression' }, controles: [Object.assign({ n: 'r' }, controle)], solution: { r: n }, textes: textes || {}, dire: correction[0], correction: correction.slice(1) }, plus || {});
    },
    // Figures : carre (a+b)² ; diff (a−b)² ; deux, a²+b² ; coupe, la même avec les deux rectangles ; equerre a²−b² ; trapezes, la même coupée en deux.
    dessinAire: function (q, zone) {
      if (!q.dessin) { zone.hidden = true; return; }
      const a = 185, b = 75, f = I.feuille(zone, 420, 330, { carre: 'Carré partagé en quatre rectangles : chaque côté mesure a plus b', diff: 'Carré de côté a ; la partie hachurée est un carré obtenu en retirant b à chaque côté', deux: 'Un carré de côté a et un carré de côté b placés côte à côte, entièrement hachurés', coupe: 'Les deux carrés placés côte à côte ; deux rectangles blancs identiques de côtés a et b laissent une partie hachurée carrée', equerre: 'Carré de côté a privé, dans un coin, d’un carré de côté b', trapezes: 'La partie hachurée est coupée en deux trapèzes identiques' }[q.dessin]);
      if (q.dessin === 'carre') {
        const x = 90, y = 45;
        f.rectangle(x, y, a, a, 'gris'); f.rectangle(x + a, y, b, a, 'blanc'); f.rectangle(x, y + a, a, b, 'blanc'); f.rectangle(x + a, y + a, b, b, 'gris');
        f.cote(x, 30, x + a, 30, 'a', -14); f.cote(x + a, 30, x + a + b, 30, 'b', -14); f.cote(75, y, 75, y + a, 'a', -9); f.cote(75, y + a, 75, y + a + b, 'b', -9);
        return;
      }
      if (q.dessin === 'diff') {
        const x = 110, y = 45, c = 230, d = 80;
        f.rectangle(x, y, c, c, 'blanc'); f.rectangle(x + d, y, c - d, c - d, 'vert'); f.trait([x + d, y + c - d], [x + d, y + c], true); f.trait([x, y + c - d], [x + d, y + c - d], true);
        f.cote(x, y - 15, x + c, y - 15, 'a', -12); f.cote(360, y, 360, y + c, 'a', 9); f.cote(x, y + c + 14, x + d, y + c + 14, 'b', 20); f.cote(95, y + c - d, 95, y + c, 'b', -9);
        return;
      }
      const x = 75, y = 50, A = 200, B = 80, bas = y + A;
      if (q.dessin === 'deux' || q.dessin === 'coupe') {
        const L = [[x, y], [x + A, y], [x + A, bas - B], [x + A + B, bas - B], [x + A + B, bas], [x, bas]];
        if (q.dessin === 'deux') { f.surface(L, 'vert'); f.trait([x + A, bas - B], [x + A, bas]); f.cote(x + A, bas + 16, x + A + B, bas + 16, 'b', 22); f.cote(x, bas + 16, x + A, bas + 16, 'a', 22); }
        else {
          f.surface(L, 'blanc'); f.rectangle(x + B, y, A - B, A - B, 'vert'); f.rectangle(x, y, B, A, 'blanc'); f.rectangle(x + B, bas - B, A, B, 'blanc');
          f.cote(x, bas + 16, x + B, bas + 16, 'b', 22); f.cote(x + B, bas + 16, x + A + B, bas + 16, 'a', 22);
        }
        f.cote(x, 34, x + A, 34, 'a', -12); f.cote(x - 16, y, x - 16, bas, 'a', -9); f.cote(x + A + B + 16, bas - B, x + A + B + 16, bas, 'b', 9);
        return;
      }
      const u = 105, C = 230, D = 90, v = y + C;
      f.surface([[u, y], [u + C - D, y], [u + C - D, y + D], [u + C, y + D], [u + C, v], [u, v]], 'vert'); f.trait([u + C - D, y], [u + C, y], true); f.trait([u + C, y], [u + C, y + D], true);
      f.cote(u - 16, y, u - 16, v, 'a', -9); f.cote(u, v + 14, u + C, v + 14, 'a', 21); f.cote(u + C - D, 36, u + C, 36, 'b', -12); f.cote(u + C + 16, y, u + C + 16, y + D, 'b', 9);
      if (q.dessin === 'trapezes') { f.trait([u, v], [u + C - D, y + D]); f.cote(u, 36, u + C - D, 36, 'a−b', -12); }
    },
    // Feuille de dessin : surface(points, genre), trait, cote (double flèche et longueur), nom, texte.
    feuille: function (zone, l, h, titre) {
      const svg = MEP.svg('svg', { viewBox: '0 0 ' + l + ' ' + h, role: 'img', 'aria-label': titre }, zone), motif = 'hachures3N2';
      const defs = MEP.svg('defs', {}, svg), p = MEP.svg('pattern', { id: motif, width: 10, height: 10, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
      MEP.svg('rect', { width: 10, height: 10, style: 'fill:#d3edd9' }, p); MEP.svg('path', { d: 'M0 0V10', style: 'stroke:#4b9a62;stroke-width:2.4' }, p);
      const f = {
        svg: svg,
        surface: function (pts, genre) { MEP.svg('path', { d: 'M' + pts.map(function (t) { return t.join(' '); }).join('L') + 'Z', style: 'stroke:#1c2733;stroke-width:2.5;stroke-linejoin:round;fill:' + ({ vert: 'url(#' + motif + ')', blanc: '#fff', gris: '#eef1f4', aucun: 'none' }[genre || 'aucun']) }, svg); },
        rectangle: function (x, y, a, b, genre) { f.surface([[x, y], [x + a, y], [x + a, y + b], [x, y + b]], genre); },
        trait: function (a, b, tirets) { MEP.svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], style: 'stroke:#1c2733;stroke-width:2' + (tirets ? ';stroke-dasharray:7 5' : '') }, svg); },
        texte: function (x, y, t, o) { svg.append(MEP.formuleSvg(t, Object.assign({ x: x, y: y, taille: 21, ancre: 'milieu', gras: true }, o || {}))); },
        mot: function (x, y, t) { MEP.svg('text', { x: x, y: y, 'text-anchor': 'middle', style: 'font-size:18px;fill:#1c2733;stroke:#fff;stroke-width:5px;paint-order:stroke' }, svg, t); },
        nom: function (x, y, t) { MEP.lettre(x, y, t, svg); },
        angle: function (x, y, u, v) { MEP.svg('path', { d: 'M' + (x + 13 * u) + ' ' + y + 'v' + 13 * v + 'h' + -13 * u, style: 'fill:none;stroke:#1c2733;stroke-width:1.8' }, svg); },
        // Cote horizontale (y1 = y2) ou verticale ; e : écart du texte, du côté voulu.
        cote: function (x1, y1, x2, y2, t, e) {
          const st = 'fill:none;stroke:#0b4f9e;stroke-width:1.8', v = x1 === x2, n = v ? 'M' + (x1 - 4) + ' ' + (y1 + 8) + 'L' + x1 + ' ' + (y1 + 1) + 'l4 7M' + (x1 - 4) + ' ' + (y2 - 8) + 'L' + x1 + ' ' + (y2 - 1) + 'l4 -7' : 'M' + (x1 + 8) + ' ' + (y1 - 4) + 'L' + (x1 + 1) + ' ' + y1 + 'l7 4M' + (x2 - 8) + ' ' + (y1 - 4) + 'L' + (x2 - 1) + ' ' + y1 + 'l-7 4';
          MEP.svg('path', { d: 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + n, style: st }, svg);
          f.texte((x1 + x2) / 2 + (v ? e : 0), (y1 + y2) / 2 + 7 + (v ? 0 : e), t, { couleur: '#0b4f9e', ancre: v ? (e < 0 ? 'fin' : 'debut') : 'milieu' });
        }
      };
      return f;
    },
    commun: ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie']
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
