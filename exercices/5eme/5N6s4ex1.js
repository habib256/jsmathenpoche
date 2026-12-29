/*
 * 5N6s4ex1.js — « Comparaison »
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
  const EFFECTIFS = { 20: [2, 4, 5, 6, 8, 10, 12, 14, 15], 24: [3, 6, 9, 12, 15], 25: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], 28: [7, 14, 21], 30: [3, 6, 9, 12, 15, 18] };
  // Le plus grand effectif n'a jamais la plus grande fréquence : comparer les effectifs ne suffit pas.
  const oppose = function (q) { return q.t[0] !== q.t[1] && (q.v[0] - q.v[1]) * (q.v[0] * q.t[1] - q.v[1] * q.t[0]) < 0; };
  const deux = function (alea, bon) {
    return MEP.fractions.jusqua(function () { const t = [0, 1].map(function () { return alea.un([20, 24, 25, 28, 30]); }); return { t: t, v: t.map(function (n) { return alea.un(EFFECTIFS[n]); }) }; }, function (q) { return oppose(q) && (!bon || bon(q)); });
  };
  // Deux fréquences, puis la comparaison. qui : ce que l'on compare ; moins(q) : vrai si on cherche la plus petite fréquence
  const comparer = function (o) {
    const cent = o.cent ? 100 : 1, r = o.cent ? 1 : 3, moins = o.moins || function () { return false; };
    const gagnant = function (q) { const d = q.v[0] * q.t[1] - q.v[1] * q.t[0]; return d > 0 === !moins(q) ? 0 : 1; };
    return Object.assign({
      texte: function (q) {
        return o.phrase(q).concat(o.qui.map(function (n, i) { return n + ' : {' + 'ab'[i] + '}' + (o.cent ? ' %' : ''); }), o.demande(q));
      },
      reponses: function (q) { const s = {}; o.qui.forEach(function (n, i) { s['ab'[i]] = [MEP.stats.arrondi(cent * q.v[i], q.t[i], r), 'Fréquence, ' + n]; }); return s; },
      choix: function (q) { return { c: { choix: o.qui.map(function (n, i) { return ['c' + i, n]; }), bonne: 'c' + gagnant(q), etiquette: 'Dernière question' } }; }, colonnes: 2,
      dire: function (q) {
        const f = [0, 1].map(function (i) { return T(MEP.stats.arrondi(cent * q.v[i], q.t[i], r)); }), g = gagnant(q);
        return o.qui.map(function (n, i) { return n + ' : ' + q.v[i] + (o.cent ? ' × 100' : '') + ' ÷ ' + q.t[i] + MEP.stats.signe(cent * q.v[i], q.t[i], r) + '.'; })
          .concat('On compare les deux fréquences : ' + f[g] + (moins(q) ? ' est plus petit que ' : ' est plus grand que ') + f[1 - g] + '. ' + (o.fin ? o.fin(q) + ' ' : '') + 'La réponse est : ' + o.qui[g] + '.');
      }
    }, o);
  };
  const CLASSES = ['Classe 5e A', 'Classe 5e B'], ARRONDI = ' Arrondis à 0,001 près, si nécessaire.';
  const tableau = function (q, legende, noms) { return MEP.tableauDonnees([[legende].concat(noms, 'Total'), ['5e A'].concat(q.l[0], q.t[0]), ['5e B'].concat(q.l[1], q.t[1])], { debout: true }); };
  // Complète chaque classe : quatre effectifs, celui de rang c est connu ; mini : plus petit effectif permis.
  const completer = function (alea, q, mini) {
    q.l = q.t.map(function (t, i) {
      const autres = MEP.fractions.jusqua(function () { const n = t - q.v[i], a = alea.entier(mini, n), b = alea.entier(mini, n); return [a, b, n - a - b]; }, function (l) { return l[2] >= mini; });
      autres.splice(q.c, 0, q.v[i]);
      return autres;
    });
    return q;
  };
  const cote = function (q, zone) {
    CLASSES.forEach(function (n, i) { zone.append(MEP.stats.liste(q.l[i], n + ' (' + q.t[i] + ' élèves)')); });
    zone.append(MEP.problemes6N5.p('Tu peux toucher une valeur pour la barrer quand tu l’as comptée.'));
    return null;
  };
  const TRANSPORTS = ['Vélo', 'Bus', 'Voiture', 'À pied'], EN = ['à vélo', 'en bus', 'en voiture'];
  const TAILLES = ['T < 150', '150 ≤ T < 160', '160 ≤ T < 170', '170 ≤ T'], TAILLE = ['plus petite que 150 cm', 'd’au moins 150 cm, mais plus petite que 160 cm', 'd’au moins 160 cm, mais plus petite que 170 cm', 'd’au moins 170 cm'];
  const STATUTS = ['I', 'DP', 'E'], STATUT = ['internes', 'demi-pensionnaires', 'externes'];

  const MODELES = [
    comparer({ qui: ['Docteur Malaudos', 'Docteur Malauventre'],
      tirer: function (alea) { return MEP.fractions.jusqua(function () { return { t: [50 * alea.entier(8, 16), 50 * alea.entier(8, 16)], v: [25 * alea.entier(5, 10), 25 * alea.entier(5, 10)] }; }, function (q) { return oppose(q) && 1000 * q.v[0] % q.t[0] === 0 && 1000 * q.v[1] % q.t[1] === 0; }); },
      phrase: function () { return ['Pendant une semaine, deux médecins de campagne ont noté le nombre de kilomètres qu’ils ont parcourus.', 'Calcule, pour chaque docteur, la fréquence correspondant aux kilomètres parcourus le week-end.']; },
      demande: function () { return 'Quel docteur a, en proportion, le plus roulé le week-end ?'; },
      figure: function (q, zone) { zone.append(MEP.tableauDonnees([['Distances (km)', 'Docteur Malaudos', 'Docteur Malauventre'], ['Du lundi au vendredi', q.t[0] - q.v[0], q.t[1] - q.v[1]], ['Week-end'].concat(q.v), ['Total'].concat(q.t)])); return null; } }),
    comparer({ qui: CLASSES, tirer: function (alea) { const q = deux(alea, function (x) { return x.t[0] - x.v[0] >= 3 && x.t[1] - x.v[1] >= 3; }); q.c = alea.entier(0, 2); return completer(alea, q, 1); },
      phrase: function (q) { return ['On a demandé aux élèves de deux classes de cinquième leur moyen de transport pour se rendre au collège.', 'Calcule, pour chaque classe, la fréquence des élèves qui viennent ' + EN[q.c] + '.' + ARRONDI]; },
      demande: function (q) { return 'Dans quelle classe vient-on le plus fréquemment ' + EN[q.c] + ' ?'; }, figure: function (q, zone) { zone.append(tableau(q, 'Transport', TRANSPORTS)); return null; } }),
    comparer({ qui: CLASSES, tirer: function (alea) { const q = deux(alea); q.c = alea.entier(0, 3); return completer(alea, q, 0); },
      phrase: function (q) { return ['On a relevé les tailles T, en centimètres, des élèves de deux classes de cinquième.', 'Calcule, pour chaque classe, la fréquence des élèves dont la taille est ' + TAILLE[q.c] + '.' + ARRONDI]; },
      demande: function () { return 'Dans quelle classe trouve-t-on le plus fréquemment ces élèves ?'; }, figure: function (q, zone) { zone.append(tableau(q, 'Taille T (cm)', TAILLES)); return null; } }),
    comparer({ qui: CLASSES, moins: function () { return true; },
      tirer: function (alea) { const q = deux(alea); q.c = alea.entier(0, 2); q.l = q.t.map(function (t, i) { return MEP.stats.remplir(alea, [q.v[i], t - q.v[i]], [function () { return STATUTS[q.c]; }, function () { return STATUTS[(q.c + alea.entier(1, 2)) % 3]; }]); }); return q; },
      phrase: function (q) { return ['Voici les statuts des élèves de deux classes. I : interne ; DP : demi-pensionnaire ; E : externe.', 'Calcule, pour chaque classe, la fréquence des élèves ' + STATUT[q.c] + '.' + ARRONDI]; },
      demande: function (q) { return 'Dans quelle classe rencontre-t-on le moins fréquemment des élèves ' + STATUT[q.c] + ' ?'; }, figure: cote }),
    comparer({ qui: CLASSES, cent: true, // c = 0 : notes sous la moyenne ; c = 1 : notes au-dessus
      tirer: function (alea) { const q = deux(alea); q.c = alea.entier(0, 1); q.l = q.t.map(function (t, i) { const n = [function () { return alea.entier(2, 9); }, function () { return alea.entier(10, 20); }]; return MEP.stats.remplir(alea, [q.v[i], t - q.v[i]], [n[q.c], n[1 - q.c]]); }); return q; },
      phrase: function (q) { return ['Voici les notes sur 20 obtenues au devoir de mathématiques par deux classes. Avoir la moyenne, c’est avoir 10 ou plus.', 'Calcule, pour chaque classe, la fréquence, en pourcentage, des élèves qui ' + (q.c ? 'ont' : 'n’ont pas') + ' eu la moyenne. Arrondis à 0,1 près, si nécessaire.']; },
      demande: function (q) { return 'Dans quelle classe a-t-on eu le ' + (q.c ? 'plus' : 'moins') + ' fréquemment la moyenne ?'; },
      fin: function (q) { return q.c ? '' : 'La classe où l’on a eu le moins fréquemment la moyenne est celle où la fréquence des élèves sans la moyenne est la plus grande.'; }, figure: cote })
  ];
  const PROBLEMES = MODELES.concat(MODELES); // les cinq situations reviennent deux fois

  const exo = {
    id: '5N6s4ex1',
    titre: 'Comparaison',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', choixVide: 'Il faut répondre à la dernière question !' },
    messages: { e1: 'Une erreur dans le calcul des fréquences !', e2: 'Deux erreurs dans le calcul des fréquences !', choixFaux: 'La réponse à la dernière question est fausse !' },
    liste: PROBLEMES,
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Pour comparer deux groupes qui n’ont pas le même effectif total, on compare des fréquences, pas des effectifs.'),
        p('Exemple : où y a-t-il, en proportion, le plus de chats ?'), MEP.tableauDonnees([['', 'Chats', 'Total', 'Fréquence des chats'], ['Refuge 1', '12', '40', '12 ÷ 40 = 0,3'], ['Refuge 2', '9', '20', '9 ÷ 20 = 0,45']]),
        liste(['La fréquence est l’effectif de la catégorie divisé par l’effectif total. En pourcentage, on multiplie par 100.', 'Le refuge 1 a plus de chats, mais 0,45 est plus grand que 0,3 : en proportion, il y a plus de chats dans le refuge 2.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
