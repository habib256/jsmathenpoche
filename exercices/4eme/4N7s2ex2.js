/*
 * 4N7s2ex2.js — « Retrouver l’effectif »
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
    // Le pourcentage p est un nombre entier ; v et t aussi : v = p × t ÷ 100.
    const entier = function (tirage) { return function (alea) { const q = MEP.fractions.jusqua(function () { return tirage(alea); }, function (x) { return x.t !== 100 && x.p * x.t % 100 === 0; }); q.v = q.p * q.t / 100; return q; }; };
    const f = function (q) { return T(MEP.decimal(q.p, 2)); };
    const partie = function (o) { return V.nombre({ tirer: entier(o.tirer), texte: function (q) { return o.texte(q).concat('Réponse : {reponse} ' + o.unite); }, valeur: function (q) { return q.v; }, dire: o.dire }); };
    const tout = function (o) {
      return V.nombre({ tirer: entier(o.tirer), texte: function (q) { return o.texte(q).concat('Réponse : {reponse} ' + o.unite); }, valeur: function (q) { return q.t; },
        dire: function (q) { return ['La fréquence est l’effectif divisé par l’effectif total. ' + (o.decimale ? '' : 'Ici, ' + q.p + ' % = ' + f(q) + '. ') + 'On cherche donc le nombre qui, multiplié par ' + f(q) + ', donne ' + T(q.v) + '.', o.nom + ' : ' + T(q.v) + ' ÷ ' + f(q) + ' = ' + T(q.t) + '.']; } });
    };
    const GARCONS = { 20: [40, 60, 70, 75], 24: [75], 25: [20, 40, 60, 80], 30: [30, 40, 60, 70, 80] };
    return [
      partie({ unite: 'habitants', tirer: function (alea) { return { t: 100 * alea.entier(15, 30), p: alea.entier(40, 75) }; },
        texte: function (q) { return ['Dans une ville de ' + T(q.t) + ' habitants, la fréquence des habitants âgés de plus de 50 ans est ' + f(q) + '.', 'Combien d’habitants de cette ville ont plus de 50 ans ?']; }, dire: function (q) { return ['On multiplie l’effectif total par la fréquence : ' + f(q) + ' × ' + T(q.t) + ' = ' + T(q.v) + '.']; } }),
      partie({ unite: 'employés', tirer: function (alea) { return { t: 10 * alea.entier(11, 26), p: 2 * alea.entier(5, 10) }; },
        texte: function (q) { return ['Dans une entreprise de ' + q.t + ' employés, ' + q.p + ' % des employés ont un salaire mensuel supérieur à 2 000 €.', 'Combien d’employés gagnent plus de 2 000 € par mois ?']; }, dire: function (q) { return ['On calcule ' + q.p + ' % de ' + q.t + ' : ' + q.p + ' × ' + q.t + ' ÷ 100 = ' + q.v + '.']; } }),
      tout({ unite: 'élèves', nom: 'Effectif de la classe', tirer: function (alea) { const t = alea.un([20, 24, 25, 30]); return { t: t, p: alea.un(GARCONS[t]) }; },
        texte: function (q) { return ['Dans une classe, il y a ' + q.v + ' garçons et ils représentent ' + q.p + ' % des élèves de la classe.', 'Combien y a-t-il d’élèves dans cette classe ?']; } }),
      tout({ unite: 'employés', nom: 'Effectif total de l’entreprise', tirer: function (alea) { return { t: 10 * alea.entier(5, 15), p: 5 * alea.entier(2, 6) }; },
        texte: function (q) { return ['Dans une entreprise, il y a ' + q.v + ' cadres et ils représentent ' + q.p + ' % de l’effectif total de l’entreprise.', 'Quel est l’effectif total de l’entreprise ?']; } }),
      tout({ decimale: true, unite: 'élèves', nom: 'Nombre total d’élèves du collège', tirer: function (alea) { return { t: 20 * alea.entier(10, 30), p: alea.entier(20, 30) }; },
        texte: function (q) { return ['Simon a calculé la fréquence des ' + q.v + ' élèves de quatrième de son collège : il a trouvé ' + f(q) + '.', 'Quel est le nombre total d’élèves du collège ?']; } })
    ];
  };

  const exo = {
    id: '4N7s2ex2',
    titre: 'Retrouver l’effectif',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Exemple : dans un parking de 40 places, la fréquence des places occupées est 0,65, c’est-à-dire 65 %.'), p('On connaît le total et on cherche la partie : on multiplie par la fréquence.'), V.liste(['0,65 × 40 = 26, ou bien 65 × 40 ÷ 100 = 26.', 'Il y a 26 places occupées.']),
        p('Autre exemple : dans un parking, 26 places sont occupées, ce qui représente 65 % des places.'), p('On connaît la partie et on cherche le total : on divise par la fréquence.'), V.liste(['65 % = 0,65.', '26 ÷ 0,65 = 40. Il y a 40 places en tout.', 'On vérifie : le total est toujours plus grand que la partie.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
