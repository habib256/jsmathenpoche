/*
 * 3N8s4ex2.js — « Problèmes générateurs (pourcentages) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N8s4ex2',
    titre: 'Problèmes générateurs (pourcentages)',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    // Écrits ici en entier : 3N8s5ex4 reprend cet exercice, ses champs sont copiés avant le chargement des modules.
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !', reduire: 'Ton expression est correcte, mais il faut la développer et la réduire !' },
    messages: { faux: 'Faux !' },
    // Questions 1 à 5 : prendre un pourcentage ; questions 6 à 10 : les mêmes situations, la quantité une fois augmentée ou diminuée
    preparer: function (alea) { return alea.melange([1, 2, 3]).concat(alea.melange([4, 5])); },
    tirer: function (numero, alea, partie) {
      const type = partie.serie[(numero - 1) % 5] + (numero > 5 ? 5 : 0), e = function (a, b) { return alea.entier(a, b); }, s = S();
      const p = { 1: function () { return 10 * e(4, 10); }, 2: function () { return 50 * e(1, 4); }, 3: function () { return 10 * e(40, 60); }, 4: function () { return 5 * e(6, 10); }, 5: function () { return e(10, 20); }, 8: function () { return 50 * e(2, 6); } }[type === 8 ? 8 : (type - 1) % 5 + 1](); // en dixièmes de %
      const P = s.d(p, 1), t = s.d(p, 3), sens = type < 6 ? 0 : type === 7 || type === 8 ? -1 : 1, c = sens ? s.d(1000 + sens * p, 3) : t;
      const T = {
        1: ['Un commerçant augmente les prix de tous ses articles de ' + P + ' %.', 'On désigne par $x$ le prix initial (en €) d’un article.', 'Exprime, en fonction de $x$, le montant $y$ de l’augmentation du prix de cet article.'],
        2: ['Dans un magasin, une baisse de ' + P + ' % est appliquée sur tous les articles.', 'On désigne par $x$ le prix initial (en €) d’un article.', 'Exprime, en fonction de $x$, le montant $y$ de la baisse du prix de cet article.'],
        3: ['Lors d’un référendum, ' + P + ' % des votants ont mis un bulletin « OUI ».', 'On désigne par $x$ le nombre de votants.', 'Exprime, en fonction de $x$, le nombre $y$ de bulletins « OUI ».'],
        4: ['Une banque propose un placement à ' + P + ' % d’intérêts par an.', 'On désigne par $x$ le montant (en €) du capital placé.', 'Exprime, en fonction de $x$, le montant $y$ des intérêts obtenus au bout d’un an.'],
        5: ['Pour préparer un produit de nettoyage, il faut ajouter à un volume d’eau un volume de savon liquide égal à ' + P + ' % de ce volume d’eau.', 'On désigne par $x$ le volume d’eau (en L).', 'Exprime, en fonction de $x$, le volume $y$ de savon à ajouter.'],
        6: [0, 0, 'Exprime, en fonction de $x$, le nouveau prix $y$ de cet article.'], 7: [0, 0, 'Exprime, en fonction de $x$, le nouveau prix $y$ de cet article.'],
        8: ['Un enduit perd, en séchant, ' + P + ' % de sa masse initiale.', 'On désigne par $x$ la masse initiale (en kg) d’enduit.', 'Exprime, en fonction de $x$, la masse $y$ d’enduit obtenue après séchage.'],
        9: [0, 0, 'Exprime, en fonction de $x$, le montant $y$ du nouveau capital au bout d’un an (capital et intérêts).'], 10: [0, 0, 'Exprime, en fonction de $x$, le volume total $y$ du mélange prêt à l’emploi.']
      }, u = T[type], v = T[type > 5 ? type - 5 : type];
      return { reduireGratuit: true, bas: [u[0] || v[0], u[1] || v[1], u[2], '$y =$ {r}'], champs: [{ n: 'r', g: 'e', v: c + 'x', e: 'y en fonction de x', f: 'faux', max: 12 }],
        corr: sens ? [(sens > 0 ? 'Augmenter' : 'Diminuer') + ' une quantité de ' + P + ' %, c’est la multiplier par $1' + (sens > 0 ? '+' : '−') + P + '÷100 = ' + c + '$.', '$y = x' + (sens > 0 ? '+' : '−') + t + 'x = ' + c + 'x$']
          : ['Prendre ' + P + ' % d’une quantité, c’est la multiplier par $' + P + '÷100 = ' + t + '$.', '$y = ' + c + 'x$'] };
    },
    aide: function (zone) {
      A().aide(zone, ['Prendre 35 % d’un nombre, c’est le multiplier par $35÷100 = 0,35$. Ainsi, 35 % de $x$ s’écrit $0,35x$.', 'Augmenter un nombre de 35 %, c’est lui ajouter 35 % de lui-même : $x+0,35x = (1+0,35)x = 1,35x$.', 'Diminuer un nombre de 35 %, c’est lui enlever 35 % de lui-même : $x−0,35x = (1−0,35)x = 0,65x$.', 'Lis bien ce que l’on cherche : le montant de la variation, ou la quantité une fois augmentée ou diminuée ?']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
