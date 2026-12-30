/*
 * 4N6s3ex1.js — « Du mouvement uniforme à la notion de vitesse (moyenne) »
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
  const NOTE = 'Rappel : la vitesse moyenne est la distance parcourue en moyenne pendant une unité de temps. Elle s’exprime par exemple en km/h, ce qui s’écrit aussi km·h⁻¹, ou en m/s, ce qui s’écrit aussi m·s⁻¹.';
  const GRANDEURS = ['Durée (h)', 'Distance (km)'];
  // Les deux premières questions : durées en heures, 2, b, puis c + 0,5
  const colonnes = function (q) { return [MEP.nb(2), MEP.nb(q.b), d(10 * q.c + 5, 1)].map(function (t) { return [t, t.fois(q.v)]; }); };
  const marcheur = function (alea, partie) { return Object.assign({}, partie.serie[0]); };
  // Une phrase à un trou : phrase(q) contient {reponse}
  const phrase = function (o) {
    return { tirer: o.tirer, texte: function (q) { return [o.phrase(q), NOTE]; }, reponses: function (q) { return { reponse: [o.valeur(q)] }; }, dire: function (q) { return [o.dire(q)]; } };
  };
  // Trajet en deux parties séparées par une pause : D1 km en t1 min, D2 km en t2 min ; total : durée totale en minutes
  const trajet = function (o) {
    const enHeures = o.total !== 30, pause = function (q) { return o.total - q.t1 - q.t2; };
    return {
      tirer: o.tirer,
      texte: function (q) { return [o.enonce(q, pause(q)), o.sujet + ' {d} km en {t} ' + (enHeures ? 'h' : 'min') + ', donc ' + o.vitesse + ' sur l’ensemble du parcours a été de {v} km/h.']; },
      reponses: function (q) { const D = MEP.nb(q.D1 + q.D2); return { d: [D, 'Distance totale'], t: [enHeures ? o.total / 60 : o.total, 'Durée totale'], v: [D.fois(60).divise(o.total), 'Vitesse moyenne'] }; },
      dire: function (q) {
        const D = q.D1 + q.D2, v = T(MEP.nb(60 * D).divise(o.total)), p = pause(q);
        return ['Distance totale : ' + q.D1 + ' + ' + q.D2 + ' = ' + D + ', soit ' + D + ' km.', 'Durée totale' + (p ? ', pause comprise' : '') + ' : ' + q.t1 + ' + ' + (p ? p + ' + ' : '') + q.t2 + ' = ' + o.total + ', soit ' + o.total + ' min' + (enHeures ? ' = ' + o.total / 60 + ' h' : '') + '.',
          (o.total === 60 ? 'On parcourt ' + D + ' km en 1 h' : o.total === 120 ? 'En 1 h, on parcourt en moyenne ' + D + ' ÷ 2 = ' + v + ' km' : 'En 1 h, c’est-à-dire deux fois 30 min, on parcourrait 2 × ' + D + ' = ' + v + ' km') + ' : la vitesse moyenne est ' + v + ' km/h.'];
      }
    };
  };

  const PROBLEMES = [
    {
      tirer: marcheur, brouillon: function () { return GRANDEURS; },
      texte: function (q) { return ['Un marcheur avance à allure régulière. Il met 2 h pour parcourir ' + 2 * q.v + ' km.', '– Quelle distance parcourt-il en ' + q.b + ' h ? {un} km', '– Quelle distance parcourt-il en ' + q.c + ' h 30 min ? {deux} km']; },
      reponses: function (q) { const c = colonnes(q); return { un: [c[1][1], 'Première distance'], deux: [c[2][1], 'Deuxième distance'] }; },
      dire: function (q) { const c = colonnes(q); return ['L’allure est régulière : la distance est proportionnelle à la durée. ' + q.c + ' h 30 min = ' + T(c[2][0]) + ' h.', MEP.n6.tableau(GRANDEURS, c, q.v), 'En 1 h, il parcourt ' + 2 * q.v + ' ÷ 2 = ' + q.v + ' km. En ' + q.b + ' h : ' + q.b + ' × ' + q.v + ' = ' + T(c[1][1]) + ' km. En ' + T(c[2][0]) + ' h : ' + T(c[2][0]) + ' × ' + q.v + ' = ' + T(c[2][1]) + ' km.']; }
    },
    {
      tirer: marcheur,
      texte: function (q, champ) { return ['Voici le tableau du marcheur de la question précédente. Trouve le coefficient de proportionnalité, qui fait passer de la durée à la distance.', MEP.n6.tableau(GRANDEURS, colonnes(q), champ('coef')), '– Quelle distance ce marcheur parcourt-il en 1 h ? {un} km']; },
      reponses: function (q) { return { coef: [q.v, 'Coefficient de proportionnalité'], un: [q.v, 'Distance en une heure'] }; },
      dire: function (q) { return ['Coefficient : ' + 2 * q.v + ' ÷ 2 = ' + q.v + '. En 1 h, le marcheur parcourt 1 × ' + q.v + ' = ' + q.v + ' km.', 'Ce nombre s’appelle la vitesse moyenne : elle est de ' + q.v + ' km/h.']; }
    },
    phrase({ tirer: function (alea) { return { v: alea.entier(4, 7) }; }, phrase: function (q) { return 'Si je me déplace à ' + q.v + ' km/h, alors je parcours ' + q.v + ' km en {reponse} h.'; }, valeur: function () { return 1; }, dire: function (q) { return 'Se déplacer à ' + q.v + ' km/h, c’est parcourir ' + q.v + ' km en 1 h.'; } }),
    phrase({ tirer: function (alea) { return { v: alea.entier(20, 30) }; }, phrase: function (q) { return 'Si je roule à vélo à ' + q.v + ' km/h, alors en une heure je parcours {reponse} km.'; }, valeur: function (q) { return q.v; }, dire: function (q) { return 'Rouler à ' + q.v + ' km/h, c’est parcourir ' + q.v + ' km en une heure.'; } }),
    phrase({ tirer: function (alea) { return { v: 5 * alea.entier(16, 22) }; }, phrase: function (q) { return 'Si je parcours en voiture ' + q.v + ' km en une heure, alors ma vitesse moyenne est de {reponse} km/h.'; }, valeur: function (q) { return q.v; }, dire: function (q) { return 'Parcourir ' + q.v + ' km en une heure, c’est avoir une vitesse moyenne de ' + q.v + ' km/h.'; } }),
    phrase({ tirer: function () { return { v: 340 }; }, phrase: function () { return 'Le son se propage dans l’air à la vitesse moyenne de 340 m/s environ. J’ai entendu le tonnerre 1 seconde après avoir vu l’éclair, donc je me trouve à {reponse} m environ de l’orage.'; }, valeur: function () { return 340; }, dire: function () { return 'On voit l’éclair presque tout de suite. À la vitesse de 340 m/s, le son parcourt 340 m en 1 seconde : l’orage est à 340 m environ.'; } }),
    phrase({ tirer: function (alea) { return { v: alea.un([65, 75]) }; }, phrase: function (q) { return 'Si un cheval au galop parcourt ' + T(d(q.v, 1)) + ' m en une seconde, alors sa vitesse moyenne est de {reponse} m·s⁻¹.'; }, valeur: function (q) { return d(q.v, 1); }, dire: function (q) { return 'Parcourir ' + T(d(q.v, 1)) + ' m en une seconde, c’est avoir une vitesse moyenne de ' + T(d(q.v, 1)) + ' m/s, ce qui s’écrit aussi ' + T(d(q.v, 1)) + ' m·s⁻¹.'; } }),
    trajet({ total: 60, sujet: 'En tout, j’ai parcouru', vitesse: 'ma vitesse moyenne',
      tirer: function (alea) { const t = 5 * alea.entier(3, 4), u = 5 * alea.entier(4, 6); return { t1: t, D1: Math.floor(alea.entier(4, 6) * t / 60), t2: u, D2: Math.round(alea.entier(12, 14) * u / 60) }; },
      enonce: function (q, pause) { return 'J’ai marché ' + q.D1 + ' km pendant ' + q.t1 + ' min, j’ai fait une pause de ' + pause + ' min, puis j’ai couru ' + q.D2 + ' km en ' + q.t2 + ' min.'; } }),
    trajet({ total: 120, sujet: 'En tout, Simon a parcouru', vitesse: 'sa vitesse moyenne',
      tirer: function (alea) { const t = 5 * alea.entier(13, 15), u = 5 * alea.entier(6, 8); return { t1: t, D1: Math.floor(5 * alea.entier(24, 26) * t / 60), t2: u, D2: Math.floor(5 * alea.entier(20, 22) * u / 60) }; },
      enonce: function (q, pause) { return 'Simon a parcouru ' + q.D1 + ' km en ' + q.t1 + ' min sur l’autoroute, puis il a fait une pause de ' + pause + ' min. Il a ensuite parcouru ' + q.D2 + ' km sous la pluie en ' + q.t2 + ' min.'; } }),
    trajet({ total: 30, sujet: 'En tout, j’ai parcouru', vitesse: 'ma vitesse moyenne',
      tirer: function (alea) { const t = alea.entier(15, 20); return { t1: t, D1: Math.round(alea.entier(10, 12) * t / 60), t2: 30 - t, D2: Math.round(alea.entier(4, 5) * (30 - t) / 60) }; },
      enonce: function (q) { return 'J’ai couru ' + q.D1 + ' km en ' + q.t1 + ' min sur un chemin puis, fatigué, j’ai marché ' + q.D2 + ' km pendant ' + q.t2 + ' min.'; } })
  ];

  const exo = {
    id: '4N6s3ex1',
    titre: 'Du mouvement uniforme à la notion de vitesse (moyenne)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète ! Il faut remplir toutes les cases.', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !' },
    liste: PROBLEMES,
    preparer: function (alea) { return [{ v: alea.entier(4, 6), b: alea.entier(3, 4), c: alea.entier(2, 4) }]; },
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste, h = function (t) { return MEP.html('h3', {}, t); };
      zone.append(h('Mouvement uniforme'), p('Quand on se déplace à allure régulière, la distance est proportionnelle à la durée. Le coefficient est la vitesse : distance ÷ durée.'),
        p('Exemple : on parcourt 35 km en 3 h 30 min à vitesse constante. 3 h 30 min = 3,5 h, car 30 min = 30 ÷ 60 h = 0,5 h.'), MEP.n6.tableau(['Durée (h)', 'Distance (km)'], [['3,5', '35'], ['1', '10'], ['2,75', '27,5']], 10),
        p('35 ÷ 3,5 = 10 : la vitesse est 10 km/h. On parcourt 10 km en 1 h, et 2,75 × 10 = 27,5 km en 2 h 45 min.'),
        h('Vitesse moyenne'), p('Si l’allure change, on calcule la distance totale et la durée totale, pauses comprises. La vitesse moyenne est la distance totale divisée par la durée totale.'),
        liste(['On parcourt 25 km en 50 min, on s’arrête 20 min, puis on parcourt 14 km en 20 min.', 'Distance totale : 25 + 14 = 39 km.', 'Durée totale : 50 + 20 + 20 = 90 min = 1,5 h.', 'Vitesse moyenne : 39 ÷ 1,5 = 26, soit 26 km/h.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
