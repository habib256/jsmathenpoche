/*
 * 4N3s1puissances.js — puissances d’un nombre et puissances de 10 (4N3, séries 1 à 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « champs », « nombres », « nombres-reels », « formules », « deroulement », « exercices/communs/5N3s5sommes » et « exercices/communs/4N2s5calculs ».
// Les nombres sont des textes : '−2,5'. Les calculs s'écrivent comme dans syntaxe.js : '(−2)^(3)'.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const CHIFFRES = '1234567890'.split('');
  const NOMBRES = ['', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !', 'Cinq erreurs !'];
  const lire = function (t) { return MEP.sommesRelatifs.lire(t, { parentheses: true }); };
  const repete = function (x, n) { const l = []; for (let i = 0; i < n; i++) l.push(x); return l; };
  const simple = function (t) { return /^\d+(,\d+)?$/.test(t); };

  const P = MEP.puissances4N3 = {
    CHIFFRES: CHIFFRES, repete: repete,
    n: function (x) { return (x < 0 ? '−' : '') + Math.abs(x); },
    par: function (t) { t = String(t); return /^−/.test(t) ? '(' + t + ')' : t; },
    // Base d'une puissance : entre parenthèses si ce n'est pas un nombre positif.
    base: function (t) { t = String(t); return simple(t) ? t : '(' + t + ')'; },
    puissance: function (b, n) { return P.base(b) + '^(' + P.n(n) + ')'; },
    produit: function (b, n) { return repete(P.base(b), n).join('×'); },
    // Écriture décimale exacte d'un calcul, null s'il n'y en a pas.
    v: function (calcul) { const n = MEP.reel(calcul).nombre(); return n === null ? null : MEP.saisi(n); },
    // Valeur exacte d'un calcul : fraction simplifiée [numérateur, dénominateur positif].
    fraction: function (calcul) { const e = MEP.valeurExacte(calcul); return MEP.divisions4N2.reduire([Number(e.num), Number(e.den)]); },
    resultat: function (calcul) { return P.v(calcul) || MEP.divisions4N2.simple(P.fraction(calcul)); },
    // Égalités qui détaillent b^n ; oppose : le signe − est devant la puissance, −b^n.
    detail: function (b, n, oppose) {
      const s = oppose ? '−' : '', x = P.puissance(b, n), l = [s + x], m = Math.abs(n), f = /^(−?)(\d+)\/(\d+)$/.exec(b);
      if (n < 0 && f) l.push(s + '(' + f[1] + f[3] + '/' + f[2] + ')' + (m > 1 ? '^(' + m + ')' : ''));
      else if (n < 0) { l.push(s + '1/' + (m > 1 ? '(' + P.puissance(b, m) + ')' : P.par(b))); if (m > 1) l.push(s + '1/' + P.par(P.v(P.puissance(b, m)))); }
      else if (n > 1 && n < 7) l.push(oppose ? '−(' + P.produit(b, n) + ')' : P.produit(b, n));
      // Une fraction d'entiers : la fraction simplifiée, puis l'écriture décimale s'il y en a une.
      return l.concat(n < 0 && !/,/.test(b) ? MEP.divisions4N2.simple(P.fraction(s + x)) : [], P.v(s + x) || []).filter(function (t, i, tout) { return t !== tout[i - 1]; }).join(' = ');
    },

    /* ---------- Textes : les formules sont entre deux signes $, les cases s'écrivent {r1} ---------- */

    morceaux: function (texte, champ) {
      return texte.split('$').reduce(function (l, t, i) {
        if (!t) return l;
        if (i % 2) return l.concat(h('span', { style: 'white-space:nowrap' }, [MEP.formule(t, champ)]));
        return l.concat(champ ? MEP.remplir(t, champ) : t);
      }, []);
    },
    p: function (texte, champ) { return h('p', {}, P.morceaux(texte, champ)); },
    corps: function (lignes, champ) { return lignes.map(function (t) { return P.p(t, champ); }); },
    // Longue égalité : elle peut passer à la ligne.
    egalite: function (texte, champ) { return h('p', {}, [MEP.formule(texte, champ)]); },
    liste: function (textes) { return h('ul', {}, textes.map(function (t) { return h('li', {}, P.morceaux(t)); })); },
    expliquer: function (textes) { return textes.map(function (t, i) { return !/^=/.test(t) ? P.p(t) : i && !/^=/.test(textes[i - 1]) ? h('p', {}, ['Donc : ', MEP.formule(t.slice(1))]) : P.egalite(t.slice(1)); }); },

    DEFINITION: 'Définition : pour tout nombre a et tout entier naturel n supérieur ou égal à 2, $a^(n)$ s’appelle la puissance de a d’exposant n (on lit « a puissance n ») et $a^(n) = a×a×…×a$ (produit de n facteurs, tous égaux à a).',
    ZERO_UN: 'Définition : pour tout nombre a différent de 0, $a^(0) = 1$ et pour tout nombre b, $b^(1) = b$.',
    NEGATIF: 'Par convention, pour tout nombre a différent de 0 et pour tout entier naturel n, $a^(−n) = 1/(a^(n))$. En particulier, $a^(−1) = 1/a$ est l’inverse du nombre a.',

    /* ---------- Messages ---------- */

    ERREURS: NOMBRES.reduce(function (o, t, i) { if (i) o['e' + i] = t; return o; }, { faux: 'Faux !' }),
    REMARQUES: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    REMARQUES_SIGNE: { parenthese: 'Il faut placer les nombres négatifs entre parenthèses !', inutiles: 'Les parenthèses autour d’un nombre positif sont inutiles !' },

    // Codes d'écriture de plusieurs cases, puis noms des cases fausses. attendus : { r1: '−2,5', r2: 'n' }.
    controler: function (r, attendus, secondes) {
      const noms = Object.keys(attendus), vides = noms.filter(function (n) { return !r[n]; });
      if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      const lus = noms.map(function (n) { return r[n] === 'n' ? { code: '', valeur: null } : lire(r[n]); });
      const avec = function (code) { return noms.filter(function (n, i) { return lus[i].code === code; }); };
      const mal = avec('ecriture'), zeros = avec('zeros');
      if (mal.length) return { code: 'ecriture', fautes: mal };
      if (zeros.length) return { code: 'zeros', fautes: zeros };
      const nues = (secondes || []).filter(function (n) { return /^−/.test(r[n]); }), inutiles = noms.filter(function (n) { return /^\([^−]/.test(r[n]); });
      if (nues.length) return { code: 'parenthese', fautes: nues };
      if (inutiles.length) return { code: 'inutiles', fautes: inutiles };
      const fautes = noms.filter(function (n, i) { return attendus[n] === 'n' ? r[n] !== 'n' : !lus[i].valeur || !lus[i].valeur.egale(MEP.nb(attendus[n])); });
      return { code: fautes.length ? 'faux' : 'juste', fautes: fautes };
    },
    decaler: function (t, k) { return t === 'n' ? '3' : MEP.saisi(MEP.nb(t).plus(k)); },

    /* ---------- Produit dont l'élève choisit le nombre de facteurs ---------- */

    // Codes : vide, incomplet, ecriture, zeros, parenthese, inutiles, nombre (bons facteurs, mais trop ou pas assez), faux, juste.
    facteurs: function (r, b, n) {
      if (!r) return 'vide';
      const l = MEP.elementsListe(r), t = {};
      if (l.some(function (x) { return !x || x === '…'; })) return 'incomplet';
      l.forEach(function (x, i) { t['f' + i] = x; });
      const attendus = {};
      Object.keys(t).forEach(function (k) { attendus[k] = String(b); });
      const c = P.controler(t, attendus, Object.keys(t).slice(1)).code;
      return c === 'juste' && l.length !== n ? 'nombre' : c;
    },
    listeDe: function (b, n) { return [String(b)].concat(repete(P.par(b), n - 1)).join(' ; '); },
    saisieListe: function (nom, etiquette, max, touches) {
      return { type: 'deroulement:liste', nom: nom, etiquette: etiquette, min: 2, max: max, separateur: '×', taille: touches ? 4 : 2, touches: CHIFFRES.concat(touches || []), ajouter: 'Ajouter un facteur', enlever: 'Enlever un facteur' };
    },
    exemplesListe: function (b, n) {
      const l = function (x, k) { return P.listeDe(x, k); }, neg = /^−/.test(b);
      return [[l(b, n + 1), 'nombre'], [l(b, n) + ' ; …', 'incomplet'], [l(P.decaler(b, neg ? -1 : 1), n), 'faux'], [l('0' + b.replace('−', ''), n), 'zeros'], ['(5) ; ' + l(b, n - 1).replace(/^−(\d)/, '(−$1)'), 'inutiles']]
        .concat(n > 2 ? [[l(b, n - 1), 'nombre']] : [], neg ? [[repete(b, n).join(' ; '), 'parenthese']] : []);
    },

    /* ---------- Forme au choix : nombre décimal ou fraction ---------- */

    FORMES: [{ id: 'decimal', titre: 'Nombre entier ou décimal' }, 'fraction', 'signe-fraction'],
    REMARQUES_VALEUR: { vide: 'Il faut choisir une forme et écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Tu ne peux pas diviser par 0 !', entier: 'Ta réponse peut s’écrire sous la forme d’un nombre entier !', non_simplifie: 'Simplifie ta fraction !', moins_un: 'Simplifie ta fraction par −1 !', denominateur: 'Modifie ta fraction afin d’obtenir un dénominateur positif !' },
    MESSAGES_VALEUR: { approche: 'Ce n’est qu’une valeur approchée : écris une fraction !', faux: 'Faux !' },
    verifierValeur: function (r, f) { const c = MEP.divisions4N2.verifierResultat(r, f); return c === 'signe' || c === 'inverse' ? 'faux' : c; },
    exemplesValeur: function (f, seul) {
      return (seul ? [[P.v(MEP.divisions4N2.fr(f) + '+1'), 'faux']] : []).concat(MEP.divisions4N2.exemplesResultat(f)).filter(function (e) { return !seul || !/\//.test(e[0]); }).map(function (e) { return [e[0], e[1] === 'signe' || e[1] === 'inverse' ? 'faux' : e[1]]; });
    },
    autresValeurs: function (f) { return MEP.divisions4N2.autres(f).filter(function (t) { return P.verifierValeur(t, f) === 'juste'; }); },

    // Deux passages : 10^a en écriture décimale, puis une écriture décimale en 10^b.
    REGLE_DIX: 'Règle : une puissance de 10 d’exposant un entier naturel n différent de 0 s’écrit sous forme décimale de la façon suivante : le chiffre 1 suivi de n zéros.',
    REGLE_DIX_NEGATIF: 'Règle : soit n un entier naturel supérieur ou égal à 2. $10^(−n)$ est égal à 0,0…1, écriture dans laquelle il y a n zéros, en comptant aussi celui qui est avant la virgule.',
    zeros: function (x, n) { const m = Math.abs(n), z = m + ' zéro' + (m > 1 ? 's' : ''); return n > 0 ? '$' + x + '$ s’écrit avec le chiffre 1 suivi de ' + z : '$' + x + '$ s’écrit avec ' + z + ', en comptant celui qui est avant la virgule, puis le chiffre 1'; },
    dix: function (a, b, regle) {
      const x = '10^(' + P.n(a) + ')', y = '10^(' + P.n(b) + ')', v = P.v(x), w = P.v(y);
      return { genre: 'cases', corps: (regle ? [regle] : []).concat(['Complète :', '$' + x + ' = {r1}$', '$' + w + ' = 10^({r2})$']), t: { r1: v, r2: P.n(b) }, plus: '−, ', max: 17, expl: [P.zeros(x, a) + ' :', '$' + x + ' = ' + v + '$', P.zeros(w, b) + ' :', '$' + w + ' = ' + y + '$'] };
    },

    // Dix puissances d'exposant négatif (4N3s2ex4 et 4N3s2ex5).
    serieNegatifs: function (alea) { return { a: alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9]), p: alea.melange([-1, -2]) }; },
    negatif: function (numero, alea, serie) {
      const r = function (a, b) { return alea.entier(a, b); }, reduire = MEP.divisions4N2.reduire;
      let b, n, f;
      if (numero === 1) { b = r(2, 9); n = -1; }
      if (numero === 2) { b = serie.a[0]; n = -2; }
      if (numero === 3) { b = r(2, 5); n = -3; }
      if (numero === 4) { b = 10; n = serie.p[0]; }
      if (numero === 5) { b = serie.a[1]; n = serie.p[1]; }
      if (numero === 6) { b = -r(2, 9); n = -1; }
      if (numero === 7) { if (alea.signe() > 0) { b = -1; n = -r(6, 9); } else { b = -r(2, 4); n = -r(2, 3); } }
      if (numero === 8) { f = [1, r(2, 9)]; n = -1; }
      if (numero === 9) { do f = reduire([r(2, 4), r(2, 4)]); while (f[1] === 1); n = -r(2, 3); }
      if (numero === 10) { do f = reduire([r(1, 8), r(2, 7)]); while (f[1] === 1); f[0] = -f[0]; n = -r(1, 2); }
      return P.valeur(f ? P.n(f[0]) + '/' + f[1] : P.n(b), n);
    },
    valeur: function (b, n) {
      const x = P.puissance(b, n), f = P.fraction(x);
      return { calcul: x, f: f, formes: true, expl: [n < -1 ? '$' + x + '$ est l’inverse de $' + P.puissance(b, -n) + '$.' : '$' + x + '$ est l’inverse de $' + b + '$.', '=' + P.detail(b, n)] };
    },

    /* ---------- Somme ou différence de deux puissances, sur deux lignes ---------- */

    REMARQUES_LIGNE: { vide: 'Il faut compléter le calcul !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', parenthese: 'Il faut placer ce nombre négatif entre parenthèses !', inutiles: 'Les parenthèses autour de ce nombre positif sont inutiles !' },
    // x et y : les deux termes ; op : + ou − ; details : égalités pour la correction. Sans y, un seul résultat.
    ligne: function (nom, x, op, y, details) {
      const calcul = y ? x + op + (/^−/.test(y) ? '(' + y + ')' : y) : x, t = y ? { a: P.v(x), b: P.v(y) } : {};
      t.c = P.v(y ? P.par(t.a) + op + P.par(t.b) : x);
      return { nom: nom, calcul: calcul, op: op || '', t: t, details: details };
    },
    lignesDe: function (q, champ) {
      const t = q.t, l = [[q.nom, q.calcul]];
      if (t.b) l.push(['', champ ? '{a}' + q.op + '{b}' : t.a + q.op + P.par(t.b)]);
      return MEP.lignesFormules(l.concat([['', champ ? '{c}' : t.c]]), champ);
    },
    consigneLigne: function (q, champ) { return [h('p', {}, q.t.b ? 'Calcule chaque terme, sans changer l’ordre, puis donne le résultat.' : 'Calcule.'), P.lignesDe(q, champ)]; },
    controlerLigne: function (q, r) { return P.controler(typeof r === 'string' ? { c: r } : r, q.t, ['b']); },
    solutionLigne: function (q) { return Object.keys(q.t).reduce(function (o, k) { o[k] = k === 'b' ? P.par(q.t.b) : q.t[k]; return o; }, {}); },
    saisieLigne: function (q) {
      const e = { a: 'Premier terme', b: 'Second terme', c: 'Résultat' };
      return { type: 'champs', touches: CHIFFRES.concat([',', '−', '(', ')', ' ']), max: 12, champs: Object.keys(q.t).reduce(function (o, k) { o[k] = { etiquette: e[k] }; return o; }, {}) };
    },
    exemplesLigne: function (q) {
      const s = P.solutionLigne(q), a = function (o) { return Object.assign({}, s, o); }, l = [[a({ c: P.decaler(q.t.c, 1) }), 'faux'], [a({ c: '(5)' }), 'inutiles'], [a({ c: '(5' }), 'ecriture'], [a({ c: '05' }), 'zeros']];
      return q.t.b ? l.concat([[a({ a: P.decaler(q.t.a, 1) }), 'faux'], [a({ b: '' }), 'incomplet'], [a({ b: '−5' }), 'parenthese']]) : l;
    },
    autresLigne: function (q) { return /^−/.test(q.t.a || '') ? [Object.assign(P.solutionLigne(q), { a: '(' + q.t.a + ')' })] : []; },
    expliquerLigne: function (q) { return P.expliquer(q.details).concat([P.lignesDe(q)]); },

    /* ---------- Aides ---------- */

    aidePuissance: function (zone) {
      zone.append.apply(zone, P.corps([P.DEFINITION, 'Exemples :']));
      zone.append(P.liste(['$12^(3) = 12×12×12$ : 3 facteurs égaux à 12 ;', '$(−11)^(4) = (−11)×(−11)×(−11)×(−11)$ : les parenthèses montrent que le facteur répété est −11 ;', '$(3/10)^(2) = 3/10×3/10$.']), h('p', {}, 'Ne confonds pas : le nombre répété est la base ; le nombre de facteurs est l’exposant, écrit en haut à droite.'));
    },
    aideInverse: function (zone) {
      zone.append(P.p(P.NEGATIF), P.p('Autrement dit, $a^(−n)$ est l’inverse de $a^(n)$. Exemples :'), P.liste(['$11^(−2) = 1/(11^(2)) = 1/121$ ;', '$(−20)^(−1) = 1/(−20) = −1/20 = −0,05$ ;', '$(3/10)^(−2) = (10/3)^(2) = 100/9$ : l’inverse de $3/10$ est $10/3$.']), h('p', {}, 'Une fraction peut avoir une écriture décimale : 1 ÷ 20 = 0,05. Mais 100 ÷ 9 ne s’arrête pas : garde alors la fraction.'));
    },
    aideDix: function (zone, positif, negatif) {
      const zeros = function (n) { return '1' + repete('0', n).join(''); }, l = [];
      if (positif) l.push('Avec un exposant positif : $10^(' + positif + ')$ est le produit de ' + positif + ' facteurs égaux à 10. Il s’écrit 1 suivi de ' + positif + ' zéros : ' + MEP.nb(zeros(positif)).texte() + '.');
      if (negatif) l.push('Avec un exposant négatif : $10^(−' + negatif + ') = 1/(10^(' + negatif + '))$. Il s’écrit avec ' + negatif + ' zéros, en comptant celui qui est avant la virgule, puis 1 : ' + P.v('10^(−' + negatif + ')') + '.');
      zone.append.apply(zone, P.corps(l));
    },
    aideSigne: function (zone) {
      zone.append(P.p('Une puissance est un produit de facteurs égaux :'), P.liste(['un nombre positif a toutes ses puissances positives : $6^(3)$ et $6^(−3)$ sont positifs ;', 'la puissance d’un nombre négatif est positive si l’exposant est pair : $(−6)^(2) = (−6)×(−6) = 36$ ;', 'la puissance d’un nombre négatif est négative si l’exposant est impair : $(−6)^(3) = (−6)×(−6)×(−6) = −216$ ;', 'un nombre et son inverse ont le même signe : $(−6)^(−2)$ a le signe de $(−6)^(2)$.']),
        P.p('Attention aux parenthèses : dans $−6^(2)$, l’exposant ne porte que sur 6. C’est l’opposé de $6^(2)$ : $−6^(2) = −(6×6) = −36$.'));
    },
    aideCalcul: function (zone) {
      zone.append(P.p('On effectue d’abord les calculs entre parenthèses, puis les puissances, puis les multiplications, enfin les additions et les soustractions.'), P.p('Exemple :'),
        MEP.lignesFormules([['K', '3×(5−7)^(3)−(−4)^(−1)'], ['', '3×(−2)^(3)−1/(−4)', 'parenthèses'], ['', '3×(−8)−(−0,25)', 'puissances'], ['', '−24−(−0,25)', 'multiplication'], ['', '−23,75']]));
    }
  };

  /* ---------- Une question par genre : même forme qu'un exercice ---------- */

  const seul = function (q) { return Object.keys(q.t).length === 1; };
  const cles = function (q) { return Object.keys(q.t); };
  const G = P.genres = {
    // q : { corps: textes, t: { r1: '−2' }, plus: touches ajoutées, max, pieges: { double: '6' }, expl: textes }
    cases: {
      examiner: function (q, r) {
        const x = P.controler(seul(q) && typeof r === 'string' ? { reponse: r } : r, q.t);
        if (x.code !== 'faux') return x;
        const lu = seul(q) && q.pieges ? lire(typeof r === 'string' ? r : r[cles(q)[0]]).valeur : null, p = lu ? Object.keys(q.pieges).filter(function (k) { return lu.egale(MEP.nb(q.pieges[k])); })[0] : '';
        return { code: p || (seul(q) ? 'faux' : 'e' + x.fautes.length), fautes: x.fautes };
      },
      verifier: function (q, r) { return G.cases.examiner(q, r).code; },
      fautes: function (q, r) { return G.cases.examiner(q, r).fautes; },
      solution: function (q) { return cles(q)[0] === 'reponse' ? q.t.reponse : Object.assign({}, q.t); },
      exemples: function (q) {
        const n = cles(q), l = [], s = Object.assign({}, q.t), un = function (o) { return n[0] === 'reponse' ? o.reponse : o; }, premier = function (v) { const o = Object.assign({}, q.t); o[n[0]] = v; return un(o); };
        n.forEach(function (k, i) { let d = 1; while (q.pieges && Object.keys(q.pieges).some(function (p) { return MEP.nb(q.pieges[p]).egale(MEP.nb(P.decaler(q.t[k], d))); })) d++; s[k] = P.decaler(q.t[k], d); l.push([un(Object.assign({}, s)), n.length === 1 ? 'faux' : 'e' + (i + 1)]); });
        if (q.pieges) Object.keys(q.pieges).forEach(function (p) { const v = q.pieges[p]; if (v !== q.t[n[0]] && Object.keys(q.pieges).every(function (o) { return o === p || q.pieges[o] !== v; })) l.push([premier(v), p]); });
        return l.concat([[premier('05'), 'zeros']], /,/.test(q.plus) ? [[premier('2,'), 'ecriture']] : [], /−/.test(q.plus) ? [[premier('−'), 'ecriture']] : [], n.length > 1 ? [[premier(''), 'incomplet']] : []);
      },
      consigne: function (q, champ) { return P.corps(q.corps, champ); },
      saisie: function (q) {
        const n = cles(q);
        return { type: 'champs', touches: CHIFFRES.concat((q.plus || '').split('')), max: q.max || 5, champs: n.reduce(function (o, k, i) { o[k] = { etiquette: n.length > 1 ? 'Réponse ' + (i + 1) : 'Réponse' }; return o; }, {}) };
      },
      explication: function (q) { return P.expliquer(q.expl); }
    },
    // q : { b, n, res: true s'il faut le résultat, definition } ; n négatif : la liste est au dénominateur.
    liste: {
      verifier: function (q, r) {
        const c = P.facteurs(r.f, q.b, Math.abs(q.n));
        if (!q.res) return c;
        if (c === 'vide') return r.res ? 'incomplet' : 'vide';
        if (c === 'incomplet') return c;
        if (!r.res) return 'calcul_oublie';
        const x = P.controler({ res: r.res }, { res: P.v(P.puissance(q.b, q.n)) }).code;
        if (P.REMARQUES[c] || P.REMARQUES_SIGNE[c]) return c;
        if (x !== 'juste' && x !== 'faux') return x;
        return c === 'juste' ? x === 'juste' ? 'juste' : 'resultat' : c === 'nombre' ? 'nombre' : x === 'juste' ? 'produit' : 'faux';
      },
      fautes: function (q, r) { return (P.facteurs(r.f, q.b, Math.abs(q.n)) === 'juste' ? [] : ['f']).concat(q.res && P.controler({ res: r.res }, { res: P.v(P.puissance(q.b, q.n)) }).code !== 'juste' ? ['res'] : []); },
      solution: function (q) { const s = { f: P.listeDe(q.b, Math.abs(q.n)) }; if (q.res) s.res = P.v(P.puissance(q.b, q.n)); return s; },
      exemples: function (q) {
        const s = G.liste.solution(q), a = function (o) { return Object.assign({}, s, o); }, faux = P.exemplesListe(q.b, Math.abs(q.n));
        return faux.map(function (e) { return [a({ f: e[0] }), q.res && e[1] === 'faux' ? 'produit' : e[1]]; }).concat(q.res ? [[a({ res: '' }), 'calcul_oublie'], [a({ res: '7' }), 'resultat'], [a({ f: faux[2][0], res: '7' }), 'faux'], [a({ f: '' }), 'incomplet']] : []);
      },
      consigne: function (q, champ) {
        const x = MEP.formule(P.puissance(q.b, q.n)), bas = q.n < 0;
        return (q.definition ? [P.p(q.definition)] : []).concat([
          h('p', {}, 'Écris sans utiliser la notation puissance, en choisissant d’abord le nombre de facteurs dont tu vas avoir besoin' + (bas ? ' au dénominateur' : '') + (q.res ? ', puis calcule.' : '.')),
          h('p', {}, [x, ' = ', bas ? MEP.fraction('1', champ('f')) : champ('f')])], q.res ? [h('p', {}, [MEP.formule(P.puissance(q.b, q.n)), ' = ', champ('res')])] : []);
      },
      saisie: function (q) {
        const l = P.saisieListe('f', q.n < 0 ? 'Dénominateur' : 'Produit', q.maxi || 7, q.plus);
        return q.res ? [l, { type: 'champs', touches: CHIFFRES.concat(['−', ' ']), max: 12, champs: { res: { etiquette: 'Résultat' } } }] : l;
      },
      explication: function (q) {
        const n = Math.abs(q.n), x = P.puissance(q.b, q.n), p = P.produit(q.b, n);
        return P.expliquer((q.n < 0 ? ['L’exposant est ' + P.n(q.n) + ' : il y a ' + n + ' facteurs égaux à ' + q.b + ' au dénominateur.', '=' + x + ' = 1/(' + p + ')'] : ['L’exposant est ' + n + ' : il y a ' + n + ' facteurs égaux à ' + q.b + '.', '=' + x + ' = ' + p]).concat(q.res ? ['=' + x + ' = ' + P.v(x)] : []));
      }
    },
    // q : { b: base (texte, fraction '−2/3' admise), n } ; la base et l'exposant sont à écrire.
    puissance: {
      verifier: function (q, r) {
        if (/^\([^−]/.test(r.base) && /^\([\d,]+\)$/.test(r.base)) return 'inutiles';
        if (/^\(?−?0\d|,\d*0\)?$/.test(r.base) || /^−?0\d/.test(r.exposant)) return 'zeros';
        const c = MEP.comparerPuissance(r, P.puissance(q.b, q.n));
        return c === 'parenthese' || c === 'signes' ? 'ecriture' : c === 'signe' || c === 'exposant' || c === 'base' ? 'e1' : c === 'faux' || c === 'calcul' || c === 'valeur' ? 'e2' : c;
      },
      fautes: function (q, r) { return ['base'].filter(function () { const l = lire(r.base); return !l.valeur || !l.valeur.egale(MEP.nb(q.b)) || /^−/.test(r.base); }).concat(r.exposant === String(q.n) ? [] : ['exposant']); },
      solution: function (q) { return { base: P.base(q.b), exposant: String(q.n) }; },
      exemples: function (q) {
        const s = G.puissance.solution(q), a = function (o) { return Object.assign({}, s, o); }, x = P.base(P.decaler(q.b, /^−/.test(q.b) ? -1 : 1)), abs = q.b.replace('−', '');
        const l = [[a({ base: x }), 'e1'], [a({ exposant: String(q.n + 1) }), 'e1'], [a({ exposant: '' }), 'incomplet'], [a({ exposant: '0' + q.n }), 'zeros']];
        if (!/,/.test(q.b)) l.push([{ base: s.exposant, exposant: q.b }, 'echange']);
        if (/^−/.test(q.b)) { l.push([a({ base: q.b }), 'parentheses'], [a({ base: '(' + q.b }), 'ecriture'], [a({ base: '(' + abs + ')' }), 'inutiles']); if (q.n % 2 === 0) l.push([a({ base: abs }), 'egale']); }
        else if (q.n % 2 === 0 && !/,/.test(q.b)) l.push([{ base: String(q.b * q.b), exposant: String(q.n / 2) }, 'egale']);
        return l;
      },
      consigne: function (q, champ) { return (q.definition ? [P.p(q.definition)] : []).concat([h('p', {}, q.ordre || 'Complète :'), P.egalite(P.produit(q.b, q.n) + ' = {base}^({exposant})', champ)]); },
      saisie: function (q) { return { type: 'champs', touches: CHIFFRES.concat(',', /^−/.test(q.b) ? ['−', '(', ')'] : []), champs: { base: { max: 7, etiquette: 'Nombre' }, exposant: { max: 3, etiquette: 'Exposant' } } }; },
      explication: function (q) { return P.expliquer(['Il y a ' + q.n + ' facteurs égaux à ' + q.b + ' : la base est ' + q.b + ' et l’exposant est ' + q.n + '.', '=' + P.produit(q.b, q.n) + ' = ' + P.puissance(q.b, q.n)]); }
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
