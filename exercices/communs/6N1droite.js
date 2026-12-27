/*
 * 6N1droite.js — droites graduées de la série 6N1s5 : tirages, dessin, aide
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// q : { nom, decalage, pos, debut, ecart }. Trois grandes graduations : debut, debut + ecart, debut + 2 × ecart, chaque
// écart partagé en dix. pos : place du point, en petites graduations, à partir de la première grande ; decalage : rang de celle-ci.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = 'ABCDEFGHIJ';
  // Par question : [décalage de la première grande graduation, fonction qui renvoie [debut, ecart] en unités du rang, décimales].
  const c = function (alea) { return alea.entier(1, 9); }, peut = function (alea, n) { return alea.entier(0, 1) * n; };
  const ENTIERS = [
    [0, function () { return [0, 10]; }, 0],
    [0, function () { return [0, 100]; }, 0],
    [0, function () { return [0, 1000]; }, 0],
    [5, function (a) { return [c(a) * 100, 100]; }, 0],
    [0, function (a) { return [a.entier(5, 8) * 10000, 10000]; }, 0],
    [5, function (a) { return [a.entier(3, 9) * 1000, 1000]; }, 0],
    [8, function (a) { return [c(a) * 1000 + peut(a, c(a)) * 100 - 100, 100]; }, 0],
    [8, function (a) { return [a.entier(2, 9) * 1000 + peut(a, a.entier(6, 9)) * 100 - 100, 100]; }, 0],
    [8, function (a) { return [c(a) * 10000 + 8000, 1000]; }, 0],
    [0, function () { return [0, 1]; }, 0]
  ];
  const DECIMAUX = [
    [0, function () { return [0, 1]; }, 0],
    [0, function (a) { return [c(a), 1]; }, 0],
    [5, function (a) { return [a.entier(1, 10), 1]; }, 0],
    [0, function () { return [0, 1]; }, 1],
    [0, function (a) { return [a.entier(1, 99), 1]; }, 1],
    [5, function (a) { return [a.entier(1, 100), 1]; }, 1],
    [8, function (a) { return [c(a) * 100 + peut(a, c(a)) * 10 - 1, 1]; }, 1],
    [0, function () { return [0, 1]; }, 2],
    [0, function (a) { return [a.entier(1, 1000), 1]; }, 2],
    [8, function (a) { return [a.entier(1, 10) * 100 + peut(a, c(a)) * 10 + peut(a, c(a)) - 1, 1]; }, 2]
  ];

  const D = MEP.droites = {
    tirer: function (numero, alea, decimaux) {
      const t = (decimaux ? DECIMAUX : ENTIERS)[numero - 1], g = t[1](alea);
      let pos;
      do pos = alea.entier(-t[0], 28 - t[0]); while (pos % 10 === 0);
      return { nom: NOMS[numero - 1], decalage: t[0], pos: pos, debut: MEP.decimal(g[0], t[2]).texte(0, false), ecart: MEP.decimal(g[1], t[2]).texte(0, false) };
    },
    pas: function (q) { return MEP.nb(q.ecart).fois('0,1'); }, // valeur d'une petite graduation
    // Nombre écrit sous la graduation de place pos (négative : avant la première grande graduation).
    valeur: function (q, pos) { const v = D.pas(q).fois(Math.abs(pos)); return pos < 0 ? MEP.nb(q.debut).moins(v) : MEP.nb(q.debut).plus(v); },
    abscisse: function (q) { return D.valeur(q, q.pos); },
    dessin: function (q, montrer) {
      const grandes = {};
      [0, 10, 20].forEach(function (p) { grandes[p + q.decalage] = D.valeur(q, p).texte(); });
      return { graduations: 28, grandes: grandes, fixes: montrer ? [{ rang: q.pos + q.decalage, nom: q.nom }] : [] };
    },
    // « On part de 200 et on avance de 3 petites graduations : 200 + 3 × 10 = 230. »
    expliquer: function (q) {
      const pres = Math.max(0, Math.min(20, Math.floor((q.pos + 4) / 10) * 10)), n = Math.abs(q.pos - pres), avant = q.pos < pres;
      const grande = D.valeur(q, pres).texte(), pas = D.pas(q).texte();
      return 'De ' + D.valeur(q, 0).texte() + ' à ' + D.valeur(q, 10).texte() + ', il y a 10 petits intervalles : chacun vaut ' + MEP.nb(q.ecart).texte() + ' ÷ 10 = ' + pas + '. On part de ' + grande +
        ' et on ' + (avant ? 'recule' : 'avance') + ' de ' + n + ' petite' + (n > 1 ? 's' : '') + ' graduation' + (n > 1 ? 's' : '') + ' : ' + grande + (avant ? ' − ' : ' + ') + n + ' × ' + pas + ' = ' + D.abscisse(q).texte() + '.';
    },
    exemples: function (q) {
      return MEP.decimaux.malEcrits(D.abscisse(q)).concat([[MEP.saisi(D.valeur(q, q.pos + 1)), 'faux'], [MEP.saisi(D.valeur(q, q.pos + 10)), 'faux']]);
    },

    /* ---------- Aide : des nombres pris hors des tirages ---------- */

    aide: function (zone, decimaux, placer) {
      const h = MEP.html, t = decimaux ? ['24', '25', '26', '1', '0,1', '25,3', '25,8'] : ['340', '350', '360', '10', '1', '353', '358'];
      zone.append(h('p', {}, placer ? 'Exemple : placer K d’abscisse ' + t[5] + ' et L d’abscisse ' + t[6] + '.' : 'Exemple : lire les abscisses de K et de L.'));
      MEP.dessinerDroite(zone, { graduations: 28, grandes: { 4: t[0], 14: t[1], 24: t[2] }, fixes: [{ rang: 17, nom: 'K' }, { rang: 22, nom: 'L' }] }).svg.setAttribute('class', 'schema');
      zone.append(h('ol', {}, [
        'Entre deux grandes graduations, l’écart est de ' + t[3] + '. Il est partagé en 10 parts égales : une petite graduation vaut ' + t[3] + ' ÷ 10 = ' + t[4] + '.',
        'On compte à partir de la grande graduation la plus proche, en avançant ou en reculant.',
        placer ? 'Pour K : ' + t[5] + ', c’est ' + t[1] + ' + 3 × ' + t[4] + '. On avance de 3 petites graduations après ' + t[1] + '.' : 'K est 3 petites graduations après ' + t[1] + ' : ' + t[1] + ' + 3 × ' + t[4] + ' = ' + t[5] + '.',
        placer ? 'Pour L : ' + t[6] + ', c’est ' + t[2] + ' − 2 × ' + t[4] + '. On recule de 2 petites graduations avant ' + t[2] + '.' : 'L est 2 petites graduations avant ' + t[2] + ' : ' + t[2] + ' − 2 × ' + t[4] + ' = ' + t[6] + '.'
      ].map(function (x) { return h('li', {}, x); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
