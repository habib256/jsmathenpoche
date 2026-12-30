/*
 * 4N6s3ex5.js — « Synthèse »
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
  const hm = function (s) { return MEP.n6.hm(s); };
  const H = 60, D = 576; // durées et heures en minutes ; distance Chambéry – Paris en kilomètres
  const quotient = function (a, b) { return MEP.nb(a).divise(b); };
  const h = function (m) { return hm(60 * m); };
  const vitesse = function (d, t) { return quotient(60 * d, t); }; // t en minutes
  const LUNDI = 'Madame Tégévet voyage en train. Ce lundi, elle fait l’aller-retour Chambéry – Paris, selon les horaires de ce tableau :';
  const horaires = function (q) { return MEP.tableauDonnees([['', 'Trajet aller', 'Trajet retour'], ['Départ', 'Chambéry : ' + h(q.aller), 'Paris : ' + h(q.retour)], ['Arrivée', 'Paris : ' + h(q.aller + q.ta), 'Chambéry : ' + h(q.retour + q.tr)]], { entetes: 'deux' }); };
  const trajet = function (sens, depart, duree) {
    return {
      tirer: function (alea, partie) { return partie.serie.train; },
      texte: function (q) { return [LUNDI, horaires(q), 'La distance en train entre Chambéry et Paris est de ' + D + ' km.', 'Calcule, en km/h, la vitesse moyenne du train ' + sens + '.', 'Réponse : {reponse} km/h']; },
      reponses: function (q) { return { reponse: [vitesse(D, q[duree])] }; },
      dire: function (q) { const t = q[duree], x = T(quotient(t, H)); return ['De ' + h(q[depart]) + ' à ' + h(q[depart] + t) + ', la durée du trajet est ' + h(t) + (t % H ? ', c’est-à-dire ' + x + ' h' : '') + '.', 'v = d ÷ t : ' + D + ' ÷ ' + x + ' = ' + T(vitesse(D, t)) + '. La vitesse moyenne du train est ' + T(vitesse(D, t)) + ' km/h.']; }
    };
  };


  const PROBLEMES = [
    trajet('à l’aller', 'aller', 'ta'),
    trajet('au retour', 'retour', 'tr'),
    {
      tirer: function (alea) { return MEP.fractions.jusqua(function () { const t = alea.un([135, 150, 225]); return { t: t, de: H * alea.entier(6, 8) + 5 * alea.entier(2, 8) }; }, function (q) { const m = (q.de + q.t) % H; return m !== 0 && m !== 5; }); },
      texte: function (q) { return ['Mercredi, madame Tégévet ira à nouveau de Chambéry à Paris (' + D + ' km). Elle partira à ' + h(q.de) + '. La vitesse moyenne de son train sera de ' + T(vitesse(D, q.t)) + ' km/h.', 'Calcule son heure d’arrivée.', 'Réponse : {reponse}']; },
      reponses: function (q) { return { reponse: [60 * (q.de + q.t), 'Ta réponse', 'duree', { formes: [['h', 'min'], ['h']], heure: true }] }; },
      dire: function (q) { const x = T(quotient(q.t, H)); return ['t = d ÷ v : ' + D + ' ÷ ' + T(vitesse(D, q.t)) + ' = ' + x + '. La durée du trajet est ' + x + ' h, c’est-à-dire ' + h(q.t) + '.', h(q.de) + ' + ' + h(q.t) + ' = ' + h(q.de + q.t) + '. Elle arrivera à ' + h(q.de + q.t) + '.']; }
    },
    {
      tirer: function (alea, partie) { return partie.serie.amis; },
      texte: function (q) { return ['Trois amis, Pierre, Paul et Jacques, partent ensemble en vacances. La distance à parcourir est de ' + q.D + ' km. Au bout de ' + q.t + ' min, ils font une pause : ils ont déjà parcouru ' + q.d + ' km.', 'Calcule, en km/h, leur vitesse moyenne sur ce début de trajet.', 'Réponse : {reponse} km/h']; },
      reponses: function (q) { return { reponse: [60 * q.d / q.t] }; },
      dire: function (q) { const F = MEP.n6.fr, f = MEP.n6.reduite(q.t, H), v = 60 * q.d / q.t; return [[q.t + ' min = ', F(q.t, H), ' h = ', F(f.num, f.den), ' h.'], ['v = d ÷ t = ' + q.d + ' ÷ ', F(f.num, f.den), ' = ' + q.d + ' × ', F(f.den, f.num), ' = ' + v + '. Leur vitesse moyenne est ' + v + ' km/h.']]; }
    },
    {
      tirer: function (alea, partie) { return partie.serie.amis; },
      texte: function (q) { return ['La distance totale à parcourir est de ' + q.D + ' km. Les trois amis ont déjà parcouru ' + q.d + ' km à la vitesse moyenne de ' + 60 * q.d / q.t + ' km/h. Après la pause, ils continuent à la même vitesse moyenne.', 'Combien de temps mettront-ils pour finir le trajet ?', 'Réponse : {reponse}']; },
      reponses: function (q) { return { reponse: [3600 * (q.D - q.d) * q.t / (60 * q.d), 'Ta réponse', 'duree', { formes: [['h', 'min'], ['h'], ['min']] }] }; },
      dire: function (q) { const v = 60 * q.d / q.t, r = q.D - q.d, m = 60 * r / v, x = T(quotient(r, v)); return ['Il reste ' + q.D + ' − ' + q.d + ' = ' + r + ', soit ' + r + ' km à parcourir.', 't = d ÷ v : ' + r + ' ÷ ' + v + ' = ' + x + '. La durée est ' + x + ' h' + (m % 60 ? ', et ' + x + ' × 60 min = ' + m + ' min' : '') + '. Ils mettront ' + h(m) + '.']; }
    }
  ];

  const exo = {
    id: '4N6s3ex5',
    titre: 'Synthèse',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'deroulement', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète ! Si un nombre est nul, écris 0 ou choisis une autre forme.', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', soixante: 'Ta réponse est mal écrite : 60 min font 1 h !' },
    liste: PROBLEMES,
    preparer: function (alea) {
      const jusqua = MEP.fractions.jusqua;
      return {
        train: { aller: H * alea.entier(6, 8) + alea.entier(10, 50), ta: H * alea.entier(2, 3), retour: H * alea.entier(18, 20) + alea.entier(10, 20), tr: 2 * H + 15 * alea.entier(1, 2) },
        // vitesse entière, et durée du reste du trajet en dixièmes ou en quarts d'heure
        amis: jusqua(function () { return { D: 10 * alea.entier(20, 32), d: 3 * alea.entier(13, 18), t: 5 * alea.entier(7, 10) }; }, function (q) { const v = 60 * q.d / q.t; return 60 * q.d % q.t === 0 && v > 70 && v < 120 && 100 * (q.D - q.d) % v === 0; })
      };
    },
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste, E = MEP.fractions.ensemble, f = MEP.fraction;
      zone.append(p(['La vitesse moyenne v, la distance d et la durée t sont liées : ', E(['v = ', f('d', 't')]), ' et ', E(['t = ', f('d', 'v'), '.'])]),
        p('Avec des km et des km/h, la durée est en heures. Il faut souvent la convertir.'),
        p('Exemple 1 : 270 km en 3 h 20 min. Quelle est la vitesse moyenne ?'), liste([['3 h 20 min = 200 min = ', MEP.n6.fr(200, 60), ' h.'], '270 × 60 ÷ 200 = 81, donc la vitesse moyenne est 81 km/h.']),
        p('Exemple 2 : 126 km à 45 km/h. Quelle est la durée ?'), liste(['126 ÷ 45 = 2,8, donc la durée est 2,8 h.', '2,8 h = 2 h + 0,8 h, et 0,8 × 60 min = 48 min : la durée est 2 h 48 min.']),
        p('Pour trouver une heure d’arrivée, on ajoute la durée à l’heure de départ. Attention : 60 min font 1 h.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
