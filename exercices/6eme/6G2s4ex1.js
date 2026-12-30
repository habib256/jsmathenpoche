/*
 * 6G2s4ex1.js — « Contextualiser »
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
    const QUESTIONS = [[2, 'lignes', 1], [3, 'lignes', 1], [1, 'trois', 1], [2, 'grandL'], [2, 'parallelogramme'], [2, 'triangle'], [3, 'trapeze'], [3, 'equerre'], [3, 'grandL'], [1, 'eventail']];
    const LIGNES = [['a', 'b', 'm1'], ['c', 'd', 'm2'], ['e', 'f', 'm3']];
    const exo = {
      id: '6G2s4ex1',
      titre: 'Contextualiser',
      essais: 2,
      modules: MODULES.concat('champs'),
      remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: function (q) { return q.noms ? 'Entre les parenthèses, écris le nom d’une droite : d1, d2 ou d3.' : 'Entre les parenthèses, écris les noms de deux points de la droite.'; } },
      messages: { donnees: 'Les données sont incorrectes !', conclusion: 'La conclusion est fausse !' },
      tirer: function (numero, alea) {
        const g2 = MEP.g2, s = QUESTIONS[numero - 1], q = { haut: 310, figure: g2.codee(s[1], s[0], g2.variante(alea), { L: g2.LONGUEUR, H: 310, marge: 44 }) };
        if (s[2]) q.noms = alea.melange(['d1', 'd2', 'd3']); else q.lettres = g2.lettrer(alea, q.figure);
        return q;
      },
      rangs: function (q, r) { const noms = MEP.g2.nomsDe(q); return LIGNES.map(function (l) { return [r[l[2]], MEP.g2.lireDroite('(' + r[l[0]] + ')', noms), MEP.g2.lireDroite('(' + r[l[1]] + ')', noms)]; }); },
      verifier: function (q, r) {
        const tous = [].concat.apply([], LIGNES), vides = tous.filter(function (n) { return !r[n]; }).length;
        if (vides) return vides === tous.length ? 'vide' : 'incomplet';
        const f = exo.rangs(q, r);
        if (f.some(function (x) { return x[1] === null || x[2] === null; })) return 'ecriture';
        return MEP.g2.juger(q.figure, f.slice(0, 2), f[2]);
      },
      ecrire: function (q, faits, court) { // faits -> réponse
        const r = {};
        faits.forEach(function (f, i) {
          [f[1], f[2]].forEach(function (d, k) {
            const p = q.noms ? null : q.figure.droites[d].points;
            r[LIGNES[i][k]] = q.noms ? q.noms[d] : q.lettres[p[0]] + q.lettres[p[court ? 1 : p.length - 1]];
          });
          r[LIGNES[i][2]] = f[0];
        });
        return r;
      },
      solution: function (q) { return exo.ecrire(q, MEP.g2.deductions(q.figure)[0]); },
      autresJustes: function (q) {
        const l = MEP.g2.deductions(q.figure), t = l[l.length - 1];
        return [exo.ecrire(q, [[t[1][0], t[1][2], t[1][1]], t[0], [t[2][0], t[2][2], t[2][1]]], true)];
      },
      exemples: function (q) {
        const s = exo.solution(q), autre = { par: 'perp', perp: 'par' }, t = MEP.g2.deductions(q.figure)[0];
        const l = [[Object.assign({}, s, { m1: autre[s.m1] }), 'donnees'], [Object.assign({}, s, { m3: autre[s.m3] }), 'conclusion'], [Object.assign({}, s, { f: s.e }), 'conclusion'], [Object.assign({}, s, { b: '' }), 'incomplet'], [exo.ecrire(q, [t[0], t[2], t[1]]), q.figure.propriete === 1 ? 'juste' : 'donnees']];
        if (q.lettres) l.push([Object.assign({}, s, { a: s.a[0] }), 'ecriture']);
        return l;
      },
      fautes: function (q, r) { const c = exo.verifier(q, r); return c === 'conclusion' ? LIGNES[2] : c === 'donnees' ? LIGNES[0].concat(LIGNES[1]) : []; },
      consigne: function (q) { return [MEP.html('p', {}, 'À partir de la propriété et de la figure, complète les phrases.'), MEP.g2.encadre(q.figure.propriete)]; },
      phrases: function (q, champ) {
        const h = MEP.html, ligne = function (l) { return h('p', { 'class': 'phrase', style: 'margin:2px 0' }, ['Les droites (', champ(l[0]), ') et (', champ(l[1]), ') sont ', champ(l[2]), '.']); };
        return [h('strong', {}, 'Données'), ligne(LIGNES[0]), ligne(LIGNES[1]), h('strong', {}, 'Conclusion'), ligne(LIGNES[2])];
      },
      explication: function (q) { return MEP.g2.demonstration(q); },
      saisie: function (q) {
        const champs = {}, mot = { choix: [['par', 'parallèles'], ['perp', 'perpendiculaires']], etiquette: 'Parallèles ou perpendiculaires' };
        LIGNES.forEach(function (l) { champs[l[0]] = { etiquette: 'Première droite' }; champs[l[1]] = { etiquette: 'Deuxième droite' }; champs[l[2]] = mot; });
        return { type: 'champs', touches: MEP.g2.touchesNoms(q).slice(2), max: q.noms ? 1 : 2, champs: champs };
      },
      figure: function (q, zone, champ) {
        MEP.g2.grandeFigure(zone, q);
        MEP.g2.sousFigure(zone, q, exo.phrases(q, champ));
      },
      aide: function (zone) {
        const h = MEP.html;
        zone.append(h('p', {}, 'Les données se lisent sur la figure, grâce aux codages. Elles correspondent à la première partie de la propriété, après « si ».'),
          h('p', {}, 'La conclusion correspond à la deuxième partie de la propriété, après « alors ».'), h('p', {}, 'Une droite se nomme avec deux de ses points, dans l’ordre que l’on veut.'));
        MEP.g2.aideProprietes(zone, [1, 2, 3]);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
