/*
 * 3N9s1ex1.js — « Fréquences »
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
    const EXACTE = 'Donne la valeur exacte : une fraction, un nombre décimal ou un pourcentage.', FIN = ['Réponse : {reponse}', EXACTE];
    // o : { valeurs, base et classes (tirage), max du dernier effectif, texte(q, valeur, tableau), legende, titreX: diagramme au lieu d'un tableau }
    const frequence = function (o) {
      return {
        tirer: function (alea) {
          return D.jusqua(function () { return { n: D.effectifs(alea, { classes: o.valeurs.length, haut: 8, max: o.max || 8, total: function () { return o.base + 5 * alea.entier(0, 3) + 2 * alea.entier(0, 1); } }), c: alea.entier(0, o.valeurs.length - 1) }; }, function (q) { return q.n[q.c] > 0; });
        },
        texte: function (q) { return [].concat(o.texte(D.somme(q.n)), o.titreX ? [] : [D.tableau([[o.legende].concat(o.valeurs), ['Effectif'].concat(q.n)])], o.demande(o.valeurs[q.c]), FIN); },
        rep: function (q) { const t = D.somme(q.n); return { reponse: { v: MEP.quotient(q.n[q.c], t), texte: q.n[q.c] + '/' + t, genre: 'libre' } }; },
        dire: function (q) { const t = D.somme(q.n); return ['Effectif ' + o.de(o.valeurs[q.c]) + ' : ' + q.n[q.c] + '. Effectif total : ' + q.n.join(' + ') + ' = ' + t + '.', ['Fréquence = ', MEP.fraction('effectif', 'effectif total'), ' = '].concat(D.quotient(q.n[q.c], t, true), '.')]; },
        figure: o.titreX ? function (q, zone) { return D.graphe(zone, { genre: 'batons', valeurs: o.valeurs, n: q.n, titreX: o.titreX }); } : undefined
      };
    };
    const sorties = function (v) { return v + (v > 1 ? ' sorties' : ' sortie'); };
    return [
      frequence({ valeurs: D.suite(0, 5), base: 20, legende: 'Note', texte: function (t) { return ['Voici le tableau des effectifs des notes d’un contrôle noté sur 5 pour une classe de ' + t + ' élèves.']; }, demande: function (v) { return 'Calcule la fréquence des notes égales à ' + v + '.'; }, de: function (v) { return 'de la note ' + v; } }),
      frequence({ valeurs: D.suite(0, 10), base: 20, titreX: 'Note', texte: function (t) { return ['Voici le diagramme en bâtons des effectifs des notes d’un contrôle noté sur 10 pour une classe de ' + t + ' élèves.']; }, demande: function (v) { return 'Calcule la fréquence des notes égales à ' + v + '.'; }, de: function (v) { return 'de la note ' + v; } }),
      frequence({ valeurs: D.suite(0, 8), base: 25, max: 9, legende: 'Nombre de sorties', texte: function () { return ['Voici le tableau des effectifs obtenu lors d’une enquête statistique concernant le nombre de sorties au restaurant sur une période d’un mois.']; }, demande: function (v) { return 'Calcule la fréquence correspondant à ' + sorties(v) + '.'; }, de: function (v) { return 'correspondant à ' + sorties(v); } }),
      frequence({ valeurs: D.suite(0, 7), base: 25, titreX: 'Nombre de sorties', texte: function () { return ['Voici le diagramme en bâtons des effectifs obtenu lors d’une enquête statistique concernant le nombre de sorties au cinéma sur une période d’un mois.']; }, demande: function (v) { return 'Calcule la fréquence correspondant à ' + sorties(v) + ' au cinéma.'; }, de: function (v) { return 'correspondant à ' + sorties(v); } }),
      frequence({ valeurs: D.suite(12, 20), base: 30, max: 9, legende: 'Âge (ans)', texte: function () { return ['Voici le tableau des effectifs donnant la répartition d’un groupe de personnes en fonction de leur âge.']; }, demande: function (v) { return 'Calcule la fréquence correspondant à ' + v + ' ans.'; }, de: function (v) { return 'correspondant à ' + v + ' ans'; } })
    ];
  };

  const exo = {
    id: '3N9s1ex1',
    titre: 'Fréquences',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p(['Fréquence d’une donnée = ', MEP.fraction('effectif de cette donnée', 'effectif total'), '.']), p('Exemple : voici les âges des membres d’un club d’échecs.'), D.tableau([['Âge (ans)', '10', '11', '12', '13'], ['Effectif', '5', '9', '4', '2']]),
        liste(['Combien de membres ont 10 ans ? 5. Combien y a-t-il de membres en tout ? 5 + 9 + 4 + 2 = 20.', ['La fréquence des membres de 10 ans est ', MEP.fraction('5', '20'), ' = ', MEP.fraction('1', '4'), ' : c’est la forme fractionnaire.'], 'On divise 5 par 20 : 0,25. C’est la forme décimale. On peut aussi écrire 25 %.']),
        p('Si la division ne s’arrête pas, garde la fraction : c’est la valeur exacte.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
