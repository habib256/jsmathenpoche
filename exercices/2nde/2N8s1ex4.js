/*
 * 2N8s1ex4.js — « Exprimer en fonction de x »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const C = function () { return MEP.calculs3N7; };
  // Deux situations de plus que dans 3N7s3ex1 : texte, expression attendue, calcul
  const PLUS = {
    pression: { nom: 'p', enonce: function () { return ['À la surface des océans, la pression moyenne est celle de l’atmosphère : 1,033 kg/cm². Cette pression augmente de 1 kg/cm² tous les 10 mètres de profondeur.', 'On note $x$ la profondeur, en mètres. Exprime la pression $p(x)$, en kg/cm², en fonction de $x$.']; },
      attendu: function () { return '0,1x+1,033'; }, lignes: function () { return ['1,033 + x/10', '0,1x + 1,033']; } },
    tva: { nom: 'f', enonce: function (q) { return ['Le taux de TVA d’un article est de ' + MEP.nb(q.taux).texte() + ' %.', 'On note $x$ le prix hors taxe de cet article et $f(x)$ son prix toutes taxes comprises, en euros. Exprime $f(x)$ en fonction de $x$.']; },
      attendu: function (q) { return MEP.nb(q.taux).fois('0,01').plus(1).texte() + 'x'; }, lignes: function (q) { return ['x + ' + MEP.nb(q.taux).texte() + '/100×x', 'x + ' + MEP.nb(q.taux).fois('0,01').texte() + 'x', PLUS.tva.attendu(q)]; } }
  };
  const plus = function (q) { return PLUS[q.t]; };
  const exo = {
    id: '2N8s1ex4',
    titre: 'Exprimer en fonction de x',
    essais: 2,
    modules: ['expressions', 'formules', 'nombres', 'nombres-reels', 'figures', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs'],
    get remarques() { return C().MAL; },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return alea.melange(['hauteur', 'trapeze', 'cuve', 'ote', 'rectangle']).concat(alea.melange(['fahrenheit', 'carres', 'pyramide', 'pression', 'tva'])); },
    tirer: function (numero, alea, partie) {
      const t = partie.serie[numero - 1];
      if (t === 'pression') return { t: t };
      if (t === 'tva') return { t: t, taux: alea.un(['5,5', '20']) };
      const q = C().tirer(t, alea);
      // Deux tirages plus larges qu'en 3e : base du triangle de 5 à 20, arête de la cuve de 40 à 100
      if (t === 'hauteur') { q.b = alea.entier(5, 20); q.h = alea.entier(2, q.b - 2); }
      if (t === 'cuve') q.c = alea.entier(40, 100);
      return q;
    },
    verifier: function (q, r) { return plus(q) ? MEP.comparerExpressions(r, plus(q).attendu(q), { lettres: ['x'] }).code : C().verifier(q, r); },
    solution: function (q) { return plus(q) ? plus(q).attendu(q) : C().solution(q); },
    explication: function (q) { return plus(q) ? F().blocs([MEP.lignesFormules(plus(q).lignes(q).map(function (t, i) { return [i ? '' : plus(q).nom + '(x)', t]; }))]) : C().expliquer(q); },
    exemples: function (q) { 
      if (!plus(q)) return C().exemples(q);
      return (q.t === 'tva' ? [[MEP.nb(q.taux).fois('0,01').texte() + 'x', 'faux'], ['x+' + q.taux, 'faux']] : [['x+1,033', 'faux'], ['10x+1,033', 'faux']]).concat([['3x+', 'ecriture']]);
     },
    consigne: function (q, champ) { return plus(q) ? F().blocs(plus(q).enonce(q).concat(MEP.html('p', {}, [MEP.formule(plus(q).nom + '(x) = '), champ('reponse')])), champ) : C().enonce(q, champ); },
    saisie: function () { return C().SAISIE; },
    figure: function (q, zone) { if (plus(q)) zone.hidden = true; else C().figure(q, zone); },
    aide: function (zone) { F().blocs(['Exprime d’abord chaque longueur utile en fonction de $x$. Si $M$ est sur $[RS]$ avec $RS = 9$ et $RM = x$, alors $MS = 9 − x$.', 'Applique ensuite la formule qui convient :', 'Aire d’un triangle : $("base"×"hauteur")/2$. Aire d’un trapèze : $(("grande base"+"petite base")×"hauteur")/2$.', 'Volume d’un pavé droit : $"aire de la base"×"hauteur"$. Volume d’une pyramide : $("aire de la base"×"hauteur")/3$.', 'L’aire d’une surface découpée est une différence d’aires.', 'Exemple : un triangle de base $x$ et de hauteur 12 a pour aire $(x×12)/2 = 6x$. Toute écriture égale est acceptée.']).forEach(function (e) { zone.append(e); }); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
