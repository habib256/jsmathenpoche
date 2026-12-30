/*
 * 4N2s7ex4.js — « Fractions continues »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '4N2s7ex4',
    titre: 'Fractions continues',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter le calcul !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', numerateur: 'Correct, mais écris des fractions dont le numérateur est égal à 1 !' },
    messages: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', faux: 'Faux !' },

    // a/b = s[0] + 1/(s[1] + 1/s[2]) ; r : reste de a par b. Les trois dernières questions décomposent la même fraction.
    nombres: function (alea) {
      let a, b, r;
      do { a = alea.entier(3, 51); b = alea.entier(2, 50); r = a % b; } while (a <= b || r < 2 || b % r !== 1);
      return { nom: MEP.divisions4N2.lettre(alea), a: a, b: b, r: r, s: [(a - r) / b, (b - 1) / r, r] };
    },
    preparer: function (alea) {
      const l = [];
      while (l.length < 3) { const x = exo.nombres(alea); if (l.every(function (y) { return y.a !== x.a || y.b !== x.b; })) l.push(x); }
      return l;
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie[Math.min(numero, 3) - 1]); },
    // Égalités à compléter, et valeur de chaque fraction.
    trous: function (q) {
      const s = q.s, u = s[1] * s[2] + 1, f = function (i, x) { return ['n' + i, 'd' + i, x, x]; }, t = function (i) { return '{n' + i + '}/{d' + i + '}'; }, n = q.numero;
      if (n < 3) return { textes: [s[0] + '+1/(' + t(1) + ')', s[0] + '+' + t(2), t(3)], l: [f(1, [u, s[2]]), f(2, [s[2], u]), f(3, [q.a, q.b])] };
      if (n === 3) return { textes: [s[0] + '+' + t(1)], l: [f(1, [q.r, q.b])] };
      if (n === 4) return { textes: [s[0] + '+1/(' + t(1) + ')'], l: [f(1, [q.b, q.r])] };
      return { textes: [s[1] + '+' + t(1), s[0] + '+1/(' + s[1] + '+' + t(2) + ')'], l: [f(1, [1, q.r]), f(2, [1, q.r])] };
    },
    consigne: function (q, champ) {
      const D = MEP.divisions4N2, h = MEP.html, e = D.ensemble, s = q.s, n = q.numero, X = q.nom, t = exo.trous(q).textes, trou = function (nom, i) { return h('p', {}, [nom + ' = ', MEP.formule(t[i], champ)]); };
      if (n < 3) return [D.p('Calcule en complétant les égalités :'), MEP.lignesFormules([[X, s[0] + '+1/(' + s[1] + '+1/' + s[2] + ')']]), trou(X, 0), trou(X, 1), trou(X, 2)];
      const debut = [e(X + '=' + q.a + '/' + q.b), '. En remarquant que ' + q.a + ' = ' + s[0] + ' × ' + q.b + ' + ' + q.r];
      if (n === 3) return [h('p', {}, debut.concat(', complète :')), trou(X, 0)];
      const suite = h('p', {}, debut.concat(', nous avons obtenu ', e(X + '=' + s[0] + '+' + q.r + '/' + q.b), '.'));
      if (n === 4) return [suite, D.p('Complète :'), trou(X, 0)];
      return [suite, h('p', {}, ['Donc ', e(X + '=' + s[0] + '+1/(' + q.b + '/' + q.r + ')'), '. Complète avec des numérateurs égaux à 1 :']), h('p', {}, [e(q.b + '/' + q.r), ' = ', MEP.formule(t[0], champ)]), D.p('donc'), trou(X, 1)];
    },
    saisie: function (q) {
      const c = {};
      exo.trous(q).l.forEach(function (f, i) { c[f[0]] = { etiquette: 'Numérateur ' + (i + 1), passe: { '/': f[1] } }; c[f[1]] = { etiquette: 'Dénominateur ' + (i + 1) }; });
      return { type: 'champs', touches: MEP.divisions4N2.CHIFFRES, max: 4, champs: c };
    },
    verifier: function (q, r) {
      const e = exo.trous(q), c = MEP.etapes4N2.juger(e, r).code;
      return c === 'juste' && q.numero === 5 && e.l.some(function (f) { return r[f[0]] !== '1'; }) ? 'numerateur' : c;
    },
    fautes: function (q, r) { return MEP.etapes4N2.juger(exo.trous(q), r).fautes; },
    solution: function (q) { return MEP.etapes4N2.bonne(exo.trous(q)); },
    autresJustes: function (q) { const e = exo.trous(q), r = MEP.etapes4N2.bonne(e), f = e.l[0]; if (q.numero === 5) return []; r[f[0]] = String(2 * f[2][0]); r[f[1]] = String(2 * f[2][1]); return [r]; },
    exemples: function (q) {
      const e = exo.trous(q), b = MEP.etapes4N2.bonne(e), f = e.l[0], g = e.l[e.l.length - 1], avec = function (n, v, m, w) { const r = Object.assign({}, b); r[n] = String(v); if (m) r[m] = String(w); return r; };
      const l = [[avec(f[0], f[2][0] + 1), 'faux'], [avec(g[1], 0), 'denominateur_nul'], [avec(g[1], ''), 'incomplet'], [avec(f[0], '0' + f[2][0]), 'zeros']];
      if (q.numero === 5) l.push([avec(f[0], 2, f[1], 2 * f[2][1]), 'numerateur']);
      return l;
    },
    explication: function (q) {
      const D = MEP.divisions4N2, l = MEP.lignesFormules, s = q.s, u = s[1] * s[2] + 1, n = q.numero, X = q.nom, e = D.ensemble;
      if (n < 3) return [D.p('On calcule en commençant par le bas :'), l([[X, s[0] + '+1/(' + s[1] + '+1/' + s[2] + ')'], ['', s[0] + '+1/(' + u + '/' + s[2] + ')'], ['', s[0] + '+' + s[2] + '/' + u], ['', s[0] * u + '/' + u + '+' + s[2] + '/' + u], ['', q.a + '/' + q.b]])];
      if (n === 3) return [l([[X, '(' + s[0] + '×' + q.b + '+' + q.r + ')/' + q.b], ['', s[0] + '+' + q.r + '/' + q.b]])];
      if (n === 4) return [D.p([e(q.r + '/' + q.b), ' est l’inverse de ', e(q.b + '/' + q.r), ', donc :']), l([[X, s[0] + '+1/(' + q.b + '/' + q.r + ')']])];
      return [D.p([q.b + ' = ' + s[1] + ' × ' + q.r + ' + 1, donc ', e(q.b + '/' + q.r + '=' + s[1] + '+1/' + q.r), '.']), l([[X, s[0] + '+1/(' + s[1] + '+1/' + q.r + ')']]), D.p('Tous les numérateurs successifs sont égaux à 1 : la transformation est terminée. On a décomposé ' + X + ' en fraction continue.')];
    },
    aide: function (zone) {
      const D = MEP.divisions4N2, p = D.p, l = MEP.lignesFormules;
      zone.append(p('Pour calculer une fraction à étages, commence par le bas. L’inverse d’une fraction s’obtient en échangeant son numérateur et son dénominateur :'),
        l([['K', '4+1/(5+1/7)'], ['', '4+1/(36/7)'], ['', '4+7/36'], ['', '151/36']]),
        p('Pour décomposer une fraction, utilise la division euclidienne. Comme 151 = 4 × 36 + 7 :'),
        D.bloc('151/36=4+7/36=4+1/(36/7)'), p('Puis on recommence avec 36 = 5 × 7 + 1 :'), D.bloc('36/7=5+1/7'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
