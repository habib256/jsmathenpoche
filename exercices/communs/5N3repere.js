/*
 * 5N3repere.js — points d’un repère, coordonnées entières ou en dixièmes (5N3s3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres » et « repere ». Question { nom, x, y } : coordonnées en graduations, de −10 à 8 et de −7 à 5.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const R = MEP.reperes5 = {
    // ecrire : 'tous' (toutes les graduations), 'un' (+1 seulement) ou 'dixieme' (+0,1 seulement, une graduation vaut 0,1).
    repere: function (ecrire, objets) {
      const d = ecrire === 'dixieme', axe = function (min, max, nom) {
        return d ? { min: String(min / 10), max: String(max / 10), pas: '0.1', ecrire: ['0.1'], plus: true, nom: nom, unite: 347 } : { min: min, max: max, pas: 1, ecrire: ecrire === 'un' ? [1] : 1, plus: true, nom: nom };
      };
      // Toutes les graduations écrites : O à droite de l'axe, sinon « −1 » et « O » se lisent « −10 ».
      const tous = ecrire === 'tous';
      return { x: axe(-10, 9, 'x'), y: axe(-7, 5, 'y'), norme: true, origine: tous ? '' : 'O', objets: (tous ? [['texte', .32, -.5, 'O']] : []).concat(objets || []) };
    },
    NOMS: 'ABCDEFGHMR',
    tirer: function (numero, alea) { return { nom: R.NOMS[numero - 1], x: alea.entier(-10, 8), y: alea.entier(-7, 5) }; },
    coordonnees: function (q, dixieme) { return [q.x, q.y].map(function (n) { return dixieme ? MEP.decimal(n, 1).texte(0, false).replace(',', '.').replace('−', '-') : String(n); }); },
    ecrit: function (q, dixieme) { return q.nom + '\xa0' + MEP.coordonnees(R.coordonnees(q, dixieme)); }, // « A (−3 ; 2) »
    gros: function (t) { return MEP.html('strong', { style: 'font-size:24px;white-space:nowrap' }, t); },

    // Le point et ses pointillés, avec les deux coordonnées écrites sur les axes.
    traces: function (q, dixieme) { const p = R.coordonnees(q, dixieme); return [['pointilles', p[0], p[1], { valeurs: true }], ['point', p[0], p[1], q.nom]]; },
    figure: function (zone, q, ecrire) {
      const d = MEP.dessinerRepere(zone, R.repere(ecrire, [['point', q.x, q.y, q.nom]]));
      return { corriger: function () { d.ajouter(R.traces(q).slice(0, 1), 'correction'); } };
    },
    lireSurAxes: function (q) {
      return 'Sur l’axe des abscisses, ' + q.nom + ' correspond à ' + MEP.nombreRepere(q.x, true) + ' : c’est son abscisse. Sur l’axe des ordonnées, ' + q.nom + ' correspond à ' + MEP.nombreRepere(q.y, true) + ' : c’est son ordonnée. On écrit ' + R.ecrit(q) + '.';
    },
    expliquerPlace: function (q, dixieme) {
      const p = R.coordonnees(q, dixieme), pas = function (n, plus, moins) { const a = Math.abs(n); return a ? a + (a > 1 ? ' graduations ' : ' graduation ') + (n > 0 ? plus : moins) : 'aucun déplacement'; };
      return (dixieme ? 'Une graduation vaut 0,1. ' : '') + 'On part de O. L’abscisse est ' + MEP.nombreRepere(p[0]) + ' : ' + pas(q.x, 'vers la droite', 'vers la gauche') + '. L’ordonnée est ' + MEP.nombreRepere(p[1]) + ' : ' + pas(q.y, 'vers le haut', 'vers le bas') + '.';
    },

    /* ---------- Coordonnées à écrire ---------- */

    verifierLecture: function (q, r) { const code = MEP.fautesCoordonnees([r.x, r.y], [q.x, q.y]); return code === 'signe' ? 'faux' : code; },
    solutionLecture: function (q) { return { x: MEP.nombreRepere(q.x), y: MEP.nombreRepere(q.y) }; },
    consigneLecture: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Écris les coordonnées du point ' + q.nom + '.'), h('p', { 'class': 'bilan' }, [q.nom + ' (\xa0', champ('x'), ' ; ', champ('y'), '\xa0)'])];
    },
    exemplesLecture: function (q) {
      const n = MEP.nombreRepere, e = [[{ x: n(q.x), y: '' }, 'ordonnee'], [{ x: '', y: n(q.y) }, 'abscisse'], [{ x: '−', y: n(q.y) }, 'ecriture'], [{ x: n(q.x + 1), y: n(q.y) }, 'faux'], [{ x: n(q.x, true), y: n(q.y, true) }, 'juste']];
      if (q.x !== q.y) e.push([{ x: n(q.y), y: n(q.x) }, 'inverse']);
      if (q.x) e.push([{ x: n(-q.x), y: n(q.y) }, 'faux']);
      return e;
    },
    // Point d'exemple dont aucune coordonnée n'est celle de la question.
    exemple: function (etat, liste) {
      const q = etat && etat.question || {}, p = liste.filter(function (c) { return c[0] !== q.x && c[1] !== q.y; })[0];
      return { nom: 'M', x: p[0], y: p[1] };
    },
    aideLecture: function (zone, ecrire, etat) {
      const h = MEP.html, M = R.exemple(etat, [[6, -5], [4, -3], [7, -4]]), y = MEP.nombreRepere(M.y);
      MEP.dessinerRepere(zone, R.repere(ecrire, R.traces(M))).svg.setAttribute('class', 'schema');
      zone.append(h('p', {}, 'Exemple : lire les coordonnées de M.'), h('ul', {}, [
        'Pour trouver l’abscisse de M, on rejoint l’axe horizontal, celui des abscisses. On lit +' + M.x + '.',
        'Pour trouver l’ordonnée de M, on rejoint l’axe vertical, celui des ordonnées. On lit ' + y + '.',
        'On écrit toujours l’abscisse en premier : ' + R.ecrit(M) + '.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, 'Un point placé sur l’axe des abscisses a pour ordonnée 0. Un point placé sur l’axe des ordonnées a pour abscisse 0.'));
    },

    /* ---------- Point à placer ---------- */

    attendu: function (q, dixieme) { const r = {}; r[q.nom] = R.coordonnees(q, dixieme).join(';'); return r; },
    verifierPlace: function (q, r, dixieme) { const b = {}; b[q.nom] = R.coordonnees(q, dixieme); const code = MEP.fautesPoints(r, b); return code === 'signe' ? 'faux' : code; },
    consignePlace: function (q, dixieme) { return ['Place le point ', R.gros(R.ecrit(q, dixieme)), '.']; },
    saisiePlace: function (q, ecrire) { return { type: 'repere:points', points: [q.nom], repere: R.repere(ecrire), correction: R.traces(q, ecrire === 'dixieme').slice(0, 1) }; },
    aidePlace: function (zone, ecrire, etat) {
      const h = MEP.html, d = ecrire === 'dixieme', M = R.exemple(etat, [[-8, -5], [-6, -3], [-7, -4]]), p = R.coordonnees(M, d), x = MEP.nombreRepere(p[0]), y = MEP.nombreRepere(p[1]);
      MEP.dessinerRepere(zone, R.repere(ecrire, R.traces(M, d))).svg.setAttribute('class', 'schema');
      zone.append(h('p', {}, 'Exemple : placer le point ' + R.ecrit(M, d) + '.' + (d ? ' Ici, une graduation vaut 0,1.' : '')), h('ul', {}, [
        'Le premier nombre, ' + x + ', est l’abscisse de M. On le cherche sur l’axe horizontal. Tous les points d’abscisse ' + x + ' sont sur la même droite verticale.',
        'Le deuxième nombre, ' + y + ', est l’ordonnée de M. On le cherche sur l’axe vertical. Tous les points d’ordonnée ' + y + ' sont sur la même droite horizontale.',
        'Le point M est à l’intersection de ces deux droites.'
      ].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
