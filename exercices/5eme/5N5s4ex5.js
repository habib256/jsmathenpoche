/*
 * 5N5s4ex5.js — « Grandeurs et représentation graphique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const jusqua = function (f, test) { return MEP.fractions.jusqua(f, test); };
  const somme = function (l) { return l.reduce(function (s, v) { return s + v; }, 0); };
  // Un tableau à deux lignes, avec les champs de la seconde ; total : [valeur ou champ, valeur ou champ] de la dernière colonne
  const tableau = function (lignes, noms, valeurs, champ, total) {
    return MEP.tableauDonnees([[''].concat(noms, total ? 'Total' : []), [lignes[0]].concat(valeurs.map(T), total ? total[0] : []), [lignes[1]].concat(noms.map(function (x, i) { return champ('r' + i); }), total ? total[1] : [])], { debout: true });
  };
  // Le diagramme terminé s'affiche à la fin de la correction.
  const diagramme = function (dessiner) { const zone = MEP.html('span', { style: 'display:block;max-width:440px;margin:6px auto 0;font-weight:normal' }); dessiner(zone); return zone; };
  // pas(q) : ce que représente 1 cm
  const barres = function (tirer, phrase, lignes, noms, unite, pas, dessin) {
    return {
      tirer: tirer, texte: function (q, champ) { return [phrase, 'On veut réaliser ' + (dessin ? 'un diagramme en barres' : 'un histogramme') + ' : sur l’axe vertical, 1 cm représente ' + pas(q) + unite + '.', tableau(lignes, noms, q.n, champ), 'Complète le tableau.']; },
      reponses: function (q) { const r = {}; q.n.forEach(function (v, i) { r['r' + i] = [MEP.nb(v).divise(pas(q)), noms[i] + ', hauteur']; }); return r; },
      dire: function (q) { return ['1 cm représente ' + pas(q) + unite + ' : on divise chaque nombre par ' + pas(q) + '.'].concat(q.n.map(function (v, i) { return noms[i] + ' : ' + v + ' ÷ ' + pas(q) + ' = ' + T(MEP.nb(v).divise(pas(q))) + ', donc ' + T(MEP.nb(v).divise(pas(q))) + ' cm.'; }), dessin ? diagramme(function (zone) { MEP.dessinerBarres(zone, { barres: q.n.map(function (v, i) { return ['b' + i, noms[i], v / 10]; }), max: 32, pas: 1, graduation: 4, titreY: 'Hauteur (cm)' }); }) : []); }
    };
  };
  // angle : 360 ou 180 ; donne : le total et l'angle total sont donnés
  const secteurs = function (tirer, phrases, lignes, noms, angle, donne) {
    const mesure = function (q, v) { return MEP.nb(angle * v).divise(somme(q.n)); };
    return {
      tirer: tirer,
      texte: function (q, champ) { return phrases(T(somme(q.n))).concat(tableau(lignes, noms, q.n, champ, donne ? [T(somme(q.n)), String(angle)] : [champ('t'), champ('c')]), 'Complète le tableau.'); },
      reponses: function (q) { const r = donne ? {} : { t: [somme(q.n), 'Total'], c: [angle, 'Angle total'] }; q.n.forEach(function (v, i) { r['r' + i] = [mesure(q, v), noms[i] + ', angle']; }); return r; },
      dire: function (q) {
        const s = T(somme(q.n));
        return (donne ? [] : ['Total : ' + q.n.map(T).join(' + ') + ' = ' + s + '. ' + (angle === 360 ? 'Le disque entier correspond à un angle de 360°.' : 'Le demi-disque correspond à un angle de 180°.')])
          .concat('L’angle est proportionnel au nombre représenté, et ' + angle + '° correspondent à ' + s + ' :', q.n.map(function (v, i) { return noms[i] + ' : ' + T(v) + ' × ' + angle + ' ÷ ' + s + ' = ' + T(mesure(q, v)) + ', donc ' + T(mesure(q, v)) + '°.'; }), diagramme(function (zone) { MEP.dessinerSecteurs(zone, { parts: q.n.map(function (v, i) { return ['s' + i, noms[i], Number(MEP.saisi(mesure(q, v)))]; }), total: angle, demi: angle === 180, unite: '°', valeurs: true }); }));
      }
    };
  };
  // Trois parts d'un total de n parts égales de k ; a et b : bornes en pour cent ; la troisième complète.
  const trois = function (alea, diviseurs, de, a, un, deux) {
    return jusqua(function () {
      const n = alea.un(diviseurs), k = Math.round(alea.entier(de, a) / n), x = alea.entier(un[0], un[1]), p = Math.round(x * n / 100), r = Math.round(alea.entier(deux[0], deux[1] - x) * n / 100);
      return [p * k, r * k, (n - p - r) * k];
    }, function (l) { return l[0] > 0 && l[2] > 0 && l[0] !== l[1] && l[1] !== l[2] && l[0] !== l[2] && somme(l) !== 360; });
  };
  const ANGLE = 'Angle (°)';

  const PROBLEMES = [
    barres(function (alea) {
      return jusqua(function () { const a = alea.entier(8, 24), m = function (k) { return alea.entier(1, Math.round(a / k) + 1); }; return { n: [a, a + alea.signe() * m(6), a - m(7), a - m(5)].map(function (v) { return 10 * v; }) }; }, function (q) { return q.n[1] !== q.n[2] && q.n[2] !== q.n[3] && q.n[3] > 0; });
    }, 'Le tableau donne la répartition des élèves d’un collège.', ['Effectif', 'Hauteur (cm)'], ['Sixième', 'Cinquième', 'Quatrième', 'Troisième'], ' élèves', function () { return 10; }, true),
    barres(function (alea) {
      return jusqua(function () { const a = alea.entier(30, 70), b = alea.entier(5, 85 - a), c = alea.entier(5, 95 - a - b); return { n: [a, b, c, 100 - a - b - c] }; }, function (q) { return q.n[0] !== q.n[1] && q.n[1] !== q.n[2]; });
    }, 'Le tableau donne la répartition des âges des employés d’une entreprise, en pourcentage.', ['Pourcentage', 'Hauteur (cm)'], ['De 20 à 30 ans', 'De 30 à 40 ans', 'De 40 à 50 ans', 'De 50 à 60 ans'], ' %', function (q) { return Math.max.apply(null, q.n) > 50 ? 5 : 2; }),
    secteurs(function (alea) { return { n: trois(alea, [8, 9, 10, 12, 15, 18, 20, 24, 36, 40, 45, 60, 72, 90], 250, 850, [30, 65], [10, 95]) }; },
      function (t) { return ['Le tableau donne la répartition des ' + t + ' élèves d’un collège suivant leur type de lecture préféré.', ['On veut réaliser un ', MEP.html('strong', {}, 'diagramme circulaire'), '.']]; }, ['Effectif', ANGLE], ['Bande dessinée', 'Roman', 'Autre'], 360, true),
    secteurs(function (alea) { return jusqua(function () { const a = alea.entier(4, 7), b = alea.entier(2, 17 - a); return { n: [5 * a, 5 * b, 100 - 5 * a - 5 * b] }; }, function (q) { return q.n[0] !== q.n[1] && q.n[0] !== q.n[2] && q.n[1] !== q.n[2]; }); },
      function () { return ['Le tableau donne la répartition des dépenses d’un touriste pendant un voyage, en pourcentage.', ['On veut réaliser un ', MEP.html('strong', {}, 'diagramme circulaire'), '.']]; }, ['Pourcentage', ANGLE], ['Transport', 'Hébergement', 'Visites'], 360),
    secteurs(function (alea) { return { n: trois(alea, [9, 10, 12, 15, 18, 20, 36, 45, 60, 90], 6000, 11000, [5, 20], [30, 75]) }; }, // 180 est divisible par ces nombres
      function () { return ['Le tableau donne le nombre de visiteurs, un même jour, dans trois grands sites de Rome.', ['On veut réaliser un ', MEP.html('strong', {}, 'diagramme semi-circulaire'), ', c’est-à-dire en demi-disque.']]; }, ['Visiteurs', ANGLE], ['Temple de Jupiter', 'Colisée', 'Panthéon'], 180)
  ];

  const exo = {
    id: '5N5s4ex5',
    titre: 'Grandeurs et représentation graphique',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'graphiques', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.grandeurs.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.grandeurs.solution(exo, q); },
    explication: function (q) { return MEP.grandeurs.explication(exo, q); },
    consigne: function (q, champ) { return MEP.grandeurs.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.grandeurs.saisie(exo, q); },
    regles: function (zone) { MEP.grandeurs.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Diagramme en barres : la hauteur d’une barre est proportionnelle au nombre représenté. Exemple : si 1 cm représente 20 livres, alors 90 livres sont représentés par 90 ÷ 20 = 4,5 cm.'),
        p('Diagramme circulaire : l’angle d’un secteur est proportionnel au nombre représenté. Le total correspond au disque entier, donc à un tour complet. Pour un diagramme semi-circulaire, il correspond à un demi-tour, c’est-à-dire à un angle plat.'),
        p('Exemple : sur 40 livres prêtés, 10 sont des romans. Dans un diagramme circulaire :'), MEP.grandeurs.montrer([['Nombre de livres', '10', '40'], ['Angle (°)', '?', '360']]), liste(['10 × 360 ÷ 40 = 90 : le secteur des romans a un angle de 90°.']), p('Si le total n’est pas donné, commence par l’additionner.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);