/*
 * 3N5s3ex1.js — « Ordre et opérations (application) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; };
  const exo = {
    id: '3N5s3ex1',
    titre: 'Ordre et opérations (application)',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    get remarques() { return I().remarques(['incomplet', 'ecriture', 'zeros', 'calculer']); },
    get messages() { return I().messages(['faux', 'sens']); },
    // 1 : x + a ; 2 : x − a ; 3 : ax, membre de droite nul ; 4 : a positif ; 5 : a négatif ; 6 à 8 : comparer sans calculer, avec π.
    preparer: function (alea) { return { types: alea.melange([1, 2]).concat(alea.melange([3, 4, 4, 5, 5]), alea.melange([6, 7, 8])), pi: alea.entier(0, 1) }; },
    tirer: function (numero, alea, partie) {
      const i = I(), t = partie.serie.types[numero - 1], x = i.lettre(alea), s = alea.un(i.SIGNES), op = function (a, o) { return a + o; };
      if (t < 6) {
        const petit = t < 3, a = petit ? alea.entier(2, 26) : (t === 3 ? alea.signe() : t === 4 ? 1 : -1) * alea.entier(2, 12), b = t === 3 ? 0 : alea.signe() * alea.entier(2, petit ? 26 : 12);
        const e = t === 1 ? x + '+' + a : t === 2 ? x + '−' + a : i.mono(a, x), v = t === 1 ? b + a : t === 2 ? b - a : a * b + 0, bon = !petit && a < 0 ? i.contraire(s) : s, c = i.n(b), k = i.par(a);
        return { bas: ['$' + x + '$ est un nombre quelconque. Complète la phrase avec un signe et un nombre.', 'Si $' + x + ' ' + s + ' ' + c + '$, alors $' + e + '$ {s} {v}'],
          champs: [i.champSigne('s', bon, alea.melange(i.famille(s))), { n: 'v', g: 'n', v: i.n(v), e: 'Nombre', max: 5 }],
          corr: [petit ? (t === 1 ? 'On ajoute ' : 'On soustrait ') + a + ' aux deux membres : l’ordre ne change pas.' : 'On multiplie les deux membres par $' + i.n(a) + '$, qui est ' + (a > 0 ? 'positif : l’ordre ne change pas.' : 'négatif : l’ordre change.'),
            { l: [[null, petit ? op(e, ' ' + bon + ' ') + c + (t === 1 ? '+' : '−') + a : i.n(a) + '×' + x + ' ' + bon + ' ' + i.n(a) + '×' + i.par(c)], [null, e + ' ' + bon + ' ' + i.n(v)]] }] };
      }
      const v = i.jusqua(function () { return [alea.signe() * alea.entier(6, 40), alea.signe() * alea.entier(6, 40)]; }, function (w) { return Math.abs(w[0] - w[1]) >= 5; });
      const avant = partie.serie.types.slice(7, numero).filter(function (y) { return y > 6; }).length, neg = t > 6 && (partie.serie.pi + avant) % 2 === 1, o = alea.un(['+', '−']), a = i.d(v[0], 1), b = i.d(v[1], 1);
      const f = function (n) { return t === 6 ? n + o + 'π' : t === 7 ? n + '×' + (neg ? '(−π)' : 'π') : '(' + n + ')/(' + (neg ? '−π' : 'π') + ')'; }, s0 = v[0] < v[1] ? '<' : '>', bon = neg ? i.contraire(s0) : s0;
      return { bas: ['Complète par le bon symbole de comparaison, sans calculer de valeur approchée.', '$' + f(a) + '$ {s} $' + f(b) + '$'], champs: [i.champSigne('s', bon, ['<', '=', '>'])], textes: { sens: 'Faux ! Compare d’abord les deux nombres écrits sans π !' },
        corr: ['$' + a + ' ' + s0 + ' ' + b + '$. ' + (t === 6 ? (o === '+' ? 'Ajouter' : 'Soustraire') + ' π aux deux membres ne change pas l’ordre' : (t === 7 ? 'Multiplier' : 'Diviser') + ' par ' + (neg ? '−π, qui est négatif, change l’ordre' : 'π, qui est positif, ne change pas l’ordre')) + ', donc $' + f(a) + ' ' + bon + ' ' + f(b) + '$.'] };
    },
    aide: function (zone) {
      I().aide(zone, ['On ne change pas l’ordre quand on ajoute ou quand on soustrait un même nombre, ou quand on multiplie ou divise par un même nombre strictement positif.', 'Exemple : si $t > −40$, alors $t−60 > −40−60$, donc $t−60 > −100$.', 'On change l’ordre quand on multiplie ou quand on divise par un même nombre strictement négatif.', 'Exemple : si $t < 40$, alors $t×(−7) > 40×(−7)$, donc $−7t > −280$.', 'Avec π, qui est positif : $−82 < −51$, donc $−82π < −51π$.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
