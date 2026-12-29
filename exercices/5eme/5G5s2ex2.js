/*
 * 5G5s2ex2.js — « Justifier un calcul d’angle »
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
    id: '5G5s2ex2',
    titre: 'Justifier un calcul d’angle',
    essais: 2,
    modules: ['figures', 'champs', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut saisir une réponse !' },
    messages: { confusion: 'Tu confonds supplémentaires et complémentaires !', faux: 'Faux !' },
    // Questions 1 à 5 : un texte ; 6 à 10 : une figure. total : 90 (complémentaires) ou 180 (supplémentaires).
    tirer: function (numero, alea, partie) {
      const total = [90, 180, 90, 180, 90, 90, 180, 180, 90, 180][numero - 1], figure = numero > 5, vus = (partie && partie.precedentes || []).map(function (q) { return q.n; });
      let n;
      do { n = figure ? alea.entier(12, total - 12) : alea.entier(1, total === 90 ? 89 : 177); } while (vus.indexOf(n) >= 0);
      return figure ? { total: total, n: n, figure: true, noms: alea.lettres(4), pose: [alea.entier(0, 1), alea.entier(0, 1)] } : { total: total, n: n };
    },
    solution: function (q) { return String(q.total - q.n); },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === q.total - q.n ? 'juste' : Number(r) === 270 - q.total - q.n ? 'confusion' : 'faux'; },
    exemples: function (q) { const s = q.total - q.n; return [[String(s + 1), 'faux']].concat(270 - q.total - q.n > 0 ? [[String(270 - q.total - q.n), 'confusion']] : []); },
    explication: function (q) { return (q.total === 90 ? 'Les deux angles sont complémentaires : leur somme est 90°. ' : 'Les deux angles sont supplémentaires : leur somme est 180°. ') + q.total + ' − ' + q.n + ' = ' + (q.total - q.n) + '.'; },
    // noms : [sommet, premier côté, côté commun, dernier côté]
    angles: function (q) { const n = q.noms; return [n[1] + n[0] + n[2], n[2] + n[0] + n[3]]; },
    consigne: function (q, champ) {
      const h = MEP.html;
      if (!q.figure) return h('p', {}, ['Le ' + (q.total === 90 ? 'complémentaire' : 'supplémentaire') + ' d’un angle mesurant ' + q.n + '° mesure ', champ('reponse'), '°.']);
      const a = exo.angles(q), n = q.noms;
      return [h('p', {}, q.total === 90 ? ['L’angle ', MEP.chapeau(n[1] + n[0] + n[3]), ' est un angle droit.'] : 'Les points ' + n[1] + ', ' + n[0] + ' et ' + n[3] + ' sont alignés.'),
        h('p', {}, ['La mesure de l’angle ', MEP.chapeau(a[0]), ' est ' + q.n + '°, alors l’angle ', MEP.chapeau(a[1]), ' mesure ', h('span', { style: 'white-space:nowrap' }, [champ('reponse'), '°.'])])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3, etiquette: 'Mesure de l’angle, en degrés' },
    figure: function (q, zone) {
      if (!q.figure) { zone.hidden = true; return null; }
      const A = MEP.angles5, droit = q.total === 90, S = droit ? [q.pose[0] ? 470 : 170, 320] : [320, 270], signe = q.pose[0] ? 1 : -1, d0 = q.pose[0] ? 180 : 0;
      const d = [d0, d0 + signe * q.n, d0 + signe * q.total];
      const dessiner = function (tout) {
        MEP.vider(zone);
        const svg = A.feuille(zone, 640, 360, 'Demi-droites [' + q.noms[0] + q.noms[1] + '), [' + q.noms[0] + q.noms[2] + ') et [' + q.noms[0] + q.noms[3] + ')' + (droit ? ', angle droit codé' : ''));
        A.angle(svg, S, d[0], d[1], { r: 62, texte: q.n + '°' });
        A.angle(svg, S, d[1], d[2], { r: 46, texte: tout ? q.total - q.n + '°' : '?', couleur: A.TEINTES[1] });
        if (droit) A.angle(svg, S, d[0], d[2], { droit: true });
        d.forEach(function (x, i) {
          const long = droit ? 290 : i === 1 ? 240 : 280, p = A.polaire(S, long - 30, x);
          A.demiDroite(svg, S, x, long);
          MEP.croix(p[0], p[1], svg);
          const n = A.polaire(p, 22, x + (i === 2 ? 90 : i === 0 ? -90 : 90) * signe);
          MEP.lettre(n[0], n[1], q.noms[i + 1], svg);
        });
        A.lettre(svg, S, droit ? 90 : 90, q.noms[0], 22);
      };
      dessiner(false);
      return { corriger: function () { dessiner(true); } };
    },
    aide: function (zone) {
      const h = MEP.html, A = MEP.angles5, dessin = function (n, total, texte) {
        const svg = A.feuille(null, 200, 130, texte), S = total === 90 ? [40, 115] : [100, 112];
        svg.setAttribute('style', 'width:170px;height:auto;flex:none;margin-right:12px');
        A.angle(svg, S, 0, -n, { r: 24, texte: n + '°', taille: 15 });
        A.angle(svg, S, -n, -total, { r: 18, texte: total - n + '°', taille: 15, couleur: A.TEINTES[1] });
        [0, -n, -total].forEach(function (d) { A.demiDroite(svg, S, d, total === 90 ? 105 : 92); });
        return svg;
      };
      zone.append(A.ligneAide(dessin(33, 90, 'Un angle droit partagé en 33° et 57°'), 'Deux angles complémentaires ont pour somme 90° : 33 + 57 = 90. Deux angles adjacents qui forment un angle droit sont complémentaires.'),
        A.ligneAide(dessin(46, 180, 'Un angle plat partagé en 46° et 134°'), 'Deux angles supplémentaires ont pour somme 180° : 46 + 134 = 180. Deux angles adjacents qui forment un angle plat sont supplémentaires.'),
        h('p', {}, 'Pour trouver l’un des deux angles, on soustrait l’autre à la somme. Exemple : le complémentaire d’un angle de 37° mesure 90 − 37 = 53°.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
