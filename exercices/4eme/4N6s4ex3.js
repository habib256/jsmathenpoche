/*
 * 4N6s4ex3.js — « Exemples de grandeurs quotients »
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
  const jusqua = function (tirage, condition) { return MEP.fractions.jusqua(tirage, condition); };
  // Un problème : grandeurs du brouillon, enonce(q) -> [phrases, question 1, question 2], unites et valeurs(q) des deux réponses
  const probleme = function (o) {
    return {
      tirer: o.tirer, dire: o.dire, brouillon: function () { return o.grandeurs; },
      texte: function (q) { const t = o.enonce(q); return [t[0], '– ' + t[1] + ' {un} ' + o.unites[0], '– ' + t[2] + ' {deux} ' + o.unites[1]]; },
      reponses: function (q) { const v = o.valeurs(q); return { un: [v[0], 'Première réponse'], deux: [v[1], 'Deuxième réponse'] }; }
    };
  };

  const PROBLEMES = [
    // v : débit en centièmes de litre par seconde
    probleme({ grandeurs: ['Volume (L)', 'Durée (s)'], unites: ['L', 's'],
      tirer: function (alea) { return jusqua(function () { return { v: alea.un([15, 20, 25]), t: 10 * alea.entier(2, 5), s: alea.un([10, 12]) }; }, function (t) { return 100 * t.s % t.v === 0 && 100 * t.s !== t.v * t.t; }); },
      enonce: function (q) { return ['Une fontaine coule à débit constant : ' + T(d(q.v, 2)) + ' litre par seconde (' + T(d(q.v, 2)) + ' L/s).', 'Quel volume d’eau s’écoule en ' + q.t + ' s ?', 'Combien de temps faut-il pour remplir un seau de ' + q.s + ' L ?']; },
      valeurs: function (q) { return [d(q.v * q.t, 2), 100 * q.s / q.v]; },
      dire: function (q) { const v = T(d(q.v, 2)); return ['En 1 s, il s’écoule ' + v + ' L. En ' + q.t + ' s : ' + v + ' × ' + q.t + ' = ' + T(d(q.v * q.t, 2)) + ', soit ' + T(d(q.v * q.t, 2)) + ' L.', 'Pour ' + q.s + ' L : ' + q.s + ' ÷ ' + v + ' = ' + 100 * q.s / q.v + ', soit ' + 100 * q.s / q.v + ' s.']; } }),
    // c : consommation en dixièmes de litre pour 100 km ; v : litres ; k : kilomètres
    probleme({ grandeurs: ['Volume de carburant (L)', 'Distance (km)'], unites: ['km', 'L'],
      tirer: function (alea) { return jusqua(function () { return { c: alea.un([64, 65, 75, 80]), v: 2 * alea.entier(20, 26), k: 50 * alea.entier(5, 11) }; }, function (t) { return 200 * t.v % t.c === 0 && 1000 * t.v !== t.c * t.k; }); },
      enonce: function (q) { return ['En France, on exprime la consommation de carburant d’une voiture en litres pour cent kilomètres (L/100 km). La voiture de monsieur Kiroule consomme ' + T(d(q.c, 1)) + ' L/100 km.', 'Quelle distance peut-elle parcourir avec ' + q.v + ' L de carburant ?', 'Quel volume de carburant consomme-t-elle pour parcourir ' + q.k + ' km ?']; },
      valeurs: function (q) { return [1000 * q.v / q.c, d(q.c * q.k, 3)]; },
      dire: function (q) { const c = T(d(q.c, 1)), n = T(MEP.nb(10 * q.v).divise(q.c)); return [q.v + ' ÷ ' + c + ' = ' + n + '. La voiture peut parcourir ' + n + ' fois 100 km, soit ' + T(1000 * q.v / q.c) + ' km.', 'Dans ' + q.k + ' km, il y a ' + T(d(q.k, 2)) + ' fois 100 km : ' + c + ' × ' + T(d(q.k, 2)) + ' = ' + T(d(q.c * q.k, 3)) + ', soit ' + T(d(q.c * q.k, 3)) + ' L.']; } }),
    probleme({ grandeurs: ['Volume (cm³)', 'Masse (g)'], unites: ['g/cm³', 'cm³'],
      tirer: function (alea) { return jusqua(function () { return { v: 10 * alea.entier(12, 18), w: 10 * alea.entier(20, 30) }; }, function (t) { return t.w !== 2 * t.v; }); },
      enonce: function (q) { return ['La masse d’un morceau de cuivre est proportionnelle à son volume. La masse de ' + q.v + ' cm³ de cuivre est ' + T(d(89 * q.v, 1)) + ' g.', 'Quelle est la masse volumique du cuivre, c’est-à-dire la masse de 1 cm³ ?', 'Quel est le volume de ' + T(d(89 * q.w, 1)) + ' g de cuivre ?']; },
      valeurs: function (q) { return [d(89, 1), q.w]; },
      dire: function (q) { return ['Masse de 1 cm³ : ' + T(d(89 * q.v, 1)) + ' ÷ ' + q.v + ' = 8,9. La masse volumique du cuivre est 8,9 g/cm³ (grammes par centimètre cube).', 'Volume : ' + T(d(89 * q.w, 1)) + ' ÷ 8,9 = ' + q.w + ', soit ' + q.w + ' cm³.']; } }),
    probleme({ grandeurs: ['Masse d’engrais (kg)', 'Superficie (ha)'], unites: ['kg/ha', 'kg'],
      tirer: function (alea) { return { c: 10 * alea.entier(14, 18), a: alea.entier(12, 18), b: 10 * alea.entier(3, 6) }; },
      enonce: function (q) { return ['Un agriculteur utilise ' + T(q.c * q.a) + ' kg d’engrais pour une superficie de ' + q.a + ' ha. Il garde toujours le même dosage.', 'Quel est le dosage de cet engrais, en kg/ha ?', 'Quelle masse d’engrais utilise-t-il pour une superficie de ' + q.b + ' ha ?']; },
      valeurs: function (q) { return [q.c, q.c * q.b]; },
      dire: function (q) { return ['Pour 1 ha : ' + T(q.c * q.a) + ' ÷ ' + q.a + ' = ' + q.c + '. Le dosage est ' + q.c + ' kg/ha.', 'Pour ' + q.b + ' ha : ' + q.c + ' × ' + q.b + ' = ' + T(q.c * q.b) + ', soit ' + T(q.c * q.b) + ' kg.']; } }),
    probleme({ grandeurs: ['Durée (s)', 'Taille (Ko)'], unites: ['Ko/s', 's'],
      tirer: function (alea) { return { c: 5 * alea.entier(12, 18), a: 2 * alea.entier(6, 11), b: 10 * alea.entier(7, 11) }; },
      enonce: function (q) { return ['Un fichier se télécharge à vitesse constante. En ' + q.a + ' s, ' + T(q.c * q.a) + ' Ko (kilooctets) sont arrivés.', 'Quelle est la vitesse de téléchargement, en Ko/s ?', 'Le fichier a une taille de ' + T(q.c * q.b) + ' Ko. Combien de temps faut-il pour le télécharger en entier ?']; },
      valeurs: function (q) { return [q.c, q.b]; },
      dire: function (q) { return ['En 1 s : ' + T(q.c * q.a) + ' ÷ ' + q.a + ' = ' + q.c + '. La vitesse de téléchargement est ' + q.c + ' Ko/s.', 'Durée : ' + T(q.c * q.b) + ' ÷ ' + q.c + ' = ' + q.b + ', soit ' + q.b + ' s.']; } })
  ];

  const exo = {
    id: '4N6s4ex3',
    titre: 'Exemples de grandeurs quotients',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète ! Il faut répondre à chaque question.', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('Une grandeur quotient s’obtient en divisant une grandeur par une autre. Son unité le montre : 40 km/h, c’est 40 km pour 1 h ; 3 L/min, c’est 3 L pour 1 min.'),
        p('Exemple : une pompe remplit 45 L en 15 min, à débit constant.'), MEP.n6.tableau(['Durée (min)', 'Volume (L)'], [['15', '45'], ['1', '?'], ['20', '?'], ['?', '36']], 3),
        liste(['Débit, c’est-à-dire volume pour 1 min : 45 ÷ 15 = 3. Le débit est 3 L/min.', 'Volume pour 20 min : 3 × 20 = 60, soit 60 L.', 'Durée pour 36 L : 36 ÷ 3 = 12, soit 12 min.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
