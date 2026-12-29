/*
 * 5G2s3ex4.js — « Alignement »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Rangs : 0 le point A, 1 et 2 les bouts B et C. Longueurs en millimètres : BA, AC, BC.
  const cm = function (n) { return MEP.g3.cm(n, 1); };
  const n = function (q, s) { return s.replace(/[012]/g, function (c) { return q.lettres[c]; }); };
  const dessiner = function (q, zone, tout, classe) {
    const svg = MEP.g3.feuille(zone, [0, 0, 700, 165], n(q, 'Segment [12] et point 0 sur ce segment'), classe), x = 45 + 610 * q.ba / (q.ba + q.ac), P = {}, cotes = {};
    [[x, 80], [45, 80], [655, 80]].forEach(function (p, i) { P[q.lettres[i]] = p; });
    MEP.g3.dessiner(svg, { points: P, segments: [n(q, '12')], lettres: false, centre: [350, 0] });
    q.lettres.forEach(function (l) { MEP.croix(P[l][0], P[l][1], svg); MEP.lettre(P[l][0], P[l][1] - 26, l, svg); });
    // Une ligne de cotes sous la figure, l'autre au-dessous.
    [['10', q.ba, 116], ['02', q.ac, 116], ['12', q.ba + q.ac, 152]].forEach(function (c) {
      const a = P[n(q, c[0][0])][0], b = P[n(q, c[0][1])][0], cherche = c[0] === (q.difference ? '10' : '12');
      MEP.svg('path', { 'class': 'fleche', 'stroke-width': 1.5, d: 'M' + (a + 2) + ' ' + c[2] + 'H' + (b - 2) + 'M' + (a + 9) + ' ' + (c[2] - 4) + 'L' + (a + 2) + ' ' + c[2] + 'L' + (a + 9) + ' ' + (c[2] + 4) + 'M' + (b - 9) + ' ' + (c[2] - 4) + 'L' + (b - 2) + ' ' + c[2] + 'L' + (b - 9) + ' ' + (c[2] + 4) }, svg);
      MEP.g3.ecrire([(a + b) / 2, c[2] - 12], cherche && !tout ? '?' : cm(c[1]), svg);
    });
  };

  const exo = {
    id: '5G2s3ex4',
    titre: 'Alignement',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', contraire: 'Faux ! Regarde bien si tu dois ajouter ou soustraire.' },
    preparer: function (alea) { // deux différences dans chaque moitié, jamais à la première question
      return [2, 7].reduce(function (l, d) { const p = alea.parmi(2, [0, 1, 2, 3].map(function (i) { return d + i; })); return l.concat([d - 1, d, d + 1, d + 2, d + 3].map(function (i) { return p.indexOf(i) >= 0; })); }, []);
    },
    tirer: function (numero, alea, partie) {
      const bc = alea.entier(90, 189), ba = alea.entier(20, bc - 20);
      return { lettres: MEP.g3.lettres(alea, 3, 3), ba: ba, ac: bc - ba, difference: partie.serie[numero - 1], figure: numero < 6 };
    },
    bon: function (q) { return MEP.decimal(q.difference ? q.ba : q.ba + q.ac, 1); },
    contraire: function (q) { return MEP.decimal(q.difference ? q.ba + 2 * q.ac : Math.abs(q.ba - q.ac), 1); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 6 },
    verifier: function (q, r) {
      const lu = MEP.lireNombre(r);
      if (lu.code === 'vide') return 'vide';
      if (!lu.valeur) return 'ecriture';
      if (lu.code === 'zeros') return 'zeros';
      return lu.valeur.egale(exo.bon(q)) ? 'juste' : lu.valeur.egale(exo.contraire(q)) ? 'contraire' : 'faux';
    },
    solution: function (q) { return MEP.saisi(exo.bon(q)); },
    exemples: function (q) { return [[MEP.saisi(exo.contraire(q)), 'contraire'], [MEP.saisi(exo.bon(q).plus(1)), 'faux'], ['0' + MEP.saisi(exo.bon(q)), 'zeros'], [',', 'ecriture']]; },
    explication: function (q) {
      const v = function (x) { return MEP.decimal(x, 1).texte(); }, t = n(q, q.difference ? '10 = 12 − 02 = ' : '12 = 10 + 02 = ') + (q.difference ? v(q.ba + q.ac) + ' − ' : v(q.ba) + ' + ') + v(q.ac) + ' = ' + exo.bon(q).texte() + ' cm.';
      const debut = n(q, '0 est sur le segment [12], donc 10 + 02 = 12. ');
      if (q.figure) return debut + t;
      const d = MEP.html('div', { style: 'max-width:460px' });
      dessiner(q, d, true, 'schema');
      return [debut + t, d];
    },
    consigne: function (q) {
      const s = String.fromCharCode(160);
      const donnees = q.difference ? '12 = {bc} et 02 = {ac}, alors 10 = ' : '10 = {ba} et 02 = {ac}, alors 12 = ';
      return MEP.html('p', {}, n(q, 'Le point 0 appartient au segment [12].')).textContent + ' Si ' + n(q, donnees).replace('{bc}', cm(q.ba + q.ac)).replace('{ac}', cm(q.ac)).replace('{ba}', cm(q.ba)) + '{reponse}' + s + 'cm.' + (q.figure ? '' : ' Réfléchis maintenant sans la figure !');
    },
    figure: function (q, zone) {
      if (!q.figure) { zone.hidden = true; return; }
      dessiner(q, zone);
      return { corriger: function () { MEP.vider(zone); dessiner(q, zone, true); } };
    },
    aide: function (zone) {
      const h = MEP.html;
      dessiner({ lettres: ['M', 'R', 'S'], ba: 40, ac: 65 }, zone, true, 'schema');
      ['Quand un point M appartient au segment [RS], on a : RM + MS = RS.', 'On cherche la longueur totale : on ajoute les deux morceaux. Ici, RS = 4 + 6,5 = 10,5 cm.', 'On cherche un morceau : on enlève l’autre morceau à la longueur totale. Ici, RM = 10,5 − 6,5 = 4 cm.', 'S’il n’y a pas de figure, fais un petit dessin au brouillon.'].forEach(function (t) { zone.append(h('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
