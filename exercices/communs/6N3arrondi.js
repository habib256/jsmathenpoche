/*
 * 6N3arrondi.js — troncature et arrondi (6N3s7, exercices 1 et 2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « numeration » et « 6N1decimaux ». Une question : { a, b, rang } pour le nombre a (b = 1) ou le quotient a ÷ b.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const BLANC = String.fromCharCode(160);
  const AU = ['à l’unité', 'au dixième', 'au centième', 'au millième'];
  const CHIFFRES = ['unités', 'dixièmes', 'centièmes', 'millièmes', 'dix-millièmes'];
  const PREMIERS = [3, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

  const A = MEP.arrondir = {
    AU: AU,
    // Calcul exact : a × 10^rang ÷ b, en nombres entiers.
    valeur: function (q, rang, arrondi) {
      const a = MEP.nb(q.a), deux = BigInt(2), haut = a.entier * BigInt('1' + '0'.repeat(rang)), bas = BigInt(q.b) * BigInt('1' + '0'.repeat(a.decimales));
      return MEP.decimal(arrondi ? (deux * haut + bas) / (deux * bas) : haut / bas, rang);
    },
    chiffre: function (q, rang) { return Number(A.valeur(q, rang, false).entier % BigInt(10)); },
    ecrire: function (x, rang) { return x.texte(rang).split(BLANC).join(' '); },

    /* ---------- Tirages ---------- */

    // Un entier sans zéro final ni deux zéros de suite, puis la virgule : il reste plus de chiffres décimaux que le rang demandé.
    nombre: function (alea, min, max, decimales, rang) {
      let n;
      do n = String(alea.entier(min, max)); while (/00|0$/.test(n));
      return MEP.decimal(Number(n), Math.max(rang + 1, alea.un(decimales))).texte(0, false);
    },
    // Quotient supérieur à 1 dont la division ne s'arrête pas : a a au plus « virgules » décimales, b = nombre premier × facteur.
    quotient: function (alea, min, max, virgules, premiers, facteurs, limite, rang) {
      let a, b, d;
      do {
        a = alea.entier(min, max); d = alea.entier(0, virgules); b = alea.un(PREMIERS.slice(0, premiers)) * alea.entier(1, facteurs);
      } while (b >= limite[0] || a <= b * Math.pow(10, d) || a >= limite[1] * b * Math.pow(10, d) || a * 100000 % b === 0);
      return { a: MEP.decimal(a, d).texte(0, false), b: b, rang: rang };
    },

    /* ---------- Réponses ---------- */

    // Les zéros à la fin sont permis jusqu'au rang demandé : 4,50 pour une valeur au centième.
    lire: function (texte, rang) {
      const lu = MEP.decimaux.lire(texte), t = texte.trim();
      if (lu.code === 'zeros' && !/^0[\d ]/.test(t) && (t.split(',')[1] || '').replace(/ /g, '').length <= rang) return { code: '', valeur: lu.valeur };
      return lu;
    },

    /* ---------- Affichage ---------- */

    nom: function (q) { return q.b === 1 ? 'du nombre ' + MEP.nb(q.a).texte() : 'du quotient de ' + MEP.nb(q.a).texte() + ' par ' + q.b; },
    ecriture: function (q) { return MEP.nb(q.a).texte() + (q.b === 1 ? '' : ' ÷ ' + q.b); },
    debut: function (q) { // écriture utile : deux chiffres de plus que le rang pour un quotient
      if (q.b === 1) return MEP.nb(q.a).texte();
      return A.valeur(q, q.rang + 2, false).texte(q.rang + 2) + '…';
    },
    expliquerTroncature: function (q) {
      return 'Troncature ' + AU[q.rang] + ' : on garde les chiffres jusqu’à celui des ' + CHIFFRES[q.rang] + ' et on supprime les suivants. ' + A.debut(q) + ' donne ' + A.valeur(q, q.rang, false).texte(q.rang) + '.';
    },
    expliquerArrondi: function (q) {
      const c = A.chiffre(q, q.rang + 1);
      return 'Arrondi ' + AU[q.rang] + ' : dans ' + A.debut(q) + ', le chiffre des ' + CHIFFRES[q.rang + 1] + ' est ' + c + '. ' +
        (c < 5 ? 'Il est plus petit que 5 : on garde la valeur inférieure, ' : c === 5 ? 'C’est un 5 : on prend la valeur supérieure, ' : 'Il est plus grand que 5 : on prend la valeur supérieure, ') + A.valeur(q, q.rang, true).texte(q.rang) + '.';
    },
    // Division posée, déjà remplie.
    division: function (q, decimales) {
      const op = MEP.divisionPosee(MEP.nb(q.a), q.b, { decimales: decimales });
      return op.dessin(function (nom) { return h('span', { 'class': 'pose' }, op.solution[nom]); });
    },
    aide: function (zone) {
      const l = function (t) { return h('li', {}, t); }, fort = function (t) { return h('strong', {}, t); };
      zone.append(h('p', {}, 'Exemple : à la calculatrice, 1' + BLANC + '269,64 ÷ 22 = 57,710909…'),
        h('p', {}, [fort('Troncature'), ' : on coupe après le chiffre demandé.']),
        h('ul', {}, [l('à l’unité : 57'), l('au dixième : 57,7'), l('au millième : 57,710')]),
        h('p', {}, [fort('Arrondi'), ' : on cherche la valeur la plus proche. On regarde le chiffre qui suit le chiffre demandé.']),
        h('ul', {}, [l('S’il vaut 0, 1, 2, 3 ou 4, on garde la valeur inférieure.'), l('S’il vaut 5, 6, 7, 8 ou 9, on prend la valeur supérieure.')]),
        h('ul', {}, [l('à l’unité : 57,7… Le chiffre suivant est 7, l’arrondi est 58.'), l('au dixième : 57,71… Le chiffre suivant est 1, l’arrondi est 57,7.'), l('au millième : 57,7109… Le chiffre suivant est 9, l’arrondi est 57,711.')]),
        h('p', {}, 'Si le nombre est juste au milieu, on choisit toujours la valeur supérieure : l’arrondi de 2,5 à l’unité est 3.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
