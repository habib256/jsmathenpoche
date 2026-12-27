/*
 * 6N3posees.js — quotients approchés à l’unité et opérations à compléter (6N3s4ex3, 6N3s5ex1 à ex4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); }, p = function (t) { return h('p', {}, t); };
  const texte = function (n) { return MEP.nb(n).texte(); };
  const FACTEURS = [3, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
  const lire = function (reponse) { // [remarque, valeur]
    const lu = MEP.lireNombre(reponse || '');
    return [lu.code === 'vide' || lu.code === 'zeros' ? lu.code : lu.code ? 'ecriture' : '', lu.valeur];
  };

  MEP.quotients = {
    // t : [plus petit et plus grand entier de départ, facteurs utilisés, plus grand multiplicateur, diviseur maximal exclu, décimales min, max]
    tirer: function (t, numero, alea) {
      let a, d;
      do {
        a = alea.entier(t[0], t[1]);
        d = FACTEURS[alea.entier(0, Math.min(t[2], FACTEURS.length - 1))] * alea.entier(1, t[3] + 1);
      } while (d >= t[4] || a * 10000 % d === 0); // le quotient ne tombe jamais juste
      const n = alea.entier(t[5], t[6]);
      return { dividende: MEP.decimal(a, n).texte(0, false), diviseur: d, exces: numero % 2 === 0 };
    },
    // Quotient approché : rang 0 à l'unité, 1 au dixième.
    approche: function (q, rang, exces) {
      const bas = MEP.nb(MEP.nb(q.dividende).fois(rang ? 10 : 1).euclide(q.diviseur)[0]);
      return MEP.decimal(bas.plus(exces ? 1 : 0).entier, rang);
    },
    exo: {
      verifier: function (q, reponse) {
        const Q = MEP.quotients, lu = lire(reponse);
        if (lu[0]) return lu[0];
        if (lu[1].egale(Q.approche(q, 0, q.exces))) return 'juste';
        if (lu[1].egale(Q.approche(q, 0, !q.exces))) return 'sens';
        return lu[1].egale(Q.approche(q, 1, q.exces)) ? 'dixieme' : 'faux';
      },
      solution: function (q) { return MEP.saisi(MEP.quotients.approche(q, 0, q.exces)); },
      explication: function (q) {
        const Q = MEP.quotients, bas = Q.approche(q, 0, false), haut = Q.approche(q, 0, true), d = texte(q.diviseur);
        return d + ' × ' + bas.texte() + ' = ' + bas.fois(q.diviseur).texte() + ' et ' + d + ' × ' + haut.texte() + ' = ' + haut.fois(q.diviseur).texte() + '. ' + texte(q.dividende) +
          ' est entre les deux : le quotient est entre ' + bas.texte() + ' et ' + haut.texte() + '. ' + (q.exces ? 'Par excès, on prend le plus grand.' : 'Par défaut, on prend le plus petit.');
      },
      exemples: function (q) {
        const Q = MEP.quotients, s = MEP.saisi(Q.approche(q, 0, q.exces)), dix = Q.approche(q, 1, q.exces);
        const l = [[MEP.saisi(Q.approche(q, 0, !q.exces)), 'sens'], [MEP.saisi(Q.approche(q, 0, true).plus(1)), 'faux'], [s + ',0', 'zeros']];
        if (dix.decimales) l.push([MEP.saisi(dix), 'dixieme']); // un dixième nul donnerait un entier, déjà classé
        if (s.length > 3) l.push([s.replace(/ /g, ''), 'ecriture']);
        return l;
      }
    },
    aide: function (zone) {
      zone.append(p('Exemple : 1 269,64 ÷ 22 = 57,71.'), p('57,71 est entre deux nombres entiers qui se suivent : 57 et 58.'),
        h('ul', {}, [h('li', {}, 'La valeur approchée par défaut à l’unité est le plus petit : 57.'), h('li', {}, 'La valeur approchée par excès à l’unité est le plus grand : 58.')]),
        p('À l’unité, la réponse est un nombre entier. Au dixième, ce serait 57,7 par défaut et 57,8 par excès.'));
    }
  };

  // Opération à compléter : q.nombres (textes), q.place (rang du nombre caché), q.signe, q.resultat (texte), q.solution (texte)
  MEP.completer = {
    // Entier de min à max divisé par 1, 10, 100…
    nombre: function (alea, min, max, decimales) { return MEP.decimal(alea.entier(min, max), decimales); },
    question: function (nombres, place, signe, resultat) {
      const t = function (n) { return MEP.nb(n).texte(0, false); };
      return { nombres: nombres.map(t), place: place, signe: signe, resultat: t(resultat), solution: t(nombres[place]) };
    },
    exo: {
      verifier: function (q, reponse) {
        const lu = lire(reponse);
        return lu[0] || (lu[1].egale(q.solution) ? 'juste' : 'faux');
      },
      solution: function (q) { return MEP.saisi(q.solution); },
      exemples: function (q) {
        const s = MEP.saisi(q.solution);
        return [[MEP.saisi(MEP.nb(q.solution).plus(1)), 'faux'], [MEP.saisi(MEP.nb(q.solution).fois(10)), 'faux']].concat(/^\d\d?(,|$)/.test(s) ? [['0' + s, 'zeros']] : []).concat(/^\d\d/.test(s) ? [[s.replace(/^\d/, '$& '), 'ecriture']] : []);
      }
    },
    consigne: function (phrase, q, champ) {
      const ligne = [];
      q.nombres.forEach(function (n, i) { ligne.push(i ? ' ' + q.signe + ' ' : '', i === q.place ? champ('reponse') : texte(n)); });
      return [p(phrase), h('p', {}, ligne.concat(' = ' + texte(q.resultat)))];
    },
    connus: function (q) { return q.nombres.filter(function (n, i) { return i !== q.place; }).map(texte); },
    p: p, texte: texte
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
