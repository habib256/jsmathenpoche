/*
 * 3N9s3ex1.js — « Étude d’une liste »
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
    const M = function (v) { return T(MEP.decimal(v, 2), 2); }, tirer = function (alea, partie) { return Object.assign({}, partie.serie); };
    const probleme = function (question, rep, dire) { return { tirer: tirer, texte: function (q) { return ['Voici les tailles, en mètres, des joueurs d’une équipe de basket-ball.', D.serie(q.l.map(M))].concat(question(q)); }, rep: function (q) { return { reponse: rep(q) }; }, dire: function (q) { return ['Série ordonnée : ' + q.b.map(M).join(' ; ') + '.'].concat(dire(q)); } }; };
    const compte = function (q) { return q.l.filter(function (v) { return v === q.b[q.s2]; }).length; };
    return [
      probleme(function (q) { return 'Il y a {reponse} joueurs qui mesurent au moins ' + M(q.b[q.s1]) + ' m.'; }, function (q) { return { v: q.l.length - q.s1, genre: 'entier' }; }, function (q) { const n = q.l.length - q.s1; return '« Au moins ' + M(q.b[q.s1]) + ' m » signifie ' + M(q.b[q.s1]) + ' m ou plus : on compte ' + n + ' joueurs (' + q.b.slice(q.s1).map(M).join(' ; ') + ').'; }),
      probleme(function (q) { return ['Le pourcentage exact des joueurs qui mesurent ' + M(q.b[q.s2]) + ' m est {reponse} %.']; }, function (q) { return { v: MEP.nb(100 * compte(q)).divise(q.l.length), genre: 'pourcent' }; }, function (q) { const k = compte(q); return [['Ici, ' + k + ' joueur' + (k > 1 ? 's mesurent ' : ' mesure ') + M(q.b[q.s2]) + ' m sur un total de ' + q.l.length + ' joueurs : ', MEP.fraction(k, q.l.length), ' × 100 = ' + T(MEP.nb(100 * k).divise(q.l.length)) + '. Le pourcentage est ' + T(MEP.nb(100 * k).divise(q.l.length)) + ' %.']]; }),
      probleme(function () { return 'L’étendue des tailles de ces joueurs est égale à {reponse} m.'; }, function (q) { return { v: MEP.decimal(q.b[q.b.length - 1] - q.b[0], 2), genre: 'nombre' }; }, function (q) { return D.direEtendue(MEP.decimal(q.b[q.b.length - 1], 2), MEP.decimal(q.b[0], 2), 'm', 2); }),
      probleme(function () { return 'La taille moyenne exacte des joueurs de cette équipe est égale à {reponse} m.'; }, function (q) { return { v: MEP.decimal(D.somme(q.l), 2).divise(q.l.length), genre: 'quotient' }; }, function (q) { const s = MEP.decimal(D.somme(q.l), 2); return ['Somme des tailles : ' + T(s) + ' m. Nombre de joueurs : ' + q.l.length + '.', D.moyenne('somme des tailles', 'nombre de joueurs', s, q.l.length, 'm')]; }),
      probleme(function (q) { const m = D.milieux(q.b); return (m[0] === m[1] ? 'La taille médiane' : 'Une taille médiane') + ' des joueurs de cette équipe est égale à {reponse} m.'; }, function (q) { return Object.assign({ genre: 'nombre' }, D.mediane(q.b, 100)); }, function (q) { const m = D.mediane(q.b, 100); return D.direMediane(q.b.length, m, 'm', 2) + (m.de.egale(m.a) ? '' : ' Tout nombre compris entre ' + T(m.de, 2) + ' et ' + T(m.a, 2) + ' convient aussi.'); })
    ];
  };

  const exo = {
    id: '3N9s3ex1',
    titre: 'Étude d’une liste',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice', 'brouillon'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !', proportion: 'C’est la proportion : on demande un pourcentage !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // Tailles en centimètres ; pourcentage et moyenne exacts avec deux décimales au plus (moyenne en mètres : quatre)
    preparer: function (alea) {
      const D = MEP.donnees3N9;
      return D.jusqua(function () {
        const l = [];
        for (let i = alea.entier(9, 18); i > 0; i--) l.push(alea.entier(180, 209));
        return { l: l, b: D.ranger(l), s1: alea.entier(2, l.length - 2), s2: alea.entier(0, l.length - 1) };
      }, function (s) { const n = s.l.length, k = s.l.filter(function (v) { return v === s.b[s.s2]; }).length; return s.b[s.s1] !== s.b[s.s1 - 1] && D.exact(100 * D.somme(s.l), n, 0) && D.exact(100 * k, n, 2); });
    },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Range d’abord la série dans l’ordre croissant. Exemple : 3 ; 5 ; 5 ; 8 ; 9 ; 12 ; 14 ; 16 (8 valeurs).'),
        liste(['« Au moins 9 » signifie 9 ou plus : il y a 4 valeurs.', ['Pourcentage des valeurs égales à 5 : ', MEP.fraction('2', '8'), ' × 100 = 25, donc 25 %.'], 'Étendue : la plus grande valeur moins la plus petite, 16 − 3 = 13.', ['Moyenne : somme des valeurs divisée par leur nombre, ', MEP.fraction('72', '8'), ' = 9.'], 'Médiane : elle partage la série ordonnée en deux groupes de même effectif. Ici, elle est entre la 4ᵉ valeur, 8, et la 5ᵉ valeur, 9 : on peut prendre 8,5.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
