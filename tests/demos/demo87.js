/*
 * tests/demos/demo87.js — histogramme à construire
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
    id: 'demo87',
    titre: 'Construire un histogramme',
    questions: 4,
    essais: 2,
    modules: ['tableaux'],
    remarques: { vide: 'Il faut régler les barres !', incomplet: 'Il reste des barres à régler !' },
    messages: { faux: 'Des barres n’ont pas la bonne hauteur !' },
    tirer: function (numero, alea) { const n = numero === 1 ? 4 : alea.entier(5, 7), pas = alea.un([2, 5, 10]), v = []; for (let i = 0; i < n; i++) v.push(alea.entier(1, 12)); return { classes: v.map(function (x, i) { return [i * pas, (i + 1) * pas]; }), v: v }; },
    verifier: function (q, r) { const l = q.v.map(function (x, i) { return r['h' + i]; }), n = l.filter(Boolean).length; return !n ? 'vide' : n < l.length ? 'incomplet' : l.every(function (x, i) { return Number(x) === q.v[i]; }) ? 'juste' : 'faux'; },
    fautes: function (q, r) { return Object.keys(r).filter(function (n) { return Number(r[n]) !== q.v[Number(n.slice(1))]; }); },
    solution: function (q) { return q.v.reduce(function (o, x, i) { o['h' + i] = String(x); return o; }, {}); },
    explication: function (q) { return 'Pour la classe [' + q.classes[0].join(' ; ') + '[, la barre monte jusqu’à ' + q.v[0] + '.'; },
    consigne: function (q) { return ['Représente cette série par un histogramme.', MEP.tableauDonnees([['Durée (min)', 'Effectif']].concat(q.classes.map(function (c, i) { return ['[' + c.join(' ; ') + '[', q.v[i]]; })))]; },
    saisie: { type: 'fonctions-et-donnees:histogramme', classes: function (q) { return q.classes; }, max: 12, graduation: 2, unite: 'min', titreX: 'durée', titreY: 'effectif' },
    figure: function (q, zone, champ) { zone.append(champ('histogramme')); },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Les barres se touchent. La hauteur donne l’effectif de la classe.'), MEP.histogramme({ classes: [[0, 3, 4], [3, 6, 2]], unite: 'min', titreX: 'durée', titreY: 'effectif' })); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
