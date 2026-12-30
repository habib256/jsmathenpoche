/*
 * 3N9s2ex6.js — « Étendue et liste »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Fabriqués au premier usage : les modules communs ne sont pas encore chargés à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const D = MEP.donnees3N9, T = D.T;
    // o : { de, a, taille: [min, max], pas de l'effectif, ordonnee, texte(n), demande, unite, degres }
    const probleme = function (o) {
      return {
        tirer: function (alea) { return D.jusqua(function () { const l = []; for (let i = o.taille[0] + (o.pas || 1) * alea.entier(0, (o.taille[1] - o.taille[0]) / (o.pas || 1)); i > 0; i--) l.push(alea.entier(o.de, o.a)); return { l: o.ordonnee ? D.ranger(l) : l }; }, function (q) { return q.l.some(function (v) { return v !== q.l[0]; }); }); },
        texte: function (q) { return [o.texte(q.l.length), D.serie(q.l.map(function (v) { return v + (o.degres ? ' °C' : ''); })), o.demande + ' est égale à {reponse}' + (o.unite ? ' ' + o.unite : '') + '.']; },
        rep: function (q) { return { reponse: { v: Math.max.apply(null, q.l) - Math.min.apply(null, q.l), genre: 'nombre' } }; },
        dire: function (q) { return D.direEtendue(Math.max.apply(null, q.l), Math.min.apply(null, q.l), o.unite); }
      };
    };
    return [
      probleme({ de: 1, a: 99, taille: [9, 23], pas: 2, ordonnee: true, texte: function (n) { return 'À la consigne « Choisis un nombre entier inférieur à 100 », ' + n + ' personnes interrogées ont répondu (réponses rangées dans l’ordre croissant) :'; }, demande: 'L’étendue de cette série de nombres' }),
      probleme({ de: 70, a: 109, taille: [10, 19], ordonnee: true, texte: function () { return 'Des membres d’un club de rugby ont donné leur masse, en kilogrammes :'; }, demande: 'L’étendue de cette série de masses', unite: 'kg' }),
      probleme({ de: 1, a: 20, taille: [10, 25], ordonnee: true, texte: function () { return 'Matthieu a reçu son relevé de notes :'; }, demande: 'L’étendue de cette série de notes', unite: 'points' }),
      probleme({ de: 5, a: 59, taille: [10, 21], texte: function () { return 'Des collégiens ont noté le temps, en minutes, qu’ils mettent pour rentrer chez eux après les cours :'; }, demande: 'L’étendue de cette série de durées', unite: 'min' }),
      probleme({ de: 5, a: 19, taille: [8, 13], degres: true, texte: function () { return 'Un météorologue a recensé les températures moyennes annuelles relevées dans différentes villes de France :'; }, demande: 'L’étendue (aussi appelée amplitude thermique) de cette série de températures', unite: '°C' })
    ];
  };

  const exo = {
    id: '3N9s2ex6',
    titre: 'Étendue et liste',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('L’étendue d’une série est la différence entre la plus grande valeur et la plus petite valeur.'), p('Exemple : 31 ; 12 ; 45 ; 27 ; 12 ; 38.'), liste(['La plus grande valeur est 45 ; la plus petite est 12.', 'L’étendue est 45 − 12 = 33.', 'La valeur 12 est présente deux fois : cela ne change pas l’étendue.']), p('Quand la série est rangée dans l’ordre, il suffit de regarder la première et la dernière valeur.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
