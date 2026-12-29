/*
 * 5N4s1ex2.js — « Remplacer dans une formule »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const texte = function (zone) { return function (x, y, t) { MEP.svg('text', { 'class': 'lettre', x: x, y: y, dy: '.35em', style: 'font-style:italic' }, zone, t); }; };
  const italique = function (t) { return t.split('_').map(function (s, i) { return i % 2 ? MEP.html('em', {}, s) : s; }); }; // « _l_ » : l en italique

  const BLANC = String.fromCharCode(160), coller = function (t) { return t.replace(/ = /g, BLANC + '=' + BLANC).replace(/ cm/g, BLANC + 'cm'); }; // mesures sans coupure

  // Par question : formule rappelée, tirage, phrase, propositions (la première est la bonne), remplacement expliqué, dessin.
  const QUESTIONS = [
    {
      rappel: ['Le périmètre P d’un rectangle de longueur _L_ et de largeur _l_ est donné par la formule :', 'P = 2 × (_L_ + _l_)'],
      tirer: function (alea) { const l = alea.entier(3, 12); return { l: l, L: l + alea.entier(1, 10) }; },
      demande: function (v) { return 'Choisis le calcul qui donne le périmètre P, en cm, d’un rectangle de longueur ' + v.L + ' cm et de largeur ' + v.l + ' cm.'; },
      choix: function (v) {
        return ['P = 2 × (' + v.L + ' + ' + v.l + ')', 'P = 2 × ' + v.L + ' + ' + v.l, 'P = 2 × ' + v.l + ' + ' + v.L, 'P = ' + v.L + ' × (2 + ' + v.l + ')', 'P = ' + v.L + ' + ' + v.l + ' × 2', 'P = ' + v.l + ' + (' + v.L + ' × 2)'];
      },
      noms: ['L', 'l'],
      alt: 'Rectangle de longueur L et de largeur l',
      dessin: function (svg, t) { MEP.svg('path', { 'class': 'forme', d: 'M70 70H350V210H70Z' }, svg); t(210, 48, 'L'); t(48, 140, 'l'); }
    },
    {
      rappel: ['L’aire A d’un triangle rectangle dont les côtés perpendiculaires mesurent _a_ et _b_ est donnée par la formule :', 'A = (_a_ × _b_) ÷ 2'],
      tirer: function (alea) { const b = alea.entier(3, 9); return { a: b + alea.entier(1, 6), b: b }; },
      demande: function (v) { return 'Choisis le calcul qui donne l’aire A, en cm², d’un triangle rectangle dont les côtés de l’angle droit mesurent ' + v.a + ' cm et ' + v.b + ' cm.'; },
      choix: function (v) {
        return ['A = (' + v.a + ' × ' + v.b + ') ÷ 2', 'A = ' + v.b + ' ÷ (2 × ' + v.a + ')', 'A = ' + v.b + ' ÷ (' + v.a + ' × 2)', 'A = (' + v.a + ' ÷ ' + v.b + ') × 2', 'A = ' + v.a + ' ÷ (' + v.b + ' × 2)', 'A = (' + v.a + ' + ' + v.b + ') ÷ 2'];
      },
      noms: ['a', 'b'],
      alt: 'Triangle rectangle dont les côtés de l’angle droit sont nommés a et b',
      dessin: function (svg, t) { MEP.svg('path', { 'class': 'forme', d: 'M130 30V240H290Z' }, svg); MEP.svg('path', { 'class': 'trait', d: 'M130 224H146V240' }, svg); t(110, 135, 'a'); t(210, 260, 'b'); }
    },
    {
      rappel: ['L’aire A d’un trapèze de petite base _b_, de grande base _B_ et de hauteur _h_ est donnée par la formule :', 'A = (_b_ + _B_) × _h_ ÷ 2'],
      tirer: function (alea) {
        let v;
        do { const b = alea.entier(3, 12); v = { b: b, B: b + alea.entier(1, 7), h: alea.entier(3, 11) }; } while (v.h === v.b || v.h === v.B);
        return v;
      },
      demande: function (v) { return 'Choisis le calcul qui donne l’aire A, en cm², d’un trapèze de petite base ' + v.b + ' cm, de grande base ' + v.B + ' cm et de hauteur ' + v.h + ' cm.'; },
      choix: function (v) {
        return ['A = (' + v.b + ' + ' + v.B + ') × ' + v.h + ' ÷ 2', 'A = (' + v.b + ' + ' + v.h + ') × ' + v.B + ' ÷ 2', 'A = (' + v.h + ' + ' + v.B + ') × ' + v.b + ' ÷ 2', 'A = (' + v.b + ' + ' + v.B + ') ÷ ' + v.h + ' × 2',
          'A = (' + v.h + ' + ' + v.B + ') ÷ ' + v.b + ' × 2', 'A = (' + v.b + ' + ' + v.h + ') ÷ ' + v.B + ' × 2'];
      },
      noms: ['b', 'B', 'h'],
      alt: 'Trapèze de petite base b, de grande base B et de hauteur h',
      dessin: function (svg, t) {
        MEP.svg('path', { 'class': 'forme', d: 'M190 50H260L330 230H60Z' }, svg);
        MEP.svg('path', { 'class': 'trait', d: 'M250 50V230M250 216H236V230' }, svg);
        t(225, 30, 'b'); t(195, 252, 'B'); t(232, 140, 'h');
      }
    },
    {
      rappel: ['La formule de la distributivité est :', '_k_ × (_a_ + _b_) = _k_ × _a_ + _k_ × _b_'],
      tirer: function (alea) { const n = alea.parmi(3, exo.NOMBRES); return { k: n[0], a: n[1], b: n[2] }; },
      demande: function (v) { return 'Choisis le calcul qui correspond au développement du produit ' + v.k + ' × (' + v.a + ' + ' + v.b + ').'; },
      choix: function (v) {
        return [v.k + ' × ' + v.a + ' + ' + v.k + ' × ' + v.b, v.k + ' × ' + v.a + ' + ' + v.b, v.a + ' + ' + v.b + ' × ' + v.k, v.k + ' × ' + v.a + ' + ' + v.b + ' × ' + v.a, v.a + ' × ' + v.b + ' + ' + v.k + ' × ' + v.b, v.k + ' × ' + v.b + ' + ' + v.a];
      },
      noms: ['k', 'a', 'b']
    },
    {
      rappel: ['L’aire A de la partie bleue de la figure est donnée par la formule :', 'A = _l_ × (_L_ − _a_)'],
      // l et a sont plus petits que L. Aucune autre proposition ne donne le même résultat.
      tirer: function (alea) {
        let v;
        do v = { L: alea.entier(4, 98), l: alea.entier(2, 97), a: alea.entier(2, 97) };
        while (v.l >= v.L || v.a >= v.L || v.l === v.a || v.a * (v.L + v.l) === 2 * v.l * v.L);
        return v;
      },
      demande: function (v) { return 'Choisis le calcul qui donne l’aire de la partie bleue, en cm², pour _L_ = ' + v.L + ' cm, _l_ = ' + v.l + ' cm et _a_ = ' + v.a + ' cm.'; },
      choix: function (v) {
        return ['A = ' + v.l + ' × (' + v.L + ' − ' + v.a + ')', 'A = ' + v.l + ' × ' + v.L + ' − ' + v.a, 'A = ' + v.l + ' × (' + v.a + ' − ' + v.L + ')', 'A = ' + v.L + ' × (' + v.a + ' − ' + v.l + ')', 'A = ' + v.a + ' × (' + v.l + ' − ' + v.L + ')', 'A = ' + v.l + ' − (' + v.L + ' × ' + v.a + ')'];
      },
      noms: ['l', 'L', 'a'],
      alt: 'Grand rectangle de longueur L et de largeur l. On lui enlève, à droite, une bande de largeur a. Le reste est bleu.',
      dessin: function (svg, t) {
        MEP.svg('path', { 'class': 'forme', d: 'M280 80H350V220H280Z', style: 'fill:#fff' }, svg);
        MEP.svg('path', { 'class': 'forme', d: 'M70 80H280V220H70Z', style: 'fill:#9cc3ea' }, svg);
        MEP.svg('path', { 'class': 'trait', d: 'M190 50H70l10-6m-10 6l10 6M230 50H350l-10-6m10 6l-10 6M280 240H350M290 234l-10 6l10 6M340 234l10 6l-10 6' }, svg);
        t(210, 50, 'L'); t(48, 150, 'l'); t(315, 262, 'a');
      }
    }
  ];

  const exo = {
    id: '5N4s1ex2',
    titre: 'Remplacer dans une formule',
    questions: 5,
    essais: 1,
    modules: ['figures'],
    remarques: { vide: 'Il faut choisir un calcul !' },
    NOMBRES: Array.from({ length: 97 }, function (x, i) { return i + 2; }), // de 2 à 98
    tirer: function (numero, alea) { return { rang: numero - 1, valeurs: QUESTIONS[numero - 1].tirer(alea), ordre: alea.melange(['0', '1', '2', '3', '4', '5']) }; },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === '0' ? 'juste' : 'faux'; },
    solution: function () { return '0'; },
    explication: function (q) {
      const f = QUESTIONS[q.rang], v = q.valeurs, l = f.noms.map(function (n) { return '_' + n + '_ par ' + v[n]; });
      const bonne = (q.rang === 3 ? v.k + ' × (' + v.a + ' + ' + v.b + ') = ' : '') + f.choix(v)[0];
      return italique('Dans la formule, on remplace ' + l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1] + ' : ' + bonne + '.');
    },
    consigne: function (q) {
      const f = QUESTIONS[q.rang], h = MEP.html;
      return [h('p', {}, italique(f.rappel[0])), h('p', {}, h('strong', {}, italique(f.rappel[1]))), h('p', {}, italique(coller(f.demande(q.valeurs))))];
    },
    saisie: { type: 'choix', choix: function (q) {
      const c = QUESTIONS[q.rang].choix(q.valeurs);
      return q.ordre.map(function (n) { return [n, c[n].replace(/ /g, BLANC)]; });
    } },
    exemples: function () { return ['1', '2', '3', '4', '5'].map(function (n) { return [n, 'faux']; }); },
    figure: function (q, zone) {
      const f = QUESTIONS[q.rang];
      if (!f.dessin) { zone.hidden = true; return; }
      const svg = MEP.svg('svg', { viewBox: '0 0 420 280', role: 'img', 'aria-label': f.alt }, zone);
      f.dessin(svg, texte(svg));
    },
    aide: function (zone) {
      const h = MEP.html, p = function (t) { return h('p', {}, italique(t)); };
      const svg = MEP.svg('svg', { viewBox: '0 0 420 170', 'class': 'schema', role: 'img', 'aria-label': 'Triangle de côtés a, b et c' }, null), t = texte(svg);
      MEP.svg('path', { 'class': 'forme', d: 'M60 140H354L270 28Z' }, svg);
      t(155, 68, 'a'); t(207, 157, 'b'); t(328, 78, 'c');
      zone.append(p('Dans une formule, chaque lettre désigne une grandeur. Pour utiliser la formule, on remplace chaque lettre par sa valeur. On garde les signes et les parenthèses.'), svg,
        p('Exemple : le périmètre P de ce triangle est donné par la formule ' + 'P = _a_ + _b_ + _c_.'.replace(/ /g, BLANC)),
        p('Si _a_ = 34 cm, _b_ = 42 cm et _c_ = 20 cm, on remplace : P = 34 + 42 + 20. Le périmètre est 96 cm.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
