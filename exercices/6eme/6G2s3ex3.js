/*
 * 6G2s3ex3.js — « Propriété à compléter. »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2codages', 'exercices/communs/6G2proprietes']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    // [propriété, figure, droites (d1), (d2), (d3)]
    const QUESTIONS = [[2, 'lignes', 1], [3, 'lignes', 1], [2, 'trapeze'], [2, 'equerre'], [2, 'maison'], [3, 'grandL'], [3, 'parallelogramme'], [2, 'parallelogramme'], [2, 'grandL'], [3, 'drapeau']];
    const PHRASES = {
      2: { faits: [['m1', 'a', 'c'], ['m1', 'b', 'c'], ['m2', 'd', 'e']], places: ['a', 'b', 'm1', 'c', 'd', 'e', 'm2'], conclusion: ['d', 'e', 'm2'] },
      3: { faits: [['m1', 'a', 'b'], ['m2', 'c', 'd'], ['m3', 'e', 'f']], places: ['a', 'b', 'm1', 'c', 'm2', 'd', 'e', 'm3', 'f'], conclusion: ['e', 'm3', 'f'] }
    };
    const exo = {
      id: '6G2s3ex3',
      titre: 'Propriété à compléter.',
      essais: 2,
      modules: MODULES.concat('etiquettes'),
      remarques: { vide: 'Tu dois compléter la propriété !', incomplet: 'Tu dois compléter toute la propriété !' },
      messages: { donnees: 'Les données sont inexactes !', conclusion: 'La conclusion est inexacte !' },
      tirer: function (numero, alea) {
        const g2 = MEP.g2, s = QUESTIONS[numero - 1], q = { haut: 310, figure: g2.codee(s[1], s[0], g2.variante(alea), { L: g2.LONGUEUR, H: 310, marge: 44 }) };
        if (s[2]) q.noms = alea.melange(['d1', 'd2', 'd3']); else q.lettres = g2.lettrer(alea, q.figure);
        const rangs = q.figure.droites.map(function (d, i) { return i; });
        q.ordre = q.noms ? rangs.sort(function (i, j) { return q.noms[i] < q.noms[j] ? -1 : 1; }) : alea.melange(rangs);
        return q;
      },
      faits: function (q, r) { // [donnée, donnée, conclusion]
        return PHRASES[q.figure.propriete].faits.map(function (f) { return [r[f[0]], r[f[1]].slice(1), r[f[2]].slice(1)].map(function (x, i) { return i ? Number(x) : x; }); });
      },
      verifier: function (q, r) {
        const p = PHRASES[q.figure.propriete].places, vides = p.filter(function (n) { return !r[n]; }).length;
        if (vides) return vides === p.length ? 'vide' : 'incomplet';
        const f = exo.faits(q, r);
        return MEP.g2.juger(q.figure, f.slice(0, 2), f[2]);
      },
      solution: function (q) {
        if (q.figure.propriete === 2) return { a: 'l0', b: 'l1', m1: 'perp', c: 'l2', d: 'l0', e: 'l1', m2: 'par' };
        const u = 'l' + q.figure.droit, v = 'l' + (1 - q.figure.droit);
        return { a: u, b: v, m1: 'par', c: 'l2', m2: 'perp', d: u, e: 'l2', m3: 'perp', f: v };
      },
      autresJustes: function (q) {
        const s = exo.solution(q);
        if (q.figure.propriete === 2) return [Object.assign({}, s, { a: s.b, b: s.a }), Object.assign({}, s, { d: s.e, e: s.d })];
        return [Object.assign({}, s, { a: s.b, b: s.a }), Object.assign({}, s, { c: s.d, d: s.c }), Object.assign({}, s, { e: s.f, f: s.e }), Object.assign({}, s, { a: s.c, b: s.d, m1: 'perp', c: s.a, m2: 'par', d: s.b })];
      },
      fautes: function (q, r) {
        const p = PHRASES[q.figure.propriete], c = exo.verifier(q, r);
        return c === 'conclusion' ? p.conclusion : c === 'donnees' ? p.places.filter(function (n) { return p.conclusion.indexOf(n) < 0; }) : [];
      },
      exemples: function (q) {
        const s = exo.solution(q), deux = q.figure.propriete === 2;
        return [[Object.assign({}, s, deux ? { m1: 'par' } : { m1: 'perp' }), 'donnees'], [Object.assign({}, s, { c: s.a, a: s.c }), 'donnees'], [Object.assign({}, s, deux ? { m2: 'perp' } : { m3: 'par' }), 'conclusion'],
          [Object.assign({}, s, deux ? { d: 'l2' } : { e: s.a }), 'conclusion'], [Object.assign({}, s, { a: '' }), 'incomplet']];
      },
      consigne: function () { return 'Complète la démonstration d’après les codages de la figure.'; },
      phrases: function (q, champ) {
        const h = MEP.html, c = {}, ligne = function (l) { return h('p', { 'class': 'phrase', style: 'margin:2px 0' }, l); };
        PHRASES[q.figure.propriete].places.forEach(function (n) { c[n] = champ(n); });
        const deux = q.figure.propriete === 2;
        return deux
          ? [ligne(['Les droites ', c.a, ' et ', c.b, ' sont ', c.m1, ' à la droite ', c.c, '.']), ligne([h('strong', {}, 'Donc'), ' les droites ', c.d, ' et ', c.e, ' sont ', c.m2, '.'])]
          : [ligne(['Les droites ', c.a, ' et ', c.b, ' sont ', c.m1, '.']), ligne(['La droite ', c.c, ' est ', c.m2, ' à la droite ', c.d, '.']), ligne([h('strong', {}, 'Donc'), ' la droite ', c.e, ' est ', c.m3, ' à la droite ', c.f, '.'])];
      },
      explication: function (q) { return MEP.g2.propriete(q.figure.propriete); },
      saisie: {
        type: 'etiquettes', plusieurs: true,
        etiquettes: function (q) {
          return q.ordre.map(function (i) { return ['l' + i, MEP.html('span', {}, MEP.g2.riche(MEP.g2.nomSimple(q, i)))]; }).concat([['par', 'parallèle(s)'], ['perp', 'perpendiculaire(s)']]);
        },
        cibles: function (q) {
          return PHRASES[q.figure.propriete].places.reduce(function (o, n) { o[n] = n[0] === 'm' ? { etiquette: 'Parallèle ou perpendiculaire' } : { etiquette: 'Une droite', classe: 'petite' }; return o; }, {});
        }
      },
      figure: function (q, zone, champ) {
          MEP.g2.grandeFigure(zone, q);
          MEP.g2.sousFigure(zone, q, exo.phrases(q, champ));
      },
      aide: function (zone) {
        MEP.g2.aideProprietes(zone, [1, 2, 3]);
        zone.append(MEP.html('p', {}, 'Cherche d’abord la propriété qui convient à la figure. Ce qui suit « si », ce sont les données : elles sont codées sur la figure. Ce qui suit « alors », c’est la conclusion.'));
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
