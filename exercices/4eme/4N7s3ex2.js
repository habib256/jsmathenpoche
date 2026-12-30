/*
 * 4N7s3ex2.js — « Moyenne et coefficients »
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
    const S = MEP.stats, V = MEP.series4N7, T = S.T;
    const jusqua = MEP.fractions.jusqua, serie = function (nom) { return function (alea, partie) { return { n: partie.serie[nom] }; }; };
    // Interrogation, devoir maison, trois devoirs surveillés
    const couples = function (c) { return function (q) { return [[q.n[0], 2], [q.n[1], 1], [q.n[2], c], [q.n[3], c], [q.n[4], c]]; }; };
    const coefficients = function (c) { return V.liste(['Interrogation : coefficient 2', 'Devoir maison : coefficient 1', 'Devoir surveillé : coefficient ' + c]); };
    const ds = function (n) { return n[2] + ' ; ' + n[3] + ' et ' + n[4]; }, SIMON = function (q) { return [[q.n[0], 4], [q.n[1], 4], [q.n[2], 4], [q.n[3], 1], [q.n[4], 1], [q.n[5], 2]]; };
    const releve = function (q, c) { return V.tab([['Notes', 'Devoirs surveillés (coefficient ' + c[0] + ')', 'Devoirs maison (coefficient ' + c[1] + ')', 'Interrogation (coefficient ' + c[2] + ')'], ['Simon', q.n.slice(0, 3).join(' ; '), q.n[3] + ' ; ' + q.n[4], String(q.n[5])]]); };
    const NOTE = 'Arrondis, si nécessaire, à 0,1 près.', PRODUITS = 'Somme des produits des notes par leurs coefficients', SOMME = 'la somme des coefficients';
    const etienne = function (q) { return 'Ce trimestre, Étienne a obtenu ' + q.n[0] + ' à l’interrogation, ' + q.n[1] + ' au devoir maison, et ' + ds(q.n) + ' aux devoirs surveillés.'; };
    return [
      { tirer: serie('didier'),
        texte: function (q) { return ['Monsieur Costaud, professeur de maths de Didier, applique pour les contrôles les coefficients suivants :', coefficients(4), 'Didier a fait une interrogation (' + q.n[0] + '/20), un devoir maison (' + q.n[1] + '/20) et trois devoirs surveillés (' + q.n[2] + '/20 ; ' + q.n[3] + '/20 ; ' + q.n[4] + '/20).',
          'L’interrogation de Didier doit donc compter {i} fois et chaque devoir surveillé doit compter {d} fois.', 'Didier doit considérer qu’il a eu {k} notes, et sa moyenne est alors {m}.']; },
        reponses: function (q) { const c = couples(4)(q); return { i: [2, 'Interrogation'], d: [4, 'Devoir surveillé'], k: [15, 'Nombre de notes'], m: [S.arrondi(V.total(c), 15, 1), 'Moyenne'] }; },
        dire: function (q) { const c = couples(4)(q), t = V.total(c); return ['Le coefficient dit combien de fois compte la note. Didier a donc 2 + 1 + 3 × 4 = 15 notes.', 'On les additionne : ' + V.calcul(c) + ' = ' + t + '.', 'On divise par le nombre de notes : ' + t + ' ÷ 15' + S.signe(t, 15, 1) + '.']; } },
      V.moyenne({ libre: true, tirer: serie('etienne'), couples: couples(4), dit: PRODUITS, nombre: SOMME, texte: function (q) { return ['Voici un rappel des coefficients appliqués par Monsieur Costaud :', coefficients(4), etienne(q), 'Calcule la moyenne d’Étienne.', 'Réponse : {reponse}']; } }),
      V.moyenne({ libre: true, tirer: serie('etienne'), couples: couples(3), approche: true, dit: PRODUITS, nombre: SOMME, texte: function (q) { return ['Monsieur Costaud décide finalement de donner un coefficient 3 aux devoirs surveillés :', coefficients(3), etienne(q), 'Calcule la nouvelle moyenne d’Étienne.', 'Réponse : {reponse}']; } }),
      V.moyenne({ libre: true, tirer: serie('simon'), couples: SIMON, approche: true, dit: PRODUITS, nombre: SOMME, texte: function (q) { return ['Voici les notes de Simon obtenues en maths ce trimestre. Calcule sa moyenne. ' + NOTE, releve(q, ['4', '1', '2']), 'Réponse : {reponse}']; } }),
      V.nombre({ tirer: serie('simon'), valeur: function (q) { return S.arrondi(V.total(SIMON(q)), 16, 1); }, pieges: function (q) { return V.approches(V.total(SIMON(q)), 16, 1); },
        texte: function (q) { return ['Le professeur de maths de Simon a changé les coefficients : il les a tous divisés par 2. Calcule la nouvelle moyenne de Simon. ' + NOTE, releve(q, ['2', '0,5', '1']), 'Réponse : {reponse}']; },
        dire: function (q) { const n = q.n, t = V.total(SIMON(q)), s = T(MEP.decimal(5 * t, 1)); return [PRODUITS + ' : 2 × ' + n[0] + ' + 2 × ' + n[1] + ' + 2 × ' + n[2] + ' + 0,5 × ' + n[3] + ' + 0,5 × ' + n[4] + ' + ' + n[5] + ' = ' + s + '.', 'Somme des coefficients : 2 + 2 + 2 + 0,5 + 0,5 + 1 = 8.', 'Moyenne : ' + s + ' ÷ 8' + S.signe(t, 16, 1) + '.', 'On constate que la moyenne n’a pas changé !']; } })
    ];
  };

  const exo = {
    id: '4N7s3ex2',
    titre: 'Moyenne et coefficients',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut aussi répondre à la dernière question !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', defaut: 'Tu as donné la valeur approchée par défaut !', exces: 'Tu as donné la valeur approchée par excès !', unite: 'Tu as donné la valeur arrondie à l’unité !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // didier et etienne : interrogation, devoir maison, trois devoirs surveillés ; simon : trois devoirs surveillés, deux devoirs maison, une interrogation
    preparer: function (alea) {
      const S = MEP.stats, jusqua = MEP.fractions.jusqua, total = function (n, c) { return 2 * n[0] + n[1] + c * (n[2] + n[3] + n[4]); };
      const cinq = function (haut) { return [alea.entier(8, 20), alea.entier(13, 19), alea.entier(4, 16), alea.entier(4, haut), alea.entier(10, 15)]; };
      return {
        didier: jusqua(function () { return cinq(16); }, function (n) { return total(n, 4) % 3 === 0; }),
        etienne: jusqua(function () { return cinq(20); }, function (n) { return total(n, 4) % 3 === 0 && 10 * total(n, 3) % 12 === 0; }),
        simon: jusqua(function () { return [alea.entier(8, 20), alea.entier(13, 19), alea.entier(4, 16), alea.entier(4, 16), alea.entier(10, 15), alea.entier(7, 15)]; }, function (n) { return S.distincts(n.slice(0, 3)) && n[3] !== n[4] && S.net(4 * (n[0] + n[1] + n[2]) + n[3] + n[4] + 2 * n[5], 16, 1); })
      };
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Le coefficient d’une note indique combien de fois elle compte.'), p('Exemple : à un concours, Léa a eu 9 à l’épreuve écrite (coefficient 3) et 14 à l’épreuve orale (coefficient 2).'), V.liste(['C’est comme si elle avait eu 3 fois la note 9 et 2 fois la note 14, donc 3 + 2 = 5 notes.', 'On multiplie chaque note par son coefficient, puis on additionne : 3 × 9 + 2 × 14 = 55.', 'On divise par la somme des coefficients : 55 ÷ 5 = 11. Sa moyenne est 11.']),
        p('Pour arrondir à 0,1 près, on garde un chiffre après la virgule. On regarde le chiffre suivant : si c’est 5, 6, 7, 8 ou 9, on ajoute 1 au dernier chiffre gardé.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
