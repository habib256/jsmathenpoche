/*
 * 2G4s1ex3.js — « Repérage, vocabulaire »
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
    const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
    return C.exercice({
      id: '2G4s1ex3',
      titre: 'Repérage, vocabulaire',
      questions: 5,
      essais: 1,
      modules: ['etiquettes'],
      messages: { faux: 'Non !', inverse: 'Non ! Tu confonds abscisse et ordonnée !' },
      tirer: function (numero, alea) {
        const q = { numero: numero };
        if (numero === 1) q.ordre = alea.melange(['bon', 'unites', 'oblique']);
        if (numero > 3) { const zero = numero === 4 ? [0] : []; q.x = C.tirerSauf(alea, -10, 8, zero); q.y = C.tirerSauf(alea, -7, 5, zero); }
        return q;
      },
      page: function (q) {
        const R = function (objets) { return C.dessin(C.repere([-10, 9], [-7, 6], { objets: objets })); };
        if (q.numero === 1) {
          const petit = function (g) { // axes de 150 × 130 ; u, v : une unité sur chaque axe
            return function () {
              const svg = MEP.svg('svg', { viewBox: '0 0 170 150', style: 'width:170px;max-width:100%;height:auto', role: 'img', 'aria-label': { bon: 'axes perpendiculaires, même unité', unites: 'axes perpendiculaires, unités différentes', oblique: 'axes non perpendiculaires, même unité' }[g] });
              const O = [60, 100], u = [28, 0], v = { bon: [0, -28], unites: [0, -14], oblique: [14, -24.2] }[g], n = { bon: 3, unites: 6, oblique: 3 }[g];
              const lieu = function (a, b) { return (O[0] + a * u[0] + b * v[0]).toFixed(1) + ' ' + (O[1] + a * u[1] + b * v[1]).toFixed(1); }, l = Math.hypot(v[0], v[1]), w = [v[0] / l, v[1] / l];
              const pointe = function (x, y, a, b) { return 'M' + (x - 9 * a - 5 * b).toFixed(1) + ' ' + (y - 9 * b + 5 * a).toFixed(1) + 'L' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + (x - 9 * a + 5 * b).toFixed(1) + ' ' + (y - 9 * b - 5 * a).toFixed(1); };
              const haut = [O[0] + 95 * w[0], O[1] + 95 * w[1]];
              let d = 'M8 100H160' + pointe(160, 100, 1, 0) + 'M' + (O[0] - 40 * w[0]).toFixed(1) + ' ' + (O[1] - 40 * w[1]).toFixed(1) + 'L' + haut[0].toFixed(1) + ' ' + haut[1].toFixed(1) + pointe(haut[0], haut[1], w[0], w[1]);
              for (let i = -1; i <= 3; i++) if (i) d += 'M' + lieu(i, 0) + 'm0 -4v8';
              for (let i = g === 'unites' ? -2 : -1; i <= n; i++) if (i) d += 'M' + lieu(0, i) + 'm-4 0h8';
              MEP.svg('path', { 'class': 'trait', d: d }, svg);
              [['O', g === 'oblique' ? 71 : 50, 114], ['1', O[0] + u[0], 116], ['1', O[0] + v[0] - 13, O[1] + v[1]]].forEach(function (t) { MEP.svg('text', { x: t[1], y: t[2], dy: '.35em', 'text-anchor': 'middle', style: 'font-size:15px' }, svg, t[0]); });
              return svg;
            };
          };
          return { texte: ['Sélectionne le repère orthonormé :', '{reponse}'], items: [V.choix('reponse', 'bon', q.ordre.map(function (g) { return [g, g]; }), { colonnes: 3, choix: function () { return q.ordre.map(function (g) { return [g, petit(g)()]; }); } })],
            exp: ['Un repère est orthonormé quand ses deux axes sont perpendiculaires et ont la même unité. Les deux autres repères : l’un a des unités différentes sur ses axes, l’autre a des axes qui ne sont pas perpendiculaires.'] };
        }
        if (q.numero === 2) {
          const dire = { ab: 'axe des abscisses', or: 'axe des ordonnées' };
          return { texte: ['Donne le nom des axes de ce repère orthonormé.', 'Axe horizontal, de $x’$ vers $x$ : {h}', 'Axe vertical, de $y’$ vers $y$ : {v}'],
            items: [{ genre: 'etiquettes', champs: ['h', 'v'], sol: ['ab', 'or'], justes: [], faux: [['or', 'ab']], juger: function (l) { return l[0] === 'ab' && l[1] === 'or' ? 'juste' : { code: 'faux', fautes: ['h', 'v'], nombre: 2 }; },
              composant: { type: 'etiquettes', etiquettes: [['ab', dire.ab], ['or', dire.or]], cibles: { h: { etiquette: 'Axe horizontal' }, v: { etiquette: 'Axe vertical' } } } }],
            fig: C.dessin(C.repere([-10, 9], [-7, 6], { objets: [['texte', -9.5, -.8, 'x’'], ['texte', -.7, -6.6, 'y’']] })), exp: ['L’axe horizontal est l’axe des abscisses ; l’axe vertical est l’axe des ordonnées.'] };
        }
        if (q.numero === 3) return { texte: ['Dans un repère, on localise un point par un couple [[($x$ ; $y$)]] appelé ses {c}.', 'Le nombre $x$ est l’{a} du point et le nombre $y$ est son {o}.'], max: 12,
          items: [V.mot('c', ['coordonnées'], 'coordonnée', 'abscisses'), V.mot('a', ['abscisse'], 'abscisses', 'ordonnée'), V.mot('o', ['ordonnée'], 'ordonnées', 'abscisse')], exp: ['On localise un point par ses coordonnées [[($x$ ; $y$)]] : son abscisse $x$, puis son ordonnée $y$.'] };
        const n = q.numero === 4 ? 'M' : 'N', P = [['point', q.x, q.y, n]], traits = [['pointilles', q.x, q.y, { valeurs: true }]].concat(P);
        return { texte: ['L’abscisse du point ' + n + ' est [[$x_' + n + ' = {x}$]]', 'et son ordonnée est [[$y_' + n + ' = {y}$]]', 'donc les coordonnées du point ' + n + ' sont [[({a} ; {b})]].'], items: [C.nombres({ x: q.x, y: q.y, a: q.x, b: q.y })],
          special: function (r) { const v = C.lu; return q.x !== q.y && v(r.x) === q.y && v(r.y) === q.x && v(r.a) === q.y && v(r.b) === q.x ? 'inverse' : ''; },
          exemples: q.x === q.y ? [] : [[{ x: C.n(q.y), y: C.n(q.x), a: C.n(q.y), b: C.n(q.x) }, 'inverse']],
          fig: R(q.numero === 4 ? [['pointilles', q.x, q.y]].concat(P) : P), apres: R(traits),
          exp: ['L’abscisse se lit sur l’axe horizontal : ' + C.n(q.x) + '. L’ordonnée se lit sur l’axe vertical : ' + C.n(q.y) + '. Donc ' + C.pt(n, q.x, q.y) + '.'] };
      },
      aide: function (zone) {
        const d = MEP.html('div', { style: 'max-width:420px;margin:0 auto' });
        zone.append(d);
        MEP.dessinerRepere(d, C.repere([-4, 4], [-2, 5], { objets: [['pointilles', -1, 4, { valeurs: true }], ['point', -1, 4, 'K']] }));
        C.dire(zone, 'Un repère du plan est dit orthonormé lorsque les deux axes sont perpendiculaires et ont la même unité.', 'Un point est repéré par ses deux coordonnées : son abscisse (sur l’axe horizontal, l’axe des abscisses), puis son ordonnée (sur l’axe vertical, l’axe des ordonnées).', 'Le point K a pour abscisse −1 et pour ordonnée 4 : ' + C.pt('K', -1, 4) + '.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
