/*
 * 6N2s1ex9.js — « Multiplications de tête (paramétrable) »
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
    id: '6N2s1ex9',
    titre: 'Multiplications de tête (paramétrable)',
    essais: 1,
    modules: ['nombres', 'exercices/communs/6N2calcul'],
    duree: function (q, p) { return p.duree; },
    parametres: {
      intro: 'Tu vas calculer dix multiplications de tête, en temps limité. Choisis le niveau de difficulté.',
      niveaux: [
        { nom: 'facile', libelle: 'Niveau facile', valeurs: { premier: 10, second: 10, duree: 6 } },
        { nom: 'moyen', libelle: 'Niveau moyen', valeurs: { premier: 20, second: 10, duree: 12 } },
        { nom: 'difficile', libelle: 'Pour les « costauds »', valeurs: { premier: 20, second: 20, duree: 18 } }
      ],
      reglages: [
        { nom: 'min', libelle: 'Un facteur : au moins', min: 2, max: 50 },
        { nom: 'max', libelle: 'Ce facteur : au plus', min: 2, max: 50 },
        { nom: 'borne', libelle: 'L’autre facteur : de 10 à', min: 20, max: 50, pas: 10 }
      ],
      completer: function (v) {
        if (v.duree) return v;
        const a = Math.min(v.min, v.max), b = Math.max(v.min, v.max); // bornes données à l'envers : on les échange
        // Délai de l'original : au plus 30 secondes.
        return Object.assign({}, v, { min: a, max: b, duree: Math.min(30, Math.floor((b * v.borne + 30) / 20) * 3) });
      },
      resume: function (v) {
        return (v.niveau === 'perso' ? 'Un facteur de ' + v.min + ' à ' + v.max + ', l’autre de 10 à ' + v.borne
          : 'Un facteur de 2 à ' + v.premier + ', l’autre de 2 à ' + v.second) + ' ; délai : ' + v.duree + ' s par multiplication.';
      }
    },
    preparer: function (alea, p) {
      const suite = function (a, b) { const l = []; for (let i = a; i <= b; i++) l.push(i); return l; };
      if (p.niveau === 'perso') return alea.parmi(10, suite(10, p.borne)).map(function (b) { return [alea.entier(p.min, p.max), b]; });
      // Dix nombres différents de chaque côté ; un facteur 1, trop facile, est remplacé.
      const colonne = function (n) { return alea.parmi(10, suite(1, n)).map(function (x) { return x === 1 ? alea.entier(5, n - 1) : x; }); };
      const a = colonne(p.premier), b = colonne(p.second);
      return a.map(function (x, i) { return [x, b[i]]; });
    },
    // À partir de la question 6, les deux facteurs changent de place.
    tirer: function (numero, alea, partie) { const t = partie.serie[numero - 1]; return numero > 5 ? { a: t[1], b: t[0] } : { a: t[0], b: t[1] }; },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !' },
    verifier: function (q, reponse) { return MEP.calcul.verifier(reponse, q.a * q.b); },
    solution: function (q) { return String(q.a * q.b); },
    explication: function (q) { return q.a + ' × ' + q.b + ' = ' + MEP.calcul.texte(q.a * q.b) + '.'; },
    consigne: function (q) { return q.a + ' × ' + q.b + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 5, montrer: function (t) { return MEP.calcul.grouper(t); } },
    exemples: function (q) { return MEP.calcul.exemples(q.a * q.b); },
    aide: function (zone) { MEP.calcul.aideMultiplication(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
