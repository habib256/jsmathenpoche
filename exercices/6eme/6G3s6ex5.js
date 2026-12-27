/*
 * 6G3s6ex5.js — « Cerf-volant (Tracenpoche) »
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
    const G = MEP.g3;
    const cotes = ['AB', 'BC', 'CD', 'DA'];
    const egal = function (P, a, b) { return Math.abs(G.distance(P[a[0]], P[a[1]]) - G.distance(P[b[0]], P[b[1]])) <= MEP.geo.TOL.longueur; };
    // Deux paires de côtés consécutifs de même longueur, quel que soit l'axe.
    const juger = function (q, P) {
      const parBD = [egal(P, 'AB', 'BC'), egal(P, 'CD', 'DA')], parAC = egal(P, 'DA', 'AB') && egal(P, 'BC', 'CD');
      if (!(parBD[0] && parBD[1]) && !parAC) return parBD[0] || parBD[1] ? 'equidistant' : 'cotes';
      return parAC && parBD[0] ? 'losange' : 'juste';
    };
    const exo = G.mixte({
      id: '6G3s6ex5',
      titre: 'Cerf-volant (Tracenpoche)',
      remarques: { losange: 'C’est bien, mais je préfère un cerf-volant qui ne soit pas un losange !' },
      messages: {
        equidistant: function (q, r) { const P = exo.lus(q, r); return 'Faux ! Le point ' + (egal(P, 'AB', 'BC') ? 'D' : 'B') + ' n’est pas à égale distance des points A et C.'; },
        cotes: 'Faux ! Un cerf-volant a deux paires de côtés consécutifs de même longueur.'
      },
      lus: function (q, r) { return q.mobile ? exo.mobile(q).points(r.etat) : G.releve(r, q.P, q.noms); },
      // Cerf-volant d'axe (BD), à peu près horizontal ; O est le milieu de [AC].
      tirer: function (numero, alea) {
        for (;;) {
          const a = alea.entier(18, 38) * 3, b = alea.entier(14, 34) * 3, d = alea.entier(35, 70) * 3, s = alea.signe(), cap = alea.entier(-12, 12) + (s < 0 ? 180 : 0);
          const O = [360 - s * (d - b) / 2, 210], P = { A: G.vers(O, a, cap - 90), C: G.vers(O, a, cap + 90), B: G.vers(O, b, cap + 180), D: G.vers(O, d, cap) };
          if (d - b < 45 || G.distance(P.A, P.D) - G.distance(P.A, P.B) < 30 || !G.dedans([P.A, P.B, P.C, P.D], 60)) continue;
          const q = { P: P, rang: numero };
          if (numero < 3) return Object.assign(q, { mobile: true, bouge: numero === 1 ? 'C' : 'D', depart: numero === 1 ? G.vers(O, 40, cap + 20) : G.vers(O, 95, cap - 28) });
          return Object.assign(q, { donnes: numero === 3 ? ['A', 'B', 'D'] : numero === 4 ? ['A', 'B', 'C'] : ['A', 'C'], noms: numero === 3 ? ['C'] : numero === 4 ? ['D'] : ['B', 'D'], traits: numero === 5 ? ['AC'] : [], outils: ['crayon', 'gomme', 'regle', 'compas'] });
        }
      },
      mobile: function (q) {
        const n = q.bouge, etat = function (p) { const e = {}; e[n] = p; return e; };
        return {
          etat: etat(q.depart), but: etat(q.P[n]), mobiles: [n],
          points: function (e) { return Object.assign({}, G.choisis(q.P, ['A', 'B', 'C', 'D']), e); },
          bouger: function (e, x, p) { return G.dedans([p], 20) ? etat(G.arrondi(p)) : null; },
          dessin: function () { return { polygones: ['ABCD'], croix: ['A', 'B', 'C', 'D'].filter(function (x) { return x !== n; }) }; },
          mesures: function (P) { return cotes.map(function (s) { return s + ' = ' + G.mesure(P[s[0]], P[s[1]]); }); }
        };
      },
      jugerMobile: juger,
      juger: juger,
      tracer: function (q) {
        const P = q.P, arcs = function (centre, p, texte, memes) { return { texte: texte, instruments: { compas: G.compas(P[centre], p) }, objets: [G.arc(P[centre], p)] }; };
        if (q.rang === 3) return [arcs('B', P.C, 'BC = BA : pointe en B, écartement BA, on trace un arc.'), arcs('D', P.C, 'DC = DA : pointe en D, écartement DA, on trace un autre arc.'), G.etapeContour(P, 'Les deux arcs se coupent en C. On trace ABCD.', ['C'])];
        const deux = function (n) { return [arcs('A', P[n], 'On cherche ' + n + ' à égale distance de A et de C : un arc de centre A…'), arcs('C', P[n], '… et un arc de centre C, avec le même écartement.')]; };
        return (q.rang === 5 ? deux('B') : []).concat(deux('D'), G.etapeContour(P, q.rang === 5 ? 'Avec deux écartements différents, on a obtenu B et D. On trace ABCD.' : 'Les deux arcs se coupent en D. On trace ABCD.', q.noms));
      },
      explication: function (q) { return q.rang === 2 || q.rang > 3 ? 'B et D sont chacun à égale distance de A et de C : BA = BC et DA = DC.' : 'Il faut BC = BA et DC = DA.'; },
      consigne: function (q) {
        if (q.rang === 1) return 'Déplace le point C pour que le quadrilatère ABCD soit un cerf-volant.';
        if (q.rang === 2) return 'Déplace le point D pour que le quadrilatère ABCD soit un cerf-volant, mais pas un losange.';
        return ['Termine la construction ' + (q.rang === 3 ? 'du cerf-volant ABCD.' : 'd’un cerf-volant ABCD. Un losange ne sera pas accepté.'), G.dansLaFeuille(q)];
      },
      aide: function (zone) {
        G.dessiner(G.feuille(zone, [0, 0, 360, 180], 'Croquis d’un cerf-volant EFGH : EF = FG et GH = HE', 'schema'), { croquis: true, points: { E: [130, 30], F: [60, 90], G: [130, 150], H: [300, 90] }, polygones: ['EFGH'], marques: { EF: 1, FG: 1, GH: 2, HE: 2 } });
        G.liseAide(zone, 'Un cerf-volant a deux paires de côtés consécutifs de même longueur. Ici, FE = FG et HE = HG.', ['Un point à égale distance de E et de G se trouve avec le compas : deux arcs de même rayon, de centres E et G.', 'Pour trouver G quand E, F et H sont donnés : un arc de centre F passant par E, et un arc de centre H passant par E.', 'Si les quatre côtés ont la même longueur, c’est un losange : change un des écartements.']);
      }
    });
    return exo;
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles', '6G3deplacer'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/6G3deplacer.js
