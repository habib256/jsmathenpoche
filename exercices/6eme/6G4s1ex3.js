/*
 * 6G4s1ex3.js — « Placer le sommet et les points sur les côtés »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Cinq figures, d'après les mesures du fichier d'origine : sommet, un point sur chaque côté,
  // prolongement du côté au-delà du point, place des trois noms. L'angle marqué est plat à la question 4.
  const FIGURES = [
    { sommet: [318, 177], points: [[487, 75], [580, 177]], bouts: [[536, 45], [612, 177]], noms: [[290, 180], [462, 48], [580, 214]] },
    { sommet: [444, 212], points: [[311, 148], [567, 141]], bouts: [[243, 116], [661, 87]], noms: [[444, 246], [291, 182], [588, 172]] },
    { sommet: [393, 94], points: [[256, 184], [538, 197]], bouts: [[218, 209], [575, 224]], noms: [[395, 60], [226, 172], [566, 190]] },
    { sommet: [420, 133], points: [[587, 51], [283, 200]], bouts: [[624, 33], [246, 218]], noms: [[438, 162], [604, 82], [302, 230]], sens: -1 },
    { sommet: [504, 88], points: [[375, 145], [630, 166]], bouts: [[275, 189], [694, 206]], noms: [[506, 54], [358, 118], [648, 140]] }
  ];

  const exo = {
    id: '6G4s1ex3',
    titre: 'Placer le sommet et les points sur les côtés',
    questions: 5,
    essais: 2,
    modules: ['figures', 'champs', 'etiquettes'],
    remarques: { vide: 'Place les trois lettres sur la figure !', incomplet: 'Ta réponse est incomplète !' },
    messages: { sommet: 'Ce n’est pas le bon sommet !' },
    figures: FIGURES,
    tirer: function (numero, alea) {
      const l = alea.lettres(3);
      return { numero: numero, sommet: l[0], cotes: [l[1], l[2]], ordre: l.slice().sort() };
    },
    verifier: function (q, reponse) {
      const lettres = [reponse.sommet, reponse.cote1, reponse.cote2], vides = lettres.filter(function (x) { return !x; }).length;
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      // Les deux points des côtés peuvent être échangés : les deux réponses sont justes.
      return reponse.sommet === q.sommet ? 'juste' : 'sommet';
    },
    autresJustes: function (q) { return [{ sommet: q.sommet, cote1: q.cotes[1], cote2: q.cotes[0] }]; },
    fautes: function (q, reponse) { return reponse.sommet === q.sommet ? [] : ['sommet']; },
    solution: function (q) { return { sommet: q.sommet, cote1: q.cotes[0], cote2: q.cotes[1] }; },
    explication: function (q) { return 'Le sommet est ' + q.sommet + ', l’origine commune des deux demi-droites. ' + q.cotes[0] + ' et ' + q.cotes[1] + ' sont sur les côtés ; on peut les échanger.'; },
    consigne: function (q) {
      const a = q.sommet, b = q.cotes[0], c = q.cotes[1], donnee = q.numero < 5
        ? 'Les demi-droites [' + a + b + ') et [' + a + c + ') sont les côtés de l’angle.'
        : a + ' est le sommet de l’angle ; ' + b + ' et ' + c + ' sont des points des côtés.';
      return donnee + ' Place les points ' + q.ordre[0] + ', ' + q.ordre[1] + ' et ' + q.ordre[2] + ' sur la figure.';
    },
    saisie: {
      type: 'etiquettes',
      etiquettes: function (q) { return q.ordre.map(function (l) { return [l, l]; }); },
      cibles: { sommet: { etiquette: 'Point où les deux côtés se rejoignent', classe: 'petite' }, cote1: { etiquette: 'Point sur le premier côté', classe: 'petite' }, cote2: { etiquette: 'Point sur le second côté', classe: 'petite' } }
    },
    exemples: function (q) {
      return [[{ sommet: q.cotes[0], cote1: q.sommet, cote2: q.cotes[1] }, 'sommet'], [{ sommet: q.sommet, cote1: '', cote2: q.cotes[1] }, 'incomplet']];
    },
    figure: function (q, zone, champ) {
      const f = FIGURES[q.numero - 1], s = f.sommet, tous = f.bouts.concat(f.noms, [s]);
      const xs = tous.map(function (p) { return p[0]; }), ys = tous.map(function (p) { return p[1]; });
      const x0 = Math.min.apply(null, xs) - 34, y0 = Math.min.apply(null, ys) - 34;
      const svg = MEP.svg('svg', { viewBox: [x0, y0, Math.max.apply(null, xs) + 34 - x0, Math.max.apply(null, ys) + 34 - y0].join(' '), role: 'img', 'aria-label': 'Un angle marqué, avec trois points à nommer' }, zone);
      const d1 = MEP.direction(s, f.points[0]), ecart = ((MEP.direction(s, f.points[1]) - d1 + 540) % 360 + 360) % 360 - 180;
      MEP.secteur(s[0], s[1], 46, d1, f.sens && ecart * f.sens < 0 ? ecart + 360 * f.sens : ecart, svg);
      f.bouts.forEach(function (b) { MEP.trait(s, b, svg); });
      f.points.concat([s]).forEach(function (p) { MEP.croix(p[0], p[1], svg); });
      ['sommet', 'cote1', 'cote2'].forEach(function (n, i) { MEP.surFigure(svg, champ(n), f.noms[i][0], f.noms[i][1]); });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 340 130', 'class': 'schema', role: 'img', 'aria-label': 'Angle de sommet E, de côtés [EF) et [EG)' }, zone);
      MEP.secteur(50, 100, 45, -27, 27, svg);
      MEP.trait([50, 100], [230, 8], svg);
      MEP.trait([50, 100], [320, 100], svg);
      MEP.lettre(32, 100, 'E', svg);
      MEP.croix(170, 39, svg); MEP.lettre(160, 20, 'F', svg);
      MEP.croix(220, 100, svg); MEP.lettre(220, 118, 'G', svg);
      zone.append(h('p', {}, 'Les côtés de cet angle sont les demi-droites [EF) et [EG). La lettre écrite en premier, commune aux deux, est celle du sommet : E.'),
        h('p', {}, 'Les deux autres lettres nomment un point sur chaque côté.'),
        h('p', {}, 'Fais glisser les lettres sur la figure, ou touche une lettre puis sa place.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
