/*
 * 6G6s2ex3.js — « Codage de médiatrices »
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
      id: '6G6s2ex3',
      titre: 'Codage de médiatrices',
      questions: 10,
      essais: 2,
      modules: ['figures', 'champs', 'etiquettes', 'exercices/communs/6G6textes'],
      remarques: { vide: 'Il faut inscrire ta réponse !', incomplet: 'Il manque un codage : relis la définition de la médiatrice.', ecriture: 'Ta réponse est mal écrite !' },
      messages: { faux: 'Faux !' },
      // Questions 1 à 5 : placer le codage ; 6 à 10 : le lire. La figure se charge peu à peu : (d2) par le milieu, (d3) parallèle à (d1), second segment, puis codages en trop.
      tirer: function (numero, alea) {
        return { coder: numero < 6, oblique: numero > 1 && numero !== 6, parallele: numero > 2 && numero !== 6 && numero !== 7, second: numero === 4 || numero === 5 || numero > 8, trop: numero > 8,
          degres: alea.signe() * alea.entier(6, 16), droites: alea.parmi(3, [1, 2, 3, 4, 5, 6, 7, 8, 9]), lettres: alea.lettres(4) };
      },
      // Places possibles pour un codage : deux moitiés et angle au milieu, puis les places en trop.
      placesDe: function (q) { return ['moitie1', 'moitie2', 'milieu'].concat(q.parallele ? 'extremite' : [], q.second ? ['c1', 'c2', 'c3'] : []); },
      solution: function (q) {
        if (!q.coder) return '[' + q.lettres[0] + q.lettres[1] + ']';
        return exo.placesDe(q).reduce(function (r, n) { r[n] = { moitie1: 'egal', moitie2: 'egal', milieu: 'droit' }[n] || ''; return r; }, {});
      },
      autresJustes: function (q) { return q.coder ? [] : ['[' + q.lettres[1] + q.lettres[0] + ']']; },
      fautes: function (q, r) { const s = exo.solution(q); return q.coder ? exo.placesDe(q).filter(function (n) { return r[n] !== s[n]; }) : ['reponse']; },
      verifier: function (q, r) {
        if (!q.coder) return !r ? 'vide' : r === exo.solution(q) || r === exo.autresJustes(q)[0] ? 'juste' : /^\[[A-Z][A-Z]\]$/.test(r) && r[1] !== r[2] ? 'faux' : 'ecriture';
        const n = exo.placesDe(q).filter(function (p) { return r[p]; }).length;
        return !n ? 'vide' : !exo.fautes(q, r).length ? 'juste' : n < 3 ? 'incomplet' : 'faux';
      },
      consigne: function (q, champ) {
        const d = '(d' + q.droites[0] + ')', s = '[' + q.lettres[0] + q.lettres[1] + ']', h = MEP.html;
        return q.coder ? [h('p', {}, 'Place le codage sur la figure pour illustrer cette donnée :'), h('p', {}, h('strong', {}, 'La droite ' + d + ' est la médiatrice du segment ' + s + '.')), h('p', {}, 'Des places peuvent rester vides.')]
          : h('p', { 'class': 'phrase' }, ['D’après le codage, la droite ' + d + ' est la médiatrice du segment ', champ('reponse'), '.']);
      },
      explication: function (q) { return 'La médiatrice est perpendiculaire au segment et passe par son milieu : un angle droit, et deux moitiés codées de la même façon.'; },
      saisie: function (q) {
        if (!q.coder) return { type: 'champs', max: 4, touches: ['[', ']', '(', ')'].concat(q.lettres.slice(0, q.second ? 4 : 3).sort()) };
        const noms = { moitie1: 'Première moitié du segment', moitie2: 'Seconde moitié du segment', milieu: 'Angle au milieu du segment', extremite: 'Angle au bout du segment', c1: 'Autre segment, premier morceau', c2: 'Segment oblique', c3: 'Angle sur l’autre segment' };
        return { type: 'etiquettes', plusieurs: true, etiquettes: [['egal', exo.signe('egal')], ['droit', exo.signe('droit')]],
          cibles: exo.placesDe(q).reduce(function (o, n) { o[n] = { etiquette: noms[n], classe: 'petite' }; return o; }, {}) };
      },
      signe: function (nom) { // dessiné, car un caractère d'angle droit manque sur certaines tablettes
        const svg = MEP.svg('svg', { viewBox: '0 0 40 30', width: 40, height: 30, role: 'img', 'aria-label': nom === 'egal' ? 'longueurs égales' : 'angle droit', style: 'display:block;margin:0 auto;pointer-events:none' });
        MEP.svg('path', { d: nom === 'egal' ? 'M11 27L19 3M21 27L29 3' : 'M10 3L10 27L34 27M10 15L22 15L22 27', stroke: '#1c2733', 'stroke-width': 3, fill: 'none' }, svg);
        return svg;
      },
      exemples: function (q) {
        const s = exo.solution(q), l = q.lettres;
        if (!q.coder) return [['[' + l[0] + l[2] + ']', 'faux'], ['[' + l[2] + l[1] + ']', 'faux'], ['(' + l[0] + l[1] + ')', 'ecriture'], [l[0] + l[1], 'ecriture'], ['[' + l[0] + l[0] + ']', 'ecriture'], ['', 'vide']];
        const e = [[Object.assign({}, s, { milieu: 'egal' }), 'faux'], [Object.assign({}, s, { moitie1: 'droit' }), 'faux'], [Object.assign({}, s, { moitie1: '' }), 'incomplet']];
        if (q.parallele) e.push([Object.assign({}, s, { milieu: '', extremite: 'droit' }), 'faux']);
        if (q.second) e.push([Object.assign({}, s, { moitie1: '', c1: 'egal' }), 'faux'], [Object.assign({}, s, { c3: 'droit' }), 'faux']);
        return e;
      },
      figure: function (q, zone, champ) {
        const g6 = MEP.g6, l = q.lettres, P = g6.repere([270, 165], q.degres), svg = MEP.svg('svg', { viewBox: '20 0 500 345', role: 'img', 'aria-label': 'Segment [' + l[0] + l[1] + '] coupé par la droite (d' + q.droites[0] + ')' + (q.second ? ', et segment [' + l[2] + l[3] + ']' : '') }, zone);
        const A = P(-160, 0), B = P(160, 0), M = P(0, 0), nommer = function (i, u, v) { const p = P(u, v); MEP.lettre(p[0], p[1], '(d' + q.droites[i] + ')', svg); };
        const marques = !q.coder;
        MEP.trait(A, B, svg);
        MEP.trait(P(0, -125), P(0, 155), svg); nommer(0, -26, -112);
        if (q.oblique) { MEP.trait(P(-78, 130), P(72, -120), svg); nommer(1, 100, -108); }
        if (q.parallele) { MEP.trait(P(-160, -125), P(-160, 140), svg); nommer(2, -134, -112); }
        g6.point(svg, A, l[0], -20, -16); g6.point(svg, B, l[1], 18, -14);
        if (q.second) { // [CD] perpendiculaire à (d1), mais (d1) ne passe pas par son milieu ; les longueurs codées sont vraiment égales
          const v = 100, d = 95, c = -Math.hypot(160 - d, v), C = P(c, v), D = P(d, v);
          MEP.trait(C, D, svg); MEP.trait(D, B, svg);
          g6.point(svg, C, l[2], -6, 22); g6.point(svg, D, l[3], 12, 20);
          if (q.trop) { g6.marque(svg, C, P(0, v), 3); g6.marque(svg, B, D, 3); g6.angleDroit(svg, P(0, v), D, M); }
          if (q.coder) { const n = P(c / 2 - 4, v), m = [(B[0] + D[0]) / 2, (B[1] + D[1]) / 2], k = P(32, v + 30); MEP.surFigure(svg, champ('c1'), n[0], n[1]); MEP.surFigure(svg, champ('c2'), m[0], m[1]); MEP.surFigure(svg, champ('c3'), k[0], k[1]); }
        }
        if (!q.coder && !q.second) g6.point(svg, P(0, 95), l[2], 22, 4); // un autre point, sur (d1)
        if (marques) { g6.marque(svg, A, M, 2); g6.marque(svg, M, B, 2); g6.angleDroit(svg, M, A, P(0, -40)); return; }
        const place = function (nom, u, v) { const p = P(u, v); MEP.surFigure(svg, champ(nom), p[0], p[1]); };
        place('moitie1', -88, 0); place('moitie2', 88, 0); place('milieu', -30, -30);
        if (q.parallele) place('extremite', -130, -44);
      },
      aide: function (zone) {
        const h = MEP.html;
        MEP.g6.schemaMediatrice(zone, { noms: ['E', 'F'], classe: 'schema', degres: 12 });
        zone.append(h('p', {}, 'Sur ce dessin, la droite (d) est la médiatrice du segment [EF] : elle lui est perpendiculaire et elle passe par son milieu.'),
          h('p', {}, 'Le petit carré code l’angle droit. Deux signes identiques codent deux longueurs égales.'),
          h('p', {}, 'Commence par trouver le segment et la droite de l’énoncé : les autres traits ne servent pas.'));
      }
    };
    return Object.assign(exo, exo);
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
