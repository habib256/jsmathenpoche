/*
 * tests/demos/demo117.js — toucher un niveau : thermomètre et étages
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
    id: 'demo117',
    titre: 'Trouver un niveau',
    questions: 6,
    essais: 2,
    modules: ['zones'],
    remarques: { vide: 'Il faut toucher un niveau !' },
    messages: { signe: 'Erreur de signe !', faux: function (q, r) { return 'Faux ! Tu as touché le niveau ' + MEP.ecrireNiveau(r.niveau, true) + ' !'; } },
    reglage: function (q) { return [{ habit: 'thermometre', min: -20, max: 21, unite: '°C' }, { habit: 'etages', min: -15, max: 9 }, { habit: 'thermometre', min: '-5', max: '5', pas: '0.5', ecrire: [0, 1], unite: '°C' }][q.genre]; },
    tirer: function (numero, alea) {
      const genre = (numero - 1) % 3, n = alea.signe() * alea.entier(1, genre === 1 ? 8 : 9);
      return { genre: genre, v: genre === 2 ? String(n / 2) : String(n) };
    },
    consigne: function (q) { return q.genre === 1 ? 'Touche l’étage ' + MEP.ecrireNiveau(q.v, true) + '.' : 'Règle le thermomètre sur ' + MEP.ecrireNiveau(q.v, true) + ' °C.'; },
    saisie: function (q) { return Object.assign({ type: 'zones:echelle' }, exo.reglage(q)); },
    figure: function (q, zone, champ) { zone.append(champ('niveau')); },
    verifier: function (q, r) { return !r.niveau ? 'vide' : r.niveau === q.v ? 'juste' : r.niveau === String(-Number(q.v)) ? 'signe' : 'faux'; },
    solution: function (q) { return { niveau: q.v }; },
    explication: function (q) { return 'On part de 0 et on ' + (q.v[0] === '-' ? 'descend.' : 'monte.'); },
    exemples: function (q) { return [[{ niveau: String(-Number(q.v)) }, 'signe'], [{ niveau: '0' }, 'faux']]; },
    aide: function (zone) { const svg = MEP.svg('svg', { 'class': 'schema', viewBox: '0 0 420 560', role: 'img', 'aria-label': 'Le niveau −3 est trois graduations sous 0' }); MEP.dessinerEchelle(svg, { min: -10, max: 10, niveau: '-3', reperes: [{ valeur: '-3', nom: '−3' }] }); zone.append(MEP.html('p', {}, 'Les nombres négatifs sont sous 0.'), svg); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
