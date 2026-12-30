/*
 * 3N4s1systemes.js — équations à deux inconnues et systèmes (3N4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// q : { lettres, bas: [bloc, …], champs: [champ, …], corr: [bloc, …], textes: { code: message }, avec, sans, couple: [x, y], justes, essais }
//   ou, pour un choix unique : { bas, choix: [[clé, écriture ou système], …], bon, diag: { clé: code }, colonnes, corr }
// Bloc : 'texte avec $formule$ et {champ}' ; { s: [équation, équation] } accolade ; { l: [lignes de MEP.lignesFormules] } ; { e: [équations, options] } résolution détaillée.
// Champ : { n, g, v, e: étiquette, f: code d'une valeur fausse, p: [[code, valeur], …] pièges, max } ; genres g :
//   n  nombre        e  expression développée et réduite        c  choix : o: [[clé, texte], …]
//   q  fraction ou décimal : v: [numérateur, dénominateur]      p  deux cases, n: [num, den], v: [a, b] ; simple: true exige la fraction simplifiée
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOINS = '−';
  const REMARQUES = {
    vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Écriture incorrecte !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes se suivent !',
    zeros: 'Supprime les zéros inutiles !', calculer: 'Effectue le calcul : un seul nombre est attendu dans la case !', nul: 'Tu ne peux pas diviser par 0 !', entier: 'Ta réponse peut s’écrire sous la forme d’un nombre entier !',
    non_simplifie: 'Simplifie ta fraction !', moins_un: 'Simplifie ta fraction par −1 !', denominateur: 'Modifie ta fraction afin d’obtenir un dénominateur positif !', reduire: 'Tu dois réduire l’expression !', place: 'Le point A n’est pas bien placé !'
  };
  const MESSAGES = {
    faux: 'Faux !', inverse: 'Tu as échangé les deux nombres !', une_fausse: 'Un seul des deux nombres est juste !', signe: 'Attention aux signes !', non_reduite: 'Réduis ton expression !', non_developpee: 'Écris ton expression sans parenthèses !',
    arrondi: 'Ce nombre n’a pas d’écriture décimale exacte : donne-le sous forme de fraction !', gauche: 'Le membre de gauche est faux !', droite: 'Le membre de droite est faux !', non_multiplie: 'Il faut aussi multiplier le membre de droite !',
    valeur: 'Cette valeur est fausse !', recopie: 'Recopie dans le couple la valeur que tu as trouvée !'
  };
  const entier = function (n) { return String(n).replace('-', MOINS); };
  const oppose = function (t) { return t[0] === MOINS ? t.slice(1) : MOINS + t; };

  const S = MEP.systemes3N4 = {
    /* ---------- Tirage et écriture ---------- */
    jusqua: function (f, bon) { let t; do t = f(); while (!bon(t)); return t; },
    pgcd: function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const r = a % b; a = b; b = r; } return a; },
    ppcm: function (a, b) { return a / S.pgcd(a, b) * b; },
    lettres: function (alea) { return alea.un([['a', 'b'], ['x', 'y']]); },
    voisines: function (alea) { const s = alea.un(['ab', 'bc', 'cd', 'fg', 'gh', 'jk', 'mn', 'pq', 'qr', 'rs', 'st', 'tu', 'uv', 'vw', 'wx', 'xy', 'yz']); return s.split(''); }, // ni e, i, l, o : trop faciles à confondre
    n: function (v) { return typeof v === 'number' ? entier(v) : v; },
    d: function (n, rang) { return (n < 0 ? MOINS : '') + MEP.saisi(MEP.decimal(Math.abs(n), rang)); }, // S.d(-125, 2) : −1,25
    euros: function (centimes) { return centimes % 100 ? MEP.decimal(centimes, 2).texte(2) + ' €' : centimes / 100 + ' €'; },
    par: function (v) { v = S.n(v); return v[0] === MOINS ? '(' + v + ')' : v; },
    oppose: oppose,
    mono: function (c, x) { c = S.n(c); return !x ? c : c === '1' ? x : c === MOINS + '1' ? MOINS + x : c + x; },
    // [[3, 'x'], ['−1,5', 'y']] -> 3x−1,5y ; les termes nuls ne s'écrivent pas
    l: function (termes) { return termes.filter(function (t) { return S.n(t[0]) !== '0'; }).reduce(function (e, t) { const m = S.mono(t[0], t[1]); return e + (e && m[0] !== MOINS ? '+' : '') + m; }, '') || '0'; },
    eq: function (a, x, b, y, c) { return S.l([[a, x], [b, y]]) + ' = ' + S.n(c); },
    // a/b : entier, décimal ou fraction simplifiée ; fraction: true ne donne jamais le décimal
    ecrit: function (a, b, fraction) {
      if (b < 0) { a = -a; b = -b; }
      const g = S.pgcd(a, b); a /= g; b /= g;
      if (b === 1) return entier(a);
      const k = [10, 100, 1000, 10000].map(function (p, i) { return p % b === 0 ? i + 1 : 0; }).filter(Boolean)[0];
      return fraction || !k ? entier(a) + '/' + b : S.d(a * (Math.pow(10, k) / b), k);
    },

    /* ---------- Questions fréquentes ---------- */
    champsCouple: function (x, y, vx, vy, noms) {
      const N = noms || ['x', 'y'];
      return [{ n: N[0], g: 'n', v: S.n(vx), e: 'Valeur de ' + x, f: 'faux', max: 6 }, { n: N[1], g: 'n', v: S.n(vy), e: 'Valeur de ' + y, f: 'faux', max: 6 }];
    },
    questionSysteme: function (x, y, vx, vy, equations, options) {
      return { lettres: [x, y], nombres: true, bas: ['On cherche le couple de nombres $(' + x + ' ; ' + y + ')$ solution de ce système :', { s: equations }, 'La solution du système est le couple ( {x} ; {y} ).'],
        champs: S.champsCouple(x, y, vx, vy), couple: ['x', 'y'], corr: [{ e: [equations, options || {}] }] };
    },
    // Coefficients d'un système à résoudre par combinaison : aucun n'est multiple de celui de la même inconnue y.
    bonsCoefficients: function (t) {
      const d = t.a2 * t.b1 - t.a1 * t.b2;
      return t.a1 !== t.b1 && t.a2 !== t.b2 && t.a1 !== t.b2 && t.a2 !== t.b1 && t.a1 !== t.a2 && t.b1 % t.b2 !== 0 && t.b2 % t.b1 !== 0 && Math.abs(d) > 1 && t.x !== t.y && t.a1 * t.x + t.b1 * t.y !== t.a2 * t.x + t.b2 * t.y;
    },
    quatre: function (alea, min, max, prix) { // prix() -> { x, y }
      return S.jusqua(function () { const e = function () { return alea.entier(min, max); }; return Object.assign({ a1: e(), b1: e(), a2: e(), b2: e() }, prix()); }, S.bonsCoefficients);
    },
    // Achats de la 3e série : [pluriel, pluriel, prix du premier, prix du second].
    achats: {
      croissants: ['croissants', 'chocolatines', 'prix d’un croissant', 'prix d’une chocolatine'],
      pommes: ['kg de pommes', 'kg de poires', 'prix d’un kilogramme de pommes', 'prix d’un kilogramme de poires'],
      cahiers: ['cahiers', 'paquets de feuilles', 'prix d’un cahier', 'prix d’un paquet de feuilles'],
      feutres: ['feutres', 'stylos', 'prix d’un feutre', 'prix d’un stylo'],
      roses: ['roses', 'iris', 'prix d’une rose', 'prix d’un iris'],
      cd: ['CD', 'livres', 'prix d’un CD', 'prix d’un livre', 'un jeu de cartes'],
      gaufres: ['gaufres', 'chocolats', 'prix d’une gaufre', 'prix d’un chocolat', 'une tarte'],
      maillots: ['maillots', 'pantalons', 'prix d’un maillot', 'prix d’un pantalon', 'une casquette']
    },
    // Système dont les inconnues et les seconds membres sont en centièmes : textes exacts des équations et des valeurs.
    centimes: function (t, x, y) {
      const c1 = t.a1 * t.x + t.b1 * t.y, c2 = t.a2 * t.x + t.b2 * t.y;
      return { x: S.d(t.x, 2), y: S.d(t.y, 2), c1: S.d(c1, 2), c2: S.d(c2, 2), p1: S.euros(c1), p2: S.euros(c2), equations: [S.eq(t.a1, x, t.b1, y, S.d(c1, 2)), S.eq(t.a2, x, t.b2, y, S.d(c2, 2))] };
    },
    // Système à résoudre par substitution : y seul dans la première équation (2e série, exercices 4 à 6).
    substitution: function (alea, positif) {
      return S.jusqua(function () {
        const s = positif ? -1 : alea.signe(), a1 = s * alea.entier(2, 6), x = positif ? alea.entier(1, 6) : -s * alea.entier(1, 6), y = positif ? alea.entier(1, 6) : 1 + alea.signe() * alea.entier(0, 5), b2 = alea.entier(2, 4);
        const c1 = a1 * x + y;
        return { a1: a1, b1: 1, c1: c1, a2: (a1 + 1) * b2, b2: b2, c2: (c1 + x) * b2, x: x, y: y };
      }, function (t) { return t.c1 !== 0 && t.c2 !== 0; });
    },
    // Système à résoudre par combinaison, solutions de signes contraires.
    combinaison: function (alea) {
      return S.jusqua(function () {
        const x = alea.entier(-6, 6), y = alea.entier(-5, 5), a1 = alea.entier(2, 6), b1 = alea.entier(2, 5), k = alea.entier(1, 3), c1 = a1 * x + b1 * y;
        return { x: x, y: y, a1: a1, b1: b1, c1: c1, a2: a1 + k, b2: b1 - k, c2: c1 + k * x - k * y };
      }, function (t) { return Math.abs(t.b2) > 1 && t.x * t.y < 0 && t.a1 !== t.b2 && t.a1 !== t.b1 && t.a2 !== t.b2 && t.a2 !== t.b1 && t.c1 && t.c2 && t.b1 % t.b2 !== 0 && t.b2 % t.b1 !== 0; });
    },
    equations: function (t, x, y) { return [S.eq(t.a1, x, t.b1, y, t.c1), S.eq(t.a2, x, t.b2, y, t.c2)]; },

    /* ---------- Vérification ---------- */
    remarques: function (codes) { return ['vide', 'ecriture'].concat(codes || []).reduce(function (o, c) { o[c] = REMARQUES[c]; return o; }, {}); },
    messages: function (codes) { return codes.reduce(function (o, c) { o[c] = function (q) { return q.textes && q.textes[c] || MESSAGES[c]; }; return o; }, {}); },
    noms: function (c) { return [].concat(c.n); },
    nombre: function (v, attendu) { // un nombre seul : juste ecriture zeros calculer faux
      const c = MEP.lireFormule(v).code;
      if (c) return 'ecriture';
      if (!/^\(?−?[\d\s]+(,\d+)?\)?$/.test(v)) return /^[−\d]/.test(v) && /\d$/.test(v) && !/[a-z]/.test(v) && !/,,|,\d*,/.test(v) ? 'calculer' : 'ecriture';
      const r = MEP.comparerReels(v.replace(/^\((.*)\)$/, '$1'), attendu, { forme: 'simplifiee' });
      return /^(juste|zeros|ecriture)$/.test(r) ? r : 'faux';
    },
    egales: function (a, b) { const p = MEP.polynome(a); return !!p && p.egale(b); },
    fraction: function (v, a, b) {
      const t = v.replace(/^\((−?\d+)\)\//, '$1/').replace(/\/\((\d+)\)$/, '/$1');
      if (/,/.test(t) && /\//.test(t)) return 'ecriture';
      const c = MEP.lireFormule(t).code ? 'ecriture' : MEP.comparerFractions(t, MEP.quotient(b < 0 ? -a : a, Math.abs(b)));
      if (c === 'denominateur_nul') return 'nul';
      if (c === 'vide' || c === 'incomplet') return 'ecriture';
      if (!/^(faux|inverse|signe)$/.test(c)) return c;
      return /,/.test(t) && /\//.test(S.ecrit(a, b)) ? 'arrondi' : c === 'signe' ? 'signe' : 'faux';
    },
    juger1: function (q, c, r) {
      const v = S.noms(c).map(function (n) { return r[n].trim(); });
      if (c.g === 'c') return v[0] === c.v ? 'juste' : c.f;
      if (c.g === 'q') { const k = S.fraction(v[0], c.v[0], c.v[1]); return k === 'faux' ? c.f : k; }
      if (c.g === 'p') {
        const k = v.map(function (t) { return S.nombre(t, '0'); }).map(function (t) { return t === 'juste' || t === 'faux' ? '' : t; }).filter(Boolean)[0];
        if (k) return k;
        if (S.egales(v[1], '0')) return 'nul';
        if (!S.egales('(' + v[0] + ')×' + S.par(c.v[1]), S.par(c.v[0]) + '×(' + v[1] + ')')) return c.f;
        if (!c.simple) return 'juste';
        if (/,/.test(v.join(''))) return 'ecriture';
        const e = v.map(function (t) { return Number(t.replace(/[()\s]/g, '').replace(MOINS, '-')); });
        return S.pgcd(e[0], e[1]) !== 1 ? 'non_simplifie' : e[1] < 0 ? 'denominateur' : 'juste';
      }
      const piege = (c.p || []).filter(function (p) { return !S.egales(p[1], c.v) && !MEP.lireFormule(v[0]).code && S.egales(v[0], p[1]); })[0];
      if (c.g === 'n') { const k = S.nombre(v[0], c.v); return k === 'faux' ? piege ? piege[0] : c.f : k; }
      const k = MEP.comparerExpressions(v[0], c.v, { forme: 'reduite' }).code;
      return k === 'faux' || k === 'lettres' ? piege ? piege[0] : c.f : k === 'non_reduite' && q.reduireGratuit || k === 'non_developpee' && q.reduireGratuit ? 'reduire' : /^(parenthese|signes|vide)$/.test(k) ? 'ecriture' : k;
    },
    juger: function (q, r) {
      if (q.choix) return { code: !r ? 'vide' : r === q.bon ? 'juste' : q.diag && q.diag[r] || 'faux', fautes: [] };
      const tous = q.champs.reduce(function (l, c) { return l.concat(S.noms(c)); }, []), pleins = tous.filter(function (n) { return (r[n] || '').trim(); });
      if (pleins.length < tous.length) return { code: pleins.length ? 'incomplet' : 'vide', fautes: [] };
      const lus = q.champs.map(function (c) { return { code: S.juger1(q, c, r), noms: S.noms(c) }; }).filter(function (d) { return d.code !== 'juste'; });
      if (!lus.length) return { code: 'juste', fautes: [] };
      const gratuit = lus.filter(function (d) { return d.code in REMARQUES; })[0], fautes = lus.reduce(function (l, d) { return l.concat(d.noms); }, []);
      let code = (gratuit || lus[0]).code;
      if (!gratuit && q.couple) {
        const f = q.couple.filter(function (n) { return fautes.indexOf(n) >= 0; }), v = q.couple.map(function (n) { return q.champs.filter(function (c) { return c.n === n; })[0].v; });
        if (f.length === fautes.length) code = f.length === 2 ? S.egales(r[q.couple[0]], v[1]) && S.egales(r[q.couple[1]], v[0]) ? 'inverse' : 'faux' : q.champs.length > 2 ? 'faux' : 'une_fausse';
      }
      return { code: code, fautes: fautes };
    },
    verifier: function (q, r) { return S.juger(q, r).code; },
    fautes: function (q, r) { return S.juger(q, r).fautes; },
    solution: function (q) {
      if (q.choix) return q.bon;
      return q.champs.reduce(function (o, c) { S.noms(c).forEach(function (n, i) { o[n] = c.g === 'q' ? S.ecrit(c.v[0], c.v[1]) : c.g === 'p' ? S.n(c.v[i]) : c.v; }); return o; }, {});
    },
    renverser: function (e) { const t = e.match(/[+−]?[^+−]+/g); return t.reverse().map(function (m, i) { return i ? /^[+−]/.test(m) ? m : '+' + m : m.replace(/^\+/, ''); }).join(''); },
    autresJustes: function (q) {
      if (q.choix) return [];
      const s = S.solution(q), l = [];
      q.champs.forEach(function (c) {
        const o = {};
        if (c.g === 'e' && /.[+−]/.test(c.v)) o[c.n] = S.renverser(c.v);
        if (c.g === 'q' && /,/.test(s[c.n])) o[c.n] = S.ecrit(c.v[0], c.v[1], true);
        if (c.g === 'p' && !c.simple) { o[c.n[0]] = S.n(-c.v[0]); o[c.n[1]] = S.n(-c.v[1]); }
        if (Object.keys(o).length) l.push(Object.assign({}, s, o));
      });
      return l;
    },
    // Cas d'essai : une valeur fausse, une écriture incorrecte et les pièges de chaque champ.
    exemples: function (q) {
      if (q.choix) return q.choix.filter(function (c) { return c[0] !== q.bon; }).map(function (c) { return [c[0], q.diag && q.diag[c[0]] || 'faux']; });
      const s = S.solution(q), l = [], avec = function (n, v) { const o = Object.assign({}, s); o[n] = v; return o; };
      const attendu = function (r, code) { l.push([r, code]); };
      q.champs.forEach(function (c) {
        const n = S.noms(c)[0], dansCouple = q.couple && q.couple.indexOf(n) >= 0;
        if (q.champs.length > 1 || S.noms(c).length > 1) attendu(avec(n, ''), 'incomplet');
        if (c.g === 'c') { attendu(avec(n, c.o.filter(function (o) { return o[0] !== c.v; })[0][0]), c.f); return; }
        attendu(avec(n, '137'), dansCouple ? q.champs.length > 2 ? 'faux' : 'une_fausse' : c.f);
        attendu(avec(n, s[n] + MOINS), 'ecriture');
        if (c.g === 'n') { attendu(avec(n, '0' + s[n].replace(MOINS, '')), 'zeros'); attendu(avec(n, '7−2'), 'calculer'); }
        if (c.g === 'e') { attendu(avec(n, c.v + '+1−1'), q.reduireGratuit ? 'reduire' : 'non_reduite'); }
        if (c.g === 'p') { attendu(avec(c.n[1], '0'), 'nul'); if (c.simple) { const r = avec(c.n[0], S.n(3 * c.v[0])); r[c.n[1]] = S.n(3 * c.v[1]); attendu(r, 'non_simplifie'); } }
        if (c.g === 'q') {
          const e = S.ecrit(c.v[0], c.v[1], true), t = e.split('/');
          if (t[1]) { attendu(avec(n, S.n(2 * Number(t[0].replace(MOINS, '-'))) + '/' + 2 * t[1]), 'non_simplifie'); attendu(avec(n, S.oppose(e)), 'signe'); if (/\//.test(s[n])) attendu(avec(n, '0,37'), 'arrondi'); }
          else if (e !== '0') attendu(avec(n, S.n(2 * Number(e.replace(MOINS, '-'))) + '/2'), 'entier');
          attendu(avec(n, '3/0'), 'nul');
        }
        const vus = [c.v];
        (c.p || []).forEach(function (p) { if (!vus.some(function (x) { return S.egales(p[1], x); })) attendu(avec(n, p[1]), p[0]); vus.push(p[1]); });
      });
      if (q.couple && q.champs.length === 2) { const r = {}; r[q.couple[0]] = s[q.couple[1]]; r[q.couple[1]] = s[q.couple[0]]; if (!S.egales(s[q.couple[0]], s[q.couple[1]])) attendu(r, 'inverse'); }
      return l.concat(q.essais || []);
    },

    /* ---------- Écran ---------- */
    texte: function (t, champ) {
      return t.split('$').reduce(function (l, m, i) {
        if (i % 2) return l.concat(MEP.formule(m, champ));
        return l.concat(m.split(/(\{\w+\})/).filter(Boolean).map(function (u) { const n = /^\{(\w+)\}$/.exec(u); return n ? champ(n[1]) : u; }));
      }, []);
    },
    bloc: function (b, champ) {
      if (typeof b === 'string') return MEP.html('p', {}, S.texte(b, champ));
      if (b.s) return MEP.html('div', { 'class': 'eq-bloc' }, MEP.systeme(b.s, champ));
      if (b.l) return MEP.lignesFormules(b.l, champ);
      if (b.e) return MEP.expliquerSysteme(b.e[0], b.e[1]);
      return b;
    },
    consigne: function (q, champ) { return q.bas.map(function (b) { return S.bloc(b, champ); }); },
    explication: function (q) { return q.corr.map(function (b) { return S.bloc(b); }); },
    saisie: function (q) {
      if (q.choix) return { type: 'choix', colonnes: q.colonnes || 1, choix: q.choix.map(function (c) { return [c[0], Array.isArray(c[1]) ? MEP.systeme(c[1]) : /=/.test(c[1]) ? MEP.formule(c[1]) : c[1]]; }) };
      const champs = {}, lettres = q.nombres ? [] : q.lettres;
      q.champs.forEach(function (c) { S.noms(c).forEach(function (n, i) { champs[n] = c.g === 'c' ? { choix: c.o, boutons: true, etiquette: c.e } : { max: c.max || 8, etiquette: [].concat(c.e)[i] || c.e }; }); });
      return { type: 'expressions', lettres: lettres, avec: q.avec || [','], sans: ['²', '×', '(', ')'].concat(q.nombres ? '+' : []), champs: champs };
    },
    // Aide : mêmes blocs que la consigne.
    aide: function (zone, l) { l.forEach(function (b) { zone.append(S.bloc(b)); }); },
    // Fonctions communes à tous les exercices du chapitre : à appeler par leur nom.
    FONCTIONS: ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie']
  };

  if (typeof module !== 'undefined') module.exports = S;
})(typeof window !== 'undefined' ? window : global);
