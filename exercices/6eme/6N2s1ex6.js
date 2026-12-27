/*
 * 6N2s1ex6.js — « Soustractions de tête (paramétrable) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '6N2s1ex6',
    titre: 'Soustractions de tête (paramétrable)',
    essais: 1,
    modules: ['nombres', 'exercices/communs/numeration', 'exercices/communs/6N2calcul'],
    duree: function (q, p) { return p.duree; },
    parametres: {
      intro: 'Tu vas calculer dix soustractions de tête, en temps limité. Choisis le niveau de difficulté.',
      niveaux: [
        { nom: 'facile', libelle: 'Niveau facile', valeurs: { premier: 2, second: 1, duree: 9 } },
        { nom: 'moyen', libelle: 'Niveau moyen', valeurs: { premier: 2, second: 2, duree: 15 } },
        { nom: 'difficile', libelle: 'Pour les « costauds »', valeurs: { premier: 3, second: 2, duree: 18 } }
      ],
      reglages: [
        { nom: 'premier', libelle: 'Nombre de chiffres du premier terme', min: 2, max: 4 },
        { nom: 'second', libelle: 'Nombre de chiffres du deuxième terme (pas plus que le premier)', min: 1, max: 3 }
      ],
      completer: function (v) {
        if (v.duree) return v;
        const second = Math.min(v.premier, v.second); // le deuxième terme n'a jamais plus de chiffres que le premier
        return Object.assign({}, v, { second: second, duree: 3 * v.premier + 6 * second - 6 });
      },
      resume: function (v) { return 'Premier terme : ' + v.premier + ' chiffres ; deuxième terme : ' + v.second + (v.second > 1 ? ' chiffres' : ' chiffre') + ' ; délai : ' + v.duree + ' s par soustraction.'; }
    },
    // On tire la différence et le deuxième terme ; leur somme garde le nombre de chiffres demandé.
    tirer: function (numero, alea, partie) {
      const v = partie.parametres, dix = function (n) { return Math.pow(10, n); };
      let a, b;
      do {
        a = alea.entier(dix(v.premier - 1), dix(v.premier) - 1);
        b = alea.entier(dix(v.second - 1), dix(v.second) - 1);
      } while (a + b >= dix(v.premier));
      return { a: a, b: b };
    },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Vérifie les espaces entre les classes.', zeros: 'Supprime les zéros inutiles !' },
    verifier: function (q, reponse) { return MEP.numeration.verifier(reponse, q.a); },
    solution: function (q) { return MEP.saisi(q.a); },
    calcul: function (q) { return MEP.calcul.texte(q.a + q.b) + ' − ' + MEP.calcul.texte(q.b); },
    explication: function (q) { return exo.calcul(q) + ' = ' + MEP.calcul.texte(q.a) + ', car ' + MEP.calcul.texte(q.a) + ' + ' + MEP.calcul.texte(q.b) + ' = ' + MEP.calcul.texte(q.a + q.b) + '.'; },
    consigne: function (q) { return exo.calcul(q) + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), max: 6 },
    regles: function (zone) { MEP.numeration.regles(zone); },
    exemples: function (q) { return MEP.calcul.exemplesEspaces(q.a); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Décompose le nombre que tu enlèves : d’abord les dizaines, puis les unités.'),
        h('p', {}, ['Exemple : ', h('strong', {}, '72 − 38')]),
        h('p', {}, '72 − 30 = 42, puis 42 − 8 = 34.'),
        h('p', {}, 'Autre méthode : 72 − 40 = 32. On a enlevé 2 de trop, on les rajoute : 32 + 2 = 34.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
