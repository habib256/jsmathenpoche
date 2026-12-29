/*
 * 5G4s4ex5.js — « Mesurer puis calculer l’aire »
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
    id: '5G4s4ex5',
    titre: 'Mesurer puis calculer l’aire',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'instruments', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { moitie: 'As-tu bien divisé par 2 ?', trop: 'Pour un parallélogramme, on ne divise pas par 2 !' },
    // Longueurs en millimètres : bases g et p, hauteur h, début a et b de chaque base ; losange : diagonales x et y.
    tirer: function (numero, alea) {
      const e = alea.entier, g = MEP.aires5.genre(numero, alea), debout = g > 3;
      if (g % 3 === 0) { let u, v; do { u = e(20, 49); v = e(20, 49); } while (u - v < 20); return { forme: 'losange', x: debout ? u : v, y: debout ? v : u }; }
      const q = { forme: g % 3 === 1 ? 'trapeze' : 'parallelogramme', debout: debout, h: debout ? e(20, 79) : e(20, 49), a: 0 }, base = debout ? function () { return e(20, 49); } : function () { return e(20, 79); };
      if (q.forme === 'parallelogramme') { q.g = q.p = base(); q.b = e(17, 40) * alea.signe(); return q; }
      do { q.g = base(); q.p = base(); } while (q.g - q.p < 20);
      q.b = e(0, q.g - q.p) + (debout ? 0 : e(-15, 15));
      return q;
    },
    sommets: function (q) { return MEP.aires5.placer(MEP.aires5.contour(q), 3); },
    aire: function (q) { return MEP.decimal(MEP.aires5.double(q) * 5, 3); },
    // Mesures au millimètre près. Le losange et le parallélogramme peuvent aussi se calculer avec un côté et la hauteur relative.
    intervalle: function (q) {
      const P = MEP.aires5, i = q.x ? P.intervalle([[q.x, q.y]], true) : q.forme === 'trapeze' ? P.intervalle([[q.g + q.p, q.h, 2]], true) : P.intervalle([[q.g, q.h]]);
      if (q.forme === 'trapeze') return i;
      const c = q.x ? Math.hypot(q.x, q.y) / 2 : Math.hypot(q.h, q.b - q.a), j = P.intervalle([[Math.round(c), Math.round(P.double(q) / 2 / c)]]);
      return { min: i.min.compare(j.min) < 0 ? i.min : j.min, max: i.max.compare(j.max) > 0 ? i.max : j.max };
    },
    pieges: function (q) { return q.forme === 'parallelogramme' ? [[exo.aire(q).fois('0,5'), 'trop']] : [[exo.aire(q).fois(2), 'moitie']]; },
    verifier: function (q, r) { return !r || !r.texte ? 'vide' : MEP.aires5.verifierApproche(r.texte, exo.intervalle(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.aire(q)); },
    textes: function (q) { return MEP.aires5.textesApproche(exo.intervalle(q), exo.pieges(q)); },
    etapes: function (q) {
      const P = MEP.aires5, c = exo.sommets(q), m = MEP.aires.mesurer;
      if (q.x) return [m(c[0], c[2], 'On mesure une diagonale : ' + P.cm(q.x) + '.'), m(c[3], c[1], 'On mesure l’autre diagonale : ' + P.cm(q.y) + '.')];
      const h = P.uneHauteur(c), l = [m(c[0], c[1], 'On mesure ' + (q.forme === 'trapeze' ? 'la grande base' : 'une base') + ' : ' + P.cm(q.g) + '.')];
      if (q.forme === 'trapeze') l.push(m(c[3], c[2], 'On mesure la petite base : ' + P.cm(q.p) + '.'));
      return l.concat(P.etapesHauteur(h.s, h.p, 'Avec l’équerre, on trace une perpendiculaire à la base.', q.h));
    },
    explication: function (q) {
      return MEP.aires5.calcul(q, function (n) { return MEP.aires5.mm(n).texte(); }) + ' = ' + MEP.aires.texte(exo.aire(q)) + ', donc environ ' + MEP.aires.cm2(exo.aire(q)) + '. On mesure au millimètre près : une valeur proche est aussi une bonne réponse.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Mesure les longueurs utiles, puis calcule une valeur approchée de l’aire de ce ' + MEP.aires5.NOMS[q.forme] + '.'), p('Mesure au millimètre près. Tu peux tracer sur la figure.', 'mode'), p(['Aire : ', champ('reponse'), ' cm²'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 7, etiquette: 'Aire en centimètres carrés' },
    outils: ['calculatrice'],
    figure: function (q, zone) {
      const P = MEP.aires5, A = MEP.aires, c = exo.sommets(q);
      return P.planMesure(zone, { points: c, outils: P.TRACER, etapes: exo.etapes(q), dessiner: function (g) { if (q.x) c.forEach(function (s, i) { A.egal(g, s, c[(i + 1) % 4]); }); },
        montrer: function (g) { if (q.x) { A.trait(g, c[0], c[2]); A.trait(g, c[1], c[3]); A.droit(g, [360, 172], c[1], c[2]); } else { const h = P.uneHauteur(c); P.hauteur(g, h.s, h.p, h.u, h.v); } } });
    },
    aide: function (zone) { MEP.aires5.aideQuadrilateres(zone); zone.append(MEP.aires.p('Pour une hauteur, sers-toi de l’équerre. Pour un losange, mesure les diagonales : ce sont les segments qui joignent deux sommets opposés.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
