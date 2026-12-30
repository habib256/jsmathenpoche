/*
 * 4G2s1ex2.js — « Placer le milieu »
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
    const COTES = ['AB', 'AC', 'BC'];
    const autre = function (q) { return q.M === 'M' ? 'B' : 'C'; };
    const exo = G.construire({
      id: '4G2s1ex2',
      titre: 'Placer le milieu',
      modules: T.instruments,
      remarques: {
        vide: function (q) { return !q || q.noms.length < 2 ? 'Il faut placer le point' + (q ? ' ' + T.nom(q, q.noms[0]) : '') + ' !' : 'Les deux points doivent être placés !'; },
        absent: function (q, r) { return G.direManque(T.manque(q, r, q.noms)) + ' Marque-le avec le crayon, en mode « Point ».'; },
        echange: 'Tes points sont bien placés, mais leurs noms sont échangés ! Efface-les et place-les dans l’ordre demandé.'
      },
      messages: {
        milieu: function (q) { return 'Faux ! Le point ' + q.n.M + ' est bien sur [' + T.nom(q, q.cote) + '], mais pas à égale distance de ' + T.nom(q, q.cote[0]) + ' et de ' + T.nom(q, q.cote[1]) + '.'; },
        dehors: function (q) { return 'Faux ! Le point ' + q.n.M + ' n’est pas sur le segment [' + T.nom(q, q.cote) + '].'; },
        alignes: function (q) { return 'Faux ! Les points ' + T.nom(q, 'A') + ', ' + T.nom(q, q.centre) + ' et ' + q.n.M + ' doivent être alignés.'; },
        egales: function (q) { return 'Faux ! Le point ' + T.nom(q, q.centre) + ' doit être entre ' + T.nom(q, 'A') + ' et ' + q.n.M + ', à égale distance des deux.'; },
        un: 'Faux ! Un seul point est bien placé !',
        deux: 'Faux ! Les deux points sont mal placés !'
      },
      // Q1 : milieu à la règle graduée ; Q2 : milieu au compas ; Q3-4 : M tel que B (ou C) soit le milieu de [AM] ; Q5 : M et N
      tirer: function (numero, alea) {
        const q = { rang: numero, n: T.lettres(alea), noms: numero === 5 ? ['M', 'N'] : ['M'] }, long = numero < 3 ? [44, 90] : numero < 5 ? [36, 60] : [28, 46];
        q.cote = numero < 3 ? alea.un(COTES) : ''; q.centre = numero < 3 ? '' : numero === 5 ? 'B' : alea.un(['B', 'C']);
        q.P = T.centrer(function () {
          const l = [0, 0, 0].map(function () { return T.pairs(alea, long[0], long[1]); });
          if (Math.abs(l[0] - l[1]) < 6 || Math.abs(l[0] - l[2]) < 6 || Math.abs(l[1] - l[2]) < 6) return null;
          const P = T.triangleMm(l[0], l[1], l[2], alea.entier(-8, 8), alea.signe());
          if (!P) return null;
          if (numero < 3) P.M = G.milieu(P[q.cote[0]], P[q.cote[1]]);
          else P.M = T.symetrique(P.A, P[q.centre]);
          if (numero === 5) P.N = T.symetrique(P.A, P.C);
          return P;
        });
        return q;
      },
      plan: function (q) {
        return { outils: ['crayon', 'gomme'].concat(q.rang === 1 ? ['regle'] : ['compas', 'requerre']), modes: ['point', 'segment', 'droite'], noms: q.noms.map(function (n) { return T.nom(q, n); }), objets: T.donnees(q, ['A', 'B', 'C'], COTES) };
      },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        if (T.manque(q, r, q.noms).length) return 'absent';
        const P = q.P, M = T.place(q, r, 'M'), tol = q.rang === 5 ? 6 : 4, bien = function (p, n) { return G.distance(p, P[n]) <= tol; };
        if (q.rang === 5) {
          const N = T.place(q, r, 'N'), n = bien(M, 'M') + bien(N, 'N');
          return n === 2 ? 'juste' : bien(M, 'N') && bien(N, 'M') ? 'echange' : n ? 'un' : 'deux';
        }
        if (bien(M, 'M')) return 'juste';
        if (q.cote) return MEP.geo.distanceObjet({ type: 'segment', a: P[q.cote[0]], b: P[q.cote[1]] }, M) <= tol ? 'milieu' : 'dehors';
        return MEP.geo.distanceDroite(M, P.A, P[q.centre]) <= tol ? 'egales' : 'alignes';
      },
      etapes: function (q) {
        if (q.rang === 1) return [T.etapeMilieu(q, q.cote[0], q.cote[1], 'M')];
        if (q.rang === 2) return T.etapesMediatrice(q, q.cote[0], q.cote[1], 'M');
        return T.etapesDoubler(q, 'A', q.centre, 'M').concat(q.rang === 5 ? T.etapesDoubler(q, 'A', 'C', 'N') : []);
      },
      consigne: function (q) {
        const n = function (r) { return T.nom(q, r); }, debut = n('ABC') + ' est un triangle.';
        const l = q.cote ? ['Place le point ' + n('M') + ' tel que ' + n('M') + ' soit le milieu de [' + n(q.cote) + '].'] : ['Place le point ' + n('M') + ' tel que ' + n(q.centre) + ' soit le milieu de [' + n('AM') + '].'];
        if (q.rang === 5) l[0] = 'Place les points ' + n('M') + ' et ' + n('N') + ' tels que ' + n('B') + ' soit le milieu de [' + n('AM') + '] et ' + n('C') + ' soit le milieu de [' + n('AN') + '].';
        return [T.p(debut + ' ' + l[0]), T.p(q.rang === 1 ? 'Tu disposes de la règle graduée.' : 'Tu disposes du compas et de la règle-équerre, sans graduation.'),
          MEP.html('p', { 'class': 'mode' }, q.rang === 5 ? G.ordre(q.noms.map(n)) : 'Le premier point que tu marques avec le crayon s’appelle ' + n('M') + '.')];
      },
      explication: function (q) {
        const n = function (r) { return T.nom(q, r); };
        if (q.cote) return n('M') + ' est sur [' + n(q.cote) + '] et ' + n(q.cote[0] + 'M') + ' = ' + n('M' + q.cote[1]) + '.';
        const dit = function (c, m) { return n(c) + ' est sur [' + n('A' + m) + '] et ' + n('A' + c) + ' = ' + n(c + m) + '.'; };
        return dit(q.centre, 'M') + (q.rang === 5 ? ' ' + dit('C', 'N') : '');
      },
      aide: function (zone) {
        const svg = G.feuille(zone, [0, 0, 420, 90], 'K est le milieu du segment [GH] : deux longueurs égales codées', 'schema'), P = { G: [40, 45], H: [380, 45], K: [210, 45] };
        G.dessiner(svg, { points: P, segments: ['GH'], marques: { GK: 1, KH: 1 }, lettres: { G: [-20, 0], H: [20, 0], K: [0, -24] } });
        MEP.croix(210, 45, svg);
        G.liseAide(zone, 'K est le milieu de [GH] : K est sur le segment [GH] et GK = KH.', [
          'À la règle graduée : mesure [GH], puis divise la longueur par 2.',
          'Au compas : trace la médiatrice de [GH]. Elle coupe [GH] en son milieu.',
          'Si tu connais G et le milieu K : trace la droite (GK), puis reporte la longueur GK de l’autre côté de K avec le compas.'], G.PRATIQUE);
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
