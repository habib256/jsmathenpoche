/*
 * 4G2s2ex7.js — « Constructions »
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
    const T = MEP.t4, G = MEP.g3;
    const LETTRES = ['I', 'J', 'K', 'L'];
    // Quadrillage de 30 unités, avec les demi-carreaux en trait fin, sous la figure.
    const exo = G.construire({
      id: '4G2s2ex7',
      titre: 'Constructions',
      modules: T.instruments,
      remarques: {
        vide: function (q) { return !q || q.grille ? 'Il faut placer le point' + (q ? ' ' + q.n.I : '') + ' !' : 'Le point ' + q.n.C + ' doit être placé !'; },
        absent: function (q, r) { return q.grille ? 'Il faut placer le point ' + q.n.I + ' avec le crayon !' : 'Je ne vois pas le point ' + q.n.C + ' ! Les points se nomment dans l’ordre où tu les marques : ' + ['I', 'J', 'C'].map(function (n) { return q.n[n]; }).join(', puis ') + '.'; }
      },
      messages: {
        milieu: function (q) { return 'Faux ! Le point ' + q.n.I + ' est sur [' + T.nom(q, 'AB') + '], mais ce n’est pas son milieu.'; },
        dehors: function (q) { return 'Faux ! Le point ' + q.n.I + ' n’est pas sur le segment [' + T.nom(q, 'AB') + '].'; },
        une: function (q, r) { return G.direFautes(exo.ecarts(q, exo.sommet(q, r))); },
        deux: function (q, r) { return G.direFautes(exo.ecarts(q, exo.sommet(q, r))); }
      },
      // Q1-3 : le milieu d'un segment, sur un quadrillage, sans instrument ; Q4-5 : un triangle dont on connaît deux côtés et la longueur BJ
      tirer: function (numero, alea) {
        const q = { rang: numero, n: T.lettres(alea, []), grille: numero < 4 }, l = alea.parmi(2, LETTRES);
        q.n.I = l[0]; q.n.J = l[1];
        if (q.grille) {
          let a, b;
          const entier = function (v) { return v % 30 === 0; };
          do { // Q1-2 : un nombre entier de carreaux à l'horizontale ; Q3 : à la verticale seulement
            a = [90 + 15 * alea.entier(0, 9), 45 + 15 * alea.entier(0, 22)];
            b = [630 - 15 * alea.entier(0, 9), 45 + 15 * alea.entier(0, 22)];
          } while (Math.abs(a[1] - b[1]) < 130 || (numero < 3 ? !entier(b[0] - a[0]) : entier(b[0] - a[0]) || !entier(b[1] - a[1])));
          q.P = { A: a, B: b, C: [a[0], b[1]], I: G.milieu(a, b), J: numero < 3 ? [(a[0] + b[0]) / 2, b[1]] : [a[0], (a[1] + b[1]) / 2] };
          return q;
        }
        q.P = T.centrer(function () { // longueurs exactes, en millimètres : AB et BC pairs, BJ entier
          const ab = T.pairs(alea, 54, 82), bc = T.pairs(alea, 54, 82), bj = alea.entier(42, 74);
          if (Math.abs(ab - bc) < 5 || Math.abs(ab / 2 - bj) < 4 || Math.abs(bc / 2 - bj) < 4) return null;
          const A = [0, 0], B = [3 * ab, 0], I = [1.5 * ab, 0], J = G.sommet(I, B, 1.5 * bc, 3 * bj, 1);
          if (!J || !G.lisible([I, B, J], 0.9, -0.85)) return null;
          const C = T.symetrique(A, J);
          q.l = { AB: ab, BC: bc, BJ: bj };
          return G.lisible([A, B, C], 0.9, -0.7) ? { A: A, B: B, C: C, I: I, J: J } : null;
        });
        return q;
      },
      plan: function (q) {
        if (q.grille) return { outils: ['crayon', 'gomme'], modes: ['point'], noms: [q.n.I], actif: 'crayon', objets: T.donnees(q, ['A', 'B'], ['AB']) };
        return { outils: ['crayon', 'gomme', 'regle', 'compas', 'equerre'], modes: ['point', 'segment', 'droite'], noms: ['I', 'J', 'C'].map(function (n) { return q.n[n]; }), objets: T.donnees(q, ['A', 'B'], ['AB']) };
      },
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, exo.plan(q));
        if (q.grille) T.quadriller(plan);
        return { lire: plan.lire, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
      },
      // Sommet C de l'élève : le point nommé C, ou à défaut un point marqué qui convient.
      sommet: function (q, r) {
        const c = T.place(q, r, 'C');
        if (c) return c;
        return r.objets.filter(function (o) { return o.type === 'point' && !exo.ecarts(q, o.p).length; }).map(function (o) { return o.p; })[0] || null;
      },
      ecarts: function (q, C) { // à 3 mm près, comme dans l'original : le tracé se fait en plusieurs étapes
        const P = { A: q.P.A, B: q.P.B, C: C, J: G.milieu(q.P.A, C) };
        return ['BC', 'BJ'].filter(function (s) { return Math.abs(G.distance(P[s[0]], P[s[1]]) - 3 * q.l[s]) >= 9; })
          .map(function (s) { return (s === 'BJ' ? 'le segment qui joint ' + q.n.B + ' au milieu de [' + T.nom(q, 'AC') + ']' : T.nom(q, s)) + ' mesure ' + G.mesure(P[s[0]], P[s[1]]) + ' au lieu de ' + T.cm(q.l[s]); });
      },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        if (q.grille) {
          const I = T.place(q, r, 'I');
          return !I ? 'absent' : G.distance(I, q.P.I) <= 3 ? 'juste' : MEP.geo.distanceObjet({ type: 'segment', a: q.P.A, b: q.P.B }, I) <= 5 ? 'milieu' : 'dehors';
        }
        const C = exo.sommet(q, r);
        return C ? G.CODES[exo.ecarts(q, C).length] : 'absent';
      },
      etapes: function (q) {
        const P = q.P, n = function (r) { return T.nom(q, r); };
        if (q.grille) {
          const h = q.rang < 3, s = h ? 'CB' : 'AC', t = h ? 'AC' : 'CB';
          return [{ texte: 'On trace le triangle ' + n('ABC') + ' rectangle en ' + n('C') + ' en suivant le quadrillage.', objets: [T.point(q, 'C'), G.seg(P.A, P.C), G.seg(P.C, P.B)] },
            { texte: 'On place ' + n('J') + ', milieu de [' + n(s) + '], en comptant les carreaux.', objets: [T.point(q, 'J')] },
            { texte: 'La parallèle à (' + n(t) + ') passant par ' + n('J') + ' coupe [' + n('AB') + '] en son milieu ' + n('I') + '.', objets: [T.point(q, 'I'), G.seg(P.J, P.I)] }];
        }
        const Q = {};
        ['A', 'B', 'C', 'I', 'J'].forEach(function (r) { Q[n(r)] = P[r]; });
        return [T.etapeMilieu(q, 'A', 'B', 'I'), { texte: 'Dans le triangle ' + n('ABC') + ', [' + n('IJ') + '] joint les milieux de deux côtés : ' + n('IJ') + ' = ' + n('BC') + ' ÷ 2 = ' + MEP.decimal(q.l.BC / 2, 1).texte() + ' cm. On construit le triangle ' + n('BIJ') + '.', instruments: { regle: G.regle(P.I, P.B) } }]
          .concat(G.etapesTriangle(Q, n('I'), n('B'), n('J')), [
            { texte: 'On trace la droite (' + n('AJ') + ').', cacher: ['compas'], instruments: { regle: G.regle(P.A, P.J) }, objets: [G.droite(P.A, P.J, 'regle')] },
            { texte: n('J') + ' est le milieu de [' + n('AC') + '] : avec le compas, pointe en ' + n('J') + ', on reporte la longueur ' + n('JA') + '.', cacher: ['regle'], instruments: { compas: G.compas(P.J, P.C) }, objets: [G.arc(P.J, P.C), T.point(q, 'C'), G.seg(P.B, P.C)] }]);
      },
      consigne: function (q) {
        const n = function (r) { return T.nom(q, r); };
        if (q.grille) return [T.p('Place le point ' + n('I') + ', milieu du segment [' + n('AB') + '].'), T.p('Sers-toi du quadrillage : ici, tu n’as pas d’instrument.')];
        return [T.p('Construis le triangle ' + n('ABC') + ' tel que ' + ['AB', 'BC', 'BJ'].map(function (s) { return T.egal(n(s), T.cm(q.l[s])); }).join(' ; ') + ', avec ' + n('J') + ' milieu de [' + n('AC') + '].'),
          T.p('Le segment [' + n('AB') + '] est déjà tracé. Indication : commence par construire le triangle ' + n('BJI') + ', avec ' + n('I') + ' milieu de [' + n('AB') + '].'),
          MEP.html('p', { 'class': 'mode' }, G.ordre(['I', 'J', 'C'].map(n)) + ' Valide quand le point ' + n('C') + ' est placé.')];
      },
      explication: function (q) {
        const n = function (r) { return T.nom(q, r); };
        return q.grille ? 'Dans un triangle, la droite qui passe par le milieu d’un côté et qui est parallèle à un deuxième côté coupe le troisième côté en son milieu.'
          : 'Dans un triangle, le segment qui joint les milieux de deux côtés mesure la moitié du troisième côté : ' + n('IJ') + ' = ' + n('BC') + ' ÷ 2.';
      },
      aide: function (zone) {
        const P = { R: [90, 24], S: [40, 160], T: [330, 160], U: [65, 92], V: [210, 92] }, svg = G.feuille(zone, [0, 0, 380, 190], 'Triangle RST ; U et V sont les milieux de [RS] et de [RT]', 'schema');
        G.dessiner(svg, { points: P, polygones: ['RST'], segments: ['UV'], marques: { RU: 1, US: 1, RV: 2, VT: 2 }, lettres: { R: [0, -14], S: [-18, 4], T: [18, 4], U: [-20, 0], V: [16, -14] } });
        G.liseAide(zone, 'Si U est le milieu de [RS] et si V est le milieu de [RT], alors (UV) est parallèle à (ST) et UV = ST ÷ 2.', [
          'Sur le quadrillage : imagine un triangle rectangle dont le segment donné est le plus grand côté. Les deux autres côtés suivent les lignes : le milieu de l’un d’eux est facile à trouver.',
          'Pour le triangle à construire : place d’abord le milieu du côté tracé. Tu connais alors les trois longueurs du petit triangle.',
          'Si V est le milieu de [RT] et si tu connais R et V, reporte la longueur RV de l’autre côté de V.'], G.PRATIQUE);
      }
    });
    const etapes = exo.etapes;
    exo.etapes = function (q) { return T.suite(etapes(q)); };
    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G2figures', '6G2tracer', '4G2', '4G2construire'].reduce(function (avant, f) {
    return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); });
  }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/4G2.js, exercices/communs/4G2construire.js
