/*
 * 3G4s3ex4.js — « Constructions de polygones réguliers à partir de l’angle au centre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    // Angle de l'outil « Rotation », réglé par l'élève : le composant le lit au moment où il sert.
    const ROTATION = { angle: 90, sens: 'direct' };
    const tourne = function (l, a) { return l.reduce(function (o, n, i) { o[n] = ['image', i ? l[i - 1] : 'A', 'rotation', 'O', a, 'direct']; return o; }, {}); };
    const OUTIL = 'L’outil « Rotation » fait tourner un point autour d’un centre : choisis l’angle avec les boutons.';
    const tache = function (q) {
      const t = {
        2: { n: 3, nom: 'ABC n’est pas un triangle équilatéral de centre O', texte: 'Construis les points B et C tels que ABC soit un triangle équilatéral de centre O.', exp: 'L’angle au centre d’un triangle équilatéral mesure 360° ÷ 3 = 120°. B est l’image de A par la rotation de centre O et d’angle 120°, et C est l’image de B.' },
        4: { n: 8, nom: 'ABCDEFGH n’est pas un octogone régulier de centre O', texte: 'Construis les points B, C, D, E, F, G et H tels que ABCDEFGH soit un octogone régulier de centre O.', exp: 'L’angle au centre d’un octogone régulier mesure 360° ÷ 8 = 45°. On passe d’un sommet au suivant par une rotation de centre O et d’angle 45°.' },
        5: { n: 5, nom: 'ABCDE n’est pas un pentagone régulier de centre O', texte: 'Construis les points B, C, D et E tels que ABCDE soit un pentagone régulier de centre O.', exp: 'L’angle au centre d’un pentagone régulier mesure 360° ÷ 5 = 72°. On passe d’un sommet au suivant par une rotation de centre O et d’angle 72°.' }
      }[q.numero];
      return t && Object.assign(t, { x: q.x, y: q.y, centre: true, rotation: ROTATION, texte: [t.texte, OUTIL], solution: tourne('BCDEFGH'.slice(0, t.n - 1).split(''), 360 / t.n) });
    };
    // Réglage de l'angle, à la suite des outils.
    const regler = function (zone) {
      const h = MEP.html, barre = zone.querySelector('.fd-outils'), vu = h('strong', { style: 'display:inline-block;min-width:3.2em;text-align:center', 'aria-live': 'polite', 'data-angle': '' });
      if (!barre) return;
      const changer = function (d) {
        ROTATION.angle = Math.max(1, Math.min(180, ROTATION.angle + d));
        vu.textContent = ROTATION.angle + '°';
        if (d) barre.querySelector('[data-outil="rotation"]').click(); // l'outil est choisi, sa consigne donne l'angle
      };
      const bouton = function (d) { return h('button', { type: 'button', 'class': 'touche', 'data-tourner': String(d), 'aria-label': (d > 0 ? 'Augmenter' : 'Diminuer') + ' l’angle de la rotation de ' + Math.abs(d) + ' degré' + (Math.abs(d) > 1 ? 's' : ''), clic: function () { changer(d); } }, (d > 0 ? '+' : '−') + Math.abs(d)); };
      ROTATION.angle = 90;
      barre.append(h('span', { 'class': 'fd-angle', role: 'group', 'aria-label': 'Angle de la rotation', style: 'white-space:nowrap' }, ['Angle : ', bouton(-10), bouton(-1), vu, bouton(1), bouton(10)]));
      changer(0);
    };
    const exo = C.exercice({
      id: '3G4s3ex4',
      titre: 'Constructions de polygones réguliers à partir de l’angle au centre',
      tirer: function (numero, alea) { return { numero: numero, x: alea.entier(400, 460), y: alea.entier(100, 140), t: alea.entier(0, 71) * 5 }; },
      page: function (q) {
        const n = q.numero === 1 ? 3 : 8, T = 'ABCDEFGH'.slice(0, n);
        if (q.numero === 1 || q.numero === 3) return { fig: C.cercle(C.regulier(n, q.t), Object.assign(C.segments(C.cotes(n).concat('OA', 'OB')), { x: ['angle', 'A', 'O', 'B', { style: '1', rayon: 34 }] }), { titre: T + ' de centre O' }), texte: [n === 3 ? 'ABC est un triangle équilatéral de centre O.' : T + ' est un octogone régulier de centre O.', 'Calcule la mesure de l’angle au centre ^AOB^ :', '^AOB^ = {a}'], att: { a: C.mesure(360 / n) }, noms: { a: 'Mesure de l’angle AOB' },
          exp: 'Les ' + n + ' angles au centre qui interceptent les côtés ont la même mesure. Donc ^AOB^ = 360° ÷ ' + n + ' = ' + 360 / n + '°.' };
        return C.pagePolygone(tache(q));
      },
      tache: tache,
      remarques: C.remarquesPolygone,
      outils: ['calculatrice'],
      messages: { polygone: function (q) { return tache(q).nom + ' !'; }, deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.' },
      aide: function (zone, c) {
        const i = c && c.question ? c.question.numero : 1;
        C.dessinPolygone(zone, 10, { cercle: true, centre: 'O', rayons: [0, 1], noms: { 0: 'R', 1: 'S' }, titre: 'Décagone régulier de centre O, avec les rayons [OR] et [OS]' });
        C.puces(zone, ['L’angle au centre d’un polygone régulier à *n* côtés mesure 360° ÷ *n*.', 'Exemple : pour un décagone régulier (10 côtés), ^ROS^ = 360° ÷ 10 = 36°.'].concat(i % 2 && i < 5 ? [] : ['Pour construire le polygone, commence par le cercle de centre O qui passe par A : tous les sommets sont sur ce cercle.'], i % 2 && i < 5 ? [] : ['Pour passer d’un sommet au suivant, on tourne autour de O d’un angle égal à l’angle au centre. Avec l’outil « Rotation », calcule cet angle, règle-le avec les boutons, touche le point à faire tourner, puis le centre.']));
        if (i === 2 || i > 3) zone.append(C.p('Pour donner son nom à un point : outil « Nommer ». Les points de passage peuvent garder leur nom provisoire.'));
      }
    });
    const figure = exo.figure;
    exo.figure = function (q, zone, champ) { const f = figure(q, zone, champ); if (tache(q)) regler(zone); return f; };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
