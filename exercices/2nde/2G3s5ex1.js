/*
 * 2G3s5ex1.js — « Parallélogrammes (démonstration) »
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
    const LISTE = [['angle', 'un angle droit'], ['cotes', 'deux côtés consécutifs de même longueur'], ['diagonales', 'des diagonales perpendiculaires']];
    const FIGURES = { // sommets 1, 2, 3, 4
      para: [[230, 40], [450, 60], [510, 170], [290, 150]], rectangle: [[250, 45], [450, 75], [435, 175], [235, 145]], losange: [[240, 85], [382, 27], [500, 125], [358, 183]], carre: [[290, 90], [385, 25], [450, 120], [355, 185]]
    };
    const egalite = function (q) { return V.egal(V.para(q), 'v', 'w', [V.n(q, '12'), V.n(q, '43')]); };
    const NON = '1, 2 et 4 sont trois points non alignés. ', SOMME = 'Si $vec(13) = vec(12)+vec(14)$, alors le quadrilatère {n} est un {m}.';
    const PARA = 'Comme $vec(12) = vec(43)$, le quadrilatère 1234 est un parallélogramme.', REGLE = 'Règle du parallélogramme : si $vec(13) = vec(12)+vec(14)$, alors $vec(12) = vec(43)$ et 1234 est un parallélogramme.';
    const PLUS = { angle: 'Un parallélogramme qui a un angle droit est un rectangle.', cotes: 'Un parallélogramme qui a deux côtés consécutifs de même longueur est un losange.', diagonales: 'Un parallélogramme dont les diagonales sont perpendiculaires est un losange.', carre: 'À la fois losange et rectangle : c’est un carré.' };
    // Les deux raisons de la question 5, dans un ordre ou dans l'autre.
    const deuxRaisons = function (choix) {
      const VRAI = { angle: 'rectangle', cotes: 'losange' }, champs = ['p', 'a', 'r', 'b'], juste = function (p, m) { return VRAI[p] && MEP.comparerMot(m, VRAI[p]) !== 'faux'; };
      return { genre: 'liste', genres: ['liste', 'mot', 'liste', 'mot'], champs: champs, choix: { p: choix, r: choix }, sol: ['cotes', 'losange', 'angle', 'rectangle'], justes: [['angle', 'rectangle', 'cotes', 'losange']],
        faux: [['cotes', 'losange', 'cotes', 'losange'], ['cotes', 'rectangle', 'angle', 'losange'], ['cotes', 'losange', 'diagonales', 'losange'], ['angle', 'rectangle', 'cotes', 'carré']],
        juger: function (v) {
          const f = [], x = juste(v[0], v[1]), y = juste(v[2], v[3]);
          if (!x) f.push(VRAI[v[0]] ? 'a' : 'p');
          if (!y) f.push(VRAI[v[2]] ? 'b' : 'r'); else if (x && v[0] === v[2]) f.push('r', 'b');
          return f.length ? { code: 'faux', fautes: f } : 'juste';
        } };
    };
    return W.exercice({
      id: '2G3s5ex1',
      titre: 'Parallélogrammes (démonstration)',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 10,
      toujoursExpliquer: true,
      tirer: function (numero, alea) { return { numero: numero, P: [], l: V.lettres(alea, 4), choix: alea.melange(LISTE) }; },
      page: function (q) {
        const n = q.numero, quadri = V.nom('n', V.n(q, '1234')), para = W.mot('m', 'parallélogramme', 'rectangle'), propriete = function (c) { return W.liste('p', c, q.choix); };
        const ALORS = 'Alors $vec({v}) = vec({w})$ et le quadrilatère {n} est un {m}.', CAR = 'Puisqu’il a {p}, alors c’est un {a}.', base = [egalite(q), quadri, para];
        const p = [null,
          { texte: [NON, 'Si 3 est l’image de 4 dans la translation de vecteur $vec(12)$,', ALORS], items: base, exp: ['Dire que 3 est l’image de 4 dans la translation de vecteur $vec(12)$, c’est dire que $vec(43) = vec(12)$. Donc 1234 est un parallélogramme.'] },
          { texte: ['124 est un triangle et 3 est l’image de 2 dans la translation de vecteur $vec(14)$.', ALORS], items: base, exp: ['Dire que 3 est l’image de 2 dans la translation de vecteur $vec(14)$, c’est dire que $vec(23) = vec(14)$. Donc 1234 est un parallélogramme.'] },
          { forme: 'rectangle', texte: ['123 est un triangle rectangle en 2 et 4 est l’image de 1 dans la translation de vecteur $vec(23)$.', ALORS, CAR], items: base.concat(propriete('angle'), W.mot('a', 'rectangle', 'losange')), exp: ['$vec(14) = vec(23)$, donc 1234 est un parallélogramme.', PLUS.angle] },
          { forme: 'losange', texte: ['124 est un triangle isocèle en 1 et 3 est l’image de 4 dans la translation de vecteur $vec(12)$.', ALORS, CAR], items: base.concat(propriete('cotes'), W.mot('a', 'losange', 'rectangle')), exp: ['$vec(43) = vec(12)$, donc 1234 est un parallélogramme.', PLUS.cotes] },
          { forme: 'carre', texte: ['124 est un triangle rectangle et isocèle en 1, et 3 est l’image de 4 dans la translation de vecteur $vec(12)$.', ALORS, CAR, 'Puisqu’il a {r}, alors c’est aussi un {b}.', 'Finalement, c’est un {c}.'], items: base.concat(deuxRaisons(q.choix), W.mot('c', 'carré', 'losange')), exp: ['$vec(43) = vec(12)$, donc 1234 est un parallélogramme.', PLUS.cotes + ' ' + PLUS.angle, PLUS.carre] },
          { texte: [NON, SOMME], items: [quadri, para], exp: [REGLE] },
          { forme: 'losange', texte: [NON, SOMME, 'Si de plus les droites (13) et (24) sont perpendiculaires, alors c’est un {a}.'], items: [quadri, para, W.mot('a', 'losange', 'rectangle')], exp: [REGLE, PLUS.diagonales] },
          { forme: 'rectangle', texte: [NON, SOMME, 'Si de plus les droites (12) et (14) sont perpendiculaires, alors c’est un {a}.'], items: [quadri, para, W.mot('a', 'rectangle', 'losange')], exp: [REGLE, PLUS.angle] },
          { forme: 'losange', texte: [NON, SOMME, 'Si de plus les longueurs 12 et 14 sont égales, alors c’est un {a}.'], items: [quadri, para, W.mot('a', 'losange', 'rectangle')], exp: [REGLE, PLUS.cotes] },
          { forme: 'carre', texte: [NON, SOMME, 'Si de plus les longueurs 12 et 14 sont égales, alors c’est un {a}.', 'Si de plus les droites (12) et (14) sont perpendiculaires, alors c’est aussi un {b}.', 'Finalement, c’est un {c}.'], items: [quadri, para, W.mot('a', 'losange', 'rectangle'), W.mot('b', 'rectangle', 'losange'), W.mot('c', 'carré', 'losange')], exp: [REGLE, PLUS.cotes + ' ' + PLUS.angle, PLUS.carre] }
        ][n];
        const forme = p.forme || 'para', P = V.nommer(q, FIGURES[forme]), ecrire = function (t) { return V.n(q, t); }, droit = forme === 'rectangle' || forme === 'carre', s = n === 3 ? '2' : '1';
        const fig = V.fig(q, { P: P, tour: '1234', fleches: n > 5 ? ['12', '14', '13'] : n === 2 || n === 3 ? ['14', '23'] : ['12', '43'], teintes: n > 5 ? [0, 0, 1] : [0, 0], tirets: n === 7 ? ['24'] : [], codes: forme === 'losange' && n !== 7 || forme === 'carre' ? { 12: 2, 14: 2 } : {}, titre: V.n(q, 'Quadrilatère 1234') });
        fig.fond = function (svg) { // le petit carré de l'angle droit
          const coin = droit ? [P[ecrire(s)], P[ecrire(s === '1' ? '2' : '1')], P[ecrire(s === '1' ? '4' : '3')]] : n === 7 ? [[370, 105], P[ecrire('1')], P[ecrire('2')]] : null;
          if (!coin) return;
          const o = coin[0], u = coin.slice(1).map(function (c) { const l = Math.hypot(c[0] - o[0], c[1] - o[1]); return [13 * (c[0] - o[0]) / l, 13 * (c[1] - o[1]) / l]; });
          MEP.svg('path', { 'class': 'trait', fill: 'none', style: 'stroke-width:1.6', d: 'M' + [o[0] + u[0][0], o[1] + u[0][1]].join(' ') + 'L' + [o[0] + u[0][0] + u[1][0], o[1] + u[0][1] + u[1][1]].join(' ') + 'L' + [o[0] + u[1][0], o[1] + u[1][1]].join(' ') }, svg);
        };
        return Object.assign({}, p, { texte: p.texte.map(ecrire), exp: p.exp.map(ecrire), apres: fig });
      },
      remarques: { facile: 'Cette égalité est vraie, mais ce serait trop facile !' },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [90, 30], S: [260, 45], T: [310, 130], U: [140, 115] }, taille: [400, 160], tour: 'RSTU', fleches: ['RS', 'UT'], teintes: [0, 0], titre: 'Parallélogramme RSTU, vecteurs RS et UT' });
        V.puces(zone, ['T est l’image de U dans la translation de vecteur $vec(RS)$ : cela veut dire que $vec(UT) = vec(RS)$. Si R, S et U ne sont pas alignés, RSTU est un parallélogramme.', 'Règle du parallélogramme : si $vec(RT) = vec(RS)+vec(RU)$, alors RSTU est un parallélogramme.', 'On nomme un quadrilatère en faisant le tour : R, S, T, U.', 'Pour aller plus loin, pense aux propriétés : que devient un parallélogramme si on sait quelque chose de plus sur ses angles, sur deux côtés qui se suivent, ou sur ses diagonales ?', 'Utilise seulement ce que dit l’énoncé.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4preuves'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
