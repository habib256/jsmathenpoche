/*
 * 4G4s2ex3.js — « Écrire la relation (assisté) »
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
    id: '4G4s2ex3',
    titre: 'Écrire la relation (assisté)',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    get remarques() { return Object.assign({}, MEP.g44.remarquesCos, { segment: 'L’hypoténuse et le côté adjacent sont des segments : écris leurs noms entre crochets !' }); },
    get messages() {
      return { inverse: MEP.g44.INVERSE, echange: 'Faux ! Tu as échangé l’hypoténuse et le côté adjacent.', noms: 'Faux ! Vérifie d’abord l’hypoténuse et le côté adjacent.', faux: 'Faux ! Les deux côtés sont bien nommés, mais pas le quotient.' };
    },
    tirer: function (numero, alea) { const q = MEP.g44.tirer(numero, alea, numero % 2 === 1); q.dabord = alea.un(['adj', 'hyp']); return q; },
    verifier: function (q, r) {
      const G = MEP.g44, m = MEP.g3.memesLettres, noms = ['adj', 'hyp', 'num', 'den'], vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === 4 ? 'vide' : 'incomplet';
      if (!/^\[[A-Z]{2}\]$/.test(r.adj) || !/^\[[A-Z]{2}\]$/.test(r.hyp)) return 'segment';
      const a = r.adj.slice(1, 3), h = r.hyp.slice(1, 3), e = [r.num, r.den].map(G.ecritureLongueur).filter(Boolean)[0];
      if (a[0] === a[1] || h[0] === h[1]) return 'double';
      if (e) return e;
      if (m(a, G.hypotenuse(q)) && m(h, G.adjacent(q))) return 'echange';
      if (!m(a, G.adjacent(q)) || !m(h, G.hypotenuse(q))) return 'noms';
      return G.jugerRapport(r.num, r.den, G.adjacent(q), G.hypotenuse(q));
    },
    solution: function (q) { const a = MEP.g44.adjacent(q), h = MEP.g44.hypotenuse(q); return { adj: '[' + a + ']', hyp: '[' + h + ']', num: a, den: h }; },
    autresJustes: function (q) {
      const s = exo.solution(q), r = function (t) { return t[0] === '[' ? '[' + t[2] + t[1] + ']' : t[1] + t[0]; };
      return Object.keys(s).map(function (n) { const o = Object.assign({}, s); o[n] = r(s[n]); return o; }).concat({ adj: r(s.adj), hyp: r(s.hyp), num: r(s.num), den: r(s.den) });
    },
    exemples: function (q) {
      const s = exo.solution(q), o = MEP.g44.oppose(q), avec = function (v) { return Object.assign({}, s, v); };
      return [[avec({ num: s.den, den: s.num }), 'inverse'], [avec({ adj: s.hyp, hyp: s.adj }), 'echange'], [avec({ adj: '[' + o + ']' }), 'noms'], [avec({ num: o }), 'faux'], [avec({ adj: s.num }), 'segment'], [avec({ num: s.adj }), 'crochets'], [avec({ den: '' }), 'incomplet'], [avec({ num: s.num[0] }), 'ecriture'], [avec({ den: s.den[0] + s.den[0] }), 'double']];
    },
    consigne: function (q, champ) {
      const h = MEP.html, l = { adj: h('p', { 'class': 'phrase' }, ['Côté adjacent à l’angle ', MEP.chapeau(MEP.g44.nomAngle(q)), ' : ', champ('adj')]), hyp: h('p', {}, ['Hypoténuse de ce triangle : ', champ('hyp')]) };
      return [h('p', {}, 'Le triangle ' + MEP.g44.triangle(q) + ' est rectangle en ' + q.l[q.droit] + '. Complète :'), l[q.dabord], l[q.dabord === 'adj' ? 'hyp' : 'adj'], h('p', {}, ['donc ', MEP.g44.rapport(MEP.g44.nomAngle(q), champ)])];
    },
    saisie: { type: 'champs', touches: function (q) { return q.l.slice().sort().concat('[', ']'); }, max: 4, majuscules: true, champs: function (q) {
      const c = { adj: { max: 4, etiquette: 'Côté adjacent' }, hyp: { max: 4, etiquette: 'Hypoténuse' } }, r = {};
      r[q.dabord] = c[q.dabord];
      return Object.assign(r, c, { num: { max: 4, etiquette: 'Numérateur' }, den: { max: 4, etiquette: 'Dénominateur' } });
    } },
    figure: function (q, zone) { MEP.g44.dessiner(zone, q); },
    explication: function (q) { return MEP.g44.expliquer(q); },
    aide: function (zone) { MEP.g44.aideCosinus(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
