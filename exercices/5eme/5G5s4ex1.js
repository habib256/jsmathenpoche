/*
 * 5G5s4ex1.js — « Problèmes classiques »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const TEXTES = {
    opp: ['Opposés par le sommet', 'si deux angles sont opposés par le sommet, alors ils ont la même mesure.'],
    ai1: ['Alternes-internes (1)', 'si deux droites coupées par une sécante forment des angles alternes-internes de même mesure, alors elles sont parallèles.'],
    co1: ['Correspondants (1)', 'si deux droites coupées par une sécante forment des angles correspondants de même mesure, alors elles sont parallèles.'],
    sup: ['Supplémentaires', 'si la somme des mesures de deux angles est égale à 180°, alors ils sont supplémentaires.'],
    ai2: ['Alternes-internes (2)', 'si deux droites parallèles sont coupées par une sécante, alors les angles alternes-internes ont la même mesure.'],
    co2: ['Correspondants (2)', 'si deux droites parallèles sont coupées par une sécante, alors les angles correspondants ont la même mesure.'],
    iso: ['Triangle isocèle', 'si un triangle est isocèle, alors ses angles à la base ont la même mesure.']
  };
  const MESURE = [['somme', 'somme'], ['mesure', 'mesure'], ['bissectrice', 'bissectrice']];
  // preuves : ensembles de propriétés acceptés ; le premier est celui de l'original.
  const PROBLEMES = [
    { texte: 'La somme des mesures des angles d’un triangle est égale à {}°.', mot: '180', preuves: [['ai2'], ['ai2', 'sup']], donnee: '(d) // (d’)', figure: 'Triangle entre deux droites parallèles, un sommet sur (d), les deux autres sur (d’)',
      raisons: ['Les trois angles d’un triangle, mis côte à côte, forment un angle plat : 180°.', 'Les angles 1 et 4 sont alternes-internes, les angles 2 et 5 aussi : ils ont la même mesure, car (d) // (d’). Les angles 4, 3 et 5 forment un angle plat, donc la somme des angles 1, 2 et 3 est 180°.'] },
    { texte: 'Si deux droites parallèles sont coupées par une sécante, alors deux angles alternes-externes ont la même {}.', choix: MESURE, mot: 'mesure', preuves: [['opp', 'ai2'], ['opp', 'co2']], donnee: '(xx’) // (yy’)', figure: 'Deux droites parallèles et une sécante, deux angles alternes-externes',
      raisons: ['Les angles 1 et 2 sont alternes-externes : ils ont la même mesure, car les droites sont parallèles.', 'Les angles 1 et 3 sont opposés par le sommet, les angles 4 et 2 aussi. Les angles 3 et 4 sont alternes-internes, avec des droites parallèles. Les quatre angles ont donc la même mesure.'] },
    { texte: 'Deux angles consécutifs d’un parallélogramme sont {}.', choix: [['complementaires', 'complémentaires'], ['mesure', 'de même mesure'], ['supplementaires', 'supplémentaires']], mot: 'supplementaires', preuves: [['co2'], ['co2', 'sup']], donnee: 'ABCD est un parallélogramme.', figure: 'Parallélogramme ABCD',
      raisons: ['La somme des mesures des angles 1 et 2 est 180°.', 'Les angles 1 et 3 sont correspondants, avec des droites parallèles : ils ont la même mesure. Les angles 2 et 3 forment un angle plat, donc la somme des angles 1 et 2 est 180°.'] },
    { texte: 'Deux angles opposés d’un parallélogramme ont la même {}.', choix: [MESURE[1], MESURE[2], MESURE[0]], mot: 'mesure', preuves: [['ai2', 'co2']], donnee: 'EFGH est un parallélogramme.', figure: 'Parallélogramme EFGH',
      raisons: ['Les angles 1 et 2 ont la même mesure.', 'Les angles 1 et 3 sont correspondants, les angles 3 et 2 sont alternes-internes, avec des droites parallèles. Les trois angles ont donc la même mesure.'] },
    { texte: 'Les cordes [AB] et [CD], obtenues avec le même angle au centre dans deux cercles de centre O, sont {}.', choix: [['perpendiculaires', 'perpendiculaires'], ['paralleles', 'parallèles'], ['longueur', 'de même longueur']], mot: 'paralleles', preuves: [['co1', 'iso']], boites: ['opp', 'ai1', 'co1', 'sup', 'iso', 'co2'], figure: 'Deux cercles de centre O ; les cordes [AB] et [CD] sont vues sous le même angle',
      raisons: ['Les droites (AB) et (CD) sont parallèles.', 'Les triangles OAB et OCD sont isocèles en O, avec le même angle au sommet : leurs angles à la base, 1 et 2, ont la même mesure. Ces angles sont correspondants, donc les cordes sont parallèles.'] }
  ];
  // Un dessin par problème ; marquer(sommet, direction, direction, numéro). À la seconde étape, les angles utiles à la démonstration s'ajoutent.
  const DESSINS = [
    function (A, svg, etape, marquer) {
      const S = [345, 75], B = [170, 215], C = A.polaire(B, 285, 8);
      marquer(B, 8, A.cap(B, S), 1); marquer(C, 188, A.cap(C, S), 2);
      if (etape) { marquer(S, 188, A.cap(S, B), 4); marquer(S, A.cap(S, C), 8, 5); }
      A.angle(svg, S, A.cap(S, B), A.cap(S, C), { texte: '3', taille: 17, r: 26, couleur: A.TEINTES[2] });
      A.droite(svg, S, 8, 230, 200); A.droite(svg, B, 8, 90, 400);
      MEP.trait(S, B, svg); MEP.trait(S, C, svg);
      A.texte(svg, [88, 38], '(d)'); A.texte(svg, [70, 180], '(d’)');
    },
    function (A, svg, etape, marquer) {
      const P = [270, 105], Q = A.croiser(P, 50, [330, 215], -12);
      marquer(P, 168, 230, 1); marquer(Q, -12, 50, 2);
      if (etape) { marquer(P, -12, 50, 3); marquer(Q, 168, 230, 4); }
      A.droite(svg, P, -12, 170, 260); A.droite(svg, Q, -12, 260, 190); A.droite(svg, P, 50, 105, 270);
      [[P, 90, 'A', 26], [Q, 270, 'B', 26], [P, 168, 'x', 186], [P, -12, 'x’', 278], [Q, 168, 'y', 276], [Q, -12, 'y’', 208], [P, 230, 'z', 120], [P, 50, 'z’', 286]].forEach(function (l) { A.lettre(svg, l[0], l[1], l[2], l[3]); });
    },
    function (A, svg, etape, marquer) {
      const P = [170, 120], Q = A.polaire(P, 270, -10), D = A.polaire(P, 150, 60), C = A.polaire(Q, 150, 60);
      marquer(P, -10, 60, 1); marquer(Q, 170, 60, 2);
      if (etape) { marquer(Q, -10, 60, 3); A.droite(svg, P, -10, 60, 350); A.droite(svg, P, 60, 60, 200); A.droite(svg, Q, 60, 60, 200); }
      [[P, Q], [Q, C], [C, D], [D, P]].forEach(function (c) { MEP.trait(c[0], c[1], svg).setAttribute('style', 'stroke-width:3'); });
      A.lettre(svg, P, 205, 'A', 24); A.lettre(svg, Q, 285, 'B', 24); A.lettre(svg, C, 25, 'C', 22); A.lettre(svg, D, 145, 'D', 24);
    },
    function (A, svg, etape, marquer) {
      const E = [235, 62], F = A.polaire(E, 270, 14), H = A.polaire(E, 160, 120), G = A.polaire(F, 160, 120);
      marquer(E, 14, 120, 1); marquer(G, 300, 194, 2);
      if (etape) { marquer(F, 14, 120, 3); A.droite(svg, E, 14, 60, 350); A.droite(svg, H, 14, 60, 330); A.droite(svg, E, 120, 45, 210); A.droite(svg, F, 120, 60, 205); }
      [[E, F], [F, G], [G, H], [H, E]].forEach(function (c) { MEP.trait(c[0], c[1], svg).setAttribute('style', 'stroke-width:3'); });
      A.lettre(svg, E, 247, 'E', 26); A.lettre(svg, F, 337, 'F', 26); A.lettre(svg, G, 67, 'G', 26); A.lettre(svg, H, 157, 'H', 26);
    },
    function (A, svg, etape, marquer) {
      const O = [360, 165], a = A.polaire(O, 145, 222), b = A.polaire(O, 145, 138), c = A.polaire(O, 72, 222), d = A.polaire(O, 72, 138);
      if (etape) { marquer(a, 90, 42, 1, 24); marquer(c, 90, 42, 2, 20); }
      A.angle(svg, O, 138, 222, { r: 22, couleur: A.TEINTES[2] });
      [145, 72].forEach(function (r) { MEP.svg('circle', { 'class': 'trait', cx: O[0], cy: O[1], r: r }, svg); });
      A.droite(svg, a, 90, etape ? 45 : 0, etape ? 240 : A.croiser(a, 90, b, 0)[1] - a[1]); A.droite(svg, c, 90, etape ? 40 : 0, etape ? 140 : d[1] - c[1]);
      MEP.trait(O, a, svg); MEP.trait(O, b, svg);
      if (etape) { [[O, c], [O, d]].forEach(function (s) { A.egal(svg, s[0], s[1], 1); }); }
      A.lettre(svg, O, 0, 'O', 20); A.lettre(svg, a, 215, 'A', 22); A.lettre(svg, b, 145, 'B', 22); A.lettre(svg, c, 200, 'C', 20); A.lettre(svg, d, 160, 'D', 20);
    }
  ];

  const exo = {
    id: '5G5s4ex1',
    titre: 'Problèmes classiques',
    essais: 2,
    modules: ['figures', 'champs', 'choix', 'exercices/communs/5G5angles'],
    remarques: { vide: function (q) { return q.etape ? 'Il faut faire un choix !' : 'Il faut saisir une réponse !'; } },
    messages: { partiel: 'Faux ! Ta réponse est incomplète !', faux: 'Faux !' },
    // Cinq propriétés à compléter ; après chacune, une question sur sa démonstration.
    tirer: function (numero) { return { rang: Math.floor((numero - 1) / 2), etape: (numero - 1) % 2 }; },
    solution: function (q) { const p = PROBLEMES[q.rang]; return q.etape ? p.preuves[0] : p.mot; },
    verifier: function (q, r) {
      const p = PROBLEMES[q.rang];
      if (q.etape) return MEP.angles5.jugerProprietes(r, p.preuves);
      return !r ? 'vide' : (p.choix ? r === p.mot : Number(r) === Number(p.mot)) ? 'juste' : 'faux';
    },
    boites: function (q) { return PROBLEMES[q.rang].boites || ['opp', 'ai1', 'co1', 'sup', 'ai2', 'co2']; },
    autresJustes: function (q) { return q.etape ? PROBLEMES[q.rang].preuves.slice(1) : []; },
    exemples: function (q) {
      const p = PROBLEMES[q.rang];
      if (q.etape) return MEP.angles5.exemplesProprietes(p.preuves, exo.boites(q));
      return p.choix ? p.choix.filter(function (c) { return c[0] !== p.mot; }).map(function (c) { return [c[0], 'faux']; }) : [['90', 'faux'], ['360', 'faux']];
    },
    explication: function (q) { return PROBLEMES[q.rang].raisons[q.etape]; },
    consigne: function (q, champ) {
      const h = MEP.html, p = PROBLEMES[q.rang], t = p.texte.split('{}');
      if (!q.etape) return [h('p', {}, 'Complète la propriété.'), h('p', {}, [t[0], h('span', { style: 'white-space:nowrap' }, [champ('reponse'), t[1]])])];
      const mot = p.choix ? p.choix.filter(function (c) { return c[0] === p.mot; })[0][1] : p.mot;
      return [h('p', { style: 'margin:4px 0;font-size:18px;font-weight:bold' }, 'Propriété : ' + t[0] + mot + t[1]), h('p', { style: 'margin:4px 0;font-size:18px' }, 'Quelle propriété, ou quelles propriétés, utilise-t-on pour la démontrer avec les angles numérotés ? Coche sous la figure.')];
    },
    saisie: function (q) {
      if (q.etape) return { type: 'cases', colonnes: 2, choix: exo.boites(q).map(function (n) { return [n, MEP.angles5.propriete(TEXTES[n][0], TEXTES[n][1])]; }) };
      const p = PROBLEMES[q.rang];
      return p.choix ? { type: 'champs', champs: { reponse: { choix: p.choix, etiquette: 'Mot qui complète la propriété' } } } : { type: 'champs', touches: '1234567890'.split(''), max: 3 };
    },
    figure: function (q, zone, champ) {
      const A = MEP.angles5, svg = A.feuille(zone, 640, 330, PROBLEMES[q.rang].figure);
      DESSINS[q.rang](A, svg, q.etape, function (S, u, v, n, r) { A.angle(svg, S, u, v, { texte: String(n), taille: 17, r: r || 26, couleur: A.TEINTES[n > 2 ? 1 : 0] }); });
      if (PROBLEMES[q.rang].donnee) zone.append(MEP.html('p', { style: 'margin:4px 10px;font-weight:bold' }, PROBLEMES[q.rang].donnee));
      if (q.etape) A.casesSousFigure(zone, champ);
    },
    aide: function (zone) {
      const h = MEP.html, A = MEP.angles5, l = function (i, j, t) { return A.ligneAide(A.vignette(i, j, t, { ef: 58 }), t); };
      zone.append(h('p', {}, 'Pour une démonstration, cherche sur la figure comment sont placés les angles numérotés, deux par deux.'),
        l(3, 5, 'Alternes-internes : de part et d’autre de la sécante, entre les deux droites.'), l(4, 8, 'Correspondants : du même côté de la sécante, l’un entre les deux droites, l’autre à l’extérieur.'), l(5, 7, 'Opposés par le sommet.'),
        h('p', {}, 'Lis bien le début de la propriété, après « si » : c’est ce que l’on sait déjà. Les propriétés (1) servent à prouver que des droites sont parallèles. Les propriétés (2) s’utilisent quand on sait que les droites sont parallèles.'),
        h('p', {}, 'Pour compléter une phrase, pense aux angles de même mesure, et aux angles dont la somme est un angle plat.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
