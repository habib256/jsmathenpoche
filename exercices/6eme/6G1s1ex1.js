/*
 * 6G1s1ex1.js — « Situer précisément un point »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const L = 720, H = 300;

  const exo = {
    id: '6G1s1ex1',
    titre: 'Situer précisément un point',
    questions: 5,
    modules: ['figures', 'exercices/communs/6G1'],
    remarques: { vide: 'Touche la figure pour placer le repère !', imprecis: 'Il faut être plus précis !' },
    messages: {
      nom: 'Tu as touché le nom du point.',
      ailleurs: 'Ce n’est pas le bon endroit !',
      minuscule: 'Tu ne dois pas confondre majuscule et minuscule !'
    },
    // p : point cherché ; nom : place de la lettre A (null à la question 4) ; droites : deux points chacune
    tirer: function (numero, alea) {
      const g1 = MEP.g1, q = { numero: numero, taille: 22, droites: [], nom: null, autre: null };
      if (numero === 1) { // un point isolé, une lettre plus ou moins grande et éloignée
        const c = alea.entier(100, 400), cap = alea.entier(0, 359);
        q.p = [alea.entier(130, 590), alea.entier(120, 180)];
        q.taille = Math.round(16 * c / 100);
        q.nom = MEP.polaire(q.p[0], q.p[1], 4 + 20 * c / 100, cap).map(Math.round);
        return q;
      }
      if (numero === 3 || numero === 4) { // intersection de deux droites
        const s = alea.signe();
        q.p = [alea.entier(200, 550), alea.entier(110, 190)];
        q.droites = [alea.signe() * alea.entier(0, 25), s * alea.entier(30, 55)].map(function (cap) { return [q.p, MEP.polaire(q.p[0], q.p[1], 100, cap)]; });
        if (numero === 3) q.nom = g1.placer(g1.autour(q.p, 30), q.droites.map(function (d) { const c = g1.couper(d[0], d[1], [0, 0, L, H]); return { a: c[0], b: c[1] }; })).map(Math.round);
        return q;
      }
      const cap = alea.signe() * alea.entier(0, 20), milieu = [L / 2, H / 2], d = [milieu, MEP.polaire(L / 2, H / 2, 100, cap)]; // point d'une droite
      const x = alea.entier(-260, 260);
      q.droites = [d];
      q.p = MEP.polaire(L / 2, H / 2, x, cap);
      q.nom = MEP.polaire(q.p[0], q.p[1], 28, cap - 90).map(Math.round);
      if (numero === 5) { // un point « a » sert de piège
        const l = [];
        for (let y = -260; y <= 260; y += 10) if (Math.abs(y - x) >= 60) l.push(y);
        q.autre = MEP.polaire(L / 2, H / 2, alea.un(l), cap);
        q.nomAutre = MEP.polaire(q.autre[0], q.autre[1], 28, cap - 90).map(Math.round);
      }
      return q;
    },
    verifier: function (q, r) {
      if (!r || typeof r.x !== 'number') return 'vide';
      const d = function (p) { return MEP.g1.dist([r.x, r.y], p); };
      if (d(q.p) <= 5) return 'juste';
      if (d(q.p) <= 16) return 'imprecis';
      if (q.nom && d(q.nom) <= Math.max(14, 0.55 * q.taille)) return 'nom';
      if (q.autre && (d(q.autre) <= 16 || d(q.nomAutre) <= 14)) return 'minuscule';
      return 'ailleurs';
    },
    solution: function () { return {}; },
    reponseJuste: function (q) { return { x: q.p[0], y: q.p[1] }; },
    exemples: function (q) {
      const v = function (p) { return { x: p[0], y: p[1] }; }, l = [];
      const coins = [[30, 30], [690, 30], [30, 270], [690, 270]].filter(function (c) { return MEP.g1.dist(c, q.p) > 100 && (!q.autre || MEP.g1.dist(c, q.autre) > 100); });
      l.push([v(coins[0]), 'ailleurs'], [v([q.p[0] + 10, q.p[1]]), 'imprecis']);
      if (q.nom) l.push([v(q.nom), 'nom']);
      if (q.autre) l.push([v(q.autre), 'minuscule']);
      return l;
    },
    explication: function (q) {
      return q.droites.length === 2 ? 'Le point est à l’endroit exact où les deux droites se coupent, au centre du rond vert.'
        : q.droites.length ? 'Le point A est à l’endroit où le petit trait coupe la droite, au centre du rond vert. La lettre A n’est que son nom.'
        : 'Le point A est au centre de la croix, dans le rond vert. La lettre A n’est que son nom.';
    },
    consigne: function (q) {
      return 'Touche précisément ' + (q.numero === 4 ? 'le point d’intersection des deux droites.' : 'le point A.') + ' Ajuste ta réponse, puis valide.';
    },
    saisie: [],
    figure: function (q, zone) {
      const g1 = MEP.g1, svg = g1.feuille(zone, L, H, 'Figure où il faut montrer un point', 'mobile'), scene = MEP.svg('g', {}, svg);
      q.droites.forEach(function (d) { const c = g1.couper(d[0], d[1], [0, 0, L, H]); MEP.trait(c[0], c[1], scene); });
      if (q.numero === 1) MEP.croix(q.p[0], q.p[1], scene);
      if (q.droites.length === 1) [q.p, q.autre].forEach(function (p) { // petit trait en travers de la droite
        if (!p) return;
        const cap = MEP.direction(q.droites[0][0], q.droites[0][1]);
        MEP.trait(MEP.polaire(p[0], p[1], 8, cap - 90), MEP.polaire(p[0], p[1], 8, cap + 90), scene);
      });
      if (q.nom) g1.ecrire(scene, q.nom[0], q.nom[1], 'A', { style: 'font-size:' + q.taille + 'px' });
      if (q.autre) g1.ecrire(scene, q.nomAutre[0], q.nomAutre[1], 'a');
      const repere = g1.pointeur(zone, svg, { L: L, H: H, scene: scene });
      return { lire: repere.lire, bloquer: repere.bloquer, corriger: function () { g1.entourer(scene, q.p); } };
    },
    aide: function (zone) {
      const g1 = MEP.g1, h = MEP.html, svg = g1.feuille(zone, 460, 110, 'Un point E isolé, un point F sur une droite, un point G à l’intersection de deux droites', 'schema');
      MEP.croix(60, 60, svg); MEP.lettre(84, 38, 'E', svg);
      MEP.trait([150, 60], [280, 60], svg); MEP.trait([215, 52], [215, 68], svg); MEP.lettre(215, 34, 'F', svg);
      MEP.trait([310, 90], [440, 30], svg); MEP.trait([330, 20], [420, 100], svg); MEP.lettre(376, 28, 'G', svg);
      [[60, 60], [215, 60], [373.5, 60.7]].forEach(function (p) { g1.entourer(svg, p, 11); });
      zone.append(h('p', {}, 'Un point est un endroit très précis : le centre d’une croix, ou l’endroit exact où deux lignes se coupent. Ici, les ronds verts montrent les points E, F et G.'),
        h('p', {}, 'La lettre écrite à côté n’est que le nom du point. Un nom de point s’écrit avec une majuscule.'),
        h('p', {}, 'Touche la figure : un repère se place. Fais-le glisser en regardant la loupe, ou déplace-le un tout petit peu avec les flèches.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
