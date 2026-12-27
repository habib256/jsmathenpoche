/*
 * 6N2calcul.js — ce que partagent les exercices de calcul mental du chapitre 6N2
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const h = function (b, a, c) { return MEP.html(b, a, c); };
  // Un nombre comme « 62 700 » ne doit pas être coupé en fin de ligne.
  const coller = function (t) { return typeof t === 'string' ? t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + String.fromCharCode(160)) : t; };
  const p = function (t) { return h('p', {}, [].concat(t).map(coller)); };
  const texte = function (n) { return MEP.nb(n).texte(); };

  MEP.calcul = {
    texte: texte,
    // Réponse écrite en chiffres seulement (le pavé n'a pas d'espace).
    verifier: function (reponse, attendu) {
      if (!reponse) return 'vide';
      if (/^0\d/.test(reponse)) return 'zeros';
      return MEP.nb(reponse).egale(attendu) ? 'juste' : 'faux';
    },
    // Champ qui sépare lui-même les classes pendant la frappe.
    grouper: function (chiffres) { return h('span', {}, chiffres ? chiffres.replace(/\B(?=(\d{3})+$)/g, String.fromCharCode(160)) : String.fromCharCode(160)); },
    exemples: function (attendu) { return [['0' + attendu, 'zeros'], [String(attendu + 1), 'faux']]; },
    exemplesEspaces: function (attendu) {
      const e = [[MEP.saisi(attendu + 1), 'faux']];
      if (attendu > 999) e.push([String(attendu), 'ecriture']);
      if (String(attendu).length % 3) e.push(['0' + MEP.saisi(attendu), 'zeros']);
      return e;
    },

    // Dix couples : le premier nombre prend les valeurs 1 à 10 dans le désordre, le second va de 2 à 10.
    tables: function (alea) {
      return alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).map(function (a) { return [a, alea.entier(2, 10)]; });
    },
    // Dix opérations mêlées : l'opération est fixée question par question.
    melange: function (alea) {
      return MEP.calcul.tables(alea).map(function (t, i) {
        const a = t[0], b = t[1], n = i + 1, c = alea.entier(10, 20);
        if (n === 1) return { op: '+', termes: [c, a, b], resultat: a + b + c };
        if (n === 5) return { op: '+', termes: [a, c, b], resultat: a + b + c };
        if (n === 8) return { op: '+', termes: [a, b, c], resultat: a + b + c };
        if (n === 2 || n === 6 || n === 9) {
          const d = [5, 7, 9, 11, 13, 14, 16, 18, 20][b - 2];
          return { op: '−', termes: [a + 20, d], resultat: a + 20 - d };
        }
        if (n === 4) return { op: '÷', termes: [a * b, b], resultat: a };
        return { op: '×', termes: [a, b], resultat: a * b };
      });
    },
    expliquerMelange: function (q) {
      const fin = q.op === '÷' ? ', car ' + q.resultat + ' × ' + q.termes[1] + ' = ' + q.termes[0]
        : q.op === '−' ? ', car ' + q.resultat + ' + ' + q.termes[1] + ' = ' + q.termes[0] : '';
      return q.termes.join(' ' + q.op + ' ') + ' = ' + q.resultat + fin + '.';
    },

    // Produits par 10, 100, 1 000… b : [plus petit exposant, plus grand, plus petit nombre, plus grand, nombre de facteurs]
    tirerPuissances: function (b, alea) {
      const puissances = [], nombre = alea.entier(b[2], b[3]);
      while (puissances.length < b[4] - 1) puissances.push(Math.pow(10, alea.entier(b[0], b[1])));
      return { nombre: nombre, puissances: puissances, facteurs: alea.melange(puissances.concat(nombre)) };
    },
    produit: function (q) { return q.facteurs.reduce(function (x, f) { return x * f; }, 1); },
    expliquerPuissances: function (q) {
      const total = q.puissances.reduce(function (x, f) { return x * f; }, 1), n = texte(q.nombre);
      return (q.puissances.length > 1 ? q.puissances.map(texte).join(' × ') + ' = ' + texte(total) + '. ' : '') +
        'Chaque chiffre de ' + n + ' prend une valeur ' + texte(total) + ' fois plus grande : ' + n + ' × ' + texte(total) + ' = ' + texte(q.nombre * total) + '.';
    },

    // Opération à trous : la phrase, avec le champ à la place du nombre cherché.
    trous: function (consigne, termes, place, op, resultat, champ) {
      const ligne = [];
      termes.forEach(function (t, i) { ligne.push(i ? ' ' + op + ' ' : '', i === place ? champ('reponse') : texte(t)); });
      return [p(consigne), h('p', {}, ligne.concat(' = ' + texte(resultat)))];
    },

    /* ---------- Aides : exemples pris hors des tirages ---------- */

    presentation: function (zone, titre, phrase, exemple) {
      zone.append(h('h2', {}, titre), p(phrase + ' À la fin du temps, ta réponse est validée automatiquement. Tu peux la valider avant.'), p('Exemple : ' + exemple));
    },
    aideSoustraction: function (zone) {
      zone.append(p('Pour enlever un nombre, tu peux passer par la dizaine.'), p(['Exemple : ', h('strong', {}, '23 − 8')]),
        p('23 − 3 = 20, puis il reste 5 à enlever : 20 − 5 = 15.'),
        p('Tu peux aussi chercher ce qu’il faut ajouter à 8 pour obtenir 23 : 8 + 15 = 23.'));
    },
    aideMultiplication: function (zone) {
      zone.append(p('Si tu as oublié un résultat, pars d’un produit que tu connais.'), p(['Exemple : ', h('strong', {}, '52 × 6')]),
        p('50 × 6 = 300 et 2 × 6 = 12. Donc 52 × 6 = 300 + 12 = 312.'),
        p('Tu peux aussi changer l’ordre des facteurs : 6 × 52, c’est 52 × 6.'));
    },
    aideDivision: function (zone) {
      zone.append(p('Pour diviser, cherche dans la table du diviseur.'), p(['Exemple : ', h('strong', {}, '84 ÷ 12')]),
        p('On cherche le nombre qui, multiplié par 12, donne 84.'), p('12 × 5 = 60 ; 12 × 6 = 72 ; 12 × 7 = 84. Donc 84 ÷ 12 = 7.'));
    },
    aideMelange: function (zone) {
      zone.append(p('Regarde d’abord le signe de l’opération.'), h('ul', {}, [
        '37 + 8 + 3 : regroupe 37 + 3 = 40, puis 40 + 8 = 48.',
        '42 − 15 : 42 − 10 = 32, puis 32 − 5 = 27.',
        '12 × 6 : 10 × 6 = 60 et 2 × 6 = 12, donc 60 + 12 = 72.',
        '84 ÷ 12 : cherche dans la table de 12. 12 × 7 = 84, donc 84 ÷ 12 = 7.'
      ].map(function (t) { return h('li', {}, t); })));
    },
    // Tableau de rangs : une ligne par nombre, chiffres alignés à droite.
    rangs: function (lignes) {
      const noms = ['Dizaines de mille', 'Milliers', 'Centaines', 'Dizaines', 'Unités'];
      return h('table', { 'class': 'tableau' }, [h('tr', {}, [h('th', {}, '')].concat(noms.map(function (n) { return h('th', {}, n); })))].concat(lignes.map(function (l) {
        const c = l[1].split('');
        while (c.length < 5) c.unshift('');
        return h('tr', {}, [h('th', {}, coller(l[0]))].concat(c.map(function (x) { return h('td', {}, x); })));
      })));
    },
    aidePuissances: function (zone) {
      zone.append(p('Multiplier un entier par 10, 100 ou 1 000, c’est donner à chaque chiffre une valeur 10, 100 ou 1 000 fois plus grande.'),
        MEP.calcul.rangs([['627', '627'], ['627 × 100', '62700']]),
        p('Pour × 100, chaque chiffre avance de deux rangs vers la gauche : le chiffre des unités, 7, devient celui des centaines. On écrit 0 aux rangs vides.'),
        p('627 × 100 = 62 700. Pour × 10, on avance d’un rang ; pour × 1 000, de trois rangs.'),
        p('S’il y a trois facteurs, commence par multiplier entre eux 10, 100 ou 1 000 : 10 × 100 = 1 000.'));
    },
    aideDivisionPuissances: function (zone) {
      zone.append(p('Diviser un entier par 10, 100 ou 1 000, c’est donner à chaque chiffre une valeur 10, 100 ou 1 000 fois plus petite.'),
        MEP.calcul.rangs([['62 700', '62700'], ['62 700 ÷ 100', '627']]),
        p('Pour ÷ 100, chaque chiffre recule de deux rangs vers la droite : le chiffre des centaines, 7, devient celui des unités.'),
        p('62 700 ÷ 100 = 627. Pour ÷ 10, on recule d’un rang ; pour ÷ 1 000, de trois rangs.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
