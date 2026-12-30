/*
 * 3N9s1ex4.js — « Moyenne pondérée »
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
    // o : { valeurs (ou q.v), tirage, texte(q, total), demande, unite, haut, bas, titreX }
    const ponderee = function (o) {
      const v = function (q) { return q.v || o.valeurs; };
      return {
        tirer: function (alea) {
          return D.jusqua(function () { const q = { n: D.effectifs(alea, Object.assign({ min: 2, max: 3 }, o.tirage, { total: function () { return o.total(alea); } })) }; if (o.notes) q.v = q.n.map(function () { return alea.entier(4, 17); }); return q; }, function (q) { return D.exact(D.produits(v(q), q.n), D.somme(q.n), 3); });
        },
        texte: function (q) { return [].concat(o.texte(D.somme(q.n)), o.tableau ? (o.notes ? D.debout : D.tableau)(o.tableau(q)) : [], o.demande + ' Donne la valeur exacte.', 'Réponse : {reponse}' + (o.unite ? ' ' + o.unite : '')); },
        rep: function (q) { return { reponse: { v: MEP.quotient(D.produits(v(q), q.n), D.somme(q.n)), genre: 'quotient' } }; },
        dire: function (q) { const s = D.produits(v(q), q.n), n = D.somme(q.n); return ['Somme des produits : ' + D.calcul(v(q), q.n) + ' = ' + T(s) + '.', o.dit + ' : ' + q.n.filter(Boolean).join(' + ') + ' = ' + n + '.', D.moyenne(o.haut, o.bas, s, n, o.unite)]; },
        figure: o.titreX ? function (q, zone) { return D.graphe(zone, { genre: 'batons', valeurs: o.valeurs, n: q.n, titreX: o.titreX }); } : undefined
      };
    };
    const MATIERES = ['Français', 'Maths', 'Histoire', 'Langues', 'Physique-chimie', 'SVT'], BUTS = D.suite(0, 5), AGES = D.suite(12, 18);
    return [
      ponderee({ notes: true, tirage: { classes: 6, bas: 2, haut: 6 }, total: function (alea) { return 16 + 2 * alea.entier(0, 3); }, texte: function () { return ['Un candidat a obtenu lors d’un examen les notes suivantes.']; }, tableau: function (q) { return [['Matière'].concat(MATIERES), ['Coefficient'].concat(q.n), ['Note'].concat(q.v)]; }, demande: 'Calcule la moyenne obtenue par ce candidat.', dit: 'Somme des coefficients', haut: 'somme des produits (coefficient × note)', bas: 'somme des coefficients' }),
      ponderee({ valeurs: BUTS, tirage: { classes: 6, bas: 2, haut: 6 }, total: function (alea) { return 14 + 2 * alea.entier(0, 11); }, texte: function (t) { return ['Lors d’un championnat de football, une équipe a joué ' + t + ' matchs. Le tableau donne le nombre de buts marqués par cette équipe durant ces matchs.']; }, tableau: function (q) { return [['Nombre de buts'].concat(BUTS), ['Nombre de matchs'].concat(q.n)]; }, demande: 'Calcule le nombre moyen de buts par match marqués par cette équipe.', dit: 'Nombre total de matchs', haut: 'somme des produits (nombre de matchs × nombre de buts)', bas: 'nombre total de matchs' }),
      ponderee({ valeurs: AGES, tirage: { classes: 7, bas: 5, haut: 19 }, total: function (alea) { return alea.entier(30, 79); }, texte: function () { return ['Le tableau donne les âges de jeunes sportifs participant à un stage de rugby.']; }, tableau: function (q) { return [['Âge (ans)'].concat(AGES), ['Effectif'].concat(q.n)]; }, demande: 'Calcule l’âge moyen des participants.', unite: 'ans', dit: 'Nombre total de participants', haut: 'somme des produits (effectif × âge)', bas: 'nombre total de participants' }),
      ponderee({ valeurs: D.suite(0, 7), tirage: { classes: 8, bas: 5, haut: 19 }, total: function (alea) { return alea.entier(30, 79); }, titreX: 'Nombre de sorties', texte: function () { return ['Voici le diagramme en bâtons des effectifs obtenu lors d’une enquête statistique concernant le nombre de sorties au restaurant sur une période d’un mois.']; }, demande: 'Calcule la moyenne du nombre de sorties au restaurant.', dit: 'Nombre total de personnes interrogées', haut: 'somme des produits (effectif × nombre de sorties)', bas: 'nombre total de personnes interrogées' }),
      ponderee({ valeurs: D.suite(0, 10), tirage: { classes: 11, haut: 8 }, total: function (alea) { return alea.entier(20, 36); }, titreX: 'Note', texte: function (t) { return ['Voici le diagramme en bâtons des effectifs des notes d’un contrôle noté sur 10 pour une classe de ' + t + ' élèves.']; }, demande: 'Calcule la moyenne des notes de ce contrôle.', dit: 'Nombre total de notes', haut: 'somme des produits (effectif × note)', bas: 'nombre total de notes' })
    ];
  };

  const exo = {
    id: '3N9s1ex4',
    titre: 'Moyenne pondérée',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Exemple : voici les distances parcourues par 20 élèves pendant un test d’endurance.'), D.tableau([['Distance (m)', '1 500', '1 800', '2 000', '2 500'], ['Effectif', '4', '7', '6', '3']]),
        liste(['4 élèves ont parcouru 1 500 m : cela fait 4 × 1 500 m en tout. On fait de même pour chaque colonne.', 'Distance totale : 4 × 1 500 + 7 × 1 800 + 6 × 2 000 + 3 × 2 500 = 38 100 m.', 'Effectif total : 4 + 7 + 6 + 3 = 20.', ['Distance moyenne = ', MEP.fraction('38 100', '20'), ' = 1 905 m.']]), p('Pour des notes, le coefficient indique combien de fois la note compte : on divise par la somme des coefficients.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
