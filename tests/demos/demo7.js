/*
 * demo7.js — tableaux et diagrammes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = [['velo', 'À vélo'], ['pied', 'À pied'], ['bus', 'En autocar scolaire'], ['auto', 'En voiture']];
  const exo = {
    id: 'demo7',
    titre: 'Démonstration : tableaux et diagrammes',
    questions: 6,
    essais: 2,
    modules: ['tableaux', 'graphiques', 'nombres'],
    remarques: { vide: 'Il faut répondre !', incomplet: 'Réponse incomplète !' },
    messages: { une: 'Une seule valeur est fausse !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const v = alea.parmi(4, [2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14]), k = alea.entier(3, 9), parts = alea.parmi(3, [15, 20, 25, 30, 35]).sort(), reste = 100 - parts[0] - parts[1] - parts[2];
      if (numero === 1 || numero === 2) return { genre: numero === 1 ? 'barres' : 'lire', valeurs: v };
      if (numero === 3) return { genre: 'proportion', k: k, haut: alea.parmi(3, [2, 3, 4, 5, 6, 8]) };
      if (numero === 4) return { genre: 'total', valeurs: v };
      return { genre: numero === 5 ? 'secteurs' : 'pourcent', parts: numero === 5 ? [40, 60 - 5 * k, 5 * k] : parts.concat(reste), demi: numero === 5 };
    },
    solution: function (q) {
      const r = {};
      if (q.genre === 'barres') q.valeurs.forEach(function (v, i) { r[NOMS[i][0]] = String(v); });
      else if (q.genre === 'proportion') { r.b = String(q.k * q.haut[1]); r.c = String(q.k * q.haut[2]); r.k = String(q.k); }
      else if (q.genre === 'secteurs') q.parts.forEach(function (v, i) { r[NOMS[i][0]] = String(v); });
      else return String(q.genre === 'lire' ? q.valeurs[2] : q.genre === 'total' ? q.valeurs[0] + q.valeurs[1] + q.valeurs[2] + q.valeurs[3] : q.parts[1]);
      return r;
    },
    verifier: function (q, r) {
      const s = exo.solution(q);
      if (typeof s === 'string') return !r ? 'vide' : r === s ? 'juste' : 'faux';
      const noms = Object.keys(s), vides = noms.filter(function (n) { return !r[n]; }).length, faux = noms.filter(function (n) { return r[n] !== s[n]; }).length;
      return vides ? vides === noms.length ? 'vide' : 'incomplet' : !faux ? 'juste' : faux === 1 ? 'une' : 'faux';
    },
    fautes: function (q, r) { const s = exo.solution(q); return typeof s === 'string' ? ['reponse'] : Object.keys(s).filter(function (n) { return r[n] !== s[n]; }); },
    explication: function (q) { return q.genre === 'proportion' ? 'On multiplie toujours par ' + q.k + '.' : q.genre === 'pourcent' ? 'Le total vaut 100 %.' : 'On lit chaque valeur dans le tableau.'; },
    diagramme: function (q) {
      if (q.genre === 'secteurs' || q.genre === 'pourcent') return { parts: q.parts.map(function (v, i) { return NOMS[i].concat(v); }), unite: '%', demi: q.demi, inconnue: q.demi ? null : 'pied' };
      return { barres: NOMS.map(function (n, i) { return n.concat(q.genre === 'lire' ? q.valeurs[i] : 0); }), max: 15, graduation: 5, titreY: 'Nombre d’élèves' };
    },
    consigne: function (q, champ) {
      const p = function (t) { return MEP.html('p', {}, t); };
      if (q.genre === 'barres') return [p('Construis le diagramme en barres.'), MEP.tableauDonnees([['Transport'].concat(NOMS.map(function (n) { return n[1]; })), ['Élèves'].concat(q.valeurs)], { debout: true })];
      if (q.genre === 'lire') return 'Combien d’élèves viennent en autocar ? {reponse}';
      if (q.genre === 'proportion') return [p('Complète ce tableau de proportionnalité.'), MEP.tableauProportionnel([['Objets'].concat(q.haut), ['Prix (€)', q.k * q.haut[0], champ('b'), champ('c')]], { gauche: champ('k'), grises: [[1, 2], [1, 3]] })];
      if (q.genre === 'total') return [p('Calcule le total.'), MEP.tableauDonnees([['Transport'].concat(NOMS.map(function (n) { return n[1]; }), 'Total'), ['Élèves'].concat(q.valeurs, champ('reponse'))])];
      if (q.genre === 'secteurs') return 'Construis le diagramme : vélo ' + q.parts[0] + ' %, pied ' + q.parts[1] + ' %, autocar ' + q.parts[2] + ' %.';
      return 'Quel est le pourcentage d’élèves qui viennent à pied ? {reponse}';
    },
    saisie: function (q) {
      if (q.genre === 'barres' || q.genre === 'secteurs') return { type: q.genre, diagramme: exo.diagramme(q) };
      return { type: 'champs', max: 3, champs: q.genre === 'proportion' ? { k: { classe: 'chiffre', max: 1 }, b: {}, c: {} } : { reponse: {} } };
    },
    figure: function (q, zone, champ) {
      if (q.genre === 'barres' || q.genre === 'secteurs') zone.append(champ('graphique'));
      else if (q.genre === 'lire') MEP.dessinerBarres(zone, exo.diagramme(q));
      else if (q.genre === 'pourcent') MEP.dessinerSecteurs(zone, exo.diagramme(q));
      else zone.hidden = true;
    },
    aide: function (zone) { MEP.dessinerBarres(zone, { barres: [['a', 'Chats', 4], ['b', 'Chiens', 7]], max: 10, graduation: 5 }); zone.append(MEP.html('p', {}, 'La barre « Chiens » monte jusqu’à 7.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
