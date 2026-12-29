/*
 * 5N4s3ex10.js — « Exprimer en fonction de … (géométrie) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '5N4s3ex10',
    titre: 'Exprimer en fonction de … (géométrie)',
    essais: 2,
    modules: ['figures', 'expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !', non_reduite: 'Correct, mais il faut réduire l’expression !', zero: 'Correct, mais on n’écrit pas un terme égal à 0 !' },
    gratuites: { non_reduite: 3, zero: 3 },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre.', non_reduite: 'Faux ! Tu n’as pas réduit !', zero: 'On n’écrit pas un terme égal à 0 !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, n = numero, petit = n > 8, tire = function () { return petit ? alea.entier(3, 9) : alea.entier(3, 12); }, l = alea.un(L.LETTRES), i = '_' + l + '_', debut = 68 + alea.entier(0, 16);
      const s = [0, 1, 2, 3, 4, 5, 6].map(function (k) { return String.fromCharCode(debut + k); }), nom = n === 7 ? s.slice(1).join('') : s.slice(0, n === 6 ? 3 : n === 8 ? 5 : 4).join('');
      const t = L.jusqua(function () { return { a: tire(), b: tire(), c: tire() }; }, function (t) { return n === 4 || n === 5 ? t.a > t.b : n === 7 ? t.b > t.a : true; }), a = t.a, b = t.b, c = t.c;
      const cotes = 'Le périmètre d’un polygone est la somme des longueurs de ses côtés :', long = 'de la longueur ' + i;
      const d = [
        [long, 'le périmètre du rectangle', 'Le périmètre d’un rectangle est égal à 2 × (longueur + largeur) :', '2(' + l + '+' + a + ')', '2' + l + '+' + 2 * a],
        [long, 'l’aire du rectangle', 'L’aire d’un rectangle est égale à longueur × largeur :', b + '(' + a + '+' + l + ')', b + l + '+' + a * b],
        [long, 'le périmètre du rectangle', 'Le périmètre d’un rectangle est égal à 2 × (longueur + largeur) :', '2(' + a + '+' + l + '+' + b + ')', '2' + l + '+' + 2 * (a + b)],
        [long, 'l’aire du parallélogramme', 'L’aire d’un parallélogramme est égale à base × hauteur correspondante :', b + '(' + l + '+' + c + ')', b + l + '+' + b * c],
        [long, 'le périmètre du parallélogramme', 'Les côtés opposés d’un parallélogramme ont la même longueur. Son périmètre est :', '2(' + l + '+' + c + '+' + a + ')', '2' + l + '+' + 2 * (a + c)],
        ['de ' + i, 'le périmètre du triangle', 'Le périmètre d’un triangle est la somme des longueurs de ses côtés :', a + l + '+' + l + '+' + c + '+' + b + l, (a + b + 1) + l + '+' + c],
        [long, 'le périmètre du polygone', cotes, [a, l, l, a, b, l, b, l].join('+'), '4' + l + '+' + 2 * (a + b)],
        ['de ' + i, 'le périmètre du pentagone régulier', 'Un pentagone régulier a 5 côtés de même longueur. Son périmètre est :', '5(' + a + l + '+' + b + ')', 5 * a + l + '+' + 5 * b],
        ['de ' + i, 'le périmètre de ce polygone, constitué de rectangles', 'Le périmètre d’un polygone est la somme des longueurs de ses côtés. Il y a 6 côtés de longueur ' + i + ' et 6 côtés de longueur ' + a + ' :', '6×' + l + '+6×' + a, '6' + l + '+' + 6 * a],
        ['de ' + i, 'l’aire du rectangle colorié', 'L’aire coloriée est égale à l’aire du grand rectangle moins l’aire du petit :', a + '×' + b + l + '−' + a + '×' + c, a * b + l + '−' + a * c]
      ][n - 1];
      const membre = (n === 2 || n === 4 || n === 10 ? '"Aire' : '"Périmètre') + (n === 9 ? ' du polygone"' : '"(' + nom + ')');
      const min = Math.floor(c / b) + 1;
      return {
        rang: n, a: a, b: b, c: c, l: l, s: s, nom: nom, depart: d[3], lettres: [l], sans: ['×', '(', ')', '²'], champs: { reponse: { v: d[4] } },
        enonce: 'Exprime en fonction ' + d[0] + ', sous forme développée et réduite, ' + d[1] + (n === 9 ? '' : ' ' + nom) + ' :', lignes: [membre + ' = {reponse}'],
        note: 'La lettre ' + i + ' désigne un nombre positif' + (n === 10 ? ' supérieur à ' + min : '') + '. Les longueurs sont dans la même unité. La figure n’est pas en vraie grandeur.' + (n === 7 ? ' ' + s.slice(0, 4).join('') + ' et ' + s[0] + s.slice(4).join('') + ' sont des rectangles.' : n === 8 ? ' Dans un polygone régulier, tous les côtés ont la même longueur.' : ''),
        correction: [d[2], '$' + membre + ' = ' + d[3], '$' + membre + ' = ' + d[4]]
      };
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    autresJustes: function (q) { const v = q.champs.reponse.v; return [v.indexOf('−') > 0 ? '−' + v.split('−')[1] + '+' + v.split('−')[0] : v.split('+').reverse().join('+')]; },
    exemples: function (q) { const v = q.champs.reponse.v; return [[v + '+' + q.l + '−' + q.l, 'non_reduite'], [v + '+1', 'faux'], [v.split(/[+−]/)[0], 'faux'], [v + '+0', 'zero'], [q.l + '2', 'envers'], [v + '+', 'ecriture']]; },
    figure: function (q, zone) {
      const n = q.rang, a = String(q.a), b = String(q.b), c = String(q.c), l = q.l, s = q.s;
      const alt = ['Rectangle de côtés ' + l + ' et ' + a, 'Rectangle de largeur ' + b + ' ; sa longueur est partagée en ' + a + ' et ' + l, 'Rectangle de largeur ' + b + ' ; sa longueur est partagée en ' + a + ' et ' + l,
        'Parallélogramme de base partagée en ' + l + ' et ' + c + ', de hauteur ' + b + ' et d’autre côté ' + a, 'Parallélogramme de base partagée en ' + l + ' et ' + c + ', de hauteur ' + b + ' et d’autre côté ' + a,
        'Triangle de côtés ' + a + l + ', ' + l + ' + ' + c + ' et ' + b + l, 'Polygone en forme de L : un rectangle auquel on a enlevé un rectangle de côtés ' + b + ' et ' + a + ' dans un coin ; les deux bandes restantes ont pour largeur ' + l,
        'Pentagone régulier de côté ' + a + l + ' + ' + b, 'Polygone en forme de croix, partagé en cinq rectangles de longueur ' + l + ' et de hauteur ' + a, 'Rectangle colorié ' + q.nom + ' de hauteur ' + a + ' ; avec un rectangle non colorié de longueur ' + c + ', la longueur totale est ' + b + l][n - 1];
      const svg = MEP.svg('svg', { viewBox: '0 0 460 290', role: 'img', 'aria-label': alt }, zone);
      const forme = function (d, fond) { MEP.svg('path', { 'class': 'forme', d: d, style: 'fill:' + (fond || '#f6d5c9') }, svg); };
      const trait = function (d, pointille) { MEP.svg('path', { 'class': 'trait', d: d, style: pointille ? 'stroke-dasharray:6 5' : '' }, svg); };
      // « 5x + 3 » : la lettre x en italique.
      const mesure = function (x, y, t) { const e = MEP.svg('text', { 'class': 'lettre', x: x, y: y, dy: '.35em' }, svg); t.split(l).forEach(function (m, i) { if (i) MEP.svg('tspan', { style: 'font-style:italic' }, e, l); if (m) MEP.svg('tspan', {}, e, m); }); };
      const sommet = function (x, y, k) { MEP.svg('text', { 'class': 'lettre', x: x, y: y, dy: '.35em' }, svg, s[k]); };
      if (n === 1) { forme('M110 50H350V230H110Z', '#fff'); mesure(86, 140, l); mesure(230, 28, a); }
      if (n === 2 || n === 3) { forme('M90 60H370V230H90Z', n === 2 ? '' : '#fff'); trait('M260 60V230', true); mesure(68, 145, b); mesure(175, 38, a); mesure(315, 38, l); }
      if (n === 1) { sommet(96, 34, 0); sommet(96, 246, 1); sommet(364, 246, 2); sommet(364, 34, 3); }
      if (n === 2 || n === 3) { sommet(76, 44, 0); sommet(76, 246, 1); sommet(384, 246, 2); sommet(384, 44, 3); }
      if (n === 4 || n === 5) { // le partage de la base n'est pas au pied de la hauteur : sinon les longueurs dépendraient l'une de l'autre
        forme('M150 50H410L320 230H60Z', n === 4 ? '' : '#fff'); trait('M260 50V230', true); trait('M246 230V216H260M170 222V238');
        mesure(86, 130, a); mesure(280, 135, b); mesure(115, 252, l); mesure(222, 252, c); sommet(136, 34, 0); sommet(44, 244, 1); sommet(336, 244, 2); sommet(424, 34, 3);
      }
      if (n === 6) { forme('M190 50L400 240H60Z', '#fff'); mesure(98, 135, a + l); mesure(334, 130, l + ' + ' + c); mesure(230, 262, b + l); sommet(190, 28, 0); sommet(44, 252, 1); sommet(416, 252, 2); }
      if (n === 7) {
        trait('M80 170V50H320', true); forme('M320 50H380V230H80V170H320Z');
        mesure(60, 110, a); mesure(60, 200, l); mesure(200, 28, b); mesure(350, 28, l);
        sommet(66, 34, 0); sommet(66, 246, 1); sommet(396, 246, 2); sommet(396, 34, 3); sommet(320, 30, 4); sommet(304, 152, 5); sommet(60, 170, 6);
      }
      if (n === 8) {
        const p = [0, 1, 2, 3, 4].map(function (k) { const t = Math.PI * (0.5 + 0.4 * k); return [230 + 105 * Math.cos(t), 148 - 105 * Math.sin(t), 230 + 125 * Math.cos(t), 148 - 125 * Math.sin(t)].map(Math.round); });
        forme('M' + p.map(function (x) { return x[0] + ' ' + x[1]; }).join('L') + 'Z', '#fff');
        [4, 0, 1, 2, 3].forEach(function (k, i) { sommet(p[i][2], p[i][3], k); }); mesure(230, 254, a + l + ' + ' + b);
      }
      if (n === 9) { forme('M70 110H170V50H270V110H370V170H270V230H170V170H70Z', '#fff'); trait('M170 110H270V170H170Z', true); mesure(50, 140, a); mesure(120, 192, l); mesure(220, 28, l); mesure(290, 78, a); mesure(320, 92, l); mesure(290, 202, a); }
      if (n === 10) {
        forme('M90 60H310V200H90Z'); trait('M310 60H380V200H310', true); trait('M90 236H380M99 230L90 236L99 242M371 230L380 236L371 242');
        mesure(68, 130, a); mesure(345, 38, c); mesure(235, 258, b + l); sommet(76, 44, 0); sommet(76, 212, 1); sommet(310, 217, 2); sommet(310, 42, 3);
      }
    },
    aide: function (zone) {
      const L = MEP.litteral5N4;
      L.aide(zone, ['Périmètre d’un polygone : somme des longueurs de ses côtés.', 'Périmètre d’un rectangle : 2 × (longueur + largeur).', 'Aire d’un rectangle : longueur × largeur.', 'Aire d’un parallélogramme : base × hauteur correspondante.', 'Exemple : un rectangle a pour largeur 4 et pour longueur _t_ + 7.']);
      zone.append(MEP.lignesFormules([['"Aire"', '4(t+7)'], ['', '4t+28']]), MEP.lignesFormules([['"Périmètre"', '2(t+7+4)'], ['', '2t+22']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
