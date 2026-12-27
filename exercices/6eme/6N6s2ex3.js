/*
 * 6N6s2ex3.js — « Construire un diagramme (semi-)circulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const DIAGRAMMES = [
    { demi: true, quoi: 'le personnel d’une entreprise', noms: ['Hommes', 'Femmes'], demande: ['d’hommes dans cette entreprise', 'de femmes dans cette entreprise'] },
    { demi: true, quoi: 'la répartition des élèves d’un collège', noms: ['Externes', 'Demi-pensionnaires', 'Internes'], demande: ['d’élèves externes', 'd’élèves demi-pensionnaires', 'd’élèves internes'] },
    { quoi: 'les lieux de vacances des élèves d’un collège', noms: ['Mer', 'Montagne', 'Campagne'], demande: ['d’élèves qui passent leurs vacances à la mer', 'd’élèves qui passent leurs vacances à la montagne', 'd’élèves qui passent leurs vacances à la campagne'] },
    { demi: true, quoi: 'les instruments de musique étudiés par des élèves (un seul par élève)', noms: ['Piano', 'Flûte', 'Violon', 'Trompette'], demande: ['d’élèves qui jouent du piano', 'd’élèves qui jouent de la flûte', 'd’élèves qui jouent du violon', 'd’élèves qui jouent de la trompette'] },
    { quoi: 'les sports pratiqués par des élèves (un seul par élève)', noms: ['Basket', 'Football', 'Volley', 'Tennis'], demande: ['d’élèves qui pratiquent le basket', 'd’élèves qui pratiquent le football', 'd’élèves qui pratiquent le volley', 'd’élèves qui pratiquent le tennis'] }
  ];

  const exo = {
    id: '6N6s2ex3',
    titre: 'Construire un diagramme (semi-)circulaire',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'champs', 'graphiques', 'exercices/communs/6N4fractions', 'exercices/communs/6N6donnees'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Des effectifs de 20 à 44, puis leurs pourcentages arrondis ; le dernier complète à 100.
    tirer: function (numero, alea) {
      const d = DIAGRAMMES[numero - 1], n = d.noms.length, l = [];
      for (let k = 20; k <= 44; k++) l.push(k);
      let p;
      do {
        const e = alea.parmi(n, l), t = e.reduce(function (s, x) { return s + x; }, 0);
        p = e.slice(1).map(function (x) { return Math.floor((200 * x + t) / (2 * t)); });
        p.push(100 - p.reduce(function (s, x) { return s + x; }, 0));
      } while (!MEP.donnees.lisible(p, d.demi));
      return { g: numero - 1, p: p, n: alea.entier(0, n - 1) };
    },
    verifier: function (q, r) { return MEP.fractions.verifierNombre(r, q.p[q.n]); },
    solution: function (q) { return String(q.p[q.n]); },
    exemples: function (q) { return MEP.fractions.exemplesNombre(q.p[q.n]); },
    explication: function (q) {
      const a = q.p.filter(function (x, i) { return i !== q.n; });
      return 'Le diagramme entier représente 100 %. On calcule : 100 − ' + (a.length > 1 ? '(' + a.join(' + ') + ')' : a[0]) + ' = ' + q.p[q.n] + '. Le pourcentage cherché est ' + q.p[q.n] + ' %.';
    },
    consigne: function (q, champ) {
      const d = DIAGRAMMES[q.g], p = MEP.fractions.p;
      return [p('Le diagramme ' + (d.demi ? 'semi-circulaire' : 'circulaire') + ' représente, en pourcentages, ' + d.quoi + '.'), p('Quel est le pourcentage ' + d.demande[q.n] + ' ?'), MEP.html('p', {}, ['Réponse : ', champ('reponse'), ' %'])];
    },
    saisie: { type: 'champs', max: 4 },
    figure: function (q, zone) {
      const d = DIAGRAMMES[q.g];
      MEP.dessinerSecteurs(zone, { parts: d.noms.map(function (n, i) { return ['p' + i, n, q.p[i]]; }), demi: d.demi, unite: '%', inconnue: 'p' + q.n });
      return null;
    },
    aide: function (zone) {
      const p = MEP.fractions.p;
      zone.append(p('Le disque entier, ou le demi-disque entier, représente 100 %. Tous les pourcentages ensemble font donc 100 %.'));
      MEP.dessinerSecteurs(zone, { parts: [['a', 'Chats', 45], ['b', 'Chiens', 30], ['c', 'Lapins', 25]], unite: '%', inconnue: 'c' });
      zone.append(p('Exemple : chats 45 %, chiens 30 %. Pour les lapins, on calcule 45 + 30 = 75, puis 100 − 75 = 25 : il y a 25 % de lapins.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
