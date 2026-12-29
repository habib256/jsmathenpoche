/*
 * 5G5s2ex3.js — « Alignement, perpendicularité »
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
    id: '5G5s2ex3',
    titre: 'Alignement, perpendicularité',
    essais: 1,
    modules: ['figures', 'choix', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    // mesures : angles adjacents, de proche en proche ; la somme vaut total, ou total + 1.
    tirer: function (numero, alea) {
      const genre = ['p', 'a', 'p', 'a', 'p', 'a', 'p', 'aa', 'pp', 'aa'][numero - 1], j = alea.entier(0, 1);
      const m = genre === 'p' ? [alea.entier(30, 79)] : genre === 'a' ? [alea.entier(30, 160)] : genre === 'aa' ? [alea.entier(30, 79), alea.entier(30, 79)] : [alea.entier(14, 39), alea.entier(14, 36)];
      const total = genre[0] === 'p' ? 90 : 180, somme = m.reduce(function (s, x) { return s + x; }, 0);
      return { genre: genre, total: total, mesures: m.concat(total + j - somme), vrai: j === 0, noms: genre === 'pp' ? ['O', 't', 'x', 'z', 'y'] : alea.lettres(m.length + 3), tourne: genre[0] === 'a' ? alea.entier(-12, 12) : alea.entier(-8, 8) };
    },
    solution: function (q) { return q.vrai ? 'vrai' : 'faux'; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    exemples: function (q) { return [[q.vrai ? 'faux' : 'vrai', 'faux']]; },
    affirmation: function (q) {
      const n = q.noms, f = n[n.length - 1];
      if (q.genre === 'pp') return 'Les demi-droites [Ot) et [Oy) sont perpendiculaires.';
      return q.total === 90 ? 'Les droites (' + n[1] + n[0] + ') et (' + f + n[0] + ') sont perpendiculaires.' : 'Les points ' + n[1] + ', ' + n[0] + ' et ' + f + ' sont alignés.';
    },
    explication: function (q) {
      const s = q.mesures.join(' + ') + ' = ' + (q.vrai ? q.total : q.total + 1);
      return s + '. ' + (q.vrai ? 'L’affirmation est vraie : les angles forment un angle ' : 'L’affirmation est fausse : la somme n’est pas égale à ' + q.total + '°, les angles ne forment pas un angle ') + (q.total === 90 ? 'droit.' : 'plat.');
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, exo.affirmation(q)), h('p', { 'class': 'mode' }, 'Vrai ou faux ? Sers-toi des mesures écrites : à l’œil, on ne voit pas une différence de 1°.'), champ('reponse')];
    },
    saisie: { type: 'choix', choix: [['vrai', 'Vrai'], ['faux', 'Faux']], colonnes: 2 },
    figure: function (q, zone) {
      const A = MEP.angles5, droit = q.total === 90, S = droit ? [130, 305] : [320, 280], svg = A.feuille(zone, 640, 380, 'Angles de sommet ' + q.noms[0] + ' : ' + q.mesures.join('°, ') + '°');
      let d = droit ? q.tourne : 180 + q.tourne;
      const signe = droit ? -1 : 1, caps = [d];
      q.mesures.forEach(function (m) { d += signe * m; caps.push(d); });
      q.mesures.forEach(function (m, i) { A.angle(svg, S, caps[i], caps[i + 1], { r: 48 + 14 * (i % 2), texte: m + '°', couleur: A.TEINTES[i] }); });
      caps.forEach(function (x, i) {
        const bord = i === 0 || i === caps.length - 1, long = droit ? 272 : bord ? 290 : 250, p = A.polaire(S, long - 28, x);
        A.demiDroite(svg, S, x, long);
        if (droit && bord && q.genre === 'p') A.demiDroite(svg, S, x + 180, 28); // une droite, pas seulement une demi-droite
        if (q.genre !== 'pp') MEP.croix(p[0], p[1], svg);
        const n = A.polaire(p, 20, x + (i === caps.length - 1 ? 90 : -90) * signe);
        MEP.lettre(n[0], n[1], q.noms[i + 1], svg);
      });
      A.lettre(svg, S, droit ? q.tourne + 135 : 90 + q.tourne, q.noms[0], 24);
    },
    aide: function (zone) {
      const h = MEP.html, A = MEP.angles5, dessin = function (m, total, texte) {
        const svg = A.feuille(null, 200, 130, texte), S = total === 90 ? [40, 115] : [100, 112], n = total === 90 ? [0, -m[0], -m[0] - m[1]] : [180, 180 + m[0], 180 + m[0] + m[1]];
        svg.setAttribute('style', 'width:170px;height:auto;flex:none;margin-right:12px');
        A.angle(svg, S, n[0], n[1], { r: 24, texte: m[0] + '°', taille: 15 });
        A.angle(svg, S, n[1], n[2], { r: 18, texte: m[1] + '°', taille: 15, couleur: A.TEINTES[1] });
        n.forEach(function (d) { A.demiDroite(svg, S, d, total === 90 ? 105 : 92); });
        return svg;
      };
      zone.append(A.ligneAide(dessin([28, 62], 90, 'Angles adjacents de 28° et 62°'), 'Deux droites sont perpendiculaires quand elles forment un angle droit. Ici 28 + 62 = 90 : l’angle est droit.'),
        A.ligneAide(dessin([115, 66], 180, 'Angles adjacents de 115° et 66°'), 'Trois points sont alignés quand ils forment un angle plat. Ici 115 + 66 = 181 : l’angle n’est pas plat, les points ne sont pas alignés.'),
        h('p', {}, 'Ajoute les mesures des angles adjacents, puis compare la somme à 90° ou à 180°.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
