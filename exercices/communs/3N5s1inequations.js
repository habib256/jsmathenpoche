/*
 * 3N5s1inequations.js — inégalités et inéquations (3N5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// q : { bas: [bloc, …], champs: [champ, …], corr: [bloc, …], lettres, avec, sans, variantes: [{ champ: valeur }] autres réponses justes, textes: { code: message }, essais }
//   ou, pour un choix unique : { bas, choix: [[clé, 'texte avec $formule$'] ou [clé, { axe: intervalle, o }], …], bon, colonnes, diag: { clé: code }, corr }
// Bloc : 'texte avec $formule$ et {champ}' ; { l: [lignes de MEP.lignesFormules] } ; { pas: relation } résolution détaillée ; { axe: intervalle, o: options }.
// Champ : { n, g, v, e: étiquette, f: code d'une valeur fausse, max, centimes: true si 1,10 est accepté pour 1,1 } ; genres g : n nombre ; q fraction ou décimal, v: [num, den] ; e expression réduite ; c choix, o: [[clé, texte], …]
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOINS = '−';
  const REMARQUES = {
    vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !',
    calculer: 'Effectue le calcul : un seul nombre est attendu dans la case !', nul: 'Tu ne peux pas diviser par 0 !', non_simplifie: 'Simplifie ta fraction !', entier: 'Ta réponse peut s’écrire sous la forme d’un nombre entier !',
    denominateur: 'Modifie ta fraction afin d’obtenir un dénominateur positif !', moins_un: 'Simplifie ta fraction par −1 !'
  };
  const MESSAGES = {
    faux: 'Faux !', sens: 'Faux ! Regarde bien le sens de l’inégalité !', membres: 'Faux ! Il faut faire la même opération sur les deux membres !', isoler: 'Faux ! Avec ce nombre, l’inconnue n’est pas isolée !', signe: 'Attention aux signes !',
    large: 'Faux ! Distingue bien « strictement » et « ou égal » !', crochets: 'Faux ! Regarde bien le sens du crochet !', cote: 'Faux ! Ce n’est pas la bonne partie de l’axe !', non_reduite: 'Réduis ton expression !', non_developpee: 'Écris ton expression sans parenthèses !',
    arrondi: 'Ce nombre n’a pas d’écriture décimale exacte : donne-le sous forme de fraction !'
  };
  const entier = function (n) { return String(n).replace('-', MOINS); };

  const I = MEP.inequations3N5 = {
    /* ---------- Écriture ---------- */
    contraire: function (s) { return { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[s]; },
    famille: function (s) { return s === '<' || s === '>' ? ['<', '>'] : ['≤', '≥']; },
    jusqua: function (f, bon) { let t; do t = f(); while (!bon(t)); return t; },
    lettre: function (alea) { return alea.un(['x', 'y', 'z']); },
    n: function (v) { return typeof v === 'number' ? entier(v) : v; },
    d: function (n, rang) { return (n < 0 ? MOINS : '') + MEP.saisi(MEP.decimal(Math.abs(n), rang)); }, // I.d(-125, 2) : −1,25
    machine: function (v) { return I.n(v).replace(MOINS, '-').replace(',', '.'); },
    par: function (v) { v = I.n(v); return v[0] === MOINS ? '(' + v + ')' : v; },
    plus: function (v) { v = I.n(v); return v[0] === MOINS ? v : '+' + v; },
    oppose: function (v) { v = I.n(v); return v === '0' ? v : v[0] === MOINS ? v.slice(1) : MOINS + v; },
    mono: function (c, x) { c = I.n(c); return !x ? c : c === '1' ? x : c === MOINS + '1' ? MOINS + x : c + x; },
    // [[3, 'x'], ['−1,5', '']] -> 3x−1,5 ; les termes nuls ne s'écrivent pas
    l: function (termes) { return termes.filter(function (t) { return I.n(t[0]) !== '0'; }).reduce(function (e, t) { const m = I.mono(t[0], t[1]); return e + (e && m[0] !== MOINS ? '+' : '') + m; }, '') || '0'; },
    pgcd: function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const r = a % b; a = b; b = r; } return a; },
    ecrit: function (a, b, fraction) { // entier, décimal ou fraction simplifiée
      if (b < 0) { a = -a; b = -b; }
      const g = I.pgcd(a, b); a /= g; b /= g;
      if (b === 1) return entier(a);
      const k = [10, 100, 1000, 10000].map(function (p, i) { return p % b === 0 ? i + 1 : 0; }).filter(Boolean)[0];
      return fraction || !k ? entier(a) + '/' + b : I.d(a * (Math.pow(10, k) / b), k);
    },
    // Intervalle des nombres x tels que x signe a : ']-∞;-3.5['
    intervalle: function (s, a) { a = I.machine(a); return s === '<' ? ']-∞;' + a + '[' : s === '≤' ? ']-∞;' + a + ']' : s === '>' ? ']' + a + ';+∞[' : '[' + a + ';+∞['; },
    phrase: function (s, a) { return { '<': 'strictement inférieurs à ', '>': 'strictement supérieurs à ', '≤': 'inférieurs ou égaux à ', '≥': 'supérieurs ou égaux à ' }[s] + '$' + I.n(a) + '$'; },
    SIGNES: ['<', '>', '≤', '≥'],
    champSigne: function (nom, bon, famille, etiquette) { return { n: nom, g: 'c', v: bon, o: famille.map(function (s) { return [s, s]; }), e: etiquette || 'Signe', f: 'sens' }; },

    /* ---------- Vérification ---------- */
    remarques: function (codes, textes) { return ['vide'].concat(codes || []).reduce(function (o, c) { o[c] = REMARQUES[c]; return o; }, {}); },
    messages: function (codes) { return codes.reduce(function (o, c) { o[c] = function (q) { return q.textes && q.textes[c] || MESSAGES[c]; }; return o; }, {}); },
    nombre: function (v, attendu) { // juste ecriture zeros calculer faux
      if (MEP.lireFormule(v).code) return 'ecriture';
      if (!/^\(?−?[\d\s]+(,\d+)?\)?$/.test(v)) return /^[−\d]/.test(v) && /\d$/.test(v) && !/[a-z]/.test(v) && !/,,|,\d*,/.test(v) ? 'calculer' : 'ecriture';
      const r = MEP.comparerReels(v.replace(/^\((.*)\)$/, '$1'), attendu, { forme: 'simplifiee' });
      return /^(juste|zeros|ecriture)$/.test(r) ? r : 'faux';
    },
    fraction: function (v, a, b) {
      const t = v.replace(/^\((−?\d+)\)\//, '$1/').replace(/\/\((\d+)\)$/, '/$1');
      if (/,/.test(t) && /\//.test(t)) return 'ecriture';
      const c = MEP.lireFormule(t).code ? 'ecriture' : MEP.comparerFractions(t, MEP.quotient(b < 0 ? -a : a, Math.abs(b)));
      if (c === 'denominateur_nul') return 'nul';
      if (c === 'vide' || c === 'incomplet') return 'ecriture';
      if (!/^(faux|inverse|signe)$/.test(c)) return c;
      return /,/.test(t) && /\//.test(I.ecrit(a, b)) ? 'arrondi' : c === 'signe' ? 'signe' : 'faux';
    },
    juger1: function (c, t, attendu) {
      if (c.g === 'c') return t === attendu ? 'juste' : c.f || 'faux';
      if (c.g === 'q') { const k = I.fraction(t, attendu[0], attendu[1]); return k === 'faux' ? c.f || k : k; }
      if (c.g === 'n') { const k = I.nombre(c.centimes && /,\d0$/.test(t) ? t.slice(0, -1) : t, I.n(attendu)); return k === 'faux' ? c.f || k : k; }
      const k = MEP.comparerExpressions(t, attendu, { forme: 'reduite' }).code;
      return k === 'faux' || k === 'lettres' ? c.f || 'faux' : /^(parenthese|signes|vide)$/.test(k) ? 'ecriture' : k;
    },
    juger: function (q, r) {
      if (q.choix) return { code: !r ? 'vide' : r === q.bon ? 'juste' : q.diag && q.diag[r] || 'faux', fautes: [] };
      const lire = function (c) { return (r[c.n] || '').trim(); }, pleins = q.champs.filter(lire);
      if (pleins.length < q.champs.length) return { code: pleins.length ? 'incomplet' : 'vide', fautes: [] };
      const essais = [{}].concat(q.variantes || []).map(function (variante) {
        const lus = q.champs.map(function (c) { return { code: I.juger1(c, lire(c), c.n in variante ? variante[c.n] : c.v), nom: c.n }; }).filter(function (d) { return d.code !== 'juste'; });
        if (q.egaux && lus.some(function (d) { return d.code === 'membres'; }) && I.nombre(lire({ n: q.egaux[0] }), '0') !== 'ecriture' && I.memes(lire({ n: q.egaux[0] }), lire({ n: q.egaux[1] }))) return lus.filter(function (d) { return d.code !== 'membres'; });
        return lus;
      }).sort(function (a, b) { return a.length - b.length; });
      const lus = essais[0], gratuit = lus.filter(function (d) { return d.code in REMARQUES; })[0];
      if (!lus.length) return { code: 'juste', fautes: [] };
      return { code: (gratuit || lus[0]).code, fautes: lus.map(function (d) { return d.nom; }) };
    },
    memes: function (a, b) { const p = MEP.lireNombre(a).valeur, s = MEP.lireNombre(b).valeur; return !!p && !!s && p.egale(s); },
    verifier: function (q, r) { return I.juger(q, r).code; },
    fautes: function (q, r) { return I.juger(q, r).fautes; },
    ecrire: function (c, v) { return c.g === 'q' ? I.ecrit(v[0], v[1]) : I.n(v); },
    solution: function (q) { return q.choix ? q.bon : q.champs.reduce(function (o, c) { o[c.n] = I.ecrire(c, c.v); return o; }, {}); },
    autresJustes: function (q) {
      if (q.choix) return [];
      const s = I.solution(q);
      const l = (q.variantes || []).map(function (v) { const o = Object.assign({}, s); q.champs.forEach(function (c) { if (c.n in v) o[c.n] = I.ecrire(c, v[c.n]); }); return o; });
      if (q.egaux) l.push(Object.assign({}, s, { [q.egaux[0]]: '87', [q.egaux[1]]: '87' }));
      return l.concat(q.justes || []);
    },
    exemples: function (q) {
      if (q.choix) return q.choix.filter(function (c) { return c[0] !== q.bon; }).map(function (c) { return [c[0], q.diag && q.diag[c[0]] || 'faux']; });
      const s = I.solution(q), l = [], avec = function (n, v) { const o = Object.assign({}, s); o[n] = v; return o; };
      q.champs.forEach(function (c) {
        const f = c.f || 'faux', essai = function (v, code) { l.push([avec(c.n, v), code]); };
        if (q.champs.length > 1) essai('', 'incomplet');
        if (c.g === 'c') { c.o.forEach(function (o) { if (o[0] !== c.v) essai(o[0], f); }); return; }
        essai('137', f); essai(s[c.n] + MOINS, 'ecriture');
        if (c.g === 'n') { essai('0' + s[c.n].replace(MOINS, ''), 'zeros'); if ((q.sans || []).indexOf(MOINS) < 0) essai('7−2', 'calculer'); }
        if (c.g === 'e') essai(c.v + '+1−1', 'non_reduite');
        if (c.g === 'q') {
          const e = I.ecrit(c.v[0], c.v[1], true), t = e.split('/');
          if (t[1]) { essai(I.n(2 * Number(t[0].replace(MOINS, '-'))) + '/' + 2 * t[1], 'non_simplifie'); if (/\//.test(s[c.n])) essai('0,37', 'arrondi'); }
        }
      });
      return l.concat(q.essais || []);
    },

    /* ---------- Écran ---------- */
    texte: function (t, champ) {
      return t.split('$').reduce(function (l, m, i) {
        if (i % 2) return l.concat(m.length < 40 ? MEP.html('span', { style: 'white-space:nowrap' }, MEP.formule(m, champ)) : MEP.formule(m, champ));
        return l.concat(m.split(/(\{\w+\})/).filter(Boolean).map(function (u) { const n = /^\{(\w+)\}$/.exec(u); return n ? champ(n[1]) : MEP.typographie(u); }));
      }, []);
    },
    bloc: function (b, champ) {
      if (typeof b === 'string') return MEP.html('p', {}, I.texte(b, champ));
      if (b.l) return MEP.lignesFormules(b.l, champ);
      if (b.pas) return MEP.expliquerPas(b.pas);
      if ('axe' in b) return MEP.html('div', { style: 'max-width:420px;margin:6px auto' }, MEP.axe(b.axe, b.o));
      return b;
    },
    consigne: function (q, champ) { return q.bas.map(function (b) { return I.bloc(b, champ); }); },
    explication: function (q) { return q.corr.map(function (b) { return I.bloc(b); }); },
    saisie: function (q) {
      if (q.choix) return { type: 'choix', colonnes: q.colonnes || 1, choix: q.choix.map(function (c) { return [c[0], typeof c[1] === 'string' ? MEP.html('span', {}, I.texte(c[1])) : MEP.axe(c[1].axe, c[1].o)]; }) };
      const champs = {}, lettres = q.lettres || [];
      q.champs.forEach(function (c) { champs[c.n] = c.g === 'c' ? { choix: c.o, boutons: true, etiquette: c.e } : { max: c.max || 8, etiquette: c.e }; });
      if (q.champs.every(function (c) { return c.g === 'c'; })) return { type: 'champs', champs: champs };
      return { type: 'expressions', lettres: lettres, avec: q.avec || [','], sans: ['²', '×', '(', ')'].concat(lettres.length ? [] : ['+'], q.sans || []), champs: champs };
    },
    aide: function (zone, l) { l.forEach(function (b) { zone.append(I.bloc(b)); }); }, // mêmes blocs que la consigne
    MODULES: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    FONCTIONS: ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'],

    /* ---------- Tester une valeur (3N5s1ex1 et 3N5s2ex1) ---------- */
    // Types 1 à 3 : tirage libre ; 4 à 6 : les deux membres sont égaux. 1, 4 : ax+b s c ; 2, 5 : c s ax+b ; 3, 6 : ax+b s cx+d.
    typesTest: function (alea) {
      const p = alea.parmi(2, [4, 5, 6]), a = p[0], b = p[1];
      return { types: alea.melange([1, 2, 3]).concat(alea.melange([a, b, a % 3 + 1, (a + 1) % 3 + 1, b % 3 + 1, (b + 1) % 3 + 1, alea.entier(1, 3)])), large: alea.entier(0, 1) };
    },
    tirerTest: function (numero, alea, serie) {
      const type = serie.types[numero - 1], petit = numero <= 4, k = type % 3, egal = type > 3;
      const u = petit ? 1 : 10, e = function (min, max) { return alea.signe() * alea.entier(min, max); };
      // Tout est compté en dixièmes ; les produits, en centièmes.
      const t = I.jusqua(function () {
        const g = function () { return petit ? 10 * e(2, 17) : e(4, 70); };
        const v = { a: g(), b: g(), c: g(), d: g(), x: petit ? 10 * e(1, k === 0 ? 12 : 9) : e(10, 40) };
        if (egal && k === 0) { v.a = petit ? e(2, 17) : e(4, 70); v.b = petit ? e(2, 17) : e(4, 70); v.c = petit ? e(2, 17) : e(4, 70); v.x = petit ? e(1, 13) : e(10, 40); }
        else if (egal && alea.entier(0, 1)) { v.a = 10 * e(2, 7); v.b = petit ? 10 * e(3, 14) : e(4, 70); v.x = petit ? 10 * e(1, 13) : e(10, 40); }
        else if (egal) { v.a = petit ? 10 * e(1, 13) : e(10, 40); v.b = petit ? 10 * e(3, 14) : e(4, 70); v.x = 10 * e(2, 7); }
        v.gauche = v.a * v.x + 10 * v.b;                       // en centièmes
        v.droite = k ? 10 * v.c : v.c * v.x + 10 * v.d;
        if (egal) { v.droite = v.gauche; v.fin = k ? v.gauche : v.gauche - v.c * v.x; } else v.fin = 10 * (k ? v.c : v.d);
        return v;
      }, function (v) {
        return Math.abs(v.a) !== 10 && (k || Math.abs(v.c) !== 10 && v.a !== v.c) && Math.abs(10 * v.b - v.fin) >= 50 && (k || v.fin !== 0) && (egal || Math.abs(v.gauche - v.droite) >= 10);
      });
      let s = alea.un(I.SIGNES);
      if (egal) s = alea.un((serie.types.slice(0, numero).filter(function (y) { return y > 3; }).length + serie.large) % 2 ? ['≤', '≥'] : ['<', '>']);
      const x = I.lettre(alea), un = function (n) { return I.d(n, 1); }, cent = function (n) { return I.d(n, 2); };
      const calcul = function (a, b) { return I.n(a) + '×' + I.par(un(t.x)) + I.plus(b); };
      const g = { e: I.l([[un(t.a), x], [un(t.b), '']]), v: cent(t.gauche), c: calcul(un(t.a), un(t.b)) }, d = k ? { e: cent(t.fin), v: cent(t.fin) } : { e: I.l([[un(t.c), x], [cent(t.fin), '']]), v: cent(t.droite), c: calcul(un(t.c), cent(t.fin)) };
      const m = k === 2 ? [d, g] : [g, d], ecart = k === 2 ? t.droite - t.gauche : t.gauche - t.droite;
      const vrai = s === '<' ? ecart < 0 : s === '>' ? ecart > 0 : s === '≤' ? ecart <= 0 : ecart >= 0;
      return { x: x, val: un(t.x), relation: m[0].e + ' ' + s + ' ' + m[1].e, vrai: vrai, bon: vrai ? 'oui' : 'non', choix: [['oui', 'OUI'], ['non', 'NON']], colonnes: 2, u: u,
        calculs: m.filter(function (z) { return z.c; }).map(function (z) { return z.c + ' = ' + z.v; }), fin: m[0].v + ' ' + s + ' ' + m[1].v, egal: ecart === 0, large: s === '≤' || s === '≥' };
    },
    corrTest: function (q, conclusion) {
      return ['On remplace $' + q.x + '$ par $' + q.val + '$ :', { l: q.calculs.map(function (c) { return [null, c]; }) },
        (q.vrai ? '$' + q.fin + '$ est vrai' : '$' + q.fin + '$ est faux') + (q.egal ? q.large ? ', car les deux nombres sont égaux et le signe veut dire « ou égal »' : ', car un nombre n’est pas strictement inférieur ou supérieur à lui-même' : '') + ' : ' + conclusion];
    }
  };
  // Complète un exercice avec les fonctions communes qu'il n'a pas écrites.
  I.finir = function (exo) {
    I.FONCTIONS.forEach(function (nom) { if (!exo[nom]) exo[nom] = function () { return I[nom].apply(exo, arguments); }; });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = I;
})(typeof window !== 'undefined' ? window : global);
