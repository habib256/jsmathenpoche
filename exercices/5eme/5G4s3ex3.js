/*
 * 5G4s3ex3.js — « Mesurer la hauteur et la base »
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
    id: '5G4s3ex3',
    titre: 'Mesurer la hauteur et la base',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'instruments', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { base: 'La longueur de la base est fausse !', hauteur: 'La longueur de la hauteur est fausse !', deux: 'Les deux longueurs sont fausses !' },
    // [AB] en unités (30 pour 1 cm), angles de sommets A et B. base : 0 pour [AB], 1 pour [AC], 2 pour [BC]. L'équerre atteint 6,5 cm.
    tirer: function (numero, alea) {
      const e = alea.entier, q = { base: [0, 1, 2, 1, 2][numero - 1], lettres: alea.lettres(3) };
      do {
        if (numero < 4) { q.c = e(100, 299); q.a = e(40, 69); q.b = e(40, 69); } else { q.c = e(300, 399); q.a = e(10, 29); q.b = e(10, 29); }
      } while (exo.triangle(q).h > 195 || exo.triangle(q).points[2][1] < 45);
      return q;
    },
    triangle: function (q) { // points de la feuille, sommet s, base [uv], pied p, longueurs en unités
      const r = Math.PI / 180, ac = q.c * Math.sin(q.b * r) / Math.sin((q.a + q.b) * r), x = 360 - q.c / 2, A = [x, 290], B = [x + q.c, 290], C = [x + ac * Math.cos(q.a * r), 290 - ac * Math.sin(q.a * r)];
      const k = [[A, B, C, 0, 1, 2], [A, C, B, 0, 2, 1], [B, C, A, 1, 2, 0]][q.base], d = MEP.aires5.dist, p = MEP.aires5.projete(k[2], k[0], k[1]);
      return { points: [A, B, C], u: k[0], v: k[1], s: k[2], p: p, n: k.slice(3).map(function (i) { return q.lettres[i]; }), b: d(k[0], k[1]), h: d(k[2], p) };
    },
    longueurs: function (q) { const t = exo.triangle(q); return { base: Math.round(t.b / 3), hauteur: Math.round(t.h / 3) }; }, // en mm
    fautes: function (q, r) {
      const m = exo.longueurs(q), t = r.texte || r;
      return ['base', 'hauteur'].filter(function (n) { const v = MEP.aires5.lire(t[n]).valeur, e = v && v.moins(MEP.aires5.mm(m[n])); return !e || e.compare('0,1') > 0 || e.compare('-0,1') < 0; });
    },
    verifier: function (q, r) {
      const t = r && r.texte;
      if (!t || !t.base && !t.hauteur) return 'vide';
      if (!t.base || !t.hauteur) return 'incomplet';
      const c = ['base', 'hauteur'].map(function (n) { return MEP.aires5.lire(t[n]).code; }).filter(Boolean)[0], f = c ? [] : exo.fautes(q, r);
      return c || (f.length > 1 ? 'deux' : f[0] || 'juste');
    },
    solution: function (q) { const m = exo.longueurs(q), t = function (n) { return MEP.saisi(MEP.aires5.mm(n)); }; return { base: t(m.base), hauteur: t(m.hauteur) }; },
    textes: function (q) {
      const m = exo.longueurs(q), t = function (b, h) { return { base: MEP.saisi(MEP.aires5.mm(b)), hauteur: MEP.saisi(MEP.aires5.mm(h)) }; }, s = t(m.base, m.hauteur);
      return [[t(m.base + 1, m.hauteur - 1), 'juste'], [t(m.base - 1, m.hauteur + 1), 'juste'], [t(m.base + 2, m.hauteur), 'base'], [t(m.base, m.hauteur - 2), 'hauteur'], [t(m.base + 300, m.hauteur + 300), 'deux'], [{ base: s.base, hauteur: '' }, 'incomplet'], [{ base: s.base, hauteur: '2,' }, 'ecriture'], [{ base: '03', hauteur: s.hauteur }, 'zeros'], [{ base: '', hauteur: '' }, 'vide']];
    },
    etapes: function (q) {
      const t = exo.triangle(q), P = MEP.aires5, m = exo.longueurs(q), dehors = P.dist(t.p, t.u) + P.dist(t.p, t.v) > t.b + 1, pres = P.dist(t.p, t.u) < P.dist(t.p, t.v) ? t.u : t.v, loin = pres === t.u ? t.v : t.u;
      const l = [MEP.aires.mesurer(t.u, t.v, 'On mesure la base [' + t.n[0] + t.n[1] + '] : ' + P.cm(m.base) + '.')];
      if (dehors) l.push({ texte: 'La hauteur est à l’extérieur du triangle : on prolonge la base.', instruments: { regle: { x: loin[0], y: loin[1], rotation: MEP.geo.cap(loin, pres) } }, objets: [{ type: 'segment', a: pres, b: t.p, bord: 'regle' }] });
      return l.concat(P.etapesHauteur(t.s, t.p, 'Avec l’équerre, on trace la perpendiculaire à [' + t.n[0] + t.n[1] + '] qui passe par ' + t.n[2] + '.', m.hauteur));
    },
    explication: function (q) {
      const t = exo.triangle(q), m = exo.longueurs(q), P = MEP.aires5;
      return 'La base [' + t.n[0] + t.n[1] + '] mesure ' + P.cm(m.base) + '. La hauteur relative à cette base part du sommet ' + t.n[2] + ' et lui est perpendiculaire : elle mesure ' + P.cm(m.hauteur) + '. Un écart de 1 mm est accepté.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p, t = exo.triangle(q), c = '[' + t.n[0] + t.n[1] + ']';
      return [p('Mesure la base ' + c + ' de ce triangle, puis la hauteur relative à cette base. Tu peux tracer la hauteur.'), p(['Base ' + c + ' : ', champ('base'), ' cm']), p(['Hauteur : ', champ('hauteur'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), champs: { base: { max: 5, etiquette: 'Longueur de la base en centimètres' }, hauteur: { max: 5, etiquette: 'Longueur de la hauteur en centimètres' } } },
    figure: function (q, zone) {
      const P = MEP.aires5, t = exo.triangle(q);
      return P.planMesure(zone, { points: t.points, outils: P.TRACER, etapes: exo.etapes(q), dessiner: function (g) { P.nommer(g, t.points, q.lettres); } });
    },
    aide: function (zone) { MEP.aires5.aideHauteurs(zone); zone.append(MEP.aires.p('Pose un côté de l’angle droit de l’équerre sur la base. Fais-la glisser jusqu’au sommet opposé, trace la hauteur, puis mesure-la avec la règle.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
