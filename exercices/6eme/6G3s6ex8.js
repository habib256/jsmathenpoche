/*
 * 6G3s6ex8.js — « Losange par les diagonales (Tracenpoche) »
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
    const signe = function (p, o, cap) { const u = MEP.polaire(0, 0, 1, cap); return Math.round(((p[0] - o[0]) * u[0] + (p[1] - o[1]) * u[1]) * 100) / 100; }; // abscisse de p sur la droite issue de o
    const borne = function (v, m) { return Math.max(-m, Math.min(m, v)); };
    const longueur = function (P, s, mm) { return Math.abs(G.distance(P[s[0]], P[s[1]]) - 3 * mm) <= MEP.geo.TOL.longueur; };
    const exo = G.mixte({
      id: '6G3s6ex8',
      titre: 'Losange par les diagonales (Tracenpoche)',
      messages: {
        perp: G.diagonales.perp,
        milieu: 'Faux ! Les diagonales ne se coupent pas en leur milieu.',
        ac: function (q) { return 'La diagonale [AC] ne mesure pas ' + G.cm(q.ac, 1) + ' !'; },
        bd: function (q) { return 'La diagonale [BD] ne mesure pas ' + G.cm(q.bd, 1) + ' !'; }
      },
      tirer: function (numero, alea) {
        const ac = 2 * alea.entier(15, 35); // en millimètres
        let bd;
        do bd = 4 * alea.entier(5, 15); while (Math.abs(ac - bd) <= 10);
        const cap = alea.entier(-14, 14), I = [360, 210], v = cap - 90;
        const q = { rang: numero, ac: ac, bd: bd, cap: cap, P: { I: I, A: G.vers(I, ac * 1.5, cap + 180), C: G.vers(I, ac * 1.5, cap), B: G.vers(I, bd * 1.5, v), D: G.vers(I, bd * 1.5, v + 180) } };
        if (numero === 1) q.depart = { cap: v + alea.signe() * alea.entier(25, 40), b: 105, d: -50 };
        if (numero === 2) q.depart = { c: ac * 3 < 150 ? 250 : 110, e: 70, b: 110, d: -40 };
        if (numero < 3) return Object.assign(q, { mobile: true });
        return Object.assign(q, { donnes: numero === 4 ? ['A'] : ['A', 'C'], traits: numero === 4 ? [] : ['AC'], noms: numero === 4 ? ['C', 'B', 'D'] : ['B', 'D'], outils: numero === 5 ? ['crayon', 'gomme', 'regle', 'compas'] : undefined });
      },
      mobile: function (q) {
        const A = q.P.A, v = q.cap - 90;
        if (q.rang === 1) return { // (d) tourne autour de I ; B et D glissent sur (d)
          etat: q.depart, but: { cap: v, b: q.bd * 1.5, d: -q.bd * 1.5 }, mobiles: ['M', 'B', 'D'], noms: { M: 'la droite (d)' },
          points: function (e) { return Object.assign(G.choisis(q.P, ['A', 'C', 'I']), { M: G.vers(q.P.I, 170, e.cap), B: G.vers(q.P.I, e.b, e.cap), D: G.vers(q.P.I, e.d, e.cap) }); },
          bouger: function (e, n, p) {
            if (n === 'M') return G.distance(p, q.P.I) < 30 ? null : Object.assign({}, e, { cap: Math.round(G.cap(q.P.I, p) * 100) / 100 });
            const s = borne(signe(p, q.P.I, e.cap), 128);
            return Object.assign({}, e, n === 'B' ? { b: s } : { d: s });
          },
          dessin: function (P) { return { polygones: ['ABCD'], segments: ['AC'], droites: [[P.I, P.M]], croix: ['A', 'C', 'I'], lettres: { M: null }, textes: [[G.vers(P.M, 30, G.cap(P.I, P.M) + 90), '(d)']] }; },
          mesures: function (P) { return ['AC = ' + G.mesure(P.A, P.C), 'BD = ' + G.mesure(P.B, P.D), 'IB = ' + G.mesure(P.I, P.B), 'ID = ' + G.mesure(P.I, P.D), 'angle AIB : ' + Math.round(G.distance(P.I, P.B) < 1 ? 0 : G.deg(P.A, P.I, P.B)) + '°']; }
        };
        return { // C glisse sur (d1), B et D sur (d2), qui reste perpendiculaire à (d1)
          etat: q.depart, but: { c: q.ac * 3, e: q.ac * 1.5, b: q.bd * 1.5, d: -q.bd * 1.5 }, mobiles: ['C', 'M', 'B', 'D'], noms: { M: 'la droite (d2)' },
          points: function (e) {
            const H = G.vers(A, e.e, q.cap), P = { A: A, C: G.vers(A, e.c, q.cap), M: G.vers(H, 155, v), B: G.vers(H, e.b, v), D: G.vers(H, e.d, v), H: H };
            P.I = G.milieu(P.A, P.C);
            P.J = G.milieu(P.B, P.D);
            return P;
          },
          bouger: function (e, n, p) {
            const H = G.vers(A, e.e, q.cap);
            return Object.assign({}, e, n === 'C' ? { c: Math.max(20, Math.min(320, signe(p, A, q.cap))) } : n === 'M' ? { e: Math.max(-30, Math.min(300, signe(p, A, q.cap))) } : n === 'B' ? { b: borne(signe(p, H, v), 115) } : { d: borne(signe(p, H, v), 115) });
          },
          dessin: function (P) { return { polygones: ['ABCD'], segments: ['AC', 'BD'], droites: [[P.A, P.C], [P.H, P.M]], croix: ['A', 'I', 'J'], textes: [[G.vers(P.M, 32, q.cap), '(d2)'], [G.vers(G.vers(A, 420, q.cap), 18, v), '(d1)']], lettres: G.distance(P.I, P.J) > 4 ? { M: null, H: null } : { M: null, H: null, J: null } }; },
          mesures: function (P) { return ['AC = ' + G.mesure(P.A, P.C), 'BD = ' + G.mesure(P.B, P.D), 'IJ = ' + G.mesure(P.I, P.J)]; }
        };
      },
      jugerMobile: function (q, P, e) {
        if (q.rang === 1) {
          if (Math.abs(G.deg(P.A, P.I, P.B) - 90) > 1) return 'perp';
          return Math.abs(e.b + e.d) > MEP.geo.TOL.longueur ? 'milieu' : longueur(P, 'BD', q.bd) ? 'juste' : 'bd';
        }
        return !longueur(P, 'AC', q.ac) ? 'ac' : !longueur(P, 'BD', q.bd) ? 'bd' : G.distance(P.I, P.J) > MEP.geo.TOL.milieu ? 'milieu' : 'juste';
      },
      juger: function (q, P) {
        const code = G.jugerCentre(P, false, true);
        return code !== 'juste' ? code : !longueur(P, 'AC', q.ac) ? 'ac' : longueur(P, 'BD', q.bd) ? 'juste' : 'bd';
      },
      tracer: function (q) {
        const P = q.P, r = G.cm(q.bd / 2, 1), l = [];
        if (q.rang === 4) l.push({ texte: 'On trace un segment [AC] de ' + G.cm(q.ac, 1) + '.', instruments: { regle: G.regle(P.A, P.C) }, objets: [G.point(P.C, 'C'), G.seg(P.A, P.C, 'regle')] });
        if (q.rang === 5) {
          const h = q.ac * 1.5, e = h + 15, y = Math.sqrt(e * e - h * h), haut = G.vers(P.I, y, q.cap - 90), bas = G.vers(P.I, y, q.cap + 90);
          [['A', 'C', 'Pointe en A, avec un écartement plus grand que la moitié de [AC], on trace un arc.'], ['C', 'A', 'Pointe en C, on trace un arc avec le même écartement.']].forEach(function (s) {
            const c = P[s[0]], vers = G.cap(c, P[s[1]]), demi = Math.acos(h / e) * 180 / Math.PI + 9;
            l.push({ texte: s[2], instruments: { compas: G.compas(c, P[s[1]], e) }, objets: [{ type: 'arc', centre: c, rayon: e, depart: vers - demi, balayage: 2 * demi }] });
          });
          l.push({ texte: 'La droite qui passe par les croisements est la médiatrice de [AC]. Elle coupe [AC] en son milieu I.', instruments: { regle: G.regle(haut, bas) }, objets: [G.droite(haut, bas, 'regle'), G.point(P.I, 'I')] });
        } else l.push(G.etapeMilieu(P, 'A', 'C', 'I'), G.etapePerpendiculaire(P, 'A', 'I', 'B'));
        l.push(G.etapeCercle(P, 'I', 'B', 'On trace le cercle de centre I et de rayon ' + r + ', la moitié de BD.'));
        return l.concat(G.etapeContour(P, 'Il coupe la perpendiculaire en B et en D. On trace ABCD.', ['B', 'D']));
      },
      explication: function () { return 'Les diagonales d’un losange ont le même milieu et sont perpendiculaires.'; },
      consigne: function (q) {
        const dim = 'AC = ' + G.cm(q.ac, 1) + ' et BD = ' + G.cm(q.bd, 1);
        if (q.rang === 1) return 'Fais tourner la droite (d) avec le point rond placé près de son nom, puis déplace B et D pour que ABCD soit un losange tel que ' + dim + '. I est le milieu de [AC].';
        if (q.rang === 2) return 'Déplace C, B, D et la droite (d2), avec le point rond placé près de son nom, pour que ABCD soit un losange tel que ' + dim + '. I est le milieu de [AC] et J celui de [BD].';
        const debut = q.rang === 5 ? 'À la règle et au compas, sans équerre, construis' : 'Construis';
        return [debut + ' un losange ABCD tel que ' + dim + '.', G.dansLaFeuille(q)];
      },
      aide: function (zone) {
        G.dessiner(G.feuille(zone, [0, 0, 360, 180], 'Croquis d’un losange EFGH et de ses diagonales codées', 'schema'), { croquis: true, points: { E: [50, 90], F: [180, 30], G: [310, 90], H: [180, 150], O: [180, 90] }, polygones: ['EFGH'], segments: ['EO', 'OG', 'FO', 'OH'], marques: { EO: 2, OG: 2, FO: 1, OH: 1 }, droits: ['FOG'], lettres: { O: [-16, -16] } });
        G.liseAide(zone, 'Les diagonales d’un losange se coupent en leur milieu et sont perpendiculaires.', ['Place le milieu O de [EG].', 'L’autre diagonale est sur la perpendiculaire à [EG] passant par O.', 'F et H sont tous les deux à la même distance de O : la moitié de FH.', 'Sans équerre ni mesure : la médiatrice de [EG], tracée au compas, donne à la fois le milieu et la perpendiculaire.']);
      }
    });
    return exo;
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles', '6G3deplacer'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/6G3deplacer.js
