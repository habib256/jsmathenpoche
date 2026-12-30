/*
 * 3N9s1ex3.js — « Moyenne simple »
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
    // o : { de, a, texte(n), demande, unite, haut et bas de la fraction de la correction }
    const reponse = function (q) { return { reponse: { v: MEP.quotient(D.somme(q.l), q.l.length), genre: 'quotient' } }; };
    const dire = function (o) { return function (q) { const s = D.somme(q.l), n = q.l.length; return [o.somme + ' : ' + (n < 13 ? q.l.join(' + ') + ' = ' : '') + T(s) + '. ' + o.nombre + ' : ' + n + '.', D.moyenne(o.haut, o.bas, s, n, o.unite)]; }; };
    const liste = function (o) {
      return { tirer: function (alea) { return D.jusqua(function () { const l = []; for (let i = alea.entier(20, 36); i > 0; i--) l.push(alea.entier(o.de, o.a)); return { l: l }; }, function (q) { return D.exact(D.somme(q.l), q.l.length, 4); }); },
        texte: function (q) { return [o.texte(q.l.length), D.serie(q.l), o.demande, 'Réponse : {reponse}' + (o.unite ? ' ' + o.unite : '')]; }, rep: reponse, dire: dire(o) };
    };
    const TEMP = { somme: 'Somme des températures', nombre: 'Nombre de mois', haut: 'somme des températures', bas: 'nombre de mois', unite: '°C' }, WEB = { somme: 'Nombre total de connexions', nombre: 'Nombre de jours', haut: 'connexions totales', bas: 'nombre de jours' };
    return [
      liste({ de: 0, a: 20, texte: function (n) { return 'Voici la liste des notes d’un contrôle noté sur 20 pour une classe de ' + n + ' élèves.'; }, demande: 'Calcule la moyenne exacte des notes.', somme: 'Somme des notes', nombre: 'Effectif total', haut: 'somme des notes', bas: 'effectif total' }),
      liste({ de: 150, a: 189, texte: function (n) { return 'Voici la liste des tailles, en centimètres, des ' + n + ' élèves d’une classe de troisième.'; }, demande: 'Calcule la moyenne exacte des tailles de ces élèves.', unite: 'cm', somme: 'Somme des tailles', nombre: 'Effectif total', haut: 'somme des tailles', bas: 'effectif total' }),
      liste({ de: 10, a: 59, texte: function (n) { return 'Voici la liste des durées, en minutes, des ' + n + ' courts métrages présentés lors d’un festival.'; }, demande: 'Calcule la moyenne exacte des durées de ces courts métrages.', unite: 'min', somme: 'Somme des durées', nombre: 'Nombre de films', haut: 'somme des durées', bas: 'nombre de films' }),
      // Températures qui montent jusqu'en juillet, puis redescendent ; décembre proche de janvier, 30 °C au plus
      { tirer: function (alea) {
          return D.jusqua(function () { const l = [alea.entier(1, 6)], pas = function () { return alea.entier(1, 6); }; for (let i = 1; i < 7; i++) l.push(l[i - 1] + pas()); l.push(l[5] + pas()); for (let i = 8; i < 12; i++) l.push(l[i - 1] - pas()); return { l: l }; },
            function (q) { return D.exact(D.somme(q.l), 12, 4) && Math.abs(q.l[0] - q.l[11]) < 3 && q.l[11] > 1 && Math.max(q.l[6], q.l[7]) <= 30; });
        },
        texte: function () { return ['Voici le diagramme en bâtons des températures moyennes mensuelles, obtenues lors de relevés effectués chaque jour dans la ville de MathCity.', 'Calcule la moyenne exacte de ces douze températures.', 'Réponse : {reponse} °C']; }, rep: reponse, dire: dire(TEMP),
        figure: function (q, zone) { return D.graphe(zone, { genre: 'batons', valeurs: D.suite(1, 12), n: q.l, titreX: 'Mois', titreY: 'Température (en °C)' }); } },
      { tirer: function (alea) { return { l: [alea.entier(20, 39)].concat([1, 2, 3, 4].map(function () { return alea.entier(20, 69); })) }; },
        texte: function () { return ['Voici le diagramme en bâtons du nombre de connexions à un moteur de recherche sur les ordinateurs du CDI d’un collège, du lundi au vendredi.', 'Calcule la moyenne exacte du nombre de connexions par jour.', 'Réponse : {reponse}']; }, rep: reponse, dire: dire(WEB),
        figure: function (q, zone) { return D.graphe(zone, { genre: 'batons', valeurs: ['lun', 'mar', 'mer', 'jeu', 'ven'], n: q.l, ecrits: true, titreX: 'Jour', titreY: 'Nombre de connexions' }); } }
    ];
  };

  const exo = {
    id: '3N9s1ex3',
    titre: 'Moyenne simple',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Pour calculer la moyenne de plusieurs valeurs, on additionne toutes les valeurs, puis on divise le résultat par le nombre de valeurs.'), p('Exemple : Nora a obtenu les notes 7 ; 14 ; 9 ; 17 ; 12 ; 14 ; 10 et 8.'),
        liste(['Somme des notes : 7 + 14 + 9 + 17 + 12 + 14 + 10 + 8 = 91.', 'Il y a 8 notes.', ['Moyenne = ', MEP.fraction('91', '8'), ' = 11,375. Les deux écritures sont exactes ; 11,4 est une valeur approchée.']]), p('Attention : une valeur égale à 0 compte aussi dans le nombre de valeurs.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
