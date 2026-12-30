/*
 * 4N6s2ex6.js — « Retrouver un taux de variation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  // a : départ ; b : arrivée (entiers) ; ce qui a changé, puis le pourcentage
  const ecart = function (q) { return Math.abs(q.b - q.a); };
  const tauxExact = function (q) { return MEP.nb(100 * ecart(q)).divise(q.a); };
  // Le quotient est donné avec deux chiffres de plus que l'arrondi demandé : arrondir ce qui est affiché donne la réponse.
  // r : chiffres après la virgule demandés ; k : diviseur des nombres q.a et q.b dans l'énoncé (10 pour des dixièmes)
  const calculArrondi = function (q, r, k, unite, phrase) {
    const n = function (v) { return T(MEP.nb(v).divise(k)); }, e = n(ecart(q)), t = T(MEP.n6.arrondi(100 * ecart(q), q.a, r)), exact = tauxExact(q);
    const lu = MEP.n6.arrondi(ecart(q), q.a, r + 4), c = T(lu), juste = exact && MEP.n6.arrondi(100 * ecart(q), q.a, r).egale(exact);
    return [n(Math.max(q.a, q.b)) + ' − ' + n(Math.min(q.a, q.b)) + ' = ' + e + ' : le volume a varié de ' + e + ' ' + unite + '.',
      juste ? e + ' ÷ ' + n(q.a) + ' = ' + T(exact.divise(100)) + ', c’est-à-dire ' + t + ' %. ' + phrase + ' ' + t + ' %.' : e + ' ÷ ' + n(q.a) + ' ≈ ' + c + ', c’est-à-dire environ ' + T(lu.fois(100)) + ' %. ' + phrase + ' ' + t + ' %, en arrondissant ' + (r ? 'au dixième' : 'à l’unité') + '.'];
  };

  const PROBLEMES = [
    {
      tirer: function (alea) { const t = alea.un([10, 15, 20]), a = t === 15 ? 20 * alea.entier(3, 5) : 10 * alea.entier(5, 8); return { a: a, b: a + a * t / 100 }; },
      texte: function (q) { return ['Dans une commune, le prix du mètre carré de terrain à bâtir est passé, en un an, de ' + q.a + ' € à ' + q.b + ' €.', 'a) De combien d’euros le prix du mètre carré a-t-il augmenté ? {un} €', 'b) Quel est le pourcentage d’augmentation de ce prix ? {deux} %']; },
      reponses: function (q) { return { un: [ecart(q), 'Augmentation en euros', 'prix'], deux: [tauxExact(q), 'Pourcentage d’augmentation'] }; },
      dire: function (q) { const t = tauxExact(q); return ['a) ' + q.b + ' − ' + q.a + ' = ' + ecart(q) + ' : le prix a augmenté de ' + ecart(q) + ' €.', 'b) On compare cette augmentation au prix de départ : ' + ecart(q) + ' ÷ ' + q.a + ' = ' + T(t.divise(100)) + '. Le prix a augmenté de ' + T(t) + ' %.']; }
    },
    {
      tirer: function (alea) { const a = 100 * alea.entier(12, 16); return { a: a, b: a - a * alea.un([15, 20, 25]) / 100 }; },
      texte: function (q) { return ['Stéphane a ramassé ' + T(q.a) + ' g de cèpes. Après cuisson, leur masse n’est plus que ' + T(q.b) + ' g.', 'a) Quelle est la masse perdue ? {un} g', 'b) Quel pourcentage de leur masse initiale les cèpes ont-ils perdu ? {deux} %']; },
      reponses: function (q) { return { un: [ecart(q), 'Masse perdue en grammes'], deux: [tauxExact(q), 'Pourcentage perdu'] }; },
      dire: function (q) { const t = tauxExact(q); return ['a) ' + T(q.a) + ' − ' + T(q.b) + ' = ' + ecart(q) + ' : la masse perdue est ' + ecart(q) + ' g.', 'b) On compare cette perte à la masse de départ : ' + ecart(q) + ' ÷ ' + T(q.a) + ' = ' + T(t.divise(100)) + '. Les cèpes ont perdu ' + T(t) + ' % de leur masse.']; }
    },
    {
      tirer: function (alea) { const c = alea.un([[120, 126], [125, 130], [140, 147]]); return { a: c[0], b: c[1] }; },
      texte: function (q) { return ['Marine mesurait ' + q.a + ' cm à la rentrée. Elle mesure maintenant ' + q.b + ' cm.', 'De quel pourcentage sa taille a-t-elle augmenté ?', 'Réponse : {reponse} %']; },
      reponses: function (q) { return { reponse: [tauxExact(q)] }; },
      dire: function (q) { const t = tauxExact(q); return [q.b + ' − ' + q.a + ' = ' + ecart(q) + ' : elle a grandi de ' + ecart(q) + ' cm.', 'On compare à la taille de départ : ' + ecart(q) + ' ÷ ' + q.a + ' = ' + T(t.divise(100)) + '. Sa taille a augmenté de ' + T(t) + ' %.']; }
    },
    { // a et b en dixièmes de litre
      tirer: function (alea) { const c = alea.un([[15, 16], [25, 27], [35, 38]]); return { a: c[0], b: c[1] }; },
      texte: function (q) { return ['Simon a mis ' + T(d(q.a, 1)) + ' L d’eau au congélateur. Le volume de la glace obtenue est ' + T(d(q.b, 1)) + ' L.', 'De quel pourcentage le volume de l’eau a-t-il augmenté en gelant ? Arrondis, si nécessaire, à l’unité.', 'Réponse : {reponse} %']; },
      reponses: function (q) { return { reponse: [MEP.n6.arrondi(100 * ecart(q), q.a, 0)] }; },
      pieges: function (q) { return MEP.n6.approches(100 * ecart(q), q.a, 0, 1); },
      dire: function (q) { return calculArrondi(q, 0, 10, 'L', 'Le volume a augmenté de'); }
    },
    { // volume final arrondi au centilitre
      tirer: function (alea) { const a = alea.entier(23, 29), t = 10 * alea.entier(3, 6) + alea.entier(3, 7); return { a: a, b: Math.floor((2 * a * (1000 - t) + 1000) / 2000) }; },
      texte: function (q) { return ['Un verre contenant ' + q.a + ' cL d’eau est resté en plein soleil tout un après-midi. À la fin de la journée, il ne reste plus que ' + q.b + ' cL d’eau dans le verre.', 'Quel pourcentage du volume initial représente l’eau qui s’est évaporée ? Arrondis, si nécessaire, au dixième.', 'Réponse : {reponse} %']; },
      reponses: function (q) { return { reponse: [MEP.n6.arrondi(100 * ecart(q), q.a, 1)] }; },
      pieges: function (q) { return MEP.n6.approches(100 * ecart(q), q.a, 1, 0); },
      dire: function (q) { return calculArrondi(q, 1, 1, 'cL', 'L’eau évaporée représente'); }
    }
  ];

  const exo = {
    id: '4N6s2ex6',
    titre: 'Retrouver un taux de variation',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète ! Il faut répondre à chaque question.', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !',
      exces: function (q) { return 'Tu as donné la valeur approchée à ' + (q.rang === 3 ? '1' : '0,1') + ' près par excès !'; },
      defaut: function (q) { return 'Tu as donné la valeur approchée à ' + (q.rang === 3 ? '1' : '0,1') + ' près par défaut !'; },
      rang: function (q) { return q.rang === 3 ? 'Tu as arrondi au dixième !' : 'Tu as arrondi à l’unité !'; }
    },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('Pour trouver un pourcentage d’augmentation ou de diminution, on compare toujours ce qui a changé à la quantité de départ.'),
        p('Exemple 1 : une grandeur passe de 120 à 150.'), liste(['Augmentation : 150 − 120 = 30.', '30 par rapport à 120 : 30 ÷ 120 = 0,25. L’augmentation est de 25 %.']),
        MEP.n6.tableau(['Quantité de départ', 'Augmentation'], [['120', '30'], ['100', '?']]), p('30 × 100 ÷ 120 = 25.'),
        p('Exemple 2 : une grandeur passe de 35 à 30,8.'), liste(['Diminution : 35 − 30,8 = 4,2.', '4,2 ÷ 35 = 0,12. La diminution est de 12 %.']),
        p('Si le calcul ne tombe pas juste, regarde le chiffre qui suit celui que tu gardes : à partir de 5, on arrondit au nombre supérieur. Exemple : 7,28 % s’arrondit à 7,3 % au dixième, et à 7 % à l’unité.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
