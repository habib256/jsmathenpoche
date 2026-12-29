/*
 * 5N6s5ex4.js — « Moyennes trimestrielles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.stats.T(n); };
  const NOMBRES = { 4: 'quatre', 5: 'cinq', 6: 'six', 7: 'sept' };
  const notes = function (l) { return l.slice(0, -1).join(' ; ') + ' et ' + l[l.length - 1]; };
  const simple = function (qui, arrondir, tirer) {
    const r = arrondir ? 1 : 2;
    return {
      tirer: function (alea) { return { n: tirer(alea) }; },
      texte: function (q) { return ['Voici les ' + NOMBRES[q.n.length] + ' notes sur 20 ' + qui + ' :', MEP.html('strong', {}, notes(q.n)), 'Calcule sa moyenne.' + (arrondir ? ' Arrondis, si nécessaire, à 0,1 près.' : ''), 'Moyenne : {reponse}']; },
      reponses: function (q) { return { reponse: [MEP.stats.arrondi(MEP.stats.somme(q.n), q.n.length, r)] }; },
      pieges: function (q) { return arrondir ? MEP.stats.approches(MEP.stats.somme(q.n), q.n.length, 1) : []; },
      dire: function (q) { const s = MEP.stats.somme(q.n), k = q.n.length; return ['On additionne les ' + NOMBRES[k] + ' notes : ' + q.n.join(' + ') + ' = ' + s + '.', 'On divise cette somme par le nombre de notes : ' + s + ' ÷ ' + k + MEP.stats.signe(s, k, r) + '.']; }
    };
  };
  // n : interrogation, devoir maison, trois devoirs surveillés ; c : coefficients
  const ponderee = function (n, c) { return 2 * n[0] + n[1] + c * (n[2] + n[3] + n[4]); };
  // La moyenne avec les coefficients 2, 1 et 4 tombe juste au dixième ; avec 2, 1 et 3, jamais au milieu de deux dixièmes.
  const controles = function (alea, haut) {
    return MEP.fractions.jusqua(function () { return [alea.entier(8, 20), alea.entier(13, 19), alea.entier(4, 16), alea.entier(4, haut), alea.entier(10, 15)]; }, function (n) { return ponderee(n, 4) % 3 === 0 && MEP.stats.net(ponderee(n, 3), 12, 1); });
  };
  const coefficients = function (c) { return MEP.problemes6N5.liste(['Interrogation : coefficient 2', 'Devoir maison : coefficient 1', 'Devoir surveillé : coefficient ' + c]); };
  const resultats = function (n) { return MEP.tableauDonnees([['Interrogation', 'Devoir maison', 'Devoirs surveillés'], [String(n[0]), String(n[1]), n.slice(2).join(' ; ')]], { entetes: 'ligne' }); };
  const calcul = function (n, c) {
    const k = 3 + 3 * c, s = ponderee(n, c);
    return ['L’interrogation compte 2 fois, le devoir maison 1 fois et chaque devoir surveillé ' + c + ' fois : cela fait 2 + 1 + 3 × ' + c + ' = ' + k + ' notes.', 'Somme : 2 × ' + n[0] + ' + ' + n[1] + ' + ' + n.slice(2).map(function (v) { return c + ' × ' + v; }).join(' + ') + ' = ' + s + '.', 'Moyenne : ' + s + ' ÷ ' + k + MEP.stats.signe(s, k, 1) + '.'];
  };
  const etienne = function (debut, c) {
    return {
      tirer: function (alea, partie) { return { n: partie.serie }; },
      texte: function (q) { return [debut, coefficients(c), 'Voici les notes d’Étienne :', resultats(q.n), 'Calcule sa ' + (c === 3 ? 'nouvelle ' : '') + 'moyenne. Arrondis, si nécessaire, à 0,1 près.', 'Moyenne : {reponse}']; },
      reponses: function (q) { return { reponse: [MEP.stats.arrondi(ponderee(q.n, c), 3 + 3 * c, 1)] }; },
      pieges: function (q) { return MEP.stats.approches(ponderee(q.n, c), 3 + 3 * c, 1); },
      dire: function (q) { return calcul(q.n, c); }
    };
  };

  const PROBLEMES = [
    simple('obtenues par Cyprien en mathématiques au premier trimestre', false, function (alea) { return MEP.fractions.jusqua(function () { const l = [], k = alea.entier(4, 6); for (let i = 0; i < k; i++) l.push(alea.entier(6, 18)); return l; }, function (l) { return l.length < 6 || MEP.stats.somme(l) % 3 === 0; }); }),
    simple('obtenues par Antoine en mathématiques au deuxième trimestre', true, function (alea) { return MEP.fractions.jusqua(function () { const l = [], k = alea.entier(5, 7); for (let i = 0; i < k; i++) l.push(alea.entier(5, 17)); return l; }, function (l) { return !MEP.stats.arrondi(MEP.stats.somme(l), l.length, 1).egale(MEP.stats.arrondi(MEP.stats.somme(l), l.length, 0)); }); }),
    {
      tirer: function (alea) { return { n: controles(alea, 16) }; },
      texte: function (q) {
        return ['Le professeur de mathématiques de Didier applique ces coefficients aux contrôles :', coefficients(4), 'Voici les notes de Didier :', resultats(q.n),
          'L’interrogation doit donc compter {i} fois, et chaque devoir surveillé {d} fois.', 'Didier doit considérer qu’il a {k} notes.', 'Sa moyenne est alors {m}'];
      },
      reponses: function (q) { return { i: [2, 'Interrogation'], d: [4, 'Devoir surveillé'], k: [15, 'Nombre de notes'], m: [MEP.stats.arrondi(ponderee(q.n, 4), 15, 1), 'Moyenne'] }; },
      dire: function (q) { return calcul(q.n, 4); }
    },
    etienne('Le même professeur garde ses coefficients pour Étienne :', 4),
    etienne('Le professeur décide finalement de donner le coefficient 3 aux devoirs surveillés :', 3)
  ];

  const exo = {
    id: '5N6s5ex4',
    titre: 'Moyennes trimestrielles',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', defaut: 'Tu as donné la valeur approchée par défaut de la moyenne !', exces: 'Tu as donné la valeur approchée par excès de la moyenne !', unite: 'Tu as arrondi la moyenne à l’unité !' },
    liste: PROBLEMES,
    preparer: function (alea) { return controles(alea, 20); }, // les notes d'Étienne servent aux deux dernières questions
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Moyenne simple : on additionne toutes les valeurs, puis on divise par le nombre de valeurs. Exemple avec 7 ; 12 et 14 : 7 + 12 + 14 = 33 et 33 ÷ 3 = 11.'),
        p('Moyenne avec coefficients : une note de coefficient 3 compte comme 3 notes égales. Exemple :'), MEP.tableauDonnees([['Note', '9', '13'], ['Coefficient', '1', '3']]),
        liste(['La note 13 compte 3 fois : cela fait 1 + 3 = 4 notes.', 'On calcule 1 × 9 + 3 × 13 = 48, puis 48 ÷ 4 = 12. La moyenne est 12.', 'Pour arrondir à 0,1 près, on garde un chiffre après la virgule. On regarde le chiffre suivant : si c’est 5, 6, 7, 8 ou 9, on ajoute 1 au dernier chiffre gardé.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
