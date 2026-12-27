/*
 * figures.js — petits outils de dessin SVG
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};

  MEP.svg = function (balise, attributs, parent, texte) {
    const e = document.createElementNS('http://www.w3.org/2000/svg', balise);
    Object.keys(attributs || {}).forEach(function (n) { e.setAttribute(n, attributs[n]); });
    if (texte !== undefined) e.textContent = texte;
    if (parent) parent.append(e);
    return e;
  };

  // Angles en degrés, comptés dans le sens des aiguilles d'une montre (y vers le bas).
  MEP.polaire = function (x, y, rayon, degres) {
    const a = degres * Math.PI / 180;
    return [x + rayon * Math.cos(a), y + rayon * Math.sin(a)];
  };
  MEP.direction = function (de, vers) { return Math.atan2(vers[1] - de[1], vers[0] - de[0]) * 180 / Math.PI; };

  // Secteur qui marque un angle : part de « depart » et tourne de « balayage » degrés.
  MEP.secteur = function (x, y, rayon, depart, balayage, parent) {
    const p = function (d) { return MEP.polaire(x, y, rayon, d).map(function (v) { return v.toFixed(2); }).join(' '); };
    const arc = 'A' + rayon + ' ' + rayon + ' 0 0 ' + (balayage > 0 ? 1 : 0) + ' ' + p(depart + balayage);
    MEP.svg('path', { 'class': 'secteur', d: 'M' + x + ' ' + y + 'L' + p(depart) + arc + 'Z' }, parent);
    MEP.svg('path', { 'class': 'arc', d: 'M' + p(depart) + arc }, parent);
  };
  MEP.trait = function (a, b, parent) {
    return MEP.svg('line', { 'class': 'trait', x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, parent);
  };
  MEP.croix = function (x, y, parent) {
    MEP.svg('path', { 'class': 'trait', d: 'M' + (x - 4) + ' ' + (y - 4) + 'l8 8m0-8l-8 8' }, parent);
  };
  MEP.lettre = function (x, y, texte, parent) {
    MEP.svg('text', { 'class': 'lettre', x: x, y: y, dy: '.35em' }, parent, texte);
  };

  /* ---------- Noms des points, à la fin d'une correction ---------- */

  // Un nom qui peut bouger porte data-ancre="x y" (son point) ou data-ligne="xa ya xb yb" (la droite qu'il nomme).
  const nombres = function (t) { return t.split(' ').map(Number); };
  const arrondir = function (v) { return Math.round(v * 10) / 10; };
  // Longueur du segment s = [xa, ya, xb, yb] comprise dans la boîte b = [x1, y1, x2, y2] agrandie de m ; -1 s'il n'y passe pas.
  const dansBoite = function (s, b, m) {
    let t0 = 0, t1 = 1;
    for (let i = 0; i < 2; i++) {
      const d = s[i + 2] - s[i], bas = b[i] - m - s[i], haut = b[i + 2] + m - s[i];
      if (Math.abs(d) < 1e-9) { if (bas > 0 || haut < 0) return -1; continue; }
      t0 = Math.max(t0, Math.min(bas / d, haut / d));
      t1 = Math.min(t1, Math.max(bas / d, haut / d));
    }
    return t0 > t1 ? -1 : (t1 - t0) * Math.hypot(s[2] - s[0], s[3] - s[1]);
  };
  // Les segments d'un élément dessiné ; un arc devient une ligne brisée.
  const segmentsDe = function (e) {
    const l = [], n = function (a) { return Number(e.getAttribute(a)) || 0; }, b = e.tagName;
    if (b === 'line') return [[n('x1'), n('y1'), n('x2'), n('y2')]];
    if (b === 'circle') {
      for (let i = 0; i < 40; i++) l.push(MEP.polaire(n('cx'), n('cy'), n('r'), 9 * i).concat(MEP.polaire(n('cx'), n('cy'), n('r'), 9 * i + 9)));
      return l;
    }
    const d = e.getAttribute('d') || '';
    if (/[acqst]/i.test(d)) {
      const long = e.getTotalLength(), pas = Math.max(2, Math.min(400, Math.ceil(long / 7)));
      let p = e.getPointAtLength(0);
      for (let i = 1; i <= pas; i++) {
        const q = e.getPointAtLength(long * i / pas);
        l.push([p.x, p.y, q.x, q.y]);
        p = q;
      }
      return l;
    }
    const mots = d.match(/[a-z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi) || [];
    let i = 0, c = '', p = [0, 0], debut = p;
    while (i < mots.length) {
      if (/^[a-z]$/i.test(mots[i])) c = mots[i++];
      const relatif = c === c.toLowerCase(), g = c.toUpperCase();
      let q;
      if (g === 'Z') q = debut;
      else if (g === 'H') q = [Number(mots[i++]) + (relatif ? p[0] : 0), p[1]];
      else if (g === 'V') q = [p[0], Number(mots[i++]) + (relatif ? p[1] : 0)];
      else { q = [Number(mots[i]) + (relatif ? p[0] : 0), Number(mots[i + 1]) + (relatif ? p[1] : 0)]; i += 2; }
      if (g === 'M') { debut = q; c = relatif ? 'l' : 'L'; } else l.push(p.concat(q));
      p = q;
    }
    return l;
  };
  MEP.segmentsDe = segmentsDe;
  // Boîte de l'encre d'un nom : la hauteur d'une majuscule, sans l'espace que la police laisse au-dessus et au-dessous.
  MEP.boiteNom = function (t) {
    const b = t.getBBox(), y = b.y + b.height / 2, h = b.height * 0.31;
    return [b.x, y - h, b.x + b.width, y + h];
  };

  /*
   * Place chaque nom du côté le plus libre de son point : loin des traits, des arcs, des croix, des autres noms et des bords.
   * Un nom bien placé ne bouge pas. Même dessin, mêmes places : rien n'est tiré au hasard.
   * o : exclure (sélecteur de ce qui ne gêne pas), dessus (groupe où passent, avec un halo blanc, les noms sans place libre).
   * Renvoie la fonction qui remet tous les noms à leur place d'origine.
   */
  MEP.placerNoms = function (feuille, o) {
    const cadre = feuille.viewBox.baseVal, exclus = (o.exclure ? o.exclure + ',' : '') + 'defs,clipPath,[visibility=hidden],[display=none]';
    const garder = function (e) { return !e.closest(exclus); };
    const traits = [], fixes = [], noms = [];
    // Un élément déplacé ou tourné (transform) est ramené dans le repère de la feuille.
    const repere = MEP.svg('g', {}, feuille), versFeuille = repere.getCTM().inverse();
    feuille.removeChild(repere);
    const ramener = function (e, l) {
      if (!e.closest('[transform]')) return l;
      const m = versFeuille.multiply(e.getCTM()), p = function (x, y) { return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; };
      return l.map(function (s) { return p(s[0], s[1]).concat(p(s[2], s[3])); });
    };
    feuille.querySelectorAll('path,line,circle').forEach(function (e) {
      if (!garder(e)) return;
      const s = window.getComputedStyle(e);
      if (s.stroke !== 'none' && s.display !== 'none') ramener(e, segmentsDe(e)).forEach(function (t) { traits.push(t); });
    });
    feuille.querySelectorAll('text').forEach(function (e) {
      if (!garder(e) || !e.textContent) return;
      const boite = MEP.boiteNom(e), ancre = e.getAttribute('data-ancre'), ligne = e.getAttribute('data-ligne');
      if (!ancre && !ligne) {
        const b = ramener(e, [boite])[0];
        fixes.push([Math.min(b[0], b[2]), Math.min(b[1], b[3]), Math.max(b[0], b[2]), Math.max(b[1], b[3])]);
        return;
      }
      const x = Number(e.getAttribute('x')), y = Number(e.getAttribute('y'));
      noms.push({ e: e, x: x, y: y, depart: [x, y], ancre: ancre ? nombres(ancre) : null, ligne: ligne ? nombres(ligne) : null, parent: e.parentNode,
        boite: [boite[0] - x, boite[1] - y, boite[2] - x, boite[3] - y] });
    });
    noms.forEach(function (n) {
      const large = (n.boite[2] - n.boite[0]) / 2, l = n.places = [[n.x, n.y, 0]];
      if (n.ancre) {
        const cap = MEP.direction(n.ancre, n.depart);
        [17, 15, 20, 24, 29, 35].forEach(function (r, i) {
          for (let k = 0; k < 24; k++) {
            const a = cap + (k % 2 ? 15 : -15) * Math.ceil(k / 2), p = MEP.polaire(n.ancre[0], n.ancre[1], r, a);
            l.push([p[0] + Math.max(0, large - 7) * Math.cos(a * Math.PI / 180), p[1], 3 + k / 6 + 4 * i]);
          }
        });
      } else {
        const g = n.ligne, c = MEP.direction([g[0], g[1]], [g[2], g[3]]), ux = Math.cos(c * Math.PI / 180), uy = Math.sin(c * Math.PI / 180);
        const long = (n.x - g[0]) * ux + (n.y - g[1]) * uy, ecart = (n.x - g[0]) * -uy + (n.y - g[1]) * ux, signe = ecart < 0 ? -1 : 1;
        const loin = large * Math.abs(uy) + 7 * Math.abs(ux) + 6;
        [0, 15, -15, 30, -30, 45, -45, 65, -65, 90, -90].forEach(function (d, i) {
          [signe, -signe].forEach(function (s, j) { l.push([g[0] + (long + d) * ux - s * loin * uy, g[1] + (long + d) * uy + s * loin * ux, 3 + i + 2 * j]); });
        });
      }
      n.ici = l[0];
      // Seuls les traits proches comptent.
      const zone = l.reduce(function (b, p) { return [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }, [n.x, n.y, n.x, n.y]);
      n.traits = traits.filter(function (t) { return dansBoite(t, zone, large + 14) >= 0; });
    });
    // Ce qu'une place coûte ; à partir de GENE, le nom touche quelque chose.
    const GENE = 100;
    const cout = function (n, p) {
      const b = [n.boite[0] + p[0], n.boite[1] + p[1], n.boite[2] + p[0], n.boite[3] + p[1]];
      let c = p[2];
      if (b[0] < cadre.x + 3 || b[1] < cadre.y + 3 || b[2] > cadre.x + cadre.width - 3 || b[3] > cadre.y + cadre.height - 3) c += 5 * GENE;
      n.traits.forEach(function (t) {
        const l = dansBoite(t, b, 2.5);
        if (l >= 0) c += GENE + 4 * l; else if (dansBoite(t, b, 5) >= 0) c += 12;
      });
      const voisin = function (v) {
        const e = Math.max(v[0] - b[2], b[0] - v[2], v[1] - b[3], b[1] - v[3]);
        if (e < 1.5) c += 3 * GENE; else if (e < 6) c += 15;
      };
      fixes.forEach(voisin);
      noms.forEach(function (m) {
        if (m === n) return;
        voisin([m.boite[0] + m.ici[0], m.boite[1] + m.ici[1], m.boite[2] + m.ici[0], m.boite[3] + m.ici[1]]);
        // Plus près d'un autre point que du sien : on lirait le mauvais nom.
        if (n.ancre && m.ancre && Math.hypot(m.ancre[0] - n.ancre[0], m.ancre[1] - n.ancre[1]) > 8
          && Math.hypot(m.ancre[0] - p[0], m.ancre[1] - p[1]) < Math.hypot(n.ancre[0] - p[0], n.ancre[1] - p[1]) + 3) c += 40;
      });
      return c;
    };
    for (let tour = 0, change = true; tour < 4 && change; tour++) {
      change = false;
      noms.forEach(function (n) {
        let mieux = n.ici, moins = cout(n, n.ici);
        n.places.forEach(function (p) { const c = p[2] < moins ? cout(n, p) : moins; if (c < moins - 0.01) { moins = c; mieux = p; } });
        if (mieux !== n.ici) { n.ici = mieux; change = true; }
      });
    }
    noms.forEach(function (n) {
      n.e.setAttribute('x', arrondir(n.ici[0]));
      n.e.setAttribute('y', arrondir(n.ici[1]));
      if (cout(n, n.ici) < GENE || !o.dessus) return;
      // Aucune place libre : au-dessus de tout, avec un contour blanc, sans changer d'aspect.
      const s = window.getComputedStyle(n.e);
      let opacite = 1;
      for (let e = n.e; e && e !== feuille; e = e.parentNode) opacite *= Number(window.getComputedStyle(e).opacity);
      n.suivant = n.e.nextSibling;
      n.style = n.e.getAttribute('style') || '';
      n.e.setAttribute('style', 'fill:' + s.fill + ';font-size:' + s.fontSize + ';font-weight:' + s.fontWeight + ';opacity:' + Math.max(opacite, 0.7));
      n.e.classList.add('halo-blanc');
      o.dessus.append(n.e);
    });
    return function () {
      noms.forEach(function (n) {
        n.e.setAttribute('x', n.x);
        n.e.setAttribute('y', n.y);
        if (n.style === undefined) return;
        n.e.setAttribute('style', n.style);
        n.e.classList.remove('halo-blanc');
        n.parent.insertBefore(n.e, n.suivant && n.suivant.parentNode === n.parent ? n.suivant : null);
      });
    };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
