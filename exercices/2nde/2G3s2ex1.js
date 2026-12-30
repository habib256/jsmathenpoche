/*
 * 2G3s2ex1.js — « Découverte, définition »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const V = MEP.vecteurs2G3;
    const MODULES = V.MODULES.concat('figure-dynamique'), HAUT = 70; // le câble part de (0 ; 70) et descend vers la droite
    // Une cabine suspendue au point p du câble : ses coins sont B, C, D et F, à partir de B, en bas à gauche.
    const COINS = [[-45, 120], [-45, 45], [45, 45], [45, 120]];
    const coin = function (p, i) { return [p[0] + COINS[i][0], p[1] + COINS[i][1]]; };
    const cabine = function (groupe, p, depart) {
      const g = MEP.svg('g', { transform: 'translate(' + p[0].toFixed(2) + ' ' + p[1].toFixed(2) + ')' }, groupe), trait = depart ? ';stroke-dasharray:6 5' : '';
      MEP.svg('path', { d: 'M0 0V45', style: 'fill:none;stroke:#1c2733;stroke-width:3' + trait }, g);
      MEP.svg('path', { d: 'M-45 45H45V120H-45Z', style: 'fill:' + (depart ? 'none' : '#e3edf7') + ';stroke:#1c2733;stroke-width:2' + trait }, g);
      MEP.svg('path', { d: 'M-34 55H-5V85H-34ZM5 55H34V85H5Z', style: 'fill:' + (depart ? 'none' : '#fff') + ';stroke:#1c2733;stroke-width:1.5' + trait }, g);
    };
    const sur = function (q, x) { return [x, HAUT + x / q.pente]; }; // point du câble
    // Le câble et ses deux points ; o : { objets, mobiles, aimants, montrer(g) : positions des cabines pleines }
    const figure = function (q, o) {
      const a = sur(q, 640), e = sur(q, q.x), objets = Object.assign({
        U: ['point', 5, sur(q, 5)[1], { cache: true }], W: ['point', 715, sur(q, 715)[1], { cache: true }], cable: ['segment', 'U', 'W', { style: 'epais' }],
        A: ['point', a[0], a[1], { nom: 'A', lettre: [10, -20] }], E: ['point', e[0], e[1], { nom: q.numero === 5 ? 'E' : 'A’', lettre: [0, -22] }]
      }, o.objets);
      return { objets: objets, mobiles: o.mobiles || [], aimants: o.aimants, conseil: o.conseil, titre: o.titre || 'Téléphérique sur son câble', dessin: function (g, groupe) { cabine(groupe, a, true); if (o.plein) { const p = o.plein(g); if (p) cabine(groupe, p); } } };
    };
    const vecteurs = function (q, noms) { // flèches qui joignent les points de la cabine à leurs images, M étant la nouvelle place de A
      const o = {}, a = sur(q, 640);
      noms.forEach(function (n, i) {
        const c = coin(a, i);
        o[n] = ['point', c[0], c[1], { nom: n, lettre: [i < 2 ? -16 : 16, i % 3 ? -12 : 14] }];
        o['I' + n] = ['image', n, 'translation', 'A', 'M', { cache: true }];
        o['v' + n] = ['vecteur', n, 'I' + n, { style: 'tirets' }];
      });
      return o;
    };
    const bouge = function (q) { // la cabine glisse sur le câble
      return figure(q, { objets: Object.assign({ M: ['sur', 'cable', 635 / 710, { nom: '' }] }, q.numero === 5 ? Object.assign({ vA: ['vecteur', 'A', 'M', { style: 'tirets' }] }, vecteurs(q, ['B', 'C', 'D', 'F'])) : {}), mobiles: ['M'], aimants: ['E'], conseil: 'Fais glisser la cabine par son rond. Pour finir au plus juste, utilise les flèches.', plein: function (g) { return g.point('M'); } });
    };
    const viser = function (q) { // la cabine est arrivée ; l'élève amène K sur l'image de B
      const e = sur(q, q.x), b = coin(sur(q, 640), 0);
      return figure(q, { objets: { B: ['point', b[0], b[1], { nom: 'B', lettre: [-16, 14] }], K: ['point', 400, 330, { nom: 'B’', lettre: [-16, 16] }] }, mobiles: ['K'], aimants: [0, 1, 2, 3].map(function (i) { return coin(e, i); }), plein: function () { return e; } });
    };
    const fini = function (q) { // les deux déplacements, de A vers A’ et de B vers B’
      const e = sur(q, q.x), b = coin(sur(q, 640), 0), c = coin(e, 0);
      return figure(q, { objets: { B: ['point', b[0], b[1], { nom: 'B', lettre: [-16, 14] }], K: ['point', c[0], c[1], { nom: 'B’', lettre: [-16, 16] }], vA: ['vecteur', 'A', 'E', { style: '1' }], vB: ['vecteur', 'B', 'K', { style: '1' }] }, plein: function () { return e; }, titre: 'Flèches de A vers A’ et de B vers B’' });
    };
    const glisser = function (q, f, nom, but) {
      return V.surFigure('figure', {
        composant: Object.assign({ type: 'figure-dynamique' }, f), sol: MEP.ecrireFigure(f, V.un(nom, but)),
        juger: function (r) { return MEP.geo.distance(MEP.figureDe(f, r).point(nom), but) <= 6 ? 'juste' : 'faux'; }
      });
    };
    const POINTS = { 'A': [0, 0], 'A’': [-30, -7], 'B': [-4, 11], 'B’': [-34, 4] }, NOMS = Object.keys(POINTS);
    return V.exercice({
      id: '2G3s2ex1',
      titre: 'Découverte, définition',
      questions: 5,
      modules: MODULES,
      preparer: function (alea) { return { pente: alea.entier(5, 6), x: 10 * alea.entier(10, 22), x5: 10 * alea.entier(10, 22) }; },
      tirer: function (numero, alea, partie) { const s = partie.serie; return { l: ['A', 'B'], numero: numero, pente: s.pente, x: numero === 5 ? s.x5 : s.x }; },
      page: function (q) {
        const but = sur(q, q.x);
        return [null, {
          texte: ['Fais monter la cabine sur son câble, jusqu’au point A’.'], items: [glisser(q, bouge(q), 'M', but)],
          exp: ['La cabine glisse le long du câble, sans tourner, jusqu’à ce que son point d’attache soit en A’.']
        }, {
          texte: ['La cabine en tirets montre la place de départ. Déplace le point B’ à l’endroit où se retrouve le point B lorsque le point A se trouve sur le point A’.'], items: [glisser(q, viser(q), 'K', coin(but, 0))],
          exp: ['B est le coin en bas à gauche de la cabine. Après le déplacement, il est toujours le coin en bas à gauche.']
        }, {
          texte: ['Le déplacement de B vers B’ se fait dans la même direction, dans le même sens et de la même longueur que celui de A vers A’. Autrement dit :', 'Dans la translation qui transforme A en A’, l’image du point {a} est le point {b}.'],
          items: [V.points(NOMS, ['a', 'b'], ['B', 'B’'], [['A', 'A’']])], touches: NOMS, max: 2, fig: function (zone) { return MEP.creerFigure(zone, fini(q)); },
          exp: ['Le point B arrive en B’ : B’ est l’image de B.']
        }, {
          texte: ['L’image du point B dans cette translation est le point B’, donc la translation de vecteur $vec(AA’)$ est aussi la translation de vecteur $vec({v})$.'],
          items: [V.vec(POINTS, 'v', 'BB’', 'AA’')], touches: NOMS, max: 4, fig: function (zone) { return MEP.creerFigure(zone, fini(q)); },
          exp: ['De A vers A’ et de B vers B’, c’est le même déplacement : $vec(AA’) = vec(BB’)$.']
        }, {
          texte: ['Déplace la cabine pour former son image dans la translation de vecteur $vec(AE)$.'], items: [glisser(q, bouge(q), 'M', but)],
          exp: ['L’image de A est E. Tous les points de la cabine font le même déplacement : même direction, même sens, même longueur.']
        }][q.numero];
      },
      remarques: { vide: function (q) { return !q ? 'Il faut répondre !' : q.numero === 2 ? 'Il faut déplacer le point B’ !' : q.numero < 3 || q.numero === 5 ? 'Il faut faire glisser la cabine sur son câble !' : 'Il faut compléter la phrase !'; }, facile: 'Oui, mais cela est déjà dit ! Utilise les points B et B’ !', ecriture: 'Ta réponse est mal écrite ! Utilise les points A, A’, B et B’.' },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [300, 30], S: [80, 70], T: [330, 100], U: [110, 140] }, taille: [390, 165], fleches: ['RS', 'TU'], titre: 'Flèches de R vers S et de T vers U, parallèles et de même longueur' });
        V.dire(zone, 'Dans une translation, tous les points font le même déplacement : même direction, même sens, même longueur.');
        V.puces(zone, ['La translation qui transforme R en S transforme aussi T en U.', 'On l’appelle translation de vecteur $vec(RS)$. C’est aussi la translation de vecteur $vec(TU)$ : on part du point, on arrive à son image.', 'Un objet qui glisse ainsi ne tourne pas et ne se déforme pas.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
