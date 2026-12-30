/*
 * 3N2s4ex1.js — « Facteur commun et calculs astucieux »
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
    id: '3N2s4ex1',
    titre: 'Facteur commun et calculs astucieux',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser'],
    outils: ['calculatrice'],
    get remarques() { return MEP.factoriser3N2.remarques(['dernier', 'calcul']); },
    get messages() { return MEP.factoriser3N2.messages(['ligne1', 'autre1', 'sans_calculer', 'ligne2', 'autre2', 'valeur']); },

    tirer: function (numero, alea) {
      const F = MEP.factoriser3N2, e = function (a, b) { return alea.entier(a, b); }, d = function (a, b, c, f) { return e(a, b) * 10 + e(c || 1, f || 9); }, nom = 'ABCDE'[numero - 1], M = '−';
      let k, t, depart; // k × (somme des termes)
      if (numero === 1) { k = d(2, 8); const a = d(1, 8); t = [a, 100 - a]; depart = k + '×' + a + '+' + k + '×' + (100 - a); }
      else if (numero === 2) { k = d(2, 7, 1, 3); const a = e(3, 9), b = alea.un([20, 30]) + a; t = [b, -a]; depart = b + '×' + k + M + a + '×' + k; }
      else if (numero === 3) { k = d(1, 4); const a = e(2, 8) * 100 + e(12, 92); t = [a, 1000 - a]; depart = k + '×' + a + '+' + (1000 - a) + '×' + k; }
      else if (numero === 4) { k = alea.un([25, 50]); const a = e(12, 19), b = alea.un([40, 80]) + a; t = [b, -a]; depart = k + '×' + b + M + a + '×' + k; }
      else { k = d(3, 7, 2, 9); const a = d(1, 4), b = e(11, 20); t = [100 + a, b, -a - b]; depart = k + '×' + (100 + a) + '+' + k + '×' + b + M + k + '×' + (a + b); }
      const ecrit = t.map(function (n, i) { return n < 0 ? M + -n : (i ? '+' : '') + n; }).join(''), s = t.reduce(function (x, n) { return x + n; }, 0), rond = numero === 1 || numero === 3 || numero === 5;
      return F.question(nom, depart, [
        { n: 'l1', genre: 'astuce', k: k, termes: t, sol: k + '×(' + ecrit + ')', dire: 'Donne l’écriture factorisée de $' + nom + '$.', nom: 'Écriture factorisée', faux: 'ligne1', autre: 'autre1' },
        { n: 'l2', genre: 'produit', k: k, termes: t, sol: k + '×' + s, dire: '$' + nom + '$ est le produit de deux nombres.', nom: 'Produit de deux nombres', faux: 'ligne2', autre: 'autre2' },
        { n: 'r', genre: 'nombre', k: k, termes: t, sol: String(k * s), dire: 'Donne la valeur de $' + nom + '$.', nom: 'Valeur', faux: 'valeur' }
      ], {
        lettres: [], sans: ['²'], avec: [], phrase: 'Calcule $' + nom + '$ astucieusement, en utilisant une factorisation.', note: numero === 1 ? 'On remarque que $' + k + '$ est un facteur commun à chaque produit.' : '',
        dire: '$' + k + '$ est un facteur commun à chaque produit. On le met en facteur, et ' + (rond ? 'la somme entre parenthèses est un nombre rond :' : 'le calcul entre parenthèses devient très simple :'),
        justes: [{ l1: '(' + ecrit + ')×' + k, l2: s + '×' + k }, { l1: k + '(' + ecrit + ')' }].concat(t.length === 2 && t[1] < 0 ? [{ l1: k + '×(' + M + -t[1] + '+' + t[0] + ')' }] : []),
        essais: [[{ l1: depart }, 'autre1'], [{ l1: String(k * s) }, 'dernier'], [{ l2: String(k * s) }, 'dernier'], [{ l1: k + '×' + s }, 'sans_calculer'], [{ l2: k + '×(' + ecrit + ')' }, 'autre2'], [{ r: k + '×' + s }, 'calcul']].concat(t.length === 2 && t[1] < 0 ? [[{ l1: k + '×(' + -t[1] + M + t[0] + ')' }, 'ligne1']] : [])
      });
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Un nombre qui multiplie chaque terme est un facteur commun. On l’écrit une seule fois, devant une parenthèse : $k×a+k×b=k×(a+b)$ et $k×a−k×b=k×(a−b)$.',
        [['G', '12×103−12×3'], ['', '12×(103−3)', '12 est le facteur commun'], ['', '12×100', 'le calcul entre parenthèses est simple'], ['', '1 200']], 'À la première ligne, écris la factorisation sans calculer le contenu des parenthèses.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N2s4factoriser.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.factoriser3N2[nom](q, r); }; });
  ['consigne', 'explication', 'saisie'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, champ) { return MEP.identites3N2[nom](q, champ); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
