/*
 * 2G3s5ex5.js — « Parallélogramme, milieu (niveau 1) »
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
    const V = MEP.vecteurs2G3, W = MEP.preuves2G3;
    const PTS = { A: [0, 0], D: [7, 1], B: [3, 11], C: [10, 12], F: [23, 5], E: [30, 6] }; // ABCD et BCEF parallélogrammes, sans autre symétrie
    const TROIS = { A: [0, 0], B: [7, 1], C: [3, 11], D: [10, 12], E: [-4, 10] }; // ABDC et ABCE
    const deux = function (q, fini) { // les deux parallélogrammes de même côté [BC]
      const p = q.un, o = { A: W.point(p[0]), B: W.point(p[1]), D: W.point(p[2]), F: W.point(p[3]), C: ['image', 'B', 'translation', 'A', 'D'], E: ['image', 'F', 'translation', 'A', 'D'], p: ['polygone', 'A', 'B', 'C', 'D'], r: ['polygone', 'B', 'C', 'E', 'F'] };
      if (fini) Object.assign(o, { u: ['vecteur', 'A', 'D', { style: '1' }], v: ['vecteur', 'B', 'C', { style: '1' }], w: ['vecteur', 'F', 'E', { style: '1' }] });
      if (fini === 'diagonales') Object.assign(o, { x: ['segment', 'A', 'E', { style: 'tirets' }], y: ['segment', 'D', 'F', { style: 'tirets' }] });
      const plat = W.ouvert('A', 'B', 'D', 40), autre = W.ouvert('B', 'C', 'F', 40);
      return { objets: o, mobiles: ['A', 'B', 'D', 'F'], garder: ['C', 'E'], accepte: function (g) { return plat(g) && autre(g); }, titre: 'Parallélogrammes ABCD et BCEF' };
    };
    const trois = function (q, E, fini) { // ABDC, et E : 'libre' ou 'place'
      const p = q.deux, o = { A: W.point(p[0]), B: W.point(p[1]), C: W.point(p[2]), D: ['image', 'C', 'translation', 'A', 'B'], X: ['image', 'C', 'translation', 'B', 'A', { cache: true, inerte: true }], p: ['polygone', 'A', 'B', 'D', 'C'] };
      if (E === 'libre') o.E = W.point(q.depart);
      if (E === 'place') Object.assign(o, { E: ['image', 'C', 'translation', 'B', 'A'], b: ['segment', 'B', 'C', { style: 'tirets' }], a: ['segment', 'A', 'E', { style: 'tirets' }] });
      if (fini) Object.assign(o, { u: ['vecteur', 'B', 'A', { style: '1' }], v: ['vecteur', 'D', 'C', { style: '1' }], w: ['vecteur', 'C', 'E', { style: '1' }] });
      return { objets: o, mobiles: ['A', 'B', 'C'].concat(E === 'libre' ? 'E' : []), garder: ['D', 'X'], aimants: E === 'libre' ? ['X'] : [], accepte: W.ouvert('A', 'B', 'C', 40), titre: 'Parallélogramme ABDC' + (E ? ' et point E' : '') };
    };
    const jugerE = function (q) { return function (r) { return MEP.figureDe(trois(q, 'libre'), r).confondus('E', 'X') ? 'juste' : 'faux'; }; };
    return W.exercice({
      id: '2G3s5ex5',
      titre: 'Parallélogramme, milieu (niveau 1)',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 5,
      toujoursExpliquer: true,
      deux: deux, trois: trois,
      preparer: function (alea) {
        const un = W.tirer(alea, 4, 2, function (p) { // A, B, D, F
          const C = W.plus(p[1], p[0], p[2]), E = W.plus(p[3], p[0], p[2]);
          return W.dans(p.concat([C, E])) && W.ecartes(p.concat([C, E]), 2) && W.distance(p[3], p[1], C) > 2 && W.distance(p[3], p[0], p[2]) > 1.5 && p;
        });
        const deux = W.tirer(alea, 4, 3, function (p) { // A, B, C et la première place de E
          const D = W.plus(p[2], p[0], p[1]), X = W.plus(p[2], p[1], p[0]);
          return W.dans(p.concat([D, X])) && W.ecartes(p.slice(0, 3).concat([D, X]), 2) && W.ecartes(p.concat([D]), 1.5) && W.distance(p[3], X) > 3 && p;
        });
        return { un: un, deux: deux.slice(0, 3), depart: deux[3] };
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero, l: 'ABCDEF'.split('').slice(0, numero < 3 ? 6 : 5) }, partie.serie); },
      page: function (q) {
        const f3 = trois(q, 'libre'), X = W.plus(q.deux[2], q.deux[1], q.deux[0]), place = function (p) { return MEP.ecrireFigure(f3, { E: W.ici(p) }); };
        return [null, {
          texte: ['ABCD et BCEF sont deux parallélogrammes. Tu peux déplacer les points A, B, D et F.', 'ABCD est un parallélogramme, donc $vec(AD) = vec({a})$.', 'BCEF est un parallélogramme, donc $vec(BC) = vec({b})$.', 'On en déduit que $vec(AD) = vec({c})$.'],
          items: [W.vec(PTS, 'a', 'BC', 'AD', { autre: ['FE'] }), W.vec(PTS, 'b', 'FE', 'BC', { autre: ['AD'] }), V.vec(PTS, 'c', 'FE', ['AD', 'BC'])], fig: W.observer(deux(q)), apres: W.observer(deux(q, true)),
          exp: ['Dans un parallélogramme, les côtés opposés donnent des vecteurs égaux : $vec(AD) = vec(BC)$ et $vec(BC) = vec(FE)$. Donc $vec(AD) = vec(FE)$.']
        }, {
          texte: ['On sait que les trois vecteurs $vec(AD)$, $vec(BC)$ et $vec(FE)$ sont égaux.', '$vec(AD) = vec(FE)$, donc ADEF est un {m},', 'donc ses diagonales {s} et {t} ont le même {n}.'],
          items: [W.mot('m', 'parallélogramme', 'rectangle'), W.segments(['s', 't'], ['AE', 'DF'], ['A', 'D']), W.mot('n', 'milieu', 'sommet')], fig: W.observer(deux(q)), apres: W.observer(deux(q, 'diagonales')),
          exp: ['$vec(AD) = vec(FE)$ : ADEF est un parallélogramme. Ses diagonales [AE] et [DF] ont le même milieu.']
        }, {
          texte: ['ABDC est un parallélogramme. Tu peux déplacer les points A, B et C.', 'Déplace le point E pour que : $vec(BC)+vec(BA) = vec(BE)$.'],
          items: [V.surFigure('figure', { composant: Object.assign({ type: 'figure-dynamique' }, f3), sol: place(X), juger: jugerE(q) })],
          exp: ['On met les vecteurs bout à bout : à partir de C, on reporte $vec(BA)$. $vec(CE) = vec(BA)$, donc ABCE est un parallélogramme.']
        }, {
          texte: ['ABDC est un parallélogramme et E est le point tel que $vec(BC)+vec(BA) = vec(BE)$.', 'ABDC est un parallélogramme, donc $vec(BA) = vec({a})$.', '$vec(BC)+vec(BA) = vec(BE)$, donc ABCE est un {m}, donc $vec(BA) = vec({b})$.'],
          items: [W.vec(TROIS, 'a', 'DC', 'BA', { autre: ['CE'] }), W.mot('m', 'parallélogramme', 'rectangle'), W.vec(TROIS, 'b', 'CE', 'BA', { autre: ['DC'] })], fig: W.observer(trois(q, 'place')), apres: W.observer(trois(q, 'place', true)),
          exp: ['ABDC est un parallélogramme : $vec(BA) = vec(DC)$. Règle du parallélogramme : ABCE en est un aussi, donc $vec(BA) = vec(CE)$.']
        }, {
          texte: ['ABDC est un parallélogramme et E est le point tel que $vec(BC)+vec(BA) = vec(BE)$.', 'On a démontré que $vec(BA) = vec(DC)$ et $vec(CE) = vec(BA)$.', 'On en déduit que $vec(DC) = vec({a})$,', 'donc C est le {m} du segment [DE].'],
          items: [V.vec(TROIS, 'a', 'CE', ['DC', 'BA']), W.mot('m', 'milieu', 'sommet')], fig: W.observer(trois(q, 'place')), apres: W.observer(trois(q, 'place', true)),
          exp: ['$vec(DC) = vec(CE)$ : C est le milieu du segment [DE].']
        }][q.numero];
      },
      remarques: { vide: function (q) { return q.numero === 3 ? 'Il faut déplacer le point E !' : 'Il faut compléter la phrase !'; }, facile: 'Oui, mais ce serait trop facile ! Trouve un autre vecteur !' },
      messages: { faux: function (q, r) { return q.numero === 3 ? 'Faux ! Le point E est mal placé !' : 'Faux !'; } },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [90, 30], S: [260, 45], T: [310, 130], U: [140, 115] }, taille: [400, 160], tour: 'RSTU', tirets: ['RT', 'SU'], fleches: ['RS', 'UT'], teintes: [0, 0], titre: 'Parallélogramme RSTU et ses diagonales' });
        V.puces(zone, ['RSTU est un parallélogramme : $vec(RS) = vec(UT)$ et $vec(RU) = vec(ST)$. Attention à l’ordre des lettres !', 'Réciproquement, si $vec(RS) = vec(UT)$, alors RSTU est un parallélogramme : ses diagonales, [RT] et [SU], se coupent en leur milieu.', 'Règle du parallélogramme : $vec(RS)+vec(RU) = vec(RT)$.', 'Si $vec(PQ) = vec(QL)$, alors Q est à la même distance de P et de L, et sur le segment [PL].']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4preuves'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
