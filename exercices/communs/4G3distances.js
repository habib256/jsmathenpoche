/*
 * exercices/communs/4G3distances.js — distances à des droites : tirages, mesures et parallèles (chapitre 4G3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const Q = MEP.q3 = MEP.q3 || {};
  const G = MEP.g3 = MEP.g3 || {};

  // Choisit la place du nom de chaque droite [p, cap, nom] : loin des autres droites, des points et des autres noms.
  Q.etiqueter = function (lignes, points) {
    const places = [];
    return lignes.map(function (l, i) {
      let choix = null, mieux = -1;
      [0, 1].forEach(function (fin) { [1, -1].forEach(function (cote) {
        const p = Q.nomDroite(l[0], l[1], fin, cote);
        if (p[0] < 20 || p[0] > 700 || p[1] < 14 || p[1] > 406) return;
        const d = Math.min.apply(null, lignes.map(function (m, j) { return j === i ? 60 : Q.ecart(p, m[0], MEP.polaire(m[0][0], m[0][1], 100, m[1])) * 1.5; }).concat((points || []).map(function (x) { return G.distance(x, p); }), places.map(function (x) { return G.distance(x, p); })));
        if (d > mieux) { mieux = d; choix = [l[0], l[1], l[2], fin, cote]; }
      }); });
      if (!choix) return l;
      places.push(Q.nomDroite(choix[0], choix[1], choix[3], choix[4]));
      return choix;
    });
  };
  Q.surLigne = function (l) { return [l[0], MEP.polaire(l[0][0], l[0][1], 100, l[1])]; }; // deux points d'une droite [p, cap]
  Q.donneesDroites = function (lignes, points) { return Q.etiqueter(lignes, points).map(Q.donneeDroite); };

  // Droites (d1), (d2)… à des distances entières en millimètres du point M ; zero : rang de la droite qui passe par M, ou -1.
  Q.tirerDistances = function (alea, n, zero) {
    for (;;) {
      const M = [360 + alea.entier(-110, 110), 210 + alea.entier(-50, 50)], lignes = [], d = [];
      const depart = alea.entier(0, 359);
      for (let i = 0; i < n; i++) {
        const cap = depart + i * 120 + (n > 1 ? alea.entier(-28, 28) : 0), mm = i === zero ? 0 : alea.entier(24, 52), H = Q.polaire(M, 3 * mm, cap);
        lignes.push([H, (cap + 90) % 180, n > 1 ? '(d' + (i + 1) + ')' : '(d)']);
        d.push(mm);
      }
      if (!G.dedans(lignes.map(function (l) { return l[0]; }), 34)) continue;
      if (d.some(function (v, i) { return d.some(function (w, j) { return i < j && Math.abs(v - w) < 4; }); })) continue;
      if (lignes.some(function (l, i) { return lignes.some(function (m, j) { return i < j && Math.abs(MEP.geo.ecartAngle(l[1], m[1], 180)) < 28; }); })) continue;
      return { M: M, lignes: lignes, d: d };
    }
  };
  Q.lireDistance = function (q, r, i) { // mesure à la règle : à moins de 0,15 cm, comme dans l'original
    const code = Q.jugerNombre(r.texte, q.d[i] * 10, q.d[i] ? 15 : 0);
    if (code !== 'faux') return code;
    return q.d.some(function (v, j) { return j !== i && Q.jugerNombre(r.texte, v * 10, 11) === 'juste'; }) ? 'autre' : 'faux';
  };
  // Équerre puis règle entre p et son projeté H sur la droite l.
  Q.etapesMesure = function (p, l, nomP, mm) {
    const u = Q.surLigne(l), H = Q.pied(p, u[0], u[1]), long = MEP.polaire(H[0], H[1], 60, l[1]);
    return [{ texte: 'On aligne un côté de l’angle droit de l’équerre avec ' + l[2] + ' et on la fait glisser jusqu’à ' + nomP + ' : on trouve la perpendiculaire à ' + l[2] + ' passant par ' + nomP + '.', instruments: { equerre: G.equerre(H, long, p) }, objets: [G.seg(p, H, 'equerre')] },
      { texte: 'On mesure sur cette perpendiculaire, entre ' + nomP + ' et ' + l[2] + ' : ' + Q.cm(mm) + '.', cacher: ['equerre'], instruments: { regle: G.regle(p[0] <= H[0] ? p : H, p[0] <= H[0] ? H : p) } }];
  };

  // Quadrillage de la feuille : carreaux de 0,5 cm, et l'échelle.
  Q.grille = function (svg) {
    let t = '';
    for (let x = 0; x <= 720; x += 15) t += 'M' + x + ' 0V420';
    for (let y = 0; y <= 420; y += 15) t += 'M0 ' + y + 'H720';
    MEP.svg('path', { d: t, fill: 'none', stroke: '#b9c6d3', 'stroke-width': 1 }, svg);
  };
  Q.echelle = function (svg, p) {
    MEP.svg('path', { 'class': 'trait', d: 'M' + p[0] + ' ' + (p[1] - 5) + 'v10m0-5h30m0-5v10' }, svg);
    G.ecrire([p[0] + 58, p[1]], Q.cm(10), svg);
  };

  /* ---------- Parallèles à une distance donnée ---------- */

  // Droite [p, cap] ; decale(l, mm) : deux points de la parallèle située à mm millimètres (signe : le côté).
  Q.parallele = function (l, mm) { const p = MEP.polaire(l[0][0], l[0][1], 3 * mm, l[1] + 90); return [MEP.polaire(p[0], p[1], -75, l[1]), MEP.polaire(p[0], p[1], 75, l[1])]; };
  Q.etapesParallele = function (l, mm, deja) {
    const t = Q.parallele(l, mm), u = Q.surLigne(l), etapes = [];
    (deja ? [[deja, 0], [t[0], 1]] : [[t[0], 0], [t[1], 1]]).forEach(function (c, i) {
      if (deja && i === 0) return;
      const H = Q.pied(c[0], u[0], u[1]), v = MEP.polaire(H[0], H[1], 60, l[1]);
      etapes.push({ texte: (i && !deja ? 'On recommence plus loin' : 'Avec l’équerre, on trace une perpendiculaire à ' + l[2]) + '.', cacher: ['regle'], instruments: { equerre: G.equerre(H, v, c[0]) }, objets: [G.seg(H, MEP.polaire(H[0], H[1], 3 * Math.abs(mm) + 12, MEP.direction(H, c[0])), 'equerre')] },
        { texte: 'Sur cette perpendiculaire, on marque le point situé à ' + Q.cm(Math.abs(mm)) + ' de ' + l[2] + '.', cacher: ['equerre'], instruments: { regle: G.regle(H, c[0]) }, objets: [{ type: 'point', p: c[0] }] });
    });
    const a = deja && G.distance(deja, t[0]) > 40 ? deja : t[1];
    return etapes.concat({ texte: 'La droite qui passe par ces deux points est parallèle à ' + l[2] + ' : tous ses points sont à ' + Q.cm(Math.abs(mm)) + ' de ' + l[2] + '.', cacher: ['regle', 'equerre'], objets: [G.droite(t[0], a)] });
  };
  // Autour du centre de la feuille : la droite principale est décalée, pour que ses parallèles tiennent aussi.
  Q.tirerDroite = function (alea, d, nom, deux) {
    for (;;) {
      const cap = alea.entier(0, 179), m = [360 + alea.entier(-60, 60), 210 + alea.entier(-20, 20)], l = [m, cap, nom], t = Q.parallele(l, d), u = Q.parallele(l, -d);
      if (G.dedans(deux ? t.concat(u) : t, 34)) return l;
    }
  };
  // Nom d'un point p loin des droites données [[p, cap]…] et des cercles [{ c, r }…].
  Q.lettreLoin = function (p, lignes, cercles) {
    let choix = [16, -16], mieux = -1;
    for (let a = 0; a < 360; a += 15) {
      const v = MEP.polaire(0, 0, 23, a), r = [p[0] + v[0], p[1] + v[1]], d = Math.min.apply(null, lignes.map(function (l) { const u = Q.surLigne(l); return Q.ecart(r, u[0], u[1]); }).concat((cercles || []).map(function (k) { return Math.abs(G.distance(k.c, r) - k.r); })));
      if (d > mieux && G.dedans([r], 14)) { mieux = d; choix = v; }
    }
    return choix;
  };
  // Mesure affichée au-dessus de la feuille : « C à (d1) : 2,8 cm ». l : droite [p, cap, nom].
  Q.direEcart = function (nom, p, l) { return nom + ' à ' + l[2] + ' : ' + Q.lu(Q.ecart(p, l[0], Q.surLigne(l)[1])); };
  Q.nombre = function (mm) { return MEP.decimal(mm, 1).texte(); };
  Q.OUTILS_DISTANCE = { outils: ['crayon', 'gomme', 'regle', 'equerre'], modes: ['droite', 'point', 'segment'] };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
