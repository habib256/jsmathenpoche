/*
 * 3N9s2ex3.js — « Médiane et liste »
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
    // Phrases à compléter. o : { impair, egales, ordonnee: la liste est donnée dans l'ordre, tirer(alea, n) -> liste, texte(n) }
    const phrases = function (o) {
      const serie = o.ordonnee ? '' : ' de la série ordonnée', M = function (q) { return D.mediane(q.b); };
      return {
        tirer: function (alea, partie) {
          const n = partie.serie[o.rang], t = Math.ceil(n / 2);
          return D.jusqua(function () { const l = []; while (l.length < n) l.push(alea.entier(o.de, o.a)); const b = D.ranger(l); return { l: o.ordonnee ? b : l, b: b }; }, function (q) {
            const b = q.b;
            return o.impair ? b[t] !== b[t - 1] && b[t - 2] !== b[t - 1] : o.egales ? b[t - 1] === b[t] && b[t - 1] > b[t - 2] && b[t + 1] > b[t] : b[t - 1] !== b[t];
          });
        },
        texte: function (q) {
          const n = q.l.length, debut = [o.texte(n), D.serie(q.l)].concat(o.ordonnee ? [] : 'Indication : commence par ranger ces nombres dans l’ordre croissant sur une feuille de brouillon.');
          if (o.impair) return debut.concat('Il y a ' + n + ' valeurs, donc la médiane est la {r1}ᵉ valeur' + serie + ' : en effet, il y a {av} valeurs avant cette valeur médiane et {ap} valeurs après.', 'La valeur médiane de cette série de nombres est donc égale à {m}.');
          return debut.concat('Il y a ' + n + ' valeurs, donc la médiane est une valeur comprise entre la {r1}ᵉ valeur et la {r2}ᵉ valeur' + serie + '.', o.egales ? 'On peut prendre ici {m} comme valeur médiane : en effet, il y a {av} valeurs inférieures ou égales à cette valeur médiane et {ap} valeurs supérieures ou égales.' : 'On peut prendre ici {m} comme valeur médiane : en effet, il y a {av} valeurs avant cette valeur médiane et {ap} valeurs après.');
        },
        rep: function (q) {
          const n = q.l.length, k = Math.ceil(n / 2), m = M(q), r = { r1: { v: k, genre: 'entier', etiquette: 'Rang' } }, c = o.impair ? k - 1 : o.egales ? k + 1 : k;
          const mediane = Object.assign({ genre: 'nombre', etiquette: 'Médiane' }, m), av = { v: c, genre: 'entier', etiquette: o.egales ? 'Valeurs inférieures ou égales' : 'Valeurs avant' }, ap = { v: c, genre: 'entier', etiquette: o.egales ? 'Valeurs supérieures ou égales' : 'Valeurs après' };
          return o.impair ? Object.assign(r, { av: av, ap: ap, m: mediane }) : Object.assign(r, { r2: { v: k + 1, genre: 'entier', etiquette: 'Deuxième rang' }, m: mediane, av: av, ap: ap });
        },
        // Les deux rangs dans l'autre ordre ; deux valeurs égales au milieu : la moitié de l'effectif est acceptée, comme dans l'original.
        variantes: function (q) {
          const k = q.l.length / 2, inverse = { r1: k + 1, r2: k }, moitie = { av: k, ap: k };
          return o.impair ? [] : o.egales ? [inverse, moitie, Object.assign({}, inverse, moitie)] : [inverse];
        },
        dire: function (q) {
          const n = q.b.length, k = Math.ceil(n / 2), m = M(q), l = o.ordonnee ? [] : ['Série ordonnée : ' + q.b.join(' ; ') + '.'];
          if (o.impair) return l.concat('L’effectif est impair : ' + n + ' = ' + (k - 1) + ' + 1 + ' + (k - 1) + '.', D.direMediane(n, m));
          return l.concat('L’effectif est pair : ' + n + ' = ' + k + ' + ' + k + '.', D.direMediane(n, m), o.egales ? 'Dans la série, ' + (k + 1) + ' valeurs sont inférieures ou égales à ' + T(m.v) + ' et ' + (k + 1) + ' valeurs sont supérieures ou égales à ' + T(m.v) + '.' : k + ' valeurs sont avant la médiane et ' + k + ' valeurs sont après. Tout nombre compris entre ' + T(m.de) + ' et ' + T(m.a) + ' convient aussi.');
        }
      };
    };
    return [
      phrases({ rang: 0, impair: true, de: 0, a: 99, texte: function (n) { return 'À la consigne « Choisis un nombre entier inférieur à 100 », ' + n + ' personnes interrogées ont répondu :'; } }),
      phrases({ rang: 1, egales: true, de: 200, a: 499, texte: function (n) { return 'À la question « Quelle est, d’après toi, la hauteur en mètres de la tour Eiffel ? », ' + n + ' personnes interrogées ont répondu :'; } }),
      phrases({ rang: 2, impair: true, de: 140, a: 199, texte: function (n) { return 'À la question « Quelle est ta taille en centimètres ? », ' + n + ' personnes interrogées ont répondu :'; } }),
      phrases({ rang: 3, de: 30, a: 99, texte: function (n) { return 'À la question « Quel est, d’après toi, le record du monde du lancer du disque, en mètres ? », ' + n + ' personnes interrogées ont répondu :'; } }),
      phrases({ rang: 4, de: 0, a: 19, texte: function (n) { return 'Brian a relevé les résultats de ' + n + ' élèves lors du dernier contrôle de mathématiques, noté sur 20 :'; } })
    ];
  };

  const exo = {
    id: '3N9s2ex3',
    titre: 'Médiane et liste',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice', 'brouillon'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il reste des cases vides !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // Effectifs des cinq questions : impairs aux questions 1 et 3, pairs aux questions 2, 4 et 5
    preparer: function (alea) {
      return MEP.donnees3N9.jusqua(function () { const i = function () { return 9 + 2 * alea.entier(0, 4); }, p = function () { return 8 + 2 * alea.entier(0, 5); }; return [i(), p(), i(), p(), p()]; }, function (t) { return t[0] < t[2] && t[1] < t[3] && t[3] < t[4]; });
    },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('La médiane partage une série ordonnée en deux groupes de même effectif : les valeurs de l’un sont inférieures ou égales à la médiane, celles de l’autre sont supérieures ou égales.'), p('Il faut d’abord ranger les valeurs dans l’ordre croissant.'),
        p('Effectif impair. Exemple : 27 ; 14 ; 50 ; 18 ; 33 ; 41 ; 22, qui s’écrit dans l’ordre 14 ; 18 ; 22 ; 27 ; 33 ; 41 ; 50.'), liste(['Il y a 7 valeurs : 7 = 3 + 1 + 3.', 'La médiane est la 4ᵉ valeur, 27 : il y a 3 valeurs avant et 3 valeurs après.']),
        p('Effectif pair. Exemple : 14 ; 18 ; 22 ; 27 ; 33 ; 41.'), liste(['Il y a 6 valeurs : 6 = 3 + 3.', 'La médiane est comprise entre la 3ᵉ valeur, 22, et la 4ᵉ valeur, 27. On peut prendre 24,5 (la moyenne de 22 et 27), ou 23, ou 26…', 'Si les deux valeurs du milieu sont égales, la médiane est cette valeur.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
