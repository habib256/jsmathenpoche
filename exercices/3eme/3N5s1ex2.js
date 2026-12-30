/*
 * 3N5s1ex2.js — « Ordre et somme »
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
    id: '3N5s1ex2',
    titre: 'Ordre et somme',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    get remarques() { return I().remarques(['incomplet', 'ecriture', 'zeros', 'calculer']); },
    get messages() { return I().messages(['faux', 'sens', 'membres']); },
    // Questions 1 et 2 : la règle. Questions 3 à 10 : x + a ou x − a (quatre fois chacun).
    preparer: function (alea) { return alea.melange(['+', '+', '+', '+', '−', '−', '−', '−']); },
    tirer: function (numero, alea, partie) {
      const i = I();
      if (numero < 3) {
        const o = numero === 1 ? '+' : '−';
        return { bas: ['$a$, $b$ et $c$ sont des nombres relatifs.', 'Si $a$ et $b$ sont rangés dans un certain ordre, alors $a ' + o + ' c$ et $b ' + o + ' c$ sont rangés…'], choix: alea.melange([['meme', 'dans le même ordre.'], ['inverse', 'dans l’ordre inverse.']]), bon: 'meme',
          corr: [(numero === 1 ? 'Ajouter' : 'Soustraire') + ' un même nombre aux deux membres d’une inégalité ne change pas l’ordre : les nombres sont rangés dans le même ordre.'] };
      }
      const rang = numero < 7 ? 0 : 1, u = rang ? 10 : 1, t = i.jusqua(function () { return rang ? { a: alea.entier(4, 70), b: alea.signe() * alea.entier(4, 70) } : { a: alea.entier(2, 17), b: alea.signe() * alea.entier(2, 20) }; }, function (v) { return v.a !== u && v.b !== u && v.a !== v.b; });
      const o = partie.serie[numero - 3], c = o === '+' ? '−' : '+', s = alea.un(i.SIGNES), x = i.lettre(alea), a = i.d(t.a, rang), b = i.d(t.b, rang), v = i.d(o === '+' ? t.b - t.a : t.b + t.a, rang);
      return { bas: ['Complète les inégalités suivantes pour isoler $' + x + '$ :', { l: [[null, x + o + a + ' ' + s + ' ' + b]] }, '$' + x + o + a + c + '$ {c1} {s} $' + b + c + '$ {c2}', 'Avec le même signe : $' + x + '$ … {v}'],
        champs: [{ n: 'c1', g: 'n', v: a, e: 'Membre de gauche', f: 'membres', max: 4 }, i.champSigne('s', s, alea.melange(i.famille(s))), { n: 'c2', g: 'n', v: a, e: 'Membre de droite', f: 'membres', max: 4 }, { n: 'v', g: 'n', v: v, e: 'Résultat', max: 5 }], egaux: ['c1', 'c2'],
        corr: [(o === '+' ? 'On soustrait' : 'On ajoute') + ' $' + a + '$ aux deux membres, l’ordre ne change pas :', { l: [[null, x + o + a + c + a + ' ' + s + ' ' + b + c + a], [null, x + ' ' + s + ' ' + v]] }] };
    },
    aide: function (zone) {
      I().aide(zone, ['On ne change pas le sens d’une inégalité quand on ajoute ou quand on soustrait un même nombre aux deux membres.', 'Exemple : si $t+25 > −4$, on soustrait 25 aux deux membres :', { l: [[null, 't+25−25 > −4−25'], [null, 't > −29']] }, 'Exemple : si $t−25 ≤ 3$, on ajoute 25 aux deux membres :', { l: [[null, 't−25+25 ≤ 3+25'], [null, 't ≤ 28']] }]);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
