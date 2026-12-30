/*
 * 4G1s1ex4.js — « Construction du cercle circonscrit »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['nombres', 'instruments', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G1construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g3 = MEP.g3, g = MEP.g41, TOL = 3; // le cercle passe à 1 mm au plus de chaque sommet
    const passe = function (o, p) { return Math.abs(MEP.geo.distance(o.centre, p) - o.rayon) <= TOL; };
    const exo = g3.construire({
      id: '4G1s1ex4',
      titre: 'Construction du cercle circonscrit',
      modules: g.PLAN,
      remarques: { vide: 'Il faut tracer un cercle !', inacheve: 'Ta construction n’est pas finie : trace le cercle circonscrit au compas !', incomplet: 'Oui, mais ton cercle n’est pas complet ! Termine le tracé et valide à nouveau !' },
      messages: { deux: 'Faux ! Ton cercle passe par deux sommets seulement.', faux: 'Faux ! Ton cercle doit passer par les trois sommets du triangle.' },
      // Questions 1 et 2 : trois angles aigus ; 3 à 5 : angle droit au premier, au deuxième, puis au troisième sommet.
      tirer: function (numero, alea) {
        let a, b;
        if (numero < 3) do { a = alea.entier(40, 75); b = alea.entier(40, 75); } while (a + b < 105 || a + b > 135);
        else { const u = alea.entier(28, 62); a = numero === 3 ? 90 : u; b = numero === 4 ? 90 : 90 - u; if (numero === 4) a = u; if (numero === 3) b = u; }
        const R = alea.entier(110, 135), O = [360, 210], c = 180 - a - b, l = MEP.g3.lettres(alea, 3, 3), P = {};
        P[l[0]] = g3.vers(O, R, 90 + c); // la base est horizontale
        P[l[1]] = g3.vers(O, R, 90 - c);
        P[l[2]] = g3.vers(O, R, 90 - c - 2 * a);
        return { l: l, P: P, O: O, R: R, droit: numero - 3 };
      },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        const p = q.l.map(function (n) { return q.P[n]; }), ronds = g.arcs(r), nombre = function (o) { return p.filter(function (s) { return passe(o, s); }).length; };
        const bons = ronds.filter(function (o) { return nombre(o) === 3; });
        if (bons.length) return bons.some(function (o) { return g.tour(r, o) >= 355; }) ? 'juste' : 'incomplet';
        const grands = ronds.filter(function (o) { return g.tour(r, o) >= 300; }); // le reste : des arcs de construction
        if (!grands.length) return 'inacheve';
        return grands.some(function (o) { return nombre(o) === 2; }) ? 'deux' : 'faux';
      },
      plan: function (q) {
        const nom = q.l.join('');
        return { outils: ['crayon', 'gomme', 'regle', 'equerre', 'compas'], modes: ['droite', 'segment', 'point'], noms: ['O'].filter(function (n) { return q.l.indexOf(n) < 0; }),
          objets: g3.donnes(q.P, q.l, g3.centre(q.l.map(function (n) { return q.P[n]; }))).concat(g3.contour(q.P, nom)) };
      },
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, exo.plan(q));
        if (q.droit >= 0) g.coder(zone, { points: q.P, droits: [q.l[(q.droit + 1) % 3] + q.l[q.droit] + q.l[(q.droit + 2) % 3]] });
        return { lire: plan.lire, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
      },
      etapes: function (q) {
        const l = q.l, autres = l.filter(function (n, i) { return i !== q.droit; }), A = q.P[autres[0]];
        const rond = function (t) { return { texte: t, instruments: { compas: g3.compas(q.O, A) }, objets: [g3.cercle(q.O, A)] }; };
        if (q.droit >= 0) return g.etapesMediatrice(q.P, autres[0], autres[1]).concat(rond('Elle coupe l’hypoténuse [' + autres.join('') + '] en son milieu : c’est le centre du cercle. On le trace en passant par ' + autres[0] + '.'));
        return g.etapesMediatrice(q.P, l[0], l[1]).concat(g.etapesMediatrice(q.P, l[0], l[2]), rond('Les médiatrices se coupent au centre du cercle. On le trace en passant par ' + l[0] + '.'));
      },
      explication: function (q) {
        return q.droit >= 0 ? 'Le triangle est rectangle en ' + q.l[q.droit] + ' : le centre de son cercle circonscrit est le milieu de l’hypoténuse.' : 'Le centre du cercle circonscrit est le point de concours des médiatrices des côtés. Deux médiatrices suffisent.';
      },
      consigne: function (q) { return 'Trace le cercle circonscrit au triangle ' + q.l.join('') + (q.droit >= 0 ? ', rectangle en ' + q.l[q.droit] : '') + '.'; },
      aide: function (zone) {
        g3.liseAide(zone, 'Le cercle circonscrit passe par les trois sommets du triangle.', ['Son centre est à la même distance des trois sommets : il est sur les médiatrices des côtés. Construis-en deux.',
          'La médiatrice d’un segment se trace au compas (quatre arcs de même rayon), ou à l’équerre en passant par le milieu.', 'Pose la pointe du compas au centre, la mine sur un sommet, puis fais un tour complet.'],
          'Si le triangle est rectangle, pense à la propriété du milieu de l’hypoténuse : la construction est plus rapide.');
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
