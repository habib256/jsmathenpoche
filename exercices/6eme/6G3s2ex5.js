/*
 * 6G3s2ex5.js — « Conjecture des propriétés des diagonales (Tracenpoche) »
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
    const PROPRIETES = [
      ['tout', 'ses diagonales ont le même milieu, sont perpendiculaires et ont la même longueur'],
      ['losange', 'ses diagonales ont le même milieu et sont perpendiculaires'],
      ['rectangle', 'ses diagonales ont le même milieu et ont la même longueur'],
      ['cerfvolant', 'la droite qui porte une diagonale coupe l’autre diagonale en son milieu, à angle droit']
    ];
    const SUITE = ['cerfvolant', 'rectangle', 'losange', 'carre', 'cerfvolant'];
    const NOMS = { cerfvolant: 'un cerf-volant', rectangle: 'un rectangle', losange: 'un losange', carre: 'un carré' };
    const BONNE = { cerfvolant: 'cerfvolant', rectangle: 'rectangle', losange: 'losange', carre: 'tout' };
    const VRAIES = { cerfvolant: [], rectangle: [], losange: ['cerfvolant'], carre: ['losange', 'rectangle', 'cerfvolant'] }; // vraies, mais moins complètes
    const MOBILES = { cerfvolant: ['A', 'B', 'D'], rectangle: ['A', 'B', 'C'], losange: ['A', 'B', 'C'], carre: ['A', 'B'] };
    const plus = function (p, a, b) { return [p[0] + b[0] - a[0], p[1] + b[1] - a[1]]; };
    // Les points de la figure, à partir de ceux que l'on déplace.
    const batir = {
      cerfvolant: function (e) {
        const d = G.distance(e.B, e.D) || 1, u = [(e.D[0] - e.B[0]) / d, (e.D[1] - e.B[1]) / d], t = (e.A[0] - e.B[0]) * u[0] + (e.A[1] - e.B[1]) * u[1], O = [e.B[0] + t * u[0], e.B[1] + t * u[1]];
        return { A: e.A, B: e.B, C: [2 * O[0] - e.A[0], 2 * O[1] - e.A[1]], D: e.D, O: O };
      },
      rectangle: function (e) { const C = MEP.polaire(e.B[0], e.B[1], e.h, G.cap(e.A, e.B) + 90); return { A: e.A, B: e.B, C: C, D: plus(e.A, e.B, C) }; },
      losange: function (e) { const C = MEP.polaire(e.B[0], e.B[1], G.distance(e.A, e.B), G.cap(e.B, e.A) + e.t); return { A: e.A, B: e.B, C: C, D: plus(e.A, e.B, C) }; },
      carre: function (e) { return batir.rectangle({ A: e.A, B: e.B, h: G.distance(e.A, e.B) }); }
    };
    const points = function (genre, e) { const P = batir[genre](e); P.O = P.O || G.milieu(P.A, P.C); return P; };
    const surBD = function (P) { return (P.B[0] - P.O[0]) * (P.D[0] - P.O[0]) + (P.B[1] - P.O[1]) * (P.D[1] - P.O[1]) < 0; };
    const ecarts = function (q, P) {
      return Object.keys(q.l).filter(function (s) { return Math.round(G.distance(P[s[0]], P[s[1]]) / 3) !== q.l[s]; })
        .map(function (s) { return s + ' mesure ' + G.mesure(P[s[0]], P[s[1]]) + ' au lieu de ' + G.cm(q.l[s], 1); });
    };
    const dire = function (q, r) { return G.direFautes(ecarts(q, points(q.genre, r.etat))); };
    const exo = G.mixte({
      id: '6G3s2ex5',
      titre: 'Conjecture des propriétés des diagonales (Tracenpoche)',
      questions: 10,
      modules: G.modules.concat('choix', 'exercices/communs/6G3deplacer'),
      remarques: {
        vide: function (q) { return q.ordre ? 'Il faut choisir une réponse !' : 'Il faut déplacer les points !'; },
        dedans: 'Le point O doit être sur le segment [BD] !',
        dehors: 'Le point O ne doit pas être sur le segment [BD] !'
      },
      messages: { une: dire, deux: dire, incomplet: 'C’est vrai, mais une autre réponse est plus complète !', faux: 'Faux ! Observe encore la figure : déplace-la et regarde les mesures.' },
      tirer: function (numero, alea) {
        const rang = Math.floor((numero - 1) / 2), genre = SUITE[rang], creux = rang === 4, l = {};
        let ab, ad;
        do { ab = alea.entier(20, genre === 'carre' ? 54 : 57); ad = alea.entier(20, 57); } while (Math.abs(ab - ad) < (creux ? 15 : genre === 'rectangle' ? 5 : 10));
        l.AB = ab;
        if (rang < 2 || creux) l.AD = ad;
        const x = 3 * ab, y = 3 * ad, q = { rang: rang, genre: genre, creux: creux, l: l, mobile: true };
        if (genre === 'cerfvolant') { // B en haut, D en bas ; creux : B et D du même côté de (AC)
          const a = 0.75 * Math.min(x, y), b = Math.sqrt(x * x - a * a), d = Math.sqrt(y * y - a * a), haut = creux ? 210 + Math.max(b, d) / 2 : 210 + (b - d) / 2;
          q.but = { A: G.arrondi([360 - a, haut]), B: G.arrondi([360, haut - b]), D: G.arrondi([360, creux ? haut - d : haut + d]) };
          q.depart = creux ? { A: [235, 280], B: [350, 60], D: [365, 170] } : { A: [270, 170], B: [365, 60], D: [340, 360] };
        } else if (genre === 'rectangle') {
          q.but = { A: G.arrondi([360 - x / 2, 210 - y / 2]), B: G.arrondi([360 + x / 2, 210 - y / 2]), h: y };
          q.depart = { A: [230, 110], B: [440, 75], h: 190 };
        } else if (genre === 'losange') {
          q.but = { A: G.arrondi([360 - x * 0.8, 260]), B: G.arrondi([360 + x * 0.2, 260]), t: 65 };
          q.depart = { A: [230, 300], B: [415, 330], t: 55 };
        } else {
          q.but = { A: G.arrondi([360 - x / 2, 210 - x / 2]), B: G.arrondi([360 + x / 2, 210 - x / 2]) };
          q.depart = { A: [250, 95], B: [430, 75] };
        }
        if (numero % 2 === 0) Object.assign(q, { depart: q.but, ordre: alea.melange(PROPRIETES.map(function (p) { return p[0]; })) });
        return q;
      },
      mobile: function (q) {
        return {
          etat: q.depart, but: q.but, mobiles: MOBILES[q.genre],
          points: function (e) { return points(q.genre, e); },
          bouger: function (e, n, p) {
            const s = Object.assign({}, e);
            if (n === 'C' && q.genre === 'rectangle') { const u = MEP.polaire(0, 0, 1, G.cap(e.A, e.B) + 90); s.h = Math.round(((p[0] - e.B[0]) * u[0] + (p[1] - e.B[1]) * u[1]) * 100) / 100; }
            else if (n === 'C') s.t = Math.round((G.cap(e.B, p) - G.cap(e.B, e.A)) * 100) / 100;
            else s[n] = G.arrondi(p);
            const P = points(q.genre, s), l = ['A', 'B', 'C', 'D'].map(function (x) { return P[x]; });
            return G.dedans(l, 18) && !G.confondus(P, ['A', 'B', 'C', 'D']) && G.distance(P.A, P.B) >= 30 && G.distance(P.A, P.D) >= 30 ? s : null;
          },
          dessin: function (P) { return { polygones: ['ABCD'], tirets: ['AC', 'BD'].concat(surBD(P) ? [] : [G.distance(P.O, P.B) < G.distance(P.O, P.D) ? 'BO' : 'DO']), croix: ['C', 'D', 'O'].filter(function (n) { return MOBILES[q.genre].indexOf(n) < 0; }) }; },
          mesures: function (P) {
            const m = function (s) { return s + ' = ' + G.mesure(P[s[0]], P[s[1]]); };
            return ['AB'].concat(q.genre === 'cerfvolant' || q.genre === 'rectangle' ? ['AD'] : [], ['OA', 'OC', 'OB', 'OD']).map(m).concat('angle AOB : ' + (G.distance(P.O, P.B) < 2 ? '–' : Math.round(G.deg(P.A, P.O, P.B)) + '°'));
          }
        };
      },
      verifier: function (q, r) {
        if (q.ordre) return !r || !r.texte ? 'vide' : r.texte === BONNE[q.genre] ? 'juste' : VRAIES[q.genre].indexOf(r.texte) >= 0 ? 'incomplet' : 'faux';
        if (!r || !r.gestes) return 'vide';
        const P = points(q.genre, r.etat), n = ecarts(q, P).length;
        if (!n && q.genre === 'cerfvolant' && surBD(P) === q.creux) return q.creux ? 'dehors' : 'dedans';
        return G.CODES[n];
      },
      solution: function (q) { return q.ordre ? BONNE[q.genre] : {}; },
      explication: function (q) {
        if (!q.ordre) return 'Observe les mesures : c’est ' + NOMS[q.genre] + '.';
        return 'Quand on déplace la figure, ' + ({
          cerfvolant: 'on a toujours OA = OC et un angle droit, mais OB et OD peuvent être différents.',
          rectangle: 'on a toujours OA = OB = OC = OD, mais l’angle change.',
          losange: 'on a toujours OA = OC, OB = OD et un angle droit, mais OA et OB peuvent être différents.',
          carre: 'on a toujours OA = OB = OC = OD et un angle droit.'
        })[q.genre];
      },
      consigne: function (q, champ) {
        const p = function (t) { return MEP.html('p', {}, G.lier(t)); };
        if (q.ordre) return [p('Observe la figure : tu peux encore déplacer ' + G.liste(MOBILES[q.genre]) + '. Choisis ensuite la réponse la plus complète.'), p('Si un quadrilatère est ' + NOMS[q.genre] + ', alors :'), champ('reponse')];
        return [p('ABCD est ' + NOMS[q.genre] + '. Déplace les points ' + G.liste(MOBILES[q.genre]) + ' pour obtenir ' + G.liste(Object.keys(q.l).map(function (s) { return s + ' = ' + G.cm(q.l[s], 1); })) + '.'),
          p(q.genre !== 'cerfvolant' ? 'O est le point d’intersection des diagonales.' : q.creux ? 'Les droites (AC) et (BD) se coupent en O. Cette fois, O ne doit pas être sur le segment [BD].' : 'Les diagonales se coupent en O, qui doit être sur le segment [BD].'), p('Observe les longueurs et l’angle affichés.')];
      },
      saisie: function (q) { return q.ordre ? { type: 'choix', choix: q.ordre.map(function (n) { return PROPRIETES.filter(function (x) { return x[0] === n; })[0]; }) } : []; },
      figure: function (q, zone) {
        const f = G.deplacer(zone, exo.mobile(q));
        return { lire: f.lire, corriger: function () { f.corriger([{ texte: q.ordre ? 'Relis les mesures de cette figure.' : 'Voici une figure qui convient.' }]); }, bloquer: f.bloquer };
      },
      aide: function (zone) {
        G.liseAide(zone, 'Déplace les points et regarde ce qui change, et ce qui ne change jamais.', ['O est-il le milieu de [AC] ? Compare OA et OC.', 'O est-il le milieu de [BD] ? Compare OB et OD.', 'Les diagonales ont-elles la même longueur ? Quand O est sur les deux diagonales, compare OA + OC et OB + OD.', 'Les diagonales sont-elles perpendiculaires ? Regarde si l’angle AOB mesure toujours 90°.'], 'Une seule figure ne suffit pas pour conclure : essaie plusieurs positions. Pour obtenir une longueur au millimètre près, touche un point, puis les flèches.');
      }
    });
    return exo;
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles', '6G3deplacer'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/6G3deplacer.js
