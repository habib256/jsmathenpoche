/*
 * 3N2s4ex2.js — « Calcul remarquable pour une différence entre carrés »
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
    id: '3N2s4ex2',
    titre: 'Calcul remarquable pour une différence entre carrés',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser'],
    outils: ['calculatrice'],
    get remarques() { return MEP.factoriser3N2.remarques(['dernier', 'calcul']); },
    get messages() { return MEP.factoriser3N2.messages(['ligne1', 'autre1', 'sans_calculer', 'ligne2', 'autre2', 'valeur']); },

    tirer: function (numero, alea) {
      const F = MEP.factoriser3N2, nom = 'ABCDE'[numero - 1], M = '−';
      let a, b;
      if (numero === 1) { const k = alea.entier(1, 9); a = 50 + k; b = 50 - k; }
      else if (numero === 2) { b = alea.entier(2, 9); a = 100 + b; }
      else if (numero === 3) { const n = alea.entier(6, 9) * 10; a = n + 5; b = n - 5; }
      else if (numero === 4) { a = alea.entier(3, 9) * 10; b = a - 1; }
      else { const t = alea.un([[125, 4], [250, 2], [25, alea.un([2, 4, 8])]]); a = t[0] + t[1]; b = t[0] - t[1]; }
      const p = a + b, m = a - b, f = { facteurs: [[a, b], [a, -b]] }, ligne = function (o) { return Object.assign(o, f); }, mal = '(' + a + M + b + ')²';
      return F.question(nom, a + '²' + M + b + '²', [
        ligne({ n: 'l1', genre: 'astuce', sol: '(' + a + '+' + b + ')×(' + a + M + b + ')', dire: 'Écris $' + nom + '$ sous la forme d’un produit.', nom: 'Produit', faux: 'ligne1', autre: 'autre1' }),
        ligne({ n: 'l2', genre: 'produit', sol: p + '×' + m, dire: '$' + nom + '$ est le produit de deux nombres.', nom: 'Produit de deux nombres', faux: 'ligne2', autre: 'autre2' }),
        ligne({ n: 'r', genre: 'nombre', sol: String(p * m), dire: 'Donne la valeur de $' + nom + '$.', nom: 'Valeur', faux: 'valeur' })
      ], {
        lettres: [], avec: [], phrase: 'Calcule $' + nom + '$ astucieusement, en utilisant une factorisation.', note: numero === 1 ? 'On rappelle que $a²−b²=(a+b)(a−b)$.' : '',
        dire: '$' + nom + '$ est une différence de deux carrés. On utilise $a²−b²=(a+b)(a−b)$ avec $a=' + a + '$ et $b=' + b + '$ :',
        justes: [{ l1: '(' + a + M + b + ')(' + a + '+' + b + ')', l2: m + '×' + p }],
        essais: [[{ l1: a + '×' + a + M + b + '×' + b }, 'autre1'], [{ l1: String(p * m) }, 'dernier'], [{ l2: String(p * m) }, 'dernier'], [{ l1: p + '×' + m }, 'sans_calculer'], [{ l2: '(' + a + '+' + b + ')×(' + a + M + b + ')' }, 'autre2'], [{ r: p + '×' + m }, 'calcul']].concat(m === 1 ? [] : [[{ l1: mal }, 'ligne1']])
      });
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Une différence de deux carrés se transforme en un produit : $a²−b²=(a+b)(a−b)$. Le calcul devient souvent très simple.',
        [['G', '38²−28²'], ['', '(38+28)×(38−28)', 'on écrit un produit'], ['', '66×10', 'c’est le produit de deux nombres'], ['', '660']], 'Attention : $38²−28²$ n’est pas égal à $(38−28)²$.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N2s4factoriser.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.factoriser3N2[nom](q, r); }; });
  ['consigne', 'explication', 'saisie'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, champ) { return MEP.identites3N2[nom](q, champ); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
