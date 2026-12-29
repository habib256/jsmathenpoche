/*
 * 5N5s4ex1.js — « Tables de conversion des durées »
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
  const probleme = function (texte, reponse, dire) {
    return { texte: function () { return texte; }, reponses: function () { return { reponse: [reponse] }; }, dire: function () { return dire; } };
  };
  const HEURE = 'Dans 1 heure, il y a 60 minutes : 1 h = 60 min.', MINUTE = 'Dans 1 minute, il y a 60 secondes : 1 min = 60 s.', SECONDES = '1 h = 60 min et 1 min = 60 s, donc 1 h = 60 × 60 s = 3 600 s.';
  // Même suite que l'original : on multiplie dans un sens, on divise dans l'autre.
  const PROBLEMES = [
    probleme('1 h = {reponse} min', 60, HEURE),
    probleme(['On sait que 1 h = 60 min.', 'Pour écrire en minutes une durée donnée en heures, on multiplie par {reponse}'], 60, [HEURE, 'Pour passer des heures aux minutes, on multiplie par 60. Par exemple, 2 h = 2 × 60 min = 120 min.']),
    probleme(['On sait que 1 h = 60 min.', 'Pour écrire en heures une durée donnée en minutes, on divise par {reponse}'], 60, [HEURE, 'Pour passer des minutes aux heures, on divise par 60. Par exemple, 120 min : 120 ÷ 60 = 2, donc 2 h.']),
    probleme('1 min = {reponse} s', 60, MINUTE),
    probleme(['On sait que 1 min = 60 s.', 'Pour écrire en secondes une durée donnée en minutes, on multiplie par {reponse}'], 60, [MINUTE, 'Pour passer des minutes aux secondes, on multiplie par 60. Par exemple, 3 min = 3 × 60 s = 180 s.']),
    probleme(['On sait que 1 min = 60 s.', 'Pour écrire en minutes une durée donnée en secondes, on divise par {reponse}'], 60, [MINUTE, 'Pour passer des secondes aux minutes, on divise par 60. Par exemple, 180 s : 180 ÷ 60 = 3, donc 3 min.']),
    probleme('60 × 60 = {reponse}', 3600, '6 × 6 = 36, donc 60 × 60 = 3 600.'),
    probleme('1 h = {reponse} s', 3600, SECONDES),
    probleme(['On sait que 1 h = 3 600 s.', 'Pour écrire en secondes une durée donnée en heures, on multiplie par {reponse}'], 3600, [SECONDES, 'Pour passer des heures aux secondes, on multiplie par 3 600. Par exemple, 2 h = 2 × 3 600 s = 7 200 s.']),
    probleme(['On sait que 1 h = 3 600 s.', 'Pour écrire en heures une durée donnée en secondes, on divise par {reponse}'], 3600, [SECONDES, 'Pour passer des secondes aux heures, on divise par 3 600. Par exemple, 7 200 s : 7 200 ÷ 3 600 = 2, donc 2 h.'])
  ];

  const exo = {
    id: '5N5s4ex1',
    titre: 'Tables de conversion des durées',
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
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
      zone.append(p('Il faut connaître deux égalités par cœur : combien de minutes dans une heure, et combien de secondes dans une minute. Pense à une horloge : la grande aiguille fait un tour en une heure, et elle passe devant toutes les petites graduations des minutes.'),
        p('Pour savoir s’il faut multiplier ou diviser, regarde un exemple avec d’autres unités : 1 semaine = 7 jours.'), liste(['Des semaines aux jours, on multiplie par 7 : 3 semaines, c’est 3 × 7 = 21 jours.', 'Des jours aux semaines, on divise par 7 : 21 jours, c’est 21 ÷ 7 = 3 semaines.']),
        p('Une heure en secondes : multiplie le nombre de minutes dans une heure par le nombre de secondes dans une minute.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
