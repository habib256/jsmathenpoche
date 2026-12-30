/*
 * 4N2s5calculs.js — inverses, divisions et calculs de fractions (4N2, séries 5 à 7)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « nombres-reels », « formules », « deroulement » et « exercices/communs/6N4fractions ».
// Une fraction est une paire [numérateur, dénominateur] d'entiers relatifs, dénominateur 1 pour un entier.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const CHIFFRES = '1234567890'.split('');

  const D = MEP.divisions4N2 = {
    CHIFFRES: CHIFFRES,
    p: function (contenu) { return h('p', {}, contenu); },
    bloc: function (texte, champ) { return h('p', {}, [MEP.formule(texte, champ)]); },
    pgcd: function (a, b) { return MEP.fractions.pgcd(Math.abs(a), Math.abs(b)); },
    n: function (x) { return (x < 0 ? '−' : '') + Math.abs(x); },
    par: function (x) { return x < 0 ? '(' + D.n(x) + ')' : String(x); },
    // Écriture en ligne : le signe reste au numérateur, ou au dénominateur s'il y est.
    fr: function (f) { return f[1] === 1 ? D.n(f[0]) : D.par(f[0]) + '/' + D.par(f[1]); },
    // Un facteur ou un diviseur : un entier négatif est entre parenthèses.
    facteur: function (f) { return f[1] === 1 ? D.par(f[0]) : D.fr(f); },
    reduire: function (f) { const g = D.pgcd(f[0], f[1]) * (f[1] < 0 ? -1 : 1); return [f[0] / g || 0, f[1] / g]; },
    // Signe devant la fraction : −3/5 ; entier sans barre.
    simple: function (f) { const r = D.reduire(f); return r[1] === 1 ? D.n(r[0]) : D.n(r[0]) + '/' + r[1]; },
    decimal: function (f) { return D.reduire(f)[1] === 1 ? null : MEP.fractionEnDecimal(D.simple(f)); },
    q: function (f) { return MEP.quotient(f[0], f[1]); },
    lettre: function (alea) { return alea.un('ABCDEFGHJKLMNPQRSTUVWXYZ'.split('')); },
    ensemble: function (texte) { return h('span', { style: 'white-space:nowrap' }, [MEP.formule(texte)]); },
    // Vrai si la clé n'est pas celle d'une des trois questions précédentes.
    nouveau: function (partie, cle) { return partie.precedentes.slice(-3).every(function (q) { return q.cle !== cle; }); },

    /* ---------- Un nombre de forme libre ---------- */

    FORMES: ['fraction', 'signe-fraction', 'decimal'],
    REMARQUES: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur: 'Correct ! Mais écris la fraction avec un dénominateur positif !' },
    MESSAGES: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', oppose: 'Attention ! Tu confonds inverse et opposé !', approche: 'Ce n’est qu’une valeur approchée : écris une fraction !', faux: 'Faux !' },
    // options : positif (dénominateur positif demandé), oppose (nombre [n, d] dont l'opposé est reconnu), entier (f/1 refusé)
    juger: function (r, f, options) {
      const o = options || {};
      if (!r) return 'vide';
      if (MEP.incomplet(r)) return 'incomplet';
      const lu = MEP.lireFraction(r);
      if (lu.code) return lu.code;
      if (lu.valeur.egale(D.q(f))) return o.positif && lu.den.signe() < 0 ? 'denominateur' : lu.barre && o.entier && D.reduire(f)[1] === 1 ? 'non_simplifie' : 'juste';
      if (o.oppose && lu.valeur.egale(D.q([-o.oppose[0], o.oppose[1]]))) return 'oppose';
      return /,/.test(r) && MEP.comparerReels(r, D.fr(f), { forme: 'exacte' }) === 'valeur_exacte' ? 'approche' : 'faux';
    },
    exemplesForme: function (f, o) {
      const s = D.reduire(f), l = [[D.par(s[0] + s[1]) + '/' + s[1], 'faux'], ['3/…', 'incomplet'], ['0' + Math.abs(s[0]) + '/' + s[1], 'zeros'], ['3/0', 'denominateur_nul']];
      if (o && o.positif && s[1] !== 1) l.push([D.n(-s[0]) + '/(' + D.n(-s[1]) + ')', 'denominateur']);
      if (o && o.oppose) l.push([D.simple([-o.oppose[0], o.oppose[1]]), 'oppose']);
      if (o && o.entier && s[1] === 1) l.push([D.n(s[0]) + '/1', 'non_simplifie']);
      if (s[1] !== 1 && !D.decimal(f) && Math.abs(s[0]) * 20 > s[1]) l.push([MEP.saisi(MEP.reel(D.fr(s)).arrondi(3)), 'approche']);
      return l;
    },
    autres: function (f) {
      const s = D.reduire(f), d = D.decimal(f);
      return (d ? [d] : []).concat(s[1] === 1 ? [] : [D.n(2 * s[0]) + '/' + 2 * s[1]].concat(s[0] < 0 ? ['−(' + -s[0] + '/' + s[1] + ')'] : []));
    },

    /* ---------- Des cases dans une phrase ou un calcul ---------- */

    // noms : cases à remplir ; regle(v) : { code, fautes } avec les valeurs lues (nombres, ou texte pour une lettre).
    cases: function (r, noms, regle) {
      const vides = noms.filter(function (n) { return !r[n]; }), v = {};
      if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      const mal = noms.filter(function (n) { return !/^(−?\d+|[a-z]+)$/.test(r[n]); }), zeros = noms.filter(function (n) { return /^−?0\d/.test(r[n]); });
      if (mal.length) return { code: 'ecriture', fautes: mal };
      if (zeros.length) return { code: 'zeros', fautes: zeros };
      noms.forEach(function (n) { v[n] = /\d/.test(r[n]) ? Number(r[n].replace('−', '-')) : r[n]; });
      return regle(v);
    },
    egales: function (n, d, f) { return d !== 0 && n * f[1] === d * f[0]; },
    ETIQUETTES: { num: 'Numérateur de l’inverse', den: 'Dénominateur de l’inverse' },

    /* ---------- Quotients de deux fractions ---------- */

    // q : { nom, numero, a, b, c, d } ; a/b ÷ c/d. bornes : a×d et b×c inférieurs à 150 ; communs : a et c, ou b et d, ont un diviseur commun ; signes : relatifs.
    tirer: function (numero, alea, partie, options) {
      const o = options || {}, r = function () { return alea.entier(2, 29); }, g = D.pgcd;
      let q;
      do {
        q = { nom: D.lettre(alea), numero: numero, a: r(), b: numero % 6 === 1 || numero % 6 === 2 ? 1 : r(), c: numero > 6 ? 1 : r(), d: numero === 3 || numero === 4 ? 1 : r() };
        q.cle = D.reduire([q.a * q.c, q.b * q.d]).join('/');
      } while (g(q.a, q.b) !== 1 || g(q.c, q.d) !== 1 || !D.nouveau(partie, q.cle) || o.bornes && (q.a * q.d >= 150 || q.b * q.c >= 150)
        || (o.communs ? g(q.a, q.c) === 1 && g(q.b, q.d) === 1 && numero !== 7 && numero !== 8 : g(q.a, q.c) !== 1 || g(q.b, q.d) !== 1));
      if (o.signes) { q.a *= alea.signe(); q.c *= alea.signe(); }
      return q;
    },
    ligne: function (q) { return q.numero === 2 || q.numero === 4 || q.numero === 6 || q.numero === 8 || q.numero === 10; }, // écrit avec le signe ÷
    quotient: function (q) {
      const x = D.fr([q.a, q.b]), y = D.fr([q.c, q.d]);
      return D.ligne(q) ? x + '÷' + D.facteur([q.c, q.d]) : '(' + x + ')/(' + y + ')';
    },
    inverse: function (q) { return q.c < 0 ? [-q.d, -q.c] : [q.d, q.c]; }, // c/d a pour inverse d/c, dénominateur positif
    produit: function (q) { return D.fr([q.a, q.b]) + '×' + D.facteur(D.inverse(q)); },
    resultat: function (q) { const i = D.inverse(q); return [q.a * i[0], q.b * i[1]]; },
    phrase: function (q) {
      const x = D.fr([q.a, q.b]);
      return D.p(['Diviser ', D.ensemble(x), ' par ', D.ensemble(D.fr([q.c, q.d])), ' revient à multiplier ', D.ensemble(x), ' par l’inverse de ', D.ensemble(D.fr([q.c, q.d])), ', c’est-à-dire par ', D.ensemble(D.fr(D.inverse(q))), '.']);
    },
    // Calcul complet, jusqu'au résultat simplifié.
    lignes: function (q, sansResultat) {
      const f = D.resultat(q), s = D.reduire(f), g = D.pgcd(f[0], f[1]), l = [[q.nom, D.quotient(q)], ['', D.produit(q)]];
      if (!sansResultat) {
        l.push(['', D.fr(f)]);
        if (f[1] !== 1 && g > 1) { l.push(['', '(' + g + '×' + D.par(f[0] / g) + ')/(' + g + '×' + f[1] / g + ')']); l.push(['', D.fr(s)]); }
      }
      return MEP.lignesFormules(l);
    },

    // Les quatre formes du produit de l'original, au choix de l'élève.
    formesProduit: function (relatifs) {
      const N = '(−?[\\d ]+(?:,\\d+)?)', B = '\\(?' + N + '\\)?', S = '(\\(?−?[\\d ]+(?:,\\d+)?\\)?)', T = CHIFFRES.concat(relatifs ? '−' : [], ','), E = CHIFFRES.concat(relatifs ? '−' : []), SEC = T.concat(relatifs ? ['(', ')'] : []);
      const un = function (touches, max, etiquette, passe) { return { touches: touches, max: max, etiquette: etiquette, passe: passe }; }, ent = function (x) { return /^−/.test(x) ? '(' + x + ')' : x; };
      const forme = function (id, titre, champs, dessin, texte, motif) { return { id: id, titre: titre, champs: champs, dessin: dessin, texte: texte, motif: new RegExp('^' + motif + '$') }; };
      const HAUT = function (nom, vers) { return un(E, 5, nom, { '/': vers }); }, BAS = function (nom) { return un(E, 5, nom); };
      return [
        forme('nn', 'Nombre × nombre', { a: un(T, 6, 'Premier facteur', { '*': 'b' }), b: un(SEC, 7, 'Second facteur') }, function (c) { return [c('a'), ' × ', c('b')]; }, function (v) { return v.a + '×' + v.b; }, N + '×' + S),
        forme('fn', 'Fraction × nombre', { a: HAUT('Numérateur', 'b'), b: BAS('Dénominateur'), c: un(SEC, 7, 'Second facteur') }, function (c) { return [MEP.fraction(c('a'), c('b')), ' × ', c('c')]; }, function (v) { return v.a + '/' + ent(v.b) + '×' + v.c; }, N + '/' + B + '×' + S),
        forme('nf', 'Nombre × fraction', { a: un(T, 6, 'Premier facteur', { '*': 'b' }), b: HAUT('Numérateur', 'c'), c: BAS('Dénominateur') }, function (c) { return [c('a'), ' × ', MEP.fraction(c('b'), c('c'))]; }, function (v) { return v.a + '×' + ent(v.b) + '/' + ent(v.c); }, N + '×' + B + '/' + B),
        forme('ff', 'Fraction × fraction', { a: HAUT('Premier numérateur', 'b'), b: BAS('Premier dénominateur'), c: HAUT('Second numérateur', 'd'), d: BAS('Second dénominateur') }, function (c) { return [MEP.fraction(c('a'), c('b')), ' × ', MEP.fraction(c('c'), c('d'))]; }, function (v) { return v.a + '/' + ent(v.b) + '×' + ent(v.c) + '/' + ent(v.d); }, N + '/' + B + '×' + B + '/' + B)
      ];
    },
    REMARQUES_PRODUIT: { vide: 'Il faut choisir une forme et la compléter !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Le calcul n’est pas écrit correctement !', zeros: 'Supprime les zéros inutiles !', un: 'Correct, mais simplifie ce calcul : un dénominateur égal à 1 est inutile !', parenthese: 'Le calcul n’est pas écrit correctement : un nombre négatif écrit après le signe × doit être entre parenthèses !' },
    verifierProduit: function (q, r) {
      if (!r) return 'vide';
      if (MEP.incomplet(r)) return 'incomplet';
      if (/(^|[^\d,])0\d/.test(r)) return 'zeros';
      const lu = MEP.reel(r.replace('×−', '×(−').replace(/(×\(−[\d,]+)$/, '$1)'));
      if (lu.erreur === 'zero') return 'denominateur_nul';
      if (lu.erreur) return 'ecriture';
      if (!lu.egale(D.q(D.resultat(q)))) return 'faux';
      if (/×−/.test(r)) return 'parenthese';
      return /\/1(×|$)/.test(r) ? 'un' : 'juste';
    },
    autresProduits: function (q) {
      const x = [q.a, q.b], y = D.inverse(q), l = [D.produitDe(y, x)];
      if (x[1] !== 1) l.push(D.produitDe([2 * x[0], 2 * x[1]], y));
      return l;
    },
    produitDe: function (x, y) { return (x[1] === 1 ? D.n(x[0]) : D.n(x[0]) + '/' + D.par(x[1])) + '×' + D.facteur(y); },
    exemplesProduit: function (q, relatifs) {
      const x = [q.a, q.b], y = D.inverse(q), P = D.produitDe, l = [[P([x[0] + (x[0] === -1 ? 2 : 1), x[1]], y), 'faux'], ['3×…', 'incomplet'], [D.n(x[0]) + '/0×5', 'denominateur_nul'], ['0' + P([Math.abs(x[0]), x[1]], y), 'zeros']];
      if (x[1] === 1) l.push([D.n(x[0]) + '/1×' + D.facteur(y), 'un']);
      if (relatifs) l.push([D.n(q.a * y[0] < 0 ? Math.abs(q.a) : -Math.abs(q.a)) + '/' + q.b * y[1] + '×−' + Math.abs(y[0]), 'parenthese'], ['5×(3', 'ecriture']);
      return l;
    },
    tempsProduit: function (q, options) {
      const o = options || {};
      return {
        titre: 'Transformer en produit', echec: 'clore', essais: 2, remarques: D.REMARQUES_PRODUIT, messages: { denominateur_nul: D.MESSAGES.denominateur_nul, faux: 'Faux !' },
        consigne: function (q, champ) { return [D.p('Choisis la forme que tu veux donner au calcul pour le poursuivre, puis complète :'), h('p', {}, [q.nom + ' = ', champ('reponse')])]; },
        saisie: { type: 'deroulement:forme', formes: D.formesProduit(o.relatifs) },
        verifier: function (q, r) { return D.verifierProduit(q, r); },
        solution: function (q) { return D.produitDe([q.a, q.b], D.inverse(q)); },
        autresJustes: function (q) { return D.autresProduits(q); },
        exemples: function (q) { return D.exemplesProduit(q, o.relatifs); },
        explication: function (q) { return [D.phrase(q), D.lignes(q, o.sansResultat)]; }
      };
    },
    tempsResultat: function () {
      return {
        titre: 'Résultat', echec: 'clore', essais: 2,
        remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Correct, mais simplifie ce résultat !', entier: 'Correct, mais simplifie : ce résultat est un nombre entier !', moins_un: 'Correct, mais simplifie les signes !', denominateur: 'Correct, mais écris la fraction avec un dénominateur positif !' },
        messages: { denominateur_nul: D.MESSAGES.denominateur_nul, signe: 'Attention au signe du résultat !', inverse: 'Tu as écrit l’inverse du résultat !', approche: D.MESSAGES.approche, faux: 'Faux !' },
        consigne: function (q, champ) { return [D.p('Choisis à présent la forme que tu veux donner au résultat, simplifié le plus possible :'), h('p', {}, [q.nom + ' = ', champ('reponse')])]; },
        saisie: { type: 'deroulement:forme', formes: [{ id: 'decimal', titre: 'Nombre entier ou décimal' }, 'fraction', 'signe-fraction'] },
        verifier: function (q, r) { return D.verifierResultat(r, D.resultat(q)); },
        solution: function (q) { return D.simple(D.resultat(q)); },
        autresJustes: function (q) { const f = D.reduire(D.resultat(q)), d = D.decimal(f); return (d ? [d] : []).concat(f[0] < 0 && f[1] !== 1 ? ['−(' + -f[0] + '/' + f[1] + ')'] : []); },
        exemples: function (q) { return D.exemplesResultat(D.resultat(q)); },
        explication: function (q) { return [D.lignes(q)]; }
      };
    },
    verifierResultat: function (r, f) {
      if (!r) return 'vide';
      if (MEP.incomplet(r)) return 'incomplet';
      const c = MEP.comparerFractions(r, D.q(f));
      return c === 'faux' && /,/.test(r) && MEP.comparerReels(r, D.fr(D.reduire(f)), { forme: 'exacte' }) === 'valeur_exacte' ? 'approche' : c;
    },
    // 4N2s6ex2 et 4N2s7ex2 : comme à l'origine, un résultat non simplifié coûte un essai (6/1 reste une remarque).
    NON_SIMPLIFIE: 'Faux ! Le résultat n’est pas simplifié !',
    strict: function (code, r) { return code === 'entier' && !/\/1$/.test(r) ? 'non_simplifie' : code; },
    exemplesStricts: function (f) {
      const s = D.reduire(f);
      return D.exemplesResultat(f).map(function (e) { return [e[0], D.strict(e[1], e[0])]; }).concat(s[1] === 1 ? [[D.n(s[0]) + '/1', 'entier']] : []);
    },
    exemplesResultat: function (f) {
      const s = D.reduire(f), n = s[0], d = s[1], l = [['3/…', 'incomplet'], ['3/0', 'denominateur_nul'], [(Math.abs(n) + d * 7) + '/' + d, 'faux'], ['0' + Math.abs(n), 'zeros']];
      if (n) l.push([D.simple([-n, d]), 'signe']);
      if (d === 1) l.push([D.n(3 * n) + '/3', 'entier']);
      else {
        l.push([D.n(2 * n) + '/' + 2 * d, 'non_simplifie'], [D.n(-n) + '/(−' + d + ')', n > 0 ? 'moins_un' : 'denominateur']);
        if (Math.abs(n) !== 1 && Math.abs(n) !== d) l.push([D.n(n < 0 ? -d : d) + '/' + Math.abs(n), 'inverse']);
        if (!D.decimal(s) && Math.abs(n) * 20 > d) l.push([MEP.saisi(MEP.reel(D.fr(s)).arrondi(3)), 'approche']);
      }
      return l;
    },
    enonce: function (q) { return MEP.lignesFormules([[q.nom, D.quotient(q)]]); },

    /* ---------- Aides ---------- */

    aideInverse: function (zone) {
      zone.append(D.p('L’inverse d’un nombre différent de 0 est le nombre par lequel il faut le multiplier pour obtenir 1. Un nombre et son inverse ont le même signe.'),
        h('ul', {}, [
          h('li', {}, [D.ensemble('40×1/40=1'), ' : l’inverse de 40 est ', D.ensemble('1/40'), ', c’est-à-dire 0,025.']),
          h('li', {}, [D.ensemble('−40×1/(−40)=1'), ' : l’inverse de −40 est ', D.ensemble('1/(−40)'), ', que l’on écrit aussi ', D.ensemble('−1/40'), '.']),
          h('li', {}, [D.ensemble('31/40×40/31=1'), ' : l’inverse de ', D.ensemble('31/40'), ' est ', D.ensemble('40/31'), '. On échange le numérateur et le dénominateur.'])]),
        D.p('Ne confonds pas avec l’opposé : l’opposé de 40 est −40, car 40 + (−40) = 0.'));
    },
    aideDivision: function (zone, relatifs) {
      zone.append(D.p('Diviser par un nombre différent de 0, c’est multiplier par son inverse. On garde le premier nombre, on change ÷ en × et on prend l’inverse du second.'),
        MEP.lignesFormules([['K', '31/40÷7/30'], ['', '31/40×30/7']]),
        D.p('Dans un quotient écrit avec plusieurs barres, la barre la plus longue, à la hauteur du signe =, est celle de la division :'),
        MEP.lignesFormules([['L', '31/(7/40)'], ['', '31×40/7']]));
      if (relatifs) zone.append(D.p('Un nombre et son inverse ont le même signe :'), MEP.lignesFormules([['M', '31/40÷(−7)/30'], ['', '31/40×(−30)/7']]), D.p('Le produit de deux nombres de même signe est positif ; le produit de deux nombres de signes contraires est négatif.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
