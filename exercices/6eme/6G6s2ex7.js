/*
 * 6G6s2ex7.js — « Équidistance »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6textes']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const exo = {
      id: '6G6s2ex7',
      titre: 'Équidistance',
      questions: 10,
      essais: 2,
      modules: ['figures', 'champs', 'exercices/communs/6G6textes'],
      remarques: { vide: 'Écris ta réponse avant de valider !', incomplet: 'Ta réponse est incomplète !' },
      messages: { erreur1: 'Une erreur !', erreur2: 'Deux erreurs !' },
      formes: ['point-segment', 'isocele-egalite', 'point-segment', 'isocele-egalite', 'code', 'mediatrice-egalite', 'mediatrice-isocele', 'mediatrice-egalite', 'mediatrice-isocele', 'code'],
      tirer: function (numero, alea) {
        let h, v;
        do { h = alea.entier(12, 25) * 5; v = alea.entier(24, 32) * 5; } while (Math.abs(Math.hypot(h, v) / (2 * h) - 1) < .13); // jamais un triangle qui paraisse équilatéral
        return { forme: exo.formes[numero - 1], lettres: alea.lettres(3), degres: alea.signe() * alea.entier(4, 14), haut: alea.entier(0, 1) === 1, h: h, v: v };
      },
      egalites: function (q) { // les huit écritures de CA = CB
        const a = q.lettres[0], b = q.lettres[1], c = q.lettres[2], l = [];
        [c + a, a + c].forEach(function (x) { [c + b, b + c].forEach(function (y) { l.push(x + '=' + y, y + '=' + x); }); });
        return l;
      },
      solution: function (q) {
        const l = q.lettres;
        return q.forme === 'point-segment' ? { point: l[2], segment: '[' + l[0] + l[1] + ']' } : q.forme === 'mediatrice-isocele' ? { point: l[2] } : { egalite: l[2] + l[0] + '=' + l[2] + l[1] };
      },
      justes: function (q) {
        const l = q.lettres;
        return { point: [l[2]], segment: ['[' + l[0] + l[1] + ']', '[' + l[1] + l[0] + ']'], egalite: exo.egalites(q) };
      },
      autresJustes: function (q) {
        const s = exo.solution(q);
        return s.segment ? [Object.assign({}, s, { segment: exo.justes(q).segment[1] })] : s.egalite ? exo.egalites(q).slice(1).map(function (e) { return { egalite: e }; }) : [];
      },
      fautes: function (q, r) { const j = exo.justes(q); return Object.keys(exo.solution(q)).filter(function (n) { return j[n].indexOf(r[n]) < 0; }); },
      verifier: function (q, r) {
        const n = Object.keys(exo.solution(q)), vides = n.filter(function (c) { return !r[c]; }).length, f = exo.fautes(q, r).length;
        return vides ? vides === n.length ? 'vide' : 'incomplet' : f ? 'erreur' + f : 'juste';
      },
      consigne: function (q, champ) {
        const a = q.lettres[0], b = q.lettres[1], c = q.lettres[2], h = MEP.html, si = 'Si ' + c + ' appartient à la médiatrice du segment [' + a + b + '], alors ';
        return h('p', { 'class': 'phrase' }, {
          'point-segment': function () { return ['Si ' + c + a + ' = ' + c + b + ', alors ', champ('point'), ' appartient à la médiatrice du segment ', champ('segment'), '.']; },
          'isocele-egalite': function () { return ['Si le triangle ' + a + b + c + ' est isocèle en ' + c + ', alors ', champ('egalite'), '.']; },
          'mediatrice-egalite': function () { return [si, champ('egalite'), '.']; },
          'mediatrice-isocele': function () { return [si + 'le triangle ' + a + b + c + ' est isocèle en ', champ('point'), '.']; },
          code: function () { return ['D’après les données codées sur la figure, on peut déduire l’égalité de longueurs suivante : ', champ('egalite'), '.']; }
        }[q.forme]());
      },
      saisie: { type: 'champs', touches: function (q) { return q.lettres.slice().sort().concat(q.forme === 'point-segment' ? ['[', ']', '(', ')'] : q.forme === 'mediatrice-isocele' ? [] : ['=']); },
        champs: function (q) { return Object.keys(exo.solution(q)).reduce(function (o, n) { o[n] = { max: { point: 1, segment: 4, egalite: 5 }[n], etiquette: { point: 'Point', segment: 'Segment', egalite: 'Égalité de longueurs' }[n] }; return o; }, {}); } },
      explication: function (q) {
        const c = q.lettres[2], s = '[' + q.lettres[0] + q.lettres[1] + ']';
        return { 'point-segment': 'Un point équidistant des extrémités d’un segment est sur la médiatrice de ce segment.', 'isocele-egalite': 'Un triangle isocèle en ' + c + ' a deux côtés de même longueur, qui partent de ' + c + '.',
          code: 'La droite passe par le milieu de ' + s + ' et lui est perpendiculaire : c’est sa médiatrice. ' + c + ' est sur cette droite, donc à la même distance des deux extrémités.' }[q.forme] || 'Un point de la médiatrice d’un segment est à la même distance des extrémités de ce segment.';
      },
      exemples: function (q) {
        const a = q.lettres[0], b = q.lettres[1], c = q.lettres[2];
        if (q.forme === 'point-segment') return [[{ point: a, segment: '[' + a + b + ']' }, 'erreur1'], [{ point: c, segment: a + b }, 'erreur1'], [{ point: a, segment: '[' + b + c + ']' }, 'erreur2'], [{ point: c, segment: '' }, 'incomplet']];
        if (q.forme === 'mediatrice-isocele') return [[{ point: a }, 'erreur1'], [{ point: b }, 'erreur1']];
        return [[{ egalite: a + b + '=' + a + c }, 'erreur1'], [{ egalite: c + a + c + b }, 'erreur1'], [{ egalite: c + a + '=' + a + c }, 'erreur1']];
      },
      figure: function (q, zone) {
        const g6 = MEP.g6, l = q.lettres, s = q.haut ? -1 : 1, P = g6.repere([210, q.haut ? 200 : 60], q.degres), A = P(-q.h, 0), B = P(q.h, 0), C = P(0, s * q.v), M = P(0, 0), code = q.forme === 'code';
        const svg = MEP.svg('svg', { viewBox: '30 0 360 260', role: 'img', 'aria-label': 'Triangle ' + l.join('') + (code ? ', avec une droite codée qui passe par ' + l[2] : '') }, zone);
        MEP.trait(A, B, svg); MEP.trait(B, C, svg); MEP.trait(C, A, svg);
        g6.point(svg, A, l[0], -18, 0); g6.point(svg, B, l[1], 18, 0); g6.point(svg, C, l[2], 20, s * 6);
        if (!code) return;
        MEP.trait(P(0, s * (q.v + 25)), P(0, -s * 35), svg);
        g6.marque(svg, A, M, 2); g6.marque(svg, M, B, 2); g6.angleDroit(svg, M, B, C);
      },
      aide: function (zone) {
        const h = MEP.html, g6 = MEP.g6, f = g6.schemaMediatrice(zone, { noms: ['E', 'F'], classe: 'schema', hauteur: 210, haut: 125, bas: 45 }), G = f.P(0, -85);
        [f.A, f.B].forEach(function (p) { MEP.svg('path', { 'class': 'guide', d: 'M' + G.join(' ') + 'L' + p.join(' ') }, f.svg); });
        g6.point(f.svg, G, 'G', -20, -4);
        zone.append(h('p', {}, 'La droite (d) est la médiatrice de [EF]. Un point de cette droite est à la même distance de E et de F : ici, GE = GF.'),
          h('p', {}, 'Dans l’autre sens : un point à la même distance de E et de F est sur la médiatrice de [EF].'),
          h('p', {}, 'Le triangle EFG a deux côtés de même longueur, qui partent de G : il est isocèle en G.'));
      }
    };
    return Object.assign(exo, exo);
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
