/*
 * 4N5s6ex2.js — « Problèmes complexes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Un problème par question. x est l'inconnue ; r1 et r2 : les nombres à écrire. Chaque tirage garantit des solutions entières et positives.
  const PROBLEMES = {
    1: {
      noms: ['Ce que j’ai, en euros', 'Ce que tu as, en euros'],
      tirer: function (alea) {
        let q, haut;
        do {
          q = { a: alea.entier(20, 219), b: alea.entier(10, 109), c: alea.entier(2, 9) };
          haut = q.a * q.c - q.b * q.c - q.b;
          q.x = haut / (q.c - 1);
        } while (haut % (q.c - 1) !== 0 || q.x <= q.a);
        return q;
      },
      reponses: function (q) { return [q.x, q.x - q.a]; },
      texte: function (q) { return ['J’ai ' + q.a + ' € de plus que toi. Si je te donne ' + q.b + ' €, alors j’aurai ' + q.c + ' fois plus d’argent que toi. Combien avons-nous chacun ?', 'J’ai {r1} €.', 'Tu as {r2} €.']; },
      dire: function (q) {
        const d = q.b - q.a, e = d ? 'x ' + MEP.eq.op(d) : 'x', k = q.c * d, h = q.a * q.c - q.b * q.c - q.b;
        return ['On note $x$ la somme d’argent, en euros, que j’ai. Tu as $x − ' + q.a + '$.', 'Si je te donne ' + q.b + ' €, il me reste $x − ' + q.b + '$ et tu as $' + e + '$.',
          'D’où l’équation : $x − ' + q.b + ' = ' + q.c + (d ? '(' + e + ')' : 'x') + '$, donc $x − ' + q.b + ' = ' + q.c + 'x' + (d ? ' ' + MEP.eq.op(k) : '') + '$.',
          q.c === 2 ? 'D’où $x = ' + q.x + '$.' : 'D’où $' + (q.c - 1) + 'x = ' + h + '$ et $x = {' + h + '/' + (q.c - 1) + '} = ' + q.x + '$.',
          'J’ai ' + q.x + ' € et tu as ' + (q.x - q.a) + ' €.'];
      }
    },
    2: {
      noms: ['Aire du rectangle initial, en centimètres carrés'],
      tirer: function (alea) {
        let q, haut, bas;
        do {
          q = { a: alea.entier(2, 9), b: alea.entier(1, 10), c: alea.entier(2, 9), d: alea.entier(2, 99) };
          haut = q.d - 2 * q.b * q.c - 2 * q.b;
          bas = 2 * q.c - 2 * q.a;
          q.x = bas ? haut / bas : 0;
        } while (!(q.x > 0) || haut % bas !== 0 || q.a * q.x >= q.c * q.x + q.b * q.c);
        return q;
      },
      reponses: function (q) { return [q.a * q.x * q.x]; },
      texte: function (q) {
        return ['Un rectangle est ' + q.a + ' fois plus long que large. On augmente sa largeur de ' + q.b + ' cm, et aussi sa longueur, pour qu’il devienne ' + q.c + ' fois plus long que large. Son périmètre augmente alors de ' + q.d + ' cm.',
          'Quelle est l’aire du rectangle initial ?', 'Aire : {r1} cm²'];
      },
      dire: function (q) {
        const bc = q.b * q.c, haut = Math.abs(q.d - 2 * bc - 2 * q.b), bas = Math.abs(2 * q.c - 2 * q.a);
        return ['On note $x$ la largeur, en centimètres, du rectangle initial. Sa longueur est $' + q.a + 'x$.', 'Le nouveau rectangle a pour largeur $x + ' + q.b + '$ et pour longueur $' + q.c + '(x + ' + q.b + ')$, c’est-à-dire $' + q.c + 'x + ' + bc + '$.',
          'D’où l’équation : $2(x + ' + q.b + ' + ' + q.c + 'x + ' + bc + ') = 2(x + ' + q.a + 'x) + ' + q.d + '$.', 'Donc $' + (2 * q.c + 2) + 'x + ' + (2 * q.b + 2 * bc) + ' = ' + (2 * q.a + 2) + 'x + ' + q.d + '$.',
          'D’où $' + bas + 'x = ' + haut + '$ et $x = {' + haut + '/' + bas + '} = ' + q.x + '$.', 'La largeur est ' + q.x + ' cm, la longueur ' + q.a * q.x + ' cm. Aire : $' + q.x + ' × ' + q.a * q.x + ' = ' + MEP.nb(q.a * q.x * q.x).texte() + '$ cm².'];
      }
    },
    3: {
      noms: ['Nombre de poules', 'Nombre de lapins'],
      tirer: function (alea) {
        let q;
        do {
          q = { a: alea.entier(50, 249), b: alea.entier(100, 499) };
          q.x = (4 * q.a - q.b) / 2;
        } while (q.b % 2 || q.x <= 5 || q.x >= q.a - 5);
        return q;
      },
      reponses: function (q) { return [q.x, q.a - q.x]; },
      texte: function (q) { return ['Dans la cour d’une ferme, il y a des poules et des lapins. J’ai compté ' + q.a + ' têtes et ' + q.b + ' pattes. Combien y a-t-il de poules ? Combien y a-t-il de lapins ?', 'Nombre de poules : {r1}', 'Nombre de lapins : {r2}']; },
      dire: function (q) {
        const h = 4 * q.a - q.b;
        return ['On note $x$ le nombre de poules. Il y a $' + q.a + ' − x$ lapins.', 'Une poule a 2 pattes et un lapin en a 4, d’où l’équation : $2x + 4(' + q.a + ' − x) = ' + q.b + '$.', 'Donc $2x + ' + 4 * q.a + ' − 4x = ' + q.b + '$.',
          'D’où $2x = ' + 4 * q.a + ' − ' + q.b + ' = ' + h + '$ et $x = {' + h + '/2} = ' + q.x + '$.', 'Il y a ' + q.x + ' poules et $' + q.a + ' − ' + q.x + ' = ' + (q.a - q.x) + '$ lapins.'];
      }
    },
    4: {
      noms: ['Nombre de pièces de 2 euros', 'Nombre de billets de 5 euros'],
      tirer: function (alea) {
        let q;
        do {
          q = { a: alea.entier(100, 499), b: alea.entier(50, 249) };
          q.x = (5 * q.b - q.a) / 3;
        } while ((5 * q.b - q.a) % 3 !== 0 || q.x <= 5 || q.x + 5 >= q.b);
        return q;
      },
      reponses: function (q) { return [q.x, q.b - q.x]; },
      texte: function (q) { return ['J’ai ' + q.a + ' € en pièces de 2 € et en billets de 5 €. J’ai ' + q.b + ' pièces et billets en tout. Combien ai-je de pièces de 2 € et de billets de 5 € ?', 'Nombre de pièces de 2 € : {r1}', 'Nombre de billets de 5 € : {r2}']; },
      dire: function (q) {
        const h = 5 * q.b - q.a;
        return ['On note $x$ le nombre de pièces de 2 €. Il y a $' + q.b + ' − x$ billets de 5 €.', 'D’où l’équation : $2x + 5(' + q.b + ' − x) = ' + q.a + '$, donc $2x + ' + 5 * q.b + ' − 5x = ' + q.a + '$.',
          'D’où $3x = ' + 5 * q.b + ' − ' + q.a + ' = ' + h + '$ et $x = {' + h + '/3} = ' + q.x + '$.', 'J’ai ' + q.x + ' pièces de 2 € et $' + q.b + ' − ' + q.x + ' = ' + (q.b - q.x) + '$ billets de 5 €.'];
      }
    },
    5: {
      noms: ['Montant total, en euros'],
      tirer: function (alea) {
        let q;
        do {
          q = { a: 50 * alea.entier(1, 19), b: 10 * alea.entier(5, 100), c: 10 * alea.entier(5, 100) };
          q.x = (q.b + q.c) / 50;
        } while ((q.b + q.c) % 50 || q.x <= 2 || q.x >= 20);
        return q;
      },
      reponses: function (q) { return [q.x * q.a + q.b]; },
      texte: function (q) {
        const t = function (n) { return MEP.nb(n).texte(); };
        return ['Plusieurs personnes ont gagné de l’argent et doivent le partager équitablement. Si on donne ' + q.a + ' € à chacune, il reste ' + t(q.b) + ' € à partager. Mais il manquerait ' + t(q.c) + ' € pour pouvoir donner ' + t(q.a + 50) + ' € à chacune.',
          'Quel est le montant total de la somme à partager ?', 'Montant total : {r1} €'];
      },
      dire: function (q) {
        const t = function (n) { return MEP.nb(n).texte(); }, d = q.a + 50, g = q.a + 'x + ' + t(q.b), e = t(d) + 'x − ' + t(q.c);
        return ['On note $x$ le nombre de personnes. La somme gagnée est égale à $' + g + '$, et aussi à $' + e + '$.', 'D’où l’équation : $' + g + ' = ' + e + '$.', 'Donc $50x = ' + t(q.b + q.c) + '$ et $x = {' + t(q.b + q.c) + '/50} = ' + q.x + '$.',
          'Il y a ' + q.x + ' personnes. La somme est égale à $' + q.a + ' × ' + q.x + ' + ' + t(q.b) + ' = ' + t(q.x * q.a + q.b) + '$ €.'];
      }
    }
  };

  const exo = {
    id: '4N5s6ex2',
    titre: 'Problèmes complexes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/4N5ecriture'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter la zone de saisie !', incomplet: 'Il faut compléter les deux zones de saisie !', ecriture: 'Ton nombre est mal écrit !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) { return Object.assign({ rang: numero }, PROBLEMES[numero].tirer(alea)); },
    verifier: function (q, r) {
      const bons = PROBLEMES[q.rang].reponses(q), donnees = bons.map(function (n, i) { return r['r' + (i + 1)]; }), vides = donnees.filter(function (t) { return !t.trim(); }).length;
      if (vides) return bons.length > 1 ? 'incomplet' : 'vide';
      const lus = donnees.map(function (t) { return MEP.lireNombre(t).valeur; });
      if (lus.indexOf(null) >= 0) return 'ecriture';
      return bons.every(function (n, i) { return lus[i].egale(n); }) ? 'juste' : 'faux';
    },
    solution: function (q) { const s = {}; PROBLEMES[q.rang].reponses(q).forEach(function (n, i) { s['r' + (i + 1)] = MEP.saisi(n); }); return s; },
    explication: function (q) { return MEP.eq.blocs(PROBLEMES[q.rang].dire(q)); },
    // Après une bonne réponse aussi, la correction détaillée se montre, comme dans l'original (corriger n'est appelé qu'après un échec).
    figure: function (q, zone) {
      const detail = exo.detail;
      let echec = false;
      zone.hidden = true; // pas de figure : la correction se place sous la question
      return {
        corriger: function () { echec = true; },
        bloquer: function () { if (!echec) detail.append(MEP.html('p', {}, 'Voici une correction détaillée :'), MEP.html('div', {}, exo.explication(q))); }
      };
    },
    consigne: function (q, champ) { return PROBLEMES[q.rang].texte(q).map(function (t) { return MEP.eq.para(t.replace(/ (€|cm²?)(?![a-zà-ÿ])/g, MEP.eq.BLANC + '$1'), champ); }).concat(exo.detail = MEP.html('div')); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 8, champs: function (q) { const c = {}; PROBLEMES[q.rang].noms.forEach(function (n, i) { c['r' + (i + 1)] = { etiquette: n }; }); return c; } },
    exemples: function (q) { return [[Object.assign({}, exo.solution(q), { r1: '4,' }), 'ecriture']]; },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(E.liste([
        'Choisis l’inconnue : note $x$ un des nombres cherchés, et écris ce qu’il représente.',
        'Exprime les autres nombres de l’énoncé en fonction de $x$.',
        'Trouve deux expressions égales : c’est l’équation.',
        'Résous l’équation, puis réponds à la question posée. Vérifie avec l’énoncé.'
      ], true), E.para('Exemple : Léa a 12 € de plus que Tom. Ensemble, ils ont 40 €. On note $x$ la somme de Tom, en euros. Léa a $x + 12$.'),
      E.para('L’équation est $x + (x + 12) = 40$, donc $2x = 28$ et $x = 14$. Tom a 14 € et Léa a 26 €. Vérification : $14 + 26 = 40$.'),
      E.para('Attention : la valeur de $x$ n’est pas toujours la réponse demandée.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
