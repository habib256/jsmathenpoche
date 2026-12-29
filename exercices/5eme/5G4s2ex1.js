/*
 * 5G4s2ex1.js — « Parallélogramme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const MARGE = 50; // le triangle peut dépasser la bonne place

  const exo = {
    id: '5G4s2ex1',
    titre: 'Parallélogramme',
    questions: 5,
    essais: 2,
    modules: ['instruments', 'champs', 'expressions', 'nombres', 'surface', 'figures', 'figure-dynamique', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires', 'exercices/communs/5G4decoupages'], styles: ['instruments'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', signes: 'Deux signes se suivent !', parenthese: 'Il manque une parenthèse !', implicite: 'Après « ÷ 2 », écris le signe × : sinon, on ne sait pas par quoi tu divises !', plusieurs: 'Garde un seul trait : efface les autres avec la gomme !' },
    messages: { faux: 'Faux !' },
    // La même figure sert aux quatre premières questions. ABCD, avec D à gauche de A ; E et F : pieds des hauteurs issues de A et de C.
    preparer: function (alea) {
      const e = alea.entier, d = e(60, 130), a = d + e(60, 100), l = e(270, 340), bas = e(290, 330), haut = e(100, 150);
      return { A: [a, bas], B: [a + l, bas], C: [d + l, haut], D: [d, haut], E: [a, haut], F: [d + l, bas], l: l };
    },
    tirer: function (numero, alea, partie) {
      const q = Object.assign({ numero: numero }, partie.serie);
      if (numero === 5) do { q.long = alea.entier(2, 9); q.larg = alea.entier(2, 9); } while (q.larg >= q.long);
      return q;
    },
    temps: function (q) { return [Object.assign([exo.hauteur, exo.hauteur, exo.glisser, exo.formule, exo.nombre][q.numero - 1](q), { exercice: exo })]; },

    /* ---------- 1 et 2 : tracer une hauteur ---------- */

    demande: function (q) { return q.numero === 1 ? { s: q.A, p: q.E, a: q.D, b: q.C, sommet: 'A', cote: '[DC]' } : { s: q.C, p: q.F, a: q.A, b: q.B, sommet: 'C', cote: '[AB]' }; },
    objets: function (q) {
      const t = ['A', 'B', 'C', 'D'].map(function (n, i, l) { return { type: 'segment', a: q[n], b: q[l[(i + 1) % 4]] }; }), nom = function (n, x, y) { return { type: 'point', p: q[n], nom: n, lettre: [x, y] }; };
      if (q.numero === 2) t.push({ type: 'segment', a: q.A, b: q.E }, nom('E', 0, -22));
      return t.concat([nom('A', -20, 14), nom('B', 18, 14), nom('C', 18, -14), nom('D', -18, -14)]);
    },
    hauteur: function (q) {
      const d = exo.demande(q);
      return {
        consigne: (q.numero === 1 ? 'Dans le parallélogramme ABCD, trace' : 'Trace maintenant') + ' la hauteur relative au côté ' + d.cote + ' issue de ' + d.sommet + '.',
        saisie: [],
        figure: function (q, zone) {
          const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme', 'regle', 'equerre'], modes: ['droite'], objets: exo.objets(q) });
          return { lire: plan.lire, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
        },
        etapes: exo.etapes,
        verifier: function (q, r) {
          const geo = MEP.geo, t = r && r.gestes ? r.objets.filter(function (o) { return o.type === 'droite'; }) : [];
          if (!t.length) return 'vide';
          if (t.length > 1) return 'plusieurs';
          return !geo.passePar(t[0], d.s) ? 'sommet' : !geo.perpendiculaires(t[0], { type: 'droite', a: d.a, b: d.b }) ? 'perpendiculaire' : 'juste';
        },
        remarques: { vide: 'Il faut tracer la hauteur demandée !' },
        messages: { sommet: 'La hauteur issue de ' + d.sommet + ' passe par le point ' + d.sommet + ' !', perpendiculaire: 'La hauteur est perpendiculaire au côté ' + d.cote + ' !' },
        explication: 'La hauteur relative au côté ' + d.cote + ' issue de ' + d.sommet + ' est la droite perpendiculaire à ' + d.cote + ' qui passe par ' + d.sommet + '.',
        aide: exo.aideHauteur
      };
    },
    etapes: function (q) {
      const d = exo.demande(q);
      return [{ texte: 'On place l’angle droit de l’équerre sur le côté ' + d.cote + ', et l’autre bord sur le point ' + d.sommet + '.', instruments: { equerre: { x: d.p[0], y: d.p[1], rotation: MEP.geo.cap(d.p, d.s) + 90 } } },
        { texte: 'On trace la droite qui passe par ' + d.sommet + '.', objets: [{ type: 'droite', a: d.p, b: d.s, bord: 'equerre' }] }];
    },
    aideHauteur: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('Dans un parallélogramme, une hauteur relative à un côté est une droite perpendiculaire à ce côté.'));
      MEP.aires5.schema(zone, 'Parallélogramme KLMN et sa hauteur relative au côté [KL] issue de N', { contour: [[0, 4], [9, 4], [12, 0], [3, 0]], noms: ['K', 'L', 'M', 'N'], hauteurs: [{ s: [3, 0], u: [0, 4], v: [9, 4], texte: 'h' }] });
      zone.append(A.liste(['Exemple : h est la hauteur relative au côté [KL] issue de N.', 'Pose un côté de l’angle droit de l’équerre sur le côté [KL].', 'Fais glisser l’équerre jusqu’à ce que son autre bord touche le point N, puis trace.']));
    },

    /* ---------- 3 : faire glisser le triangle AED ---------- */

    dessin: function (q) {
      const g0 = [q.A[0] - 14, q.E[1] + 40], deplace = function (n) { return ['calcul', function (g) { const p = g.point('P'); return p ? [q[n][0] + p[0] - g0[0], q[n][1]] : null; }, { cache: true, inerte: true }]; };
      const fixe = function (n) { return ['point', q[n][0], q[n][1]]; };
      return { objets: { A: fixe('A'), B: fixe('B'), C: fixe('C'), D: fixe('D'), E: fixe('E'), F: fixe('F'), reste: ['polygone', 'A', 'B', 'C', 'E'], bord: ['segment', 'A', 'D', { style: 'tirets' }], haut: ['segment', 'D', 'E', { style: 'tirets' }], hauteur: ['segment', 'C', 'F', { style: 'tirets' }],
        X: ['point', g0[0], g0[1], { cache: true, inerte: true }], Y: ['point', g0[0] + q.l + MARGE, g0[1], { cache: true, inerte: true }], rail: ['segment', 'X', 'Y', { cache: true, inerte: true }],
        P: ['sur', 'rail', 0, { nom: '' }], A2: deplace('A'), E2: deplace('E'), D2: deplace('D'), triangle: ['polygone', 'A2', 'E2', 'D2', { style: '2' }] }, mobiles: ['P'], titre: 'Parallélogramme ABCD découpé suivant la hauteur [AE]', conseil: 'Tire le point qui est sur le triangle orange.' };
    },
    avance: function (q, r) { const g = MEP.figureDe(exo.dessin(q), r.figure); return g.point('P')[0] - (q.A[0] - 14); },
    glisser: function (q) {
      return {
        consigne: 'Fais glisser le triangle AED pour former un rectangle.',
        saisie: Object.assign({ type: 'figure-dynamique' }, exo.dessin(q)),
        figure: function (q, zone, champ) { zone.append(champ('figure')); },
        verifier: function (q, r) { if (!r.figure) return 'vide'; const d = exo.avance(q, r); return Math.abs(d - q.l) <= 5 ? 'juste' : Math.abs(d) < 3 ? 'vide' : 'faux'; },
        solution: function (q) { return { figure: MEP.ecrireFigure(exo.dessin(q), { P: q.l / (q.l + MARGE) }) }; },
        remarques: { vide: 'Il faut déplacer le triangle AED !' },
        explication: 'Le triangle AED glisse jusqu’au côté [BC] : D arrive en C et A arrive en B. On obtient un rectangle qui a la même aire que le parallélogramme.',
        aide: function (zone) {
          const A = MEP.aires;
          zone.append(A.p('Un rectangle a quatre angles droits.'), A.liste(['La hauteur [AE] coupe le parallélogramme en deux morceaux : un triangle rectangle et un trapèze rectangle.', 'Les côtés [AD] et [BC] sont parallèles et de même longueur : cherche où le triangle peut s’emboîter exactement.', 'Le triangle ne tourne pas : il glisse seulement.']));
        }
      };
    },

    /* ---------- 4 et 5 : la formule, puis un calcul ---------- */

    formule: function () {
      return MEP.decoupages5.formule({
        consigne: 'L’aire du parallélogramme est égale à l’aire du rectangle, c’est-à-dire :', attendue: 'b×h', justes: ['h×b', 'bh', 'hb'], pieges: { moitie: 'b×h÷2', somme: ['b+h', '2×(b+h)'] },
        messages: { moitie: 'Le rectangle n’est pas coupé en deux !', somme: 'Pour une aire, on ne fait pas une somme de longueurs !' }, exemples: [['b×h÷2', 'moitie'], ['b+h', 'somme']],
        explication: 'Le rectangle a pour longueur b et pour largeur h : son aire est b × h. C’est aussi l’aire du parallélogramme.',
        figure: function (q, zone) {
          const c = MEP.decoupages5.cm([q.A, q.B, [q.B[0], q.E[1]], q.E, q.C]);
          MEP.aires5.feuille(zone, 'Rectangle de longueur b et de largeur h, formé avec les deux morceaux du parallélogramme', { contour: c.slice(0, 4), pointilles: [[c[1], c[4]]], droits: [[c[0], c[1], c[3]]], cotes: [{ a: c[0], b: c[1], texte: 'b' }, { a: c[1], b: c[2], texte: 'h' }] });
        },
        aide: exo.aideAire
      });
    },
    nombre: function () {
      return MEP.decoupages5.nombre({
        consigne: 'Calcule l’aire de ce parallélogramme.', aire: function (q) { return q.long * q.larg; }, pieges: function (q) { return [[2 * (q.long + q.larg), 'somme'], [q.long + q.larg, 'somme'], [MEP.decimal(q.long * q.larg * 5, 1), 'moitie']]; },
        messages: { somme: 'Pour une aire, on ne fait pas une somme de longueurs !', moitie: 'Pour un parallélogramme, on ne divise pas par 2 !' },
        explication: function (q) { return 'Aire du parallélogramme = b × h = ' + q.long + ' × ' + q.larg + ' = ' + q.long * q.larg + ', donc ' + q.long * q.larg + ' cm².'; },
        figure: function (q, zone) {
          const c = MEP.aires5.contour({ a: 0, g: q.long, b: q.long * .25, p: q.long, h: q.larg });
          MEP.aires5.feuille(zone, 'Parallélogramme, une base et la hauteur relative', { contour: c, hauteurs: [{ s: c[3], u: c[0], v: c[1], texte: q.larg + ' cm' }], cotes: [{ a: c[0], b: c[1], texte: q.long + ' cm' }] });
        },
        aide: exo.aideAire
      });
    },
    aideAire: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('L’aire d’un rectangle est égale au produit de sa longueur par sa largeur, exprimées dans la même unité.'), A.liste(['Exemple : un rectangle de longueur 11 cm et de largeur 3 cm a une aire de 11 × 3 = 33, donc 33 cm².', 'Un parallélogramme se découpe pour former un rectangle : l’un des côtés du rectangle est la base du parallélogramme, l’autre est la hauteur relative à cette base.', 'Quand on déplace un morceau, l’aire ne change pas.']));
    },
    aide: function (zone) { exo.aideAire(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
