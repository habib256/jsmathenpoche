/*
 * 5G6s2ex2.js — « Solide à partir du patron »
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
    id: '5G6s2ex2',
    titre: 'Solide à partir du patron',
    questions: 5,
    essais: 1,
    modules: ['instruments', 'exercices/communs/5G6patrons'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut désigner un solide !' },
    messages: { faux: 'Faux ! La base ne convient pas.', hauteur: 'Faux ! La hauteur ne convient pas.' },
    // Un pavé droit, un prisme à base triangulaire, un cylindre, puis des bases à quatre et cinq côtés.
    preparer: function (alea) { return [alea.entier(4, 5), alea.entier(0, 1), alea.entier(2, 3), 6, 7]; },
    tirer: function (numero, alea, partie) {
      const k = alea.entier(0, 2);
      return { solide: partie.serie[numero - 1], k: k, quart: k < 2 && alea.entier(0, 1) === 1, angles: [0, 1, 2].map(function () { return alea.parmi(1, [30, 45])[0]; }), sortes: alea.melange([-1].concat(alea.parmi(2, [0, 1, 2, 3]))) };
    },
    verifier: function (q, r) { return !r || !r.choix ? 'vide' : r.choix === exo.solution(q) ? 'juste' : q.sortes['ABC'.indexOf(r.choix)] < 2 ? 'hauteur' : 'faux'; },
    solution: function (q) { return 'ABC'[q.sortes.indexOf(-1)]; },
    s: function (q, i) { const Q = MEP.patrons5, s = Q.SOLIDES[q.solide]; return i === undefined || q.sortes[i] < 0 ? s : Q.autre(s, q.sortes[i]); },
    explication: function (q) {
      const Q = MEP.patrons5;
      return Q.explication(exo.s(q)) + ' ' + [0, 1, 2].filter(function (i) { return q.sortes[i] >= 0; }).map(function (i) {
        const s = exo.s(q, i), h = 'sa hauteur mesure ' + Q.cm(s.h), b = 'sa base est trop grande';
        return 'Le solide ' + 'ABC'[i] + ' ne convient pas : ' + (q.sortes[i] < 2 ? h : q.sortes[i] === 2 ? b : b + ' et ' + h) + '.';
      }).join(' ');
    },
    cadre: function (i) { return [350 + 178 * i, 40, 178, 320]; },
    patron: function (q) { const Q = MEP.patrons5; return Q.placer(Q.patron(exo.s(q), q.k, ''), [0, 10, 348, 350], q.quart); },
    etapes: function (q) { const Q = MEP.patrons5, i = q.sortes.indexOf(-1); return Q.etapes(exo.s(q), Q.geometrie(exo.s(q), exo.cadre(i), q.angles[i]), exo.patron(q)); },
    consigne: function (q) { const s = exo.s(q); return [MEP.html('p', {}, 'Voici un patron. Désigne le ' + s.nom + ' que l’on obtient en le pliant.'), MEP.html('p', { 'class': 'mode' }, s.rayon ? MEP.patrons5.noteCylindre : MEP.patrons5.note)]; },
    saisie: { type: 'choix', choix: [['A', 'Solide A'], ['B', 'Solide B'], ['C', 'Solide C']] },
    figure: function (q, zone) {
      const Q = MEP.patrons5;
      return Q.plan(zone, 890, 365, function (g) {
        Q.dessinerPatron(g, exo.patron(q));
        [0, 1, 2].forEach(function (i) { const c = exo.cadre(i); Q.dessinerSolide(g, exo.s(q, i), c, q.angles[i]); Q.nommer(g, c[0] + c[2] / 2, 16, 'Solide ' + 'ABC'[i]); });
      }, function () { return exo.etapes(q); });
    },
    aide: function (zone) { MEP.patrons5.aide(zone, 'Élimine un solide dès qu’une de ses longueurs ne se retrouve pas sur le patron.'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
