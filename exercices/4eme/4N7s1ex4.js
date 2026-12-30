/*
 * 4N7s1ex4.js — « Centre de classe »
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
    const TAILLES = [140, 150, 160, 170, 180, 190], NOTES = [0, 4, 8, 12, 16, 20], VITESSES = [50, 60, 70, 80, 90, 100];
    const serie = function (alea, partie) { return partie.serie; }, effectifs = function (q) { return V.tab([['Taille T (cm)'].concat(V.classes(TAILLES, 'T', true)), ['Effectif'].concat(q.n)]); };
    // Centre d'une classe de tailles ; k : rang, dans q.c, de la classe demandée
    const centre = function (k, texte) {
      return V.nombre({ tirer: serie, texte: function (q) { const c = q.c[k]; return [effectifs(q)].concat(texte(q.n[c], TAILLES[c], TAILLES[c + 1]), 'Réponse : {reponse} cm'); },
        valeur: function (q) { return TAILLES[q.c[k]] + 5; },
        dire: function (q) { const a = TAILLES[q.c[k]]; return ['On prend la valeur du milieu : ' + V.centre(a, a + 10) + '.', 'Cette valeur est appelée le centre de la classe ' + a + ' < T ≤ ' + (a + 10) + '.']; } });
    };
    const tous = function (o) {
      const noms = o.noms || V.classes(o.bornes, o.lettre, true);
      return { tirer: function (alea) { const t = alea.entier(o.total[0], o.total[1]); return { n: MEP.fractions.jusqua(function () { return V.repartir(alea, t, o.parts); }, function (l) { return 100 * l[4] < o.haut * t; }) }; },
        texte: function (q, champ) { return [o.dit(S.somme(q.n)), 'Trouve les centres des différentes classes.', V.tab([[o.legende].concat(noms), ['Effectif'].concat(q.n), ['Centre de la classe'].concat(noms.map(function (x, i) { return champ('r' + i); }))])]; },
        reponses: function () { const r = {}; V.centres(o.bornes).forEach(function (v, i) { r['r' + i] = [v, noms[i] + ', centre']; }); return r; },
        dire: function () { return ['Le centre d’une classe est la moyenne des deux valeurs qui la délimitent. Première classe : ' + V.centre(o.bornes[0], o.bornes[1]) + '. Deuxième classe : ' + V.centre(o.bornes[1], o.bornes[2]) + '.']; } };
    };
    return [
      { tirer: serie,
        texte: function (q, champ) { return ['Voici les tailles, en cm, des ' + q.l.length + ' élèves d’une classe de quatrième. Regroupe ces élèves par classes d’amplitude 10 cm.', V.tab([['Taille T (cm)'].concat(V.classes(TAILLES, 'T', true)), ['Effectif'].concat(q.n.map(function (x, i) { return champ('r' + i); }))])]; },
        reponses: function (q) { const r = {}, noms = V.classes(TAILLES, 'T', true); q.n.forEach(function (v, i) { r['r' + i] = [v, noms[i] + ', effectif']; }); return r; },
        dire: function (q) { return ['On compte les valeurs de chaque classe. ' + V.classes(TAILLES, 'T', true)[1] + ' : 160 est compris, mais pas 150.', 'On vérifie le total : ' + q.n.join(' + ') + ' = ' + q.l.length + '.']; },
        figure: function (q, zone) { zone.append(S.liste(q.l)); return null; } },
      centre(0, function (n, a, b) { return [(n > 1 ? 'Dans ce tableau ne figurent pas les tailles exactes des ' + n + ' élèves' : 'Dans ce tableau ne figure pas la taille exacte de l’élève') + ' de la classe ' + a + ' < T ≤ ' + b + '.', 'Quelle taille moyenne peut-on vraisemblablement ' + (n > 1 ? 'leur' : 'lui') + ' attribuer ?']; }),
      centre(1, function (n, a, b) { return [[MEP.html('em', {}, 'Le centre d’une classe est la moyenne des deux valeurs qui la délimitent.')], 'Quel est le centre de la classe ' + a + ' < T ≤ ' + b + ' ?']; }),
      tous({ bornes: NOTES, noms: ['0 ≤ x ≤ 4'].concat(V.classes(NOTES, 'x', true).slice(1)), legende: 'Note x', total: [80, 140], parts: [[5, 15], [20, 30], [30, 40], [15, 25]], haut: 20, dit: function (t) { return 'On donne les notes du dernier contrôle de mathématiques des ' + t + ' élèves de quatrième d’un collège, regroupées en classes.'; } }),
      tous({ bornes: VITESSES, lettre: 'V', legende: 'Vitesse V (km/h)', total: [70, 120], parts: [[35, 45], [20, 30], [15, 20], [5, 10]], haut: 15, dit: function (t) { return 'Voici les vitesses des ' + t + ' véhicules contrôlés par un gendarme, regroupées en classes.'; } })
    ];
  };

  const exo = {
    id: '4N7s1ex4',
    titre: 'Centre de classe',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut aussi répondre à la dernière question !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // n : effectifs des cinq classes ; l : tailles ; c : rangs des classes des questions 2 et 3
    preparer: function (alea) {
      const n = MEP.series4N7.repartir(alea, alea.entier(20, 30), [[5, 15], [20, 35], [20, 35], [15, 25]]);
      return { n: n, c: alea.parmi(2, [1, 2, 3]), l: MEP.stats.remplir(alea, n, n.map(function (x, i) { return function () { return alea.entier(141 + 10 * i, 150 + 10 * i); }; })) };
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Exemple : voici les masses, en kg, de huit chiens : 12 ; 25 ; 20 ; 7 ; 18 ; 30 ; 26 ; 10.'), p('On les regroupe en classes d’amplitude 10 kg.'), V.tab([['Masse m (kg)', '0 < m ≤ 10', '10 < m ≤ 20', '20 < m ≤ 30'], ['Effectif', '2', '3', '3'], ['Centre de la classe', '5', '15', '25']]),
        V.liste(['Le signe ≤ montre que la valeur est comprise : 10 est dans la classe 0 < m ≤ 10, et pas dans la suivante.', 'Vérifie le total des effectifs : 2 + 3 + 3 = 8.', 'Le centre d’une classe est la moyenne des deux valeurs qui la délimitent. Pour 10 < m ≤ 20 : (10 + 20) ÷ 2 = 15.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
