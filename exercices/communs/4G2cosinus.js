/*
 * exercices/communs/4G2cosinus.js — calculs avec le cosinus et Pythagore du chapitre 4G2
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const T = MEP.t4 = MEP.t4 || {};
  const NB = String.fromCharCode(160);

  T.modulesCos = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus'];
  T.f = function (texte, champ) { return MEP.formule(texte, champ); };
  T.ligne = function (contenu) { return MEP.html('span', { style: 'display:block' }, contenu); };
  T.arrondiSaisi = function (calcul, rang) { return MEP.saisi(MEP.arrondiReel(calcul, rang)); };
  // Tirage sans ambiguïté : la valeur est loin du milieu de deux arrondis.
  T.net = function (calcul, rang) { return MEP.loinDuMilieu(calcul, rang); };

  /* Champs : attendus = { nom: { calcul, rang } | { noms: ['AB', 'BA'] } | { valeur: 'rectangle' } }.
   * Renvoie { code, fautes: [noms des champs faux], codes }. */
  T.controler = function (r, attendus) {
    const noms = Object.keys(attendus), lu = r || {}, vides = noms.filter(function (n) { return !lu[n]; }).length, fautes = [], codes = {};
    if (vides) return { code: vides === noms.length ? 'vide' : 'incomplet', fautes: [], codes: codes };
    let ecriture = '';
    noms.forEach(function (n) {
      const a = attendus[n];
      let c;
      if (a.noms) c = a.noms.indexOf(lu[n]) >= 0 ? 'juste' : 'faux';
      else if (a.valeur) c = lu[n] === a.valeur ? 'juste' : 'faux';
      else c = MEP.comparerReels(lu[n], a.calcul, { forme: 'arrondie', rang: a.rang });
      codes[n] = c;
      if (c === 'ecriture' || c === 'zeros') ecriture = c; else if (c !== 'juste') fautes.push(n);
    });
    return { code: ecriture || (fautes.length ? 'faux' : 'juste'), fautes: fautes, codes: codes };
  };

  /* ---------- Dessin ---------- */

  // Arc et mesure de l'angle BAC (sommet : le deuxième point), le texte sur la bissectrice.
  T.angle = function (svg, a, s, b, texte, rayon) {
    const d1 = MEP.direction(s, a), e = ((MEP.direction(s, b) - d1 + 540) % 360 + 360) % 360 - 180, r = rayon || 34;
    const p = MEP.polaire(s[0], s[1], r, d1), q = MEP.polaire(s[0], s[1], r, d1 + e);
    MEP.svg('path', { 'class': 'arc', fill: 'none', d: 'M' + T.arrondi(p).join(' ') + 'A' + r + ' ' + r + ' 0 0 ' + (e > 0 ? 1 : 0) + ' ' + T.arrondi(q).join(' ') }, svg);
    const loin = Math.max(r + 24, 21 / Math.tan(Math.abs(e) * Math.PI / 360) + 14), t = MEP.polaire(s[0], s[1], loin, d1 + e / 2);
    if (texte) MEP.g3.ecrire(t, texte, svg);
  };
  // Longueur écrite à côté du segment [ab], à l'opposé du point c.
  T.cotePlace = function (svg, a, b, c, texte) { if (texte) MEP.g3.ecrire(MEP.g3.aCote(a, b, c, 14 + 12 * texte.length, 26, 7), texte, svg); };
  // Droite (ab), prolongée de d de chaque côté ; nom écrit au bout, du côté de b.
  T.droite = function (svg, a, b, d1, d2, nom, decal) {
    const c = MEP.direction(a, b), p = MEP.polaire(a[0], a[1], -d1, c), q = MEP.polaire(b[0], b[1], d2, c), v = decal || T.cote(a, b, 20), m = MEP.polaire(q[0], q[1], -22, c);
    MEP.svg('path', { 'class': 'trait', d: 'M' + T.arrondi(p).join(' ') + 'L' + T.arrondi(q).join(' ') }, svg);
    if (nom) MEP.g3.ecrire([m[0] + v[0], m[1] + v[1]], nom, svg);
  };
  T.cercle = function (svg, o, r) { MEP.svg('circle', { 'class': 'trait', cx: o[0].toFixed(1), cy: o[1].toFixed(1), r: r.toFixed(1), fill: 'none' }, svg); };
  T.tourner = function (P, degres) {
    const r = {}, c = Math.cos(degres * Math.PI / 180), s = Math.sin(degres * Math.PI / 180);
    Object.keys(P).forEach(function (k) { r[k] = [P[k][0] * c - P[k][1] * s, P[k][0] * s + P[k][1] * c]; });
    return r;
  };
  // Figure mise au cadre ; ronds : [[centre, rayon]], leurs bords doivent aussi tenir. Renvoie { P, k } (k : pixels par unité).
  T.cadrer = function (P, ronds, cadre) {
    const noms = Object.keys(P), pts = noms.map(function (n) { return P[n]; }), t = pts.slice();
    (ronds || []).forEach(function (o) { t.push([P[o[0]][0] - o[1], P[o[0]][1] - o[1]], [P[o[0]][0] + o[1], P[o[0]][1] + o[1]]); });
    const f = MEP.g3.cadrer(t, cadre), r = {}, a = t.length - 1;
    noms.forEach(function (n, i) { r[n] = f[i]; });
    let k = 0;
    for (let i = 0; i < a; i++) for (let j = i + 1; j <= a; j++) { const d = MEP.g3.distance(t[i], t[j]); if (d > k) k = d; }
    let l = 0;
    for (let i = 0; i < a; i++) for (let j = i + 1; j <= a; j++) { const d = MEP.g3.distance(f[i], f[j]); if (d > l) l = d; }
    return { P: r, k: l / k };
  };
  T.enCm = function (v) { return v + NB + 'cm'; };
  T.CALCULATRICE = { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
