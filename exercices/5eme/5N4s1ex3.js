/*
 * 5N4s1ex3.js — « Appliquer une formule »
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
    id: '5N4s1ex3',
    titre: 'Appliquer une formule',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'figures', 'expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut compléter toutes les cases !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', tronque: 'Faux ! Ce n’est pas l’arrondi au dixième.', rang: 'Faux ! On demande l’arrondi au dixième.' },
    // lignes à compléter ; sol : réponses dans l'ordre des cases ; echange : les deux premières cases peuvent être échangées.
    tirer: function (numero, alea) {
      const l = alea.entier(3, 12), L = l + alea.entier(1, 10), r = alea.entier(2, 11), b = alea.entier(2, 8), a = b + alea.entier(1, 6), c = alea.entier(2, 21);
      const rect = 'un rectangle de longueur ' + L + ' cm et de largeur ' + l + ' cm', moitie = a * b % 2 ? (a * b - 1) / 2 + ',5' : String(a * b / 2); // a × b est entier : la moitié est exacte
      const q = [
        { rappel: 'Le périmètre P d’un rectangle de longueur L et de largeur _l_ est donné par la formule :', formule: 'P = 2×(L+l)', demande: 'Calcule le périmètre d’' + rect + '.', lignes: ['P = 2×({r1}+{r2})', 'P = 2×{r3}', 'P = {r4}" cm"'], sol: [L, l, L + l, 2 * (L + l)], echange: true, parle: 'On remplace L par ' + L + ' et _l_ par ' + l },
        { rappel: 'La longueur L d’un cercle de rayon _r_ est donnée par la formule :', formule: 'L = 2×π×r', demande: 'Calcule la longueur d’un cercle de rayon ' + r + ' cm. Donne l’arrondi au dixième.', lignes: ['L = 2×π×{r1}', 'L ≈ {r2}" cm"'], sol: [r, MEP.arrondiReel('2×π×' + r, 1)], calcul: '2×π×' + r, parle: 'On remplace _r_ par ' + r + ' et on utilise la touche π de la calculatrice' },
        { rappel: 'L’aire A d’un triangle rectangle dont les côtés perpendiculaires mesurent _a_ et _b_ est donnée par la formule :', formule: 'A = (a×b)÷2', demande: 'Calcule l’aire d’un triangle rectangle dont les côtés de l’angle droit mesurent ' + a + ' cm et ' + b + ' cm.', lignes: ['A = ({r1}×{r2})÷2', 'A = {r3}÷2', 'A = {r4}" cm²"'], sol: [a, b, a * b, moitie], echange: true, parle: 'On remplace _a_ par ' + a + ' et _b_ par ' + b },
        { rappel: 'L’aire A d’un rectangle de longueur L et de largeur _l_ est donnée par la formule :', formule: 'A = L×l', demande: 'Calcule l’aire d’' + rect + '.', lignes: ['A = {r1}×{r2}', 'A = {r3}" cm²"'], sol: [L, l, L * l], echange: true, parle: 'On remplace L par ' + L + ' et _l_ par ' + l },
        { rappel: 'Le périmètre P d’un carré de côté _a_ est donné par la formule :', formule: 'P = 4×a', demande: 'Calcule le périmètre d’un carré de côté ' + c + ' cm.', lignes: ['P = 4×{r1}', 'P = {r2}" cm"'], sol: [c, 4 * c], parle: 'On remplace _a_ par ' + c }
      ][numero - 1];
      return Object.assign(q, { rang: numero, sol: q.sol.map(String) });
    },
    // Code de chaque case.
    codes: function (q, r) {
      let sol = q.sol;
      const n = sol.map(function (s, i) { return MEP.lireNombre(r['r' + (i + 1)] || ''); }), egal = function (i, s) { return n[i].valeur && n[i].valeur.egale(MEP.lireNombre(s).valeur); };
      if (q.echange && egal(0, sol[1]) && egal(1, sol[0])) sol = [sol[1], sol[0]].concat(sol.slice(2));
      return sol.map(function (s, i) {
        const t = r['r' + (i + 1)] || '';
        if (!t.trim()) return 'vide';
        if (!n[i].valeur) return 'ecriture';
        // « 44,0 » est bien l'arrondi au dixième : ce zéro n'est pas compté comme inutile.
        if (q.calcul && i === 1 && /^\d+,0$/.test(t) && !/^0\d/.test(t) && egal(i, s)) return 'juste';
        if (n[i].code === 'zeros' || /^0\d/.test(t)) return 'zeros';
        if (n[i].code && n[i].code !== 'colle') return 'ecriture'; // l'espace des milliers est facultatif
        if (q.calcul && i === 1) { const c = MEP.comparerReels(t, q.calcul, { forme: 'arrondie', rang: 1 }); return ['juste', 'tronque', 'rang'].indexOf(c) >= 0 ? c : 'faux'; }
        return egal(i, s) ? 'juste' : 'faux';
      });
    },
    verifier: function (q, r) {
      const c = exo.codes(q, r), vides = c.filter(function (x) { return x === 'vide'; }).length;
      if (vides) return vides === c.length ? 'vide' : 'incomplet';
      const remarque = c.filter(function (x) { return x in exo.remarques; })[0];
      return remarque || c.filter(function (x) { return x !== 'juste'; })[0] || 'juste';
    },
    fautes: function (q, r) { return exo.codes(q, r).map(function (c, i) { return c === 'juste' ? '' : 'r' + (i + 1); }).filter(Boolean); },
    solution: function (q) { const s = {}; q.sol.forEach(function (x, i) { s['r' + (i + 1)] = x; }); return s; },
    explication: function (q) {
      const L = MEP.litteral5N4;
      return [L.p(q.parle + ' :')].concat(q.lignes.map(function (t) { return MEP.formule(t.replace(/\{r(\d)\}/g, function (m, i) { return q.sol[i - 1]; }), null, { bloc: true }); }));
    },
    consigne: function (q, champ) {
      const L = MEP.litteral5N4;
      return [L.p(q.rappel), L.ligne(q.formule), L.p(q.demande)].concat(q.lignes.map(function (t) { return L.ligne(t, champ); }));
    },
    saisie: function (q) {
      const champs = {};
      q.sol.forEach(function (s, i) { champs['r' + (i + 1)] = { etiquette: i === q.sol.length - 1 ? 'Résultat' : 'Nombre ' + (i + 1), max: 6 }; });
      return { type: 'champs', touches: '1234567890,'.split(''), champs: champs };
    },
    autresJustes: function (q) { return q.calcul && q.sol[1].indexOf(',') < 0 ? [Object.assign(exo.solution(q), { r2: q.sol[1] + ',0' })] : q.echange ? [Object.assign(exo.solution(q), { r1: q.sol[1], r2: q.sol[0] })] : []; },
    exemples: function (q) {
      const f = 'r' + q.sol.length, avec = function (c) { return Object.assign(exo.solution(q), c); }, o = {}, z = {}, v = {}, e = {};
      o[f] = '999'; z[f] = '0' + q.sol[q.sol.length - 1]; v[f] = ''; e[f] = '3,,';      return [[avec(o), 'faux'], [avec(z), 'zeros'], [avec(v), 'incomplet'], [avec(e), 'ecriture'], [avec({ r1: '99' }), 'faux']].concat(q.calcul ? [[avec({ r2: '1,1' }), 'faux']] : [], q.calcul && q.sol[0] === '7' ? [[avec({ r2: '43,9' }), 'tronque'], [avec({ r2: '43,98' }), 'rang']] : []);
    },
    outils: ['calculatrice-scientifique'],
    outilsPour: function (q) { return q.rang === 2 ? ['calculatrice-scientifique'] : []; }, // valeur approchée avec π, comme dans l’original
    calculatrice: { avec: ['π'] },
    figure: function (q, zone) {
      const alt = ['Rectangle de longueur L et de largeur l', 'Cercle de rayon r', 'Triangle rectangle dont les côtés de l’angle droit sont nommés a et b', 'Rectangle de longueur L et de largeur l', 'Carré de côté a'][q.rang - 1];
      const svg = MEP.svg('svg', { viewBox: '0 0 420 270', role: 'img', 'aria-label': alt }, zone);
      const t = function (x, y, s) { MEP.svg('text', { 'class': 'lettre', x: x, y: y, dy: '.35em', style: s === 'L' ? '' : 'font-style:italic' }, svg, s); };
      const p = function (d, c) { MEP.svg('path', { 'class': c || 'forme', d: d }, svg); };
      if (q.rang === 1 || q.rang === 4) { p('M70 70H350V210H70Z'); t(210, 48, 'L'); t(48, 140, 'l'); }
      if (q.rang === 2) { MEP.svg('circle', { 'class': 'forme', cx: 210, cy: 135, r: 110 }, svg); p('M210 135L305 80M205 130l10 10m0-10l-10 10', 'trait'); t(252, 92, 'r'); }
      if (q.rang === 3) { p('M130 30V240H290Z'); p('M130 224H146V240', 'trait'); t(110, 135, 'a'); t(210, 258, 'b'); }
      if (q.rang === 5) { p('M120 40H300V220H120Z'); t(210, 242, 'a'); }
    },
    aide: function (zone) {
      const L = MEP.litteral5N4, svg = MEP.svg('svg', { viewBox: '0 0 420 170', 'class': 'schema', role: 'img', 'aria-label': 'Triangle de côtés d, e et f' }, zone);
      MEP.svg('path', { 'class': 'forme', d: 'M60 140H354L270 28Z' }, svg);
      [[155, 68, 'd'], [207, 157, 'e'], [328, 78, 'f']].forEach(function (c) { MEP.svg('text', { 'class': 'lettre', x: c[0], y: c[1], dy: '.35em', style: 'font-style:italic' }, svg, c[2]); });
      L.aide(zone, ['Dans une formule, chaque lettre désigne une grandeur. On remplace chaque lettre par sa valeur, avec toutes les mesures dans la même unité, puis on calcule.', 'Exemple : le périmètre P de ce triangle est donné par la formule P = _d_ + _e_ + _f_.', 'Si _d_ = 34 cm, _e_ = 42 cm et _f_ = 20 cm :', ['P = 34+42+20'], ['P = 96" cm"']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
