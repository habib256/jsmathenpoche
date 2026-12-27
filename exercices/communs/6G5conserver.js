/*
 * exercices/communs/6G5conserver.js — un triangle et son symétrique, longueurs et angles
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g5 = MEP.g5, L = 900, H = 500, UNITE = 40; // 40 unités du dessin pour 1 cm
  const COTES = g5.COTES = [[0, 1], [1, 2], [2, 0]];
  const CHAMP = [96, 60], ECRIT = [78, 30]; // place d'un champ, d'une mesure imprimée

  const milieu = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  const centre = function (t) { return [0, 1].map(function (k) { return (t[0][k] + t[1][k] + t[2][k]) / 3; }); };
  const boite = function (c, d) { return [c[0] - d[0] / 2, c[1] - d[1] / 2, c[0] + d[0] / 2, c[1] + d[1] / 2]; };
  // Une boîte posée à côté de p, dans la direction u (unitaire), à au moins « marge » de p.
  const pousser = function (p, u, d, marge) { const k = Math.abs(u[0]) * d[0] / 2 + Math.abs(u[1]) * d[1] / 2 + marge; return [p[0] + k * u[0], p[1] + k * u[1]]; };
  const unite = function (v) { const n = Math.hypot(v[0], v[1]); return [v[0] / n, v[1] / n]; };
  g5.placeCote = function (t, i, d) {
    const a = t[COTES[i][0]], b = t[COTES[i][1]], m = milieu(a, b), c = centre(t), n = unite([a[1] - b[1], b[0] - a[0]]), s = (m[0] - c[0]) * n[0] + (m[1] - c[1]) * n[1] > 0 ? 1 : -1;
    return pousser(m, [n[0] * s, n[1] * s], d, 5);
  };
  g5.placeAngle = function (t, i, d) { // à l'extérieur, sur la bissectrice
    const u = unite([t[(i + 1) % 3][0] - t[i][0], t[(i + 1) % 3][1] - t[i][1]]), v = unite([t[(i + 2) % 3][0] - t[i][0], t[(i + 2) % 3][1] - t[i][1]]);
    return pousser(t[i], unite([-u[0] - v[0], -u[1] - v[1]]), d, 9);
  };
  const separees = function (a, b, m) { return a[2] + m <= b[0] || b[2] + m <= a[0] || a[3] + m <= b[1] || b[3] + m <= a[1]; };
  const coupe = function (b, p, q) { // le segment [pq] touche-t-il la boîte ?
    for (let i = 0; i <= 60; i++) { const x = p[0] + (q[0] - p[0]) * i / 60, y = p[1] + (q[1] - p[1]) * i / 60; if (x > b[0] && x < b[2] && y > b[1] && y < b[3]) return true; }
    return false;
  };
  // Boîtes occupées autour d'un triangle.
  const boites = function (t, d, longueurs, angles) {
    return (longueurs ? [0, 1, 2].map(function (i) { return boite(g5.placeCote(t, i, d), d); }) : []).concat(angles ? [0, 1, 2].map(function (i) { return boite(g5.placeAngle(t, i, d), d); }) : []);
  };
  const libres = function (t, l, axe) {
    return l.every(function (b, i) {
      return b[0] > 4 && b[1] > 4 && b[2] < L - 4 && b[3] < H - 4 && l.slice(i + 1).every(function (c) { return separees(b, c, 4); }) && !COTES.some(function (c) { return coupe(b, t[c[0]], t[c[1]]); }) && !coupe([b[0] - 4, b[1] - 4, b[2] + 4, b[3] + 4], axe[0], axe[1]);
    });
  };

  // Q1-4 : le triangle de départ est à gauche de l'axe ; ensuite, à droite.
  g5.tirerConserver = function (numero, alea, longueurs, angles) {
    for (;;) {
      const penche = alea.signe() * alea.entier(3, 9), axe = { a: [L / 2, H / 2], b: g5.arrondi(MEP.polaire(L / 2, H / 2, 200, 90 + penche)), nom: '(d)' };
      const gauche = [1, 2, 3].map(function () { return [alea.entier(40, 390), alea.entier(40, 460)]; });
      if (gauche.some(function (p) { return g5.cote(p, axe) <= 0; })) continue;
      if (g5.hauteur(gauche) < 90) continue;
      const droite = gauche.map(function (p) { return g5.arrondi(g5.sym(p, axe)); }), bouts = g5.bouts(axe, L, H);
      const q = { points: numero < 5 ? gauche : droite, images: numero < 5 ? droite : gauche, axes: [axe], cible: 0 };
      if (!q.points.concat(q.images).every(function (p) { return g5.dedans(p, 34, L, H); })) continue;
      const cotes = COTES.map(function (c) { return g5.dist(q.points[c[0]], q.points[c[1]]); });
      q.millimetres = cotes.map(function (d) { return Math.round(d / UNITE * 10); });
      const mesures = [0, 1, 2].map(function (i) { return Math.round(g5.angle(q.points[(i + 1) % 3], q.points[i], q.points[(i + 2) % 3])); });
      mesures[2] = 180 - mesures[0] - mesures[1];
      q.degres = mesures;
      const proches = function (l, mini) { return l.some(function (v, i) { return l.slice(i + 1).some(function (w) { return Math.abs(v - w) < mini; }); }); };
      if (Math.min.apply(null, mesures) < 25 || proches(mesures, 8) || proches(q.millimetres, 4) || mesures.some(function (m) { return Math.abs(m - 90) < 3; })) continue;
      if (!libres(q.images, boites(q.images, CHAMP, longueurs, angles), bouts) || !libres(q.points, boites(q.points, ECRIT, longueurs, angles), bouts)) continue;
      q.noms = alea.lettres(numero < 3 || numero === 5 || numero === 6 ? 3 : 6);
      q.nomsImages = q.noms.length === 3 ? q.noms.map(function (n) { return n + '’'; }) : q.noms.splice(3);
      q.donne = alea.entier(0, 2);
      return q;
    }
  };
  g5.nomCote = function (noms, i) { return noms[COTES[i][0]] + noms[COTES[i][1]]; };
  g5.nomAngle = function (noms, i) { return noms[(i + 1) % 3] + noms[i] + noms[(i + 2) % 3]; };
  g5.ecrireCm = function (mm) { return (mm % 10 ? MEP.decimal(mm, 1) : MEP.decimal(mm / 10, 0)).texte(); };

  // ecrits : { cotes: { rang: texte }, angles: { rang: texte } } sur le triangle de départ ; champs : { cotes: { rang: champ }, angles: … } sur son image.
  g5.dessinerConserver = function (zone, q, ecrits, champs, arcs) {
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + L + ' ' + H, 'class': 'figure', style: 'width:100%;display:block', role: 'img', 'aria-label': 'Le triangle ' + q.noms.join('') + ' et son symétrique ' + q.nomsImages.join('') + ' par rapport à l’axe (d)' }, zone);
    const b = g5.bouts(q.axes[0], L, H), occupe = [];
    MEP.trait(b[0], b[1], svg).setAttribute('style', 'stroke-dasharray:18 5 4 5');
    // Milieu de l'arc d'un angle : les noms l'évitent.
    const arcMilieu = function (t, i) { const u = unite([t[(i + 1) % 3][0] - t[i][0], t[(i + 1) % 3][1] - t[i][1]]), v = unite([t[(i + 2) % 3][0] - t[i][0], t[(i + 2) % 3][1] - t[i][1]]), w = unite([u[0] + v[0], u[1] + v[1]]); return [t[i][0] + 24 * w[0], t[i][1] + 24 * w[1]]; };
    const angle = function (t, i) {
      const d = MEP.direction(t[i], t[(i + 1) % 3]), e = ((MEP.direction(t[i], t[(i + 2) % 3]) - d) % 360 + 540) % 360 - 180;
      MEP.secteur(t[i][0], t[i][1], 26, d, e, svg);
    };
    (arcs ? arcs.points : []).forEach(function (i) { angle(q.points, i); });
    (arcs ? arcs.images : []).forEach(function (i) { angle(q.images, i); });
    [q.points, q.images].forEach(function (t) { COTES.forEach(function (c) { MEP.trait(t[c[0]], t[c[1]], svg); }); });
    Object.keys(ecrits.cotes || {}).forEach(function (i) { const c = g5.placeCote(q.points, +i, ECRIT); occupe.push(boite(c, ECRIT)); MEP.lettre(c[0], c[1], ecrits.cotes[i], svg); });
    Object.keys(ecrits.angles || {}).forEach(function (i) { const c = g5.placeAngle(q.points, +i, ECRIT); occupe.push(boite(c, ECRIT)); MEP.lettre(c[0], c[1], ecrits.angles[i], svg); });
    if (ecrits.image) ecrits.image.forEach(function (e) { occupe.push(boite(e[0], ECRIT)); MEP.lettre(e[0][0], e[0][1], e[1], svg); });
    const poses = [];
    Object.keys(champs.cotes || {}).forEach(function (i) { poses.push([champs.cotes[i], g5.placeCote(q.images, +i, CHAMP)]); });
    Object.keys(champs.angles || {}).forEach(function (i) { poses.push([champs.angles[i], g5.placeAngle(q.images, +i, CHAMP)]); });
    poses.forEach(function (p) {
      occupe.push(boite(p[1], CHAMP));
      const f = p[0].querySelector ? p[0].querySelector('.champ') : null;
      if (f) { f.style.minWidth = '74px'; f.style.paddingLeft = f.style.paddingRight = '4px'; }
      MEP.surFigure(svg, p[0], p[1][0], p[1][1]);
    });
    const points = q.points.concat(q.images).map(function (p, i) { return { p: p, nom: q.noms.concat(q.nomsImages)[i] }; });
    const n = g5.noms({ L: L, H: H, points: points, droites: [q.axes[0]], reserves: arcs ? arcs.points.map(function (i) { return arcMilieu(q.points, i); }).concat(arcs.images.map(function (i) { return arcMilieu(q.images, i); })) : [], traits: [q.points, q.images].reduce(function (l, t) { return l.concat(COTES.map(function (c) { return [t[c[0]], t[c[1]]]; })); }, []), boites: occupe });
    points.forEach(function (p, i) { MEP.lettre(n.points[i][0], n.points[i][1], p.nom, svg); });
    MEP.lettre(n.droites[0][0], n.droites[0][1], '(d)', svg);
    return svg;
  };
  // Correction : chaque réponse barrée se range à côté de sa case, là où rien n'est dessiné (ni trait, ni nom, ni mesure, ni autre case).
  g5.rangerBarrees = function (svg, q) {
    const cadre = svg.parentNode, barrees = [].map.call(cadre.querySelectorAll('.ancienne'), function (s) {
      const e = s.parentNode, c = e.querySelector('.champ');
      s.style.cssText = 'position:static;display:block;margin:0';
      return { champ: c, pose: MEP.surFigure(svg, s, 0, 0), s: s };
    });
    const ranger = function () {
      const m = svg.getScreenCTM();
      if (!m || !m.a) return;
      const place = function (e) { const r = e.getBoundingClientRect(); return [(r.left - m.e) / m.a, (r.top - m.f) / m.d, (r.right - m.e) / m.a, (r.bottom - m.f) / m.d]; };
      const champs = [].slice.call(cadre.querySelectorAll('.champ')), occupe = champs.map(place).concat([].map.call(svg.querySelectorAll('text'), place));
      const traits = [q.points, q.images].reduce(function (l, t) { return l.concat(COTES.map(function (c) { return [t[c[0]], t[c[1]]]; })); }, [g5.bouts(q.axes[0], L, H)]);
      const dans = function (p, t) { const s = COTES.map(function (c) { return g5.cote(p, { a: t[c[0]], b: t[c[1]] }) > 0; }); return s[0] === s[1] && s[1] === s[2]; };
      const vers = function (b, c) { return Math.hypot(Math.max(0, b[0] - c[2], c[0] - b[2]), Math.max(0, b[1] - c[3], c[1] - b[3])); };
      barrees.forEach(function (x) {
        const t = place(x.s), d = [t[2] - t[0], t[3] - t[1]], c = place(x.champ), autres = champs.filter(function (e) { return e !== x.champ; }).map(place);
        const libre = function (p, proche) {
          const b = boite(p, d), large = [b[0] - 3, b[1] - 3, b[2] + 3, b[3] + 3];
          return b[0] > 2 && b[1] > 2 && b[2] < L - 2 && b[3] < H - 2 && occupe.every(function (o) { return separees(b, o, 3); }) && !traits.some(function (s) { return coupe(large, s[0], s[1]); })
            && !dans(p, q.points) && !dans(p, q.images) && (!proche || autres.every(function (o) { return vers(b, o) > vers(b, c); }));
        };
        let ou = null;
        // D'abord plus près de sa case que des autres ; s'il n'y a pas la place (plusieurs réponses barrées), au plus près.
        [true, false].forEach(function (proche) { for (let e = 4; e <= 120 && !ou; e += 4) {
          const l = [], X = (c[2] - c[0] + d[0]) / 2 + e, Y = (c[3] - c[1] + d[1]) / 2 + e, o = [(c[0] + c[2]) / 2, (c[1] + c[3]) / 2];
          for (let k = 0; k <= 10; k++) [k / 10, -k / 10].forEach(function (f) { l.push([o[0] + X, o[1] + f * Y], [o[0] - X, o[1] + f * Y], [o[0] + f * X, o[1] + Y], [o[0] + f * X, o[1] - Y]); });
          ou = l.filter(function (p) { return libre(p, proche); })[0] || null;
          if (ou) x.pose.setAttribute('data-libre', proche ? 'proche' : 'loin');
        } });
        if (!ou) { // petit écran très chargé : l'endroit libre le plus proche de toute la feuille
          const l = [], o = [(c[0] + c[2]) / 2, (c[1] + c[3]) / 2];
          for (let i = 0; i <= L; i += 5) for (let j = 0; j <= H; j += 5) l.push([i, j]);
          l.sort(function (a, b) { return g5.dist(a, o) - g5.dist(b, o); });
          ou = l.filter(function (p) { return libre(p, false); })[0] || null;
          x.pose.setAttribute('data-libre', ou ? 'loin' : 'non');
        }
        x.pose.setAttribute('data-x', ou ? ou[0] : (c[0] + c[2]) / 2);
        x.pose.setAttribute('data-y', ou ? ou[1] : c[3] + d[1] / 2);
        if (ou) occupe.push(boite(ou, d));
      });
      cadre.placer();
    };
    ranger();
    if (barrees.length) window.addEventListener('resize', ranger);
  };
  // Aide : toujours la même figure, avec d'autres noms.
  g5.aideConserver = function (zone, longueurs, angles) {
    const axe = { a: [450, 250], b: [440, 450], nom: '(d)' }, points = [[120, 400], [330, 330], [200, 110]], q = { points: points, images: points.map(function (p) { return g5.arrondi(g5.sym(p, axe)); }), axes: [axe], noms: ['R', 'S', 'T'], nomsImages: ['R’', 'S’', 'T’'] };
    const d = MEP.html('div', { style: 'max-width:520px;margin:0 auto' });
    zone.append(d);
    const image = (longueurs ? [[g5.placeCote(q.images, 0, ECRIT), '5,5 cm']] : []).concat(angles ? [[g5.placeAngle(q.images, 2, ECRIT), '37°']] : []);
    const svg = g5.dessinerConserver(d, q, { cotes: longueurs ? { 0: '5,5 cm' } : {}, angles: angles ? { 2: '37°' } : {}, image: image }, {}, angles ? { points: [2], images: [2] } : null);
    svg.setAttribute('class', 'schema');
    g5.puces(zone, ['Cherche d’abord les sommets qui vont ensemble : R et R’, S et S’, T et T’ sont symétriques.']
      .concat(longueurs ? ['Un segment et son symétrique ont la même longueur : RS = R’S’ = 5,5 cm.'] : [], angles ? ['Un angle et son symétrique ont la même mesure : l’angle de sommet T et l’angle de sommet T’ mesurent 37°.'] : []));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
