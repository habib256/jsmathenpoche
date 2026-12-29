/*
 * 5G3s4ex4.js — « Avec deux côtés et un angle »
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
    const C = MEP.g5c, G = MEP.g3;
    const NOMS = [[0, 1], [3, 2], [0, 3], [0, 1], [3, 2]]; // sommet de l'angle connu, autre bout du côté tracé
    const TOL = 10; // celle de l'original : un tiers de centimètre
    const cotes = function (q) { return [q.P, q.autre]; }; // le parallélogramme peut être d'un côté ou de l'autre du segment tracé
    const loin = function (q, r) { return cotes(q).map(function (P) { return q.manque.map(function (n) { return G.distance(G.place(r, n), P[n]); }); }); };
    return C.construire({
      id: '5G3s4ex4',
      titre: 'Avec deux côtés et un angle',
      tirer: function (numero, alea) {
        const l = C.suite(alea, 4), k = NOMS[numero - 1], s = l[k[0]], a = l[k[1]], c = l[(k[0] + 2) % 4], b = l.filter(function (n) { return [s, a, c].indexOf(n) < 0; })[0];
        for (;;) {
          const sa = alea.entier(4, 7), sb = alea.entier(4, 7), angle = alea.entier(25, 155), cap = alea.entier(-60, 60) + (alea.entier(0, 1) ? 180 : 0), sens = alea.signe();
          if (sa === sb || Math.abs(angle - 90) < 3) continue;
          const S = [alea.entier(150, 570), alea.entier(110, 310)], A = G.vers(S, 30 * sa, cap);
          const figure = function (x) { const P = {}, B = G.vers(S, 30 * sb, cap + x * angle); P[s] = S; P[a] = A; P[b] = B; P[c] = G.arrondi([A[0] + B[0] - S[0], A[1] + B[1] - S[1]]); return P; };
          const P = figure(sens), autre = figure(-sens), tout = l.map(function (n) { return P[n]; }).concat(l.map(function (n) { return autre[n]; }));
          if (!G.dedans(tout, 28)) continue;
          return { nom: l.join(''), s: s, a: a, b: b, c: c, sa: sa, sb: sb, angle: angle, P: P, autre: autre, centre: G.milieu(A, P[b]), manque: [b, c], tour: b + s + a + c, cotes: true, outils: ['regle', 'rapporteur', 'compas'] };
        }
      },
      verifier: function (q, r) {
        if (!r || !r.gestes) return 'vide';
        if (G.manquants(r, q.manque).length) return 'absent';
        const d = loin(q, r), bons = d.map(function (l) { return l.filter(function (v) { return v <= TOL; }).length; }), n = Math.max(bons[0], bons[1]);
        if (n === 2) return 'juste';
        if (n) return 'un';
        const inverse = cotes(q).some(function (P) { return G.distance(G.place(r, q.b), P[q.c]) <= TOL && G.distance(G.place(r, q.c), P[q.b]) <= TOL; });
        return inverse ? 'inverse' : d.some(function (l) { return l.every(function (v) { return v <= TOL + 8; }); }) ? 'presque' : 'faux';
      },
      etapes: function (q) {
        const P = q.P, S = P[q.s], A = P[q.a], B = P[q.b], e = MEP.geo.ecartAngle(G.cap(S, A), G.cap(S, B));
        return [{ texte: 'Le centre du rapporteur en ' + q.s + ', un zéro sur [' + q.s + q.a + '], on trace un angle de ' + q.angle + '°.', instruments: { rapporteur: { x: S[0], y: S[1], rotation: MEP.normaliser(G.cap(S, A) + (e < 0 ? 0 : 180)) } }, objets: [G.droite(S, B, 'rapporteur')] },
          { texte: 'Sur ce trait, avec la règle graduée, on place ' + q.b + ' à ' + G.cm(q.sb, 0) + ' de ' + q.s + '.', instruments: { regle: G.regle(S, B) }, objets: [G.point(B, q.b)] }]
          .concat(C.etapesCompas(q).map(function (x) { return x.objets ? Object.assign({}, x, { objets: x.objets.filter(function (o) { return o.nom !== q.b; }) }) : x; }));
      },
      consigne: function (q) {
        return [MEP.html('p', {}, 'À partir du côté [' + q.s + q.a + '] déjà tracé, place les points ' + q.b + ' et ' + q.c + ' pour obtenir le parallélogramme ' + q.nom + ' :'),
          G.phrase(G.lier(q.s + q.a + ' = ' + G.cm(q.sa, 0) + ' ; ' + q.s + q.b + ' = ' + G.cm(q.sb, 0) + ' ; ^' + q.a + q.s + q.b + '^ = ' + q.angle + '°.')), MEP.html('p', { 'class': 'mode' }, G.ordre(q.manque))];
      },
      explication: function (q) { return 'On place d’abord ' + q.b + ' avec l’angle et la longueur ' + q.s + q.b + '. Ensuite, ' + q.c + ' se trouve avec les côtés opposés : ' + q.b + q.c + ' = ' + q.s + q.a + ' et ' + q.a + q.c + ' = ' + q.s + q.b + '.'; },
      aide: function (zone) {
        C.dessin(zone, 'Parallélogramme EFGH avec EF = 6 cm, EH = 4 cm et un angle de 65° en E', { points: { E: [60, 150], F: [240, 150], G: [291, 41], H: [111, 41] }, segments: ['EF'], tirets: ['FG', 'GH', 'HE'], mesures: { EF: G.cm(6, 0), EH: G.cm(4, 0) }, angles: { FEH: { texte: '65°' } }, centre: [175, 95] });
        zone.append(G.phrase('Exemple : on veut le parallélogramme EFGH avec ' + G.lier('EF = 6 cm, EH = 4 cm et ^FEH^ = 65°') + '. Le côté [EF] est déjà tracé.'));
        G.liseAide(zone, '', ['Place le centre du rapporteur en E, un zéro sur [EF], et trace un angle de 65°.', 'Sur ce trait, place H à ' + G.cm(4, 0) + ' de E avec la règle.', 'Pour G, sers-toi des côtés opposés : HG = EF et FG = EH. Trace deux arcs au compas.'], 'Fais d’abord un dessin rapide à main levée : l’ordre des lettres suit le contour.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G2figures', '6G2tracer', '6G3figures', '6G3construire', '6G3modeles', '5G3s4construire'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/5G3s4construire.js
