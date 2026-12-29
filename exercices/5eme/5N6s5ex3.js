/*
 * 5N6s5ex3.js — « Effectifs cumulés »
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
  const NOTES = ['0 ≤ N ≤ 5', '5 < N ≤ 10', '10 < N ≤ 15', '15 < N ≤ 20'], R = [0, 1, 2, 3];
  const croissants = function (n) { return R.map(function (i) { return MEP.stats.somme(n.slice(0, i + 1)); }); };
  const decroissants = function (n) { return R.map(function (i) { return MEP.stats.somme(n.slice(i)); }); };
  const tableau = function (n, c, d) { return MEP.tableauDonnees([['Notes N'].concat(NOTES), ['Effectifs'].concat(n), ['Cumulés croissants'].concat(c), ['Cumulés décroissants'].concat(d)], { debout: true }); };
  const suite = function (n, c, rangs) { return rangs.map(function (i, j) { return j ? c[rangs[j - 1]] + ' + ' + n[i] + ' = ' + c[i] : String(c[i]); }).join(' ; ') + '.'; };
  // Les cinq questions portent sur la même classe ; k : rang de la question dans la partie.
  const lire = function (k, bas) { // bas : on cherche les notes plus petites que la limite
    return {
      tirer: function (alea, partie) { return { n: partie.serie.n, c: partie.serie.c[k], f: alea.entier(0, 1) }; },
      texte: function (q) {
        const n = bas ? 5 * (q.c + 1) : 5 * q.c;
        return ['Utilise le tableau pour répondre à la question.', tableau(q.n, croissants(q.n), decroissants(q.n)),
          'Combien d’élèves ont obtenu ' + (bas ? ['une note inférieure ou égale à ' + n, 'au plus ' + n + ' sur 20'] : ['une note strictement supérieure à ' + n, 'plus de ' + n + ' sur 20'])[q.f] + ' ?', 'Réponse : {reponse} élèves'];
      },
      reponses: function (q) { return { reponse: [(bas ? croissants : decroissants)(q.n)[q.c]] }; },
      dire: function (q) {
        const v = (bas ? croissants : decroissants)(q.n)[q.c];
        return ['On cherche les notes ' + (bas ? 'jusqu’à ' + 5 * (q.c + 1) + ', celles de la classe « ' + NOTES[q.c] + ' » et des classes précédentes.' : 'au-dessus de ' + 5 * q.c + ', celles de la classe « ' + NOTES[q.c] + ' » et des classes suivantes.'),
          'On lit l’effectif cumulé ' + (bas ? 'croissant' : 'décroissant') + ' de cette classe : ' + v + '.' + MEP.stats.detail(bas ? q.n.slice(0, q.c + 1) : q.n.slice(q.c))];
      }
    };
  };

  const PROBLEMES = [
    {
      tirer: function (alea, partie) { return { n: partie.serie.n }; },
      texte: function (q, champ) { return ['Le tableau donne la répartition des ' + MEP.stats.somme(q.n) + ' élèves d’une classe selon leur note à un devoir. Complète les effectifs cumulés.', tableau(q.n, R.map(function (i) { return champ('c' + i); }), R.map(function (i) { return champ('d' + i); }))]; },
      reponses: function (q) { const r = {}, c = croissants(q.n), d = decroissants(q.n); R.forEach(function (i) { r['c' + i] = [c[i], NOTES[i] + ', cumulé croissant']; }); R.forEach(function (i) { r['d' + i] = [d[i], NOTES[i] + ', cumulé décroissant']; }); return r; },
      dire: function (q) { return ['Effectifs cumulés croissants, à partir de la première classe : ' + suite(q.n, croissants(q.n), R), 'Effectifs cumulés décroissants, à partir de la dernière classe : ' + suite(q.n, decroissants(q.n), [3, 2, 1, 0])]; }
    },
    lire(0, true), lire(1, false), lire(2, true), lire(3, false)
  ];

  const exo = {
    id: '5N6s5ex3',
    titre: 'Effectifs cumulés',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !', e7: 'Sept erreurs !', e8: 'Huit erreurs !' },
    liste: PROBLEMES,
    preparer: function (alea) {
      const n = MEP.fractions.jusqua(function () { const p = [alea.entier(5, 15), alea.entier(15, 35), alea.entier(25, 45)], t = alea.entier(20, 28); return p.concat(100 - p[0] - p[1] - p[2]).map(function (x) { return Math.round(t * x / 100); }); }, function (l) { return l.every(function (v) { return v > 0; }); });
      const bas = alea.parmi(2, [1, 2, 3]), haut = alea.parmi(2, [1, 2, 3]);
      return { n: n, c: [bas[0], haut[0], bas[1], haut[1]] };
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Exemple : voici le nombre de livres lus par les 20 élèves d’un atelier pendant l’année.'), MEP.tableauDonnees([['Livres lus L', '0 ≤ L < 3', '3 ≤ L < 6', '6 ≤ L < 9', '9 ≤ L < 12'], ['Effectifs', '4', '7', '6', '3'], ['Cumulés croissants', '4', '11', '17', '20'], ['Cumulés décroissants', '20', '16', '9', '3']], { debout: true }),
        liste(['Cumulés croissants : on part de la première classe et on ajoute les effectifs. 4, puis 4 + 7 = 11, puis 11 + 6 = 17, puis 17 + 3 = 20.', 'Cumulés décroissants : on part de la dernière classe et on remonte. 3, puis 3 + 6 = 9, puis 9 + 7 = 16, puis 16 + 4 = 20.', '11 élèves ont lu moins de 6 livres ; 9 élèves ont lu 6 livres ou plus.', '« Au plus 10 » veut dire 10 ou moins. « Au moins 10 » veut dire 10 ou plus.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
