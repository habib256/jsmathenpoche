/*
 * 6N3s4ex2.js — « Division posée classique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Chiffres du quotient de droite à gauche (v1, v2, v3), diviseur et place du chiffre des unités ; petit : dividende le plus petit, borne : le plus grand.
  // Les couples 5 et 2, 2 et 5, 4 et 25 donnent un zéro à droite du dividende.
  const tirage = function (numero, alea) {
    const n = function (a, b) { return alea.entier(a, b); }, variante = n(0, 1), cas = n(0, numero === 2 ? 5 : numero === 4 ? 2 : 3);
    let place = 2, d, v, petit = 0, borne = 9999;
    if (numero === 1) { d = n(2, 9); v = [n(1, 9), n(1, 9)]; petit = 100; }
    if (numero === 2 || numero === 3) {
      place = n(2, 3);
      v = [n(1, 9), numero === 2 ? n(0, 9) : 0, variante ? n(1, 9) : n(place === 3 ? 0 : 1, 3)];
      d = numero === 2 && !variante ? n(2, 6) : n(2, 9);
      const special = numero === 2 ? cas - 3 : cas;
      if (special === 1) { d = 5; v[0] = 2; }
      if (special === 2) { d = 2; v[0] = 5; }
      if (special === 3) { d = 4; v[0] = 5; v[1] = 2; }
      if (variante) petit = 1000; else borne = 999;
    }
    if (numero === 4) {
      v = [cas === 1 ? 2 : cas === 2 ? 5 : n(1, 9), variante ? n(1, 9) : n(1, 4)];
      d = 10 * (variante ? n(2, 9) : n(1, 7)) + (cas === 1 ? 5 : cas === 2 ? 2 : n(1, 9));
      if (variante) petit = 1000; else borne = 999;
    }
    if (numero === 5) {
      place = n(2, 3);
      v = [[n(1, 9), 2, 5, 5][cas], cas === 3 ? 2 : n(0, 9), n(1, 9)];
      d = 10 * n(1, 9) + [n(1, 9), 5, 2, 4][cas];
    }
    const produit = Number(v.slice().reverse().join('')) * d;
    return produit < petit || produit > borne ? tirage(numero, alea) : { v: v, d: d, place: place };
  };

  const exo = {
    id: '6N3s4ex2',
    titre: 'Division posée classique',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      const t = tirage(numero, alea);
      return MEP.posees.divisionExacte(t.v, t.d, t.place, false);
    },
    remarques: { vide: 'Effectue la division !', incomplet: 'Réponse incomplète !', ecriture: 'Écris un seul chiffre par case !', virgules: 'Il faut une seule virgule dans le quotient !' },
    messages: {
      virgule_absente: 'Tu as oublié la virgule dans le quotient !',
      virgule: 'Ta virgule est mal placée dans le quotient !',
      reste: 'Corrige les erreurs ! Le dernier reste doit être plus petit que le diviseur.',
      faux: 'Corrige les erreurs !'
    },
    verifier: function (q, reponse) { return MEP.posees.analyser(q, reponse).code; },
    fautes: function (q, reponse) { return MEP.posees.analyser(q, reponse).fautes; },
    solution: function (q) { return q.op.solution; },
    saisie: function (q) { return q.op.saisie; },
    figure: function (q, zone, champ) { zone.append(q.op.dessin(champ)); },
    exemples: function (q) { return MEP.posees.exemples(q); },
    explication: function (q) { return MEP.posees.expliquerDivision(q); },
    consigne: function () {
      const P = MEP.posees;
      return [P.p('Effectue cette division jusqu’au reste 0. Fais les soustractions et les retenues de tête : écris seulement le quotient et les restes.'),
        P.p('Pour la virgule du quotient, touche « , » juste après le chiffre des unités. Dans les restes, n’écris pas de virgule. Tu peux laisser vides les cases des zéros inutiles.')];
    },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('Exemple : 168,48 divisé par 48. On n’écrit que les restes.'), P.fixe(MEP.divisionPosee('168,48', '48', { decimales: 2 })),
        P.liste(['16 est plus petit que 48 : on prend 168. En 168, combien de fois 48 ? 3 fois. 3 × 48 = 144 et 168 − 144 = 24.',
          'On abaisse le 4, chiffre des dixièmes : on écrit la virgule au quotient, après le 3.', 'En 244, combien de fois 48 ? 5 fois. 5 × 48 = 240 et 244 − 240 = 4.',
          'On abaisse le 8. En 48, combien de fois 48 ? 1 fois. 48 − 48 = 0. La division est finie.']),
        P.p('168,48 ÷ 48 = 3,51.'),
        P.p('Ne pas oublier la virgule ! Si la partie entière est plus petite que le diviseur, le quotient commence par 0.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
