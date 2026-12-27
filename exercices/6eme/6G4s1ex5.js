/*
 * 6G4s1ex5.js — « Placer des points sur un angle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Mêmes figures que 6G4s1ex3, comme dans l'original : sommet, un point sur chaque côté,
  // prolongements, place des trois noms. L'angle marqué est plat à la question 4.
  const FIGURES = [
    { sommet: [318, 177], points: [[487, 75], [580, 177]], bouts: [[536, 45], [612, 177]], noms: [[290, 180], [462, 48], [580, 214]] },
    { sommet: [444, 212], points: [[311, 148], [567, 141]], bouts: [[243, 116], [661, 87]], noms: [[444, 246], [291, 182], [588, 172]] },
    { sommet: [393, 94], points: [[236, 197], [563, 215]], bouts: [[236, 197], [563, 215]], troisieme: true, noms: [[395, 60], [206, 206], [592, 226]] },
    { sommet: [420, 133], points: [[587, 51], [283, 200]], bouts: [[624, 33], [246, 218]], noms: [[438, 162], [604, 82], [302, 230]], sens: -1 },
    { sommet: [504, 88], points: [[375, 145], [630, 166]], bouts: [[275, 189], [694, 206]], noms: [[506, 54], [358, 118], [648, 140]] }
  ];

  const exo = {
    id: '6G4s1ex5',
    titre: 'Placer des points sur un angle',
    questions: 5,
    essais: 2,
    modules: ['figures', 'champs', 'etiquettes'],
    remarques: { vide: 'Place les trois lettres sur la figure !', incomplet: 'Ta réponse est incomplète !' },
    messages: { sommet: 'Ce n’est pas le bon sommet !' },
    tirer: function (numero, alea) {
      const l = alea.lettres(3);
      return { numero: numero, nom: l.join(''), ordre: alea.melange(l) };
    },
    verifier: function (q, r) {
      const vides = ['sommet', 'cote1', 'cote2'].filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      return r.sommet === q.nom[1] ? 'juste' : 'sommet'; // les deux autres points peuvent être échangés
    },
    solution: function (q) { return { sommet: q.nom[1], cote1: q.nom[0], cote2: q.nom[2] }; },
    autresJustes: function (q) { return [{ sommet: q.nom[1], cote1: q.nom[2], cote2: q.nom[0] }]; },
    fautes: function (q, r) { return r.sommet === q.nom[1] ? [] : ['sommet']; },
    exemples: function (q) {
      return [[{ sommet: q.nom[0], cote1: q.nom[1], cote2: q.nom[2] }, 'sommet'], [{ sommet: q.nom[1], cote1: '', cote2: q.nom[2] }, 'incomplet']];
    },
    explication: function (q) {
      return ['Dans ', MEP.chapeau(q.nom), ', la lettre du milieu est ' + q.nom[1] + ' : c’est le sommet. ' + q.nom[0] + ' et ' + q.nom[2] + ' sont sur les côtés ; on peut les échanger.'];
    },
    consigne: function (q) {
      return ['Cet angle se nomme ', MEP.chapeau(q.nom), '. Place les points ' + q.ordre[0] + ', ' + q.ordre[1] + ' et ' + q.ordre[2] + ' sur la figure.'];
    },
    saisie: {
      type: 'etiquettes',
      etiquettes: function (q) { return q.ordre.map(function (l) { return [l, l]; }); },
      cibles: { sommet: { etiquette: 'Point où les deux côtés se rejoignent', classe: 'petite' }, cote1: { etiquette: 'Point sur le premier côté', classe: 'petite' }, cote2: { etiquette: 'Point sur le second côté', classe: 'petite' } }
    },
    figure: function (q, zone, champ) {
      const f = FIGURES[q.numero - 1], s = f.sommet, tous = f.bouts.concat(f.noms, [s]);
      const xs = tous.map(function (p) { return p[0]; }), ys = tous.map(function (p) { return p[1]; });
      const x0 = Math.min.apply(null, xs) - 34, y0 = Math.min.apply(null, ys) - 34;
      const svg = MEP.svg('svg', { viewBox: [x0, y0, Math.max.apply(null, xs) + 34 - x0, Math.max.apply(null, ys) + 34 - y0].join(' '), role: 'img', 'aria-label': 'Un angle marqué, avec trois points à nommer' }, zone);
      const d1 = MEP.direction(s, f.points[0]), ecart = ((MEP.direction(s, f.points[1]) - d1 + 540) % 360 + 360) % 360 - 180;
      MEP.secteur(s[0], s[1], 46, d1, f.sens && ecart * f.sens < 0 ? ecart + 360 * f.sens : ecart, svg);
      f.bouts.forEach(function (b) { MEP.trait(s, b, svg); });
      if (f.troisieme) MEP.trait(f.bouts[0], f.bouts[1], svg);
      else f.points.concat([s]).forEach(function (p) { MEP.croix(p[0], p[1], svg); });
      ['sommet', 'cote1', 'cote2'].forEach(function (n, i) { MEP.surFigure(svg, champ(n), f.noms[i][0], f.noms[i][1]); });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 340 130', 'class': 'schema', role: 'img', 'aria-label': 'Angle de sommet E ; G et L sont sur les côtés' }, zone);
      MEP.secteur(50, 100, 45, -27, 27, svg);
      MEP.trait([50, 100], [230, 8], svg);
      MEP.trait([50, 100], [320, 100], svg);
      MEP.lettre(32, 100, 'E', svg);
      MEP.croix(170, 39, svg); MEP.lettre(160, 20, 'G', svg);
      MEP.croix(220, 100, svg); MEP.lettre(220, 118, 'L', svg);
      zone.append(h('p', {}, ['Cet angle se nomme ', MEP.chapeau('GEL'), ' ou ', MEP.chapeau('LEG'), '.']),
        h('p', {}, h('strong', {}, 'La lettre du milieu est celle du sommet : ici, E.')),
        h('p', {}, 'Les deux autres lettres nomment un point sur chaque côté. On peut les échanger : G et L pourraient changer de place.'),
        h('p', {}, 'Fais glisser les lettres sur la figure, ou touche une lettre puis sa place.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
