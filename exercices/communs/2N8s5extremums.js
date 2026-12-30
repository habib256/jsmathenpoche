/*
 * exercices/communs/2N8s5extremums.js — extremums lus sur une courbe ou un tableau de variations (2N8, série 5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Question : { x, y } réponses attendues (textes), { tx, ty } écarts permis, strict: ['x'] écart strictement plus petit,
// yAvant: true si l'extremum est demandé avant la valeur où il est atteint, autre: [x, y] extremum hors de l'intervalle, echange: true.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = MEP.extremums2N8s5 = {
    n: function (v) { return MEP.courbes2N8s4.nb(v, 1); },
    demi: function (v) { return MEP.courbes2N8s4.nb(v, 2); }, // v en demis
    proche: function (q, c, v) { // la valeur exacte X ou Y, si elle est donnée, sert de référence
      const d = v.moins(MEP.nombreDonne(q[c.toUpperCase()] || q[c])), t = MEP.nombreDonne(q['t' + c] || '0'), s = (q.strict || []).indexOf(c) >= 0, e = (d.compare(0) < 0 ? d.fois(-1) : d).compare(t);
      return s ? e < 0 : e <= 0;
    },
    verifier: function (q, r) {
      if (!r.x && !r.y) return 'vide';
      if (!r.x || !r.y) return 'incomplet';
      const x = MEP.nombreDonne(r.x), y = MEP.nombreDonne(r.y);
      if (!x || !y) return 'ecriture';
      const a = E.proche(q, 'x', x), b = E.proche(q, 'y', y);
      if (a && b) return 'juste';
      if (q.echange && E.proche(q, 'y', x) && E.proche(q, 'x', y)) return 'confusion';
      if (a || b) return b === !!q.yAvant ? 'premiere' : 'seconde';
      return q.autre && x.egale(MEP.nombreDonne(q.autre[0])) && y.egale(MEP.nombreDonne(q.autre[1])) ? 'intervalle' : 'deux';
    },
    fautes: function (q, r) { return ['x', 'y'].filter(function (c) { const v = MEP.nombreDonne(r[c]); return !v || !E.proche(q, c, v); }); },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Les deux cases doivent être complétées !', ecriture: 'Un nombre est mal écrit !' },
    messages: { deux: 'Les deux réponses sont fausses !', premiere: 'Seule la première réponse est correcte !', seconde: 'Seule la deuxième réponse est correcte !', intervalle: 'Attention à l’intervalle !', confusion: 'Tu confonds abscisse et ordonnée !' },
    // Réponses fausses communes, pour les tests
    exemples: function (q) {
      const l = [[{ x: '777', y: '888' }, 'deux'], [{ x: q.x, y: '888' }, q.yAvant ? 'seconde' : 'premiere'], [{ x: '777', y: q.y }, q.yAvant ? 'premiere' : 'seconde'], [{ x: q.x, y: '' }, 'incomplet'], [{ x: '−', y: q.y }, 'ecriture']];
      if (q.echange && q.x !== q.y) l.push([{ x: q.y, y: q.x }, 'confusion']);
      if (q.autre && !(q.autre[0] === q.y && q.autre[1] === q.x)) l.push([{ x: q.autre[0], y: q.autre[1] }, 'intervalle']);
      return l;
    },
    // Avec un écart permis, des réponses voisines de la correction restent justes
    voisines: function (q) {
      const l = [];
      ['x', 'y'].forEach(function (c) { [q[c].replace(/\d(?=\D*$)/, function (d) { return String((Number(d) + 1) % 10); }), q[c] + '7'].forEach(function (v) { const r = { x: q.x, y: q.y }; r[c] = v; if (E.verifier(q, r) === 'juste') l.push(r); }); });
      return l;
    },
    saisie: function (q) {
      const x = { max: 8, etiquette: 'Valeur où l’extremum est atteint' }, y = { max: 8, etiquette: 'Extremum' };
      return { type: 'champs', touches: function () { return MEP.touchesReel(',−'); }, max: 8, champs: q.yAvant ? { y: y, x: x } : { x: x, y: y } };
    },
    preuve: function (q, f) { return f + '(' + q.x + ') = ' + q.y + '. Pour tout réel x de [' + q.de + ' ; ' + q.a + '], ' + f + '(x) est ' + (q.min ? 'supérieur' : 'inférieur') + ' ou égal à ' + q.y + '.'; },
    demande: function (q, champ) { return ['Le ' + (q.min ? 'minimum' : 'maximum') + ' de la fonction f sur l’intervalle [' + q.de + ' ; ' + q.a + '] est atteint pour la valeur ', champ('x'), '. De plus, ce ' + (q.min ? 'minimum' : 'maximum') + ' vaut ', champ('y'), '.']; },
    // Petit dessin : l = [[genre, …]] ; traits ['t', x1, y1, x2, y2, tirets], courbes ['c', d, tirets], points ['p', x, y, nom, dx, dy], textes ['e', x, y, texte]
    dessin: function (large, haut, titre, l) {
      const s = MEP.svg('svg', { viewBox: '0 0 ' + large + ' ' + haut, role: 'img', 'aria-label': titre, style: 'width:100%;max-width:' + large + 'px;height:auto;display:block' });
      l.forEach(function (o) {
        const tirets = function (v) { return v ? { 'stroke-dasharray': '5 4' } : {}; }, encre = { fill: 'none', stroke: '#1b2a41', 'stroke-width': 1.8 };
        if (o[0] === 't') MEP.svg('line', Object.assign({ x1: o[1], y1: o[2], x2: o[3], y2: o[4] }, encre, tirets(o[5])), s);
        if (o[0] === 'c') MEP.svg('path', Object.assign({ d: o[1] }, encre, tirets(o[2])), s);
        if (o[0] === 'z') MEP.svg('path', { d: o[1], fill: '#cfe0f3', stroke: '#1f5fa8', 'stroke-width': 1.8 }, s);
        if (o[0] === 'p') MEP.svg('circle', { cx: o[1], cy: o[2], r: 2.6, fill: '#1b2a41' }, s);
        if (o[0] === 'p' || o[0] === 'e') MEP.svg('text', { x: o[1] + (o[0] === 'p' ? o[4] : 0), y: o[2] + (o[0] === 'p' ? o[5] : 0), 'font-size': 17, 'text-anchor': 'middle', fill: '#1b2a41' }, s, o[3]);
      });
      return s;
    }
  };
})(typeof window !== 'undefined' ? window : global);
