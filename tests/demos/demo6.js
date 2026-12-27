/*
 * demo6.js — droite graduée
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: 'demo6',
    titre: 'Démonstration : droite graduée',
    questions: 4,
    essais: 2,
    modules: ['droite-graduee', 'champs'],
    remarques: { vide: 'Il faut répondre !', incomplet: 'Réponse incomplète !' },
    messages: { voisine: 'Compte bien les graduations !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const debut = alea.entier(0, 8), base = alea.entier(3, 20) * 10, grandes = {};
      if (numero === 3) return { a: alea.entier(1, 7), b: alea.entier(9, 15), droite: { graduations: 16, grandes: { 0: '0', 8: '1', 16: '2' } }, placer: ['A', 'B'], fraction: true };
      for (let r = debut; r <= 28; r += 10) grandes[r] = String(base + r - debut);
      const a = alea.entier(debut, 27), lire = numero !== 2;
      return { a: a, droite: { graduations: 28, grandes: grandes, fixes: lire ? [{ rang: numero === 4 ? a + .5 : a, nom: 'M' }] : [] }, valeur: base + a - debut, placer: lire ? null : ['A'], encadrer: numero === 4 };
    },
    solution: function (q) { return q.fraction ? { A: String(q.a), B: String(q.b) } : q.placer ? { A: String(q.a) } : q.encadrer ? { avant: String(q.valeur), apres: String(q.valeur + 1) } : String(q.valeur); },
    verifier: function (q, r) {
      const s = exo.solution(q);
      if (typeof r === 'string') return !r ? 'vide' : r === s ? 'juste' : 'faux';
      const noms = Object.keys(s), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      if (noms.every(function (n) { return r[n] === s[n]; })) return 'juste';
      return q.placer && noms.every(function (n) { return Math.abs(r[n] - s[n]) <= 1; }) ? 'voisine' : 'faux';
    },
    fautes: function (q, r) { const s = exo.solution(q); return typeof s === 'string' ? ['reponse'] : Object.keys(s).filter(function (n) { return r[n] !== s[n]; }); },
    explication: function (q) { return 'Chaque petite graduation compte pour ' + (q.fraction ? 'un huitième.' : 'une unité.'); },
    consigne: function (q) {
      return q.fraction ? 'Place A d’abscisse ' + q.a + '/8 et B d’abscisse ' + q.b + '/8.' : q.placer ? 'Place le point A d’abscisse ' + q.valeur + '.'
        : q.encadrer ? 'Encadre l’abscisse de M par deux nombres entiers qui se suivent : {avant} < M < {apres}' : 'Quelle est l’abscisse du point M ? {reponse}';
    },
    saisie: function (q) { return q.placer ? { type: 'droite', droite: q.droite, points: q.placer } : { type: 'champs', max: 4, champs: q.encadrer ? { avant: {}, apres: {} } : { reponse: {} } }; },
    figure: function (q, zone, champ) { if (q.placer) zone.append(champ('droite')); else MEP.dessinerDroite(zone, q.droite); },
    aide: function (zone) { MEP.dessinerDroite(zone, { graduations: 10, grandes: { 0: '50', 10: '60' }, fixes: [{ rang: 3, nom: 'K' }] }); zone.append(MEP.html('p', {}, 'De 50 à 60, il y a 10 graduations : chacune compte 1. K a pour abscisse 53.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
