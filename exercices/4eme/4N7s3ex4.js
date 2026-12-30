/*
 * 4N7s3ex4.js — « Calculs de moyennes pondérées »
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
    const couples = function (v) { return function (q) { return v.map(function (x, i) { return [x, q.n[i]]; }); }; }, entre = function (alea, bornes) { return bornes.map(function (b) { return alea.entier(b[0], b[1]); }); };
    const EXAMENS = [[5, 5, 2, 4], [5, 6, 2, 3], [6, 5, 4, 3], [6, 5, 3, 4]], MATIERES = ['Français', 'Maths', 'Histoire', 'Langue'], TEMPS = [10, 15, 20, 25, 30], PRIX = [6, 10, 14, 18, 22], AGES = [12, 13, 14, 15, 16], FILMS = [0, 1, 2, 3, 4, 5];
    const barres = function (noms, max, pas, graduation, titreX) { return function (q, zone) { MEP.dessinerBarres(zone, { barres: q.n.map(function (v, i) { return ['b' + i, String(noms[i]), v]; }), max: max, pas: pas, graduation: graduation, titreX: titreX, titreY: 'Effectifs' }); return null; }; };
    // Effectifs dont le dernier complète un total ; haut : plus grande valeur permise
    const completer = function (alea, t, bornes, haut) { return MEP.fractions.jusqua(function () { const n = entre(alea, bornes); return n.concat(t - S.somme(n)); }, function (n) { return n[4] > 0 && n[4] <= haut; }); };
    return [
      V.moyenne({ tirer: function (alea) { return { c: alea.un(EXAMENS), n: entre(alea, [[9, 14], [8, 14], [7, 12], [5, 12]]) }; }, couples: function (q) { return q.n.map(function (v, i) { return [v, q.c[i]]; }); },
        somme: 'Somme totale des points', dit: 'Chaque note est multipliée par son coefficient', nombre: 'la somme des coefficients',
        texte: function (q) { return ['Un candidat a obtenu lors d’un examen les notes suivantes :', V.tab([['Matière'].concat(MATIERES), ['Coefficient'].concat(q.c), ['Note'].concat(q.n)]), 'La somme totale des points obtenus est égale à {s}.', 'La moyenne de ce candidat est égale à {m}.']; } }),
      V.moyenne({ rang: 0, approche: true, tirer: function (alea) { return { n: entre(alea, [[3, 7], [8, 15], [16, 20], [10, 15], [2, 6]]) }; }, couples: couples(TEMPS), somme: 'Durée totale', dit: 'Durée totale', nombre: 'le nombre d’interventions',
        verifie: function (q) { return !S.arrondi(V.total(couples(TEMPS)(q)), S.somme(q.n), 0).egale(20); },
        texte: function (q) { return ['Une société de dépannage à domicile, dans le cadre d’une enquête sur la qualité de ses services, a mesuré la durée de chaque intervention. Le résultat de cette enquête figure dans le tableau.', V.tab([['Durée (en min)'].concat(TEMPS), ['Nombre d’interventions'].concat(q.n)]), 'La durée totale de toutes les interventions est de {s} min.', 'La durée moyenne d’une intervention est de {m} min. Arrondis, si nécessaire, à l’unité.']; } }),
      V.moyenne({ approche: true, genre: 'prix', tirer: function (alea) { return { n: completer(alea, 10 * alea.entier(5, 7), [[5, 9], [10, 15], [15, 21], [15, 20]], 70) }; }, couples: couples(PRIX), dit: 'Somme de tous les prix versés', nombre: 'le nombre d’enfants',
        texte: function (q) { return ['Une crèche accueille ' + S.somme(q.n) + ' enfants. Le prix versé par les familles pour une journée de crèche varie selon le revenu. Les prix versés pour chaque enfant sont regroupés dans le tableau.', V.tab([['Prix (en €)'].concat(PRIX), ['Nombre d’enfants'].concat(q.n)]), 'Le prix moyen payé pour un enfant est de {reponse} €. Arrondis, si nécessaire, à 0,1 € près.']; } }),
      V.moyenne({ approche: true, tirer: function (alea) { return { n: completer(alea, 10 * alea.entier(4, 6), [[3, 8], [15, 20], [10, 14], [8, 13]], 19) }; }, couples: couples(AGES), dit: 'Somme de tous les âges', nombre: 'le nombre de sportifs', figure: barres(AGES, 20, 1, 5, 'Âge (ans)'),
        texte: function () { return ['Le diagramme donne les âges de jeunes sportifs participant à un stage de judo.', 'Quel est l’âge moyen des participants à ce stage ? Arrondis, si nécessaire, à 0,1 près.', 'Réponse : {reponse} ans']; } }),
      V.moyenne({ rang: 0, approche: true, figure: barres(FILMS, 250, 10, 50, 'Nombre de films regardés'), couples: couples(FILMS), dit: 'Nombre total de films regardés', nombre: 'le nombre de personnes',
        tirer: function (alea) {
          return MEP.fractions.jusqua(function () { const t = 50 * alea.entier(6, 8), n = [[5, 10], [10, 15], [40, 60], [15, 25], [10, 15]].map(function (b) { return 10 * Math.round(t * alea.entier(b[0], b[1]) / 1000); }); n[alea.entier(3, 4)] = 0; return { n: n.concat(t - S.somme(n)) }; }, function (q) { return q.n[5] > 0 && q.n[5] < 150; });
        },
        texte: function (q) { return ['Le gérant d’un cinéma a demandé à ' + S.somme(q.n) + ' personnes le nombre de films qu’elles ont regardés dans ses salles en juillet.', 'Combien de films, en moyenne, les personnes interrogées ont-elles regardés en juillet ? Arrondis, si nécessaire, à l’unité.', 'Réponse : {reponse} films']; } })
    ];
  };

  const exo = {
    id: '4N7s3ex4',
    titre: 'Calculs de moyennes pondérées',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'graphiques', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut aussi répondre à la dernière question !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', defaut: 'Tu as donné la valeur approchée par défaut !', exces: 'Tu as donné la valeur approchée par excès !', unite: 'Tu as donné la valeur arrondie à l’unité !', dixieme: 'Tu as donné la valeur arrondie à 0,1 près !', e1: 'Une erreur !', e2: 'Deux erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Exemple : une fleuriste a noté le nombre de roses de ses bouquets.'), V.tab([['Nombre de roses', '3', '5', '10'], ['Nombre de bouquets', '12', '6', '2']]), V.liste(['Il y a 12 bouquets de 3 roses, donc 12 × 3 = 36 roses. On fait de même pour chaque colonne.', 'Nombre total de roses : 12 × 3 + 6 × 5 + 2 × 10 = 86.', 'Nombre total de bouquets : 12 + 6 + 2 = 20.', 'Nombre moyen de roses par bouquet : 86 ÷ 20 = 4,3.']),
        p('Sur un diagramme à barres, la hauteur d’une barre donne l’effectif. Une valeur sans barre a pour effectif 0.'), p('Pour arrondir à l’unité, on regarde le premier chiffre après la virgule : si c’est 5, 6, 7, 8 ou 9, on ajoute 1 au chiffre des unités.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
