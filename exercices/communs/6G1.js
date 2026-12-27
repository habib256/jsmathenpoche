/*
 * exercices/communs/6G1.js — outils partagés du chapitre 6G1 (points, droites, segments, cercle)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g1 = MEP.g1 = {};
  const VERT = '#1d6b32', ROUGE = '#7f0a0d';
  const dist = g1.dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };

  /* ---------- Calculs ---------- */

  // Projeté de p sur la droite (ab), et rang sur [ab] : 0 en a, 1 en b.
  g1.rang = function (p, a, b) { return ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / Math.pow(dist(a, b), 2); };
  g1.sur = function (a, b, t) { return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
  g1.versSegment = function (p, a, b) { return dist(p, g1.sur(a, b, Math.max(0, Math.min(1, g1.rang(p, a, b))))); };
  g1.versDroite = function (p, a, b) { return dist(p, g1.sur(a, b, g1.rang(p, a, b))); };
  g1.croisement = function (l, m) { // point commun à deux droites données chacune par deux points
    const u = [l[1][0] - l[0][0], l[1][1] - l[0][1]], v = [m[1][0] - m[0][0], m[1][1] - m[0][1]], d = u[0] * v[1] - u[1] * v[0];
    if (Math.abs(d) < 1e-9) return null;
    return g1.sur(l[0], l[1], ((m[0][0] - l[0][0]) * v[1] - (m[0][1] - l[0][1]) * v[0]) / d);
  };
  // Partie d'une droite visible dans le cadre [x0, y0, x1, y1].
  g1.couper = function (a, b, c) {
    let t0 = -1e9, t1 = 1e9;
    [0, 1].forEach(function (k) {
      const d = b[k] - a[k];
      if (Math.abs(d) < 1e-9) return;
      const u = (c[k] - a[k]) / d, v = (c[k + 2] - a[k]) / d;
      t0 = Math.max(t0, Math.min(u, v));
      t1 = Math.min(t1, Math.max(u, v));
    });
    return [g1.sur(a, b, t0), g1.sur(a, b, t1)];
  };
  // n entiers de min à max, deux à deux distants d'au moins « ecart ».
  g1.ecartes = function (alea, n, min, max, ecart) {
    for (;;) {
      const l = [];
      for (let essai = 0; l.length < n && essai < 200; essai++) {
        const v = alea.entier(min, max);
        if (l.every(function (w) { return Math.abs(v - w) >= ecart; })) l.push(v);
      }
      if (l.length === n) return l;
    }
  };

  /* ---------- Place des noms : le plus loin possible de ce qui est déjà dessiné ---------- */

  // obstacles : { a, b } segment, { p } point, { c, r } cercle ; loin : distance qui suffit
  const ecartement = function (p, obstacles, loin) {
    return obstacles.reduce(function (m, o) {
      return Math.min(m, o.p ? dist(p, o.p) : o.c ? Math.abs(dist(p, o.c) - o.r) : g1.versSegment(p, o.a, o.b));
    }, loin);
  };
  g1.placer = function (candidats, obstacles, cadre, loin) {
    let mieux = -1, choix = candidats[0];
    candidats.forEach(function (p) {
      if (cadre && (p[0] < cadre[0] + 14 || p[0] > cadre[2] - 14 || p[1] < cadre[1] + 14 || p[1] > cadre[3] - 14)) return;
      const e = ecartement(p, obstacles, loin || 40);
      if (e > mieux + 0.01) { mieux = e; choix = p; }
    });
    return choix;
  };
  // Nom d'un point : autour de lui, à la distance r.
  g1.autour = function (p, r) {
    const l = [];
    [-90, -60, -120, -45, -135, -30, -150, 0, 180, 30, 150, 45, 135, 60, 120, 90, -15, 15, -165, 165, -75, 75, -105, 105].forEach(function (d) {
      const a = d * Math.PI / 180;
      l.push([p[0] + r * Math.cos(a), p[1] + r * Math.sin(a)]);
    });
    return l;
  };
  // Nom d'une droite : le long du trait, d'un côté ou de l'autre, plutôt vers les bouts.
  g1.leLong = function (a, b, r) {
    const l = [], n = [-(b[1] - a[1]) / dist(a, b) * r, (b[0] - a[0]) / dist(a, b) * r];
    [0.05, 0.95, 0.08, 0.92, 0.12, 0.88, 0.16, 0.84, 0.2, 0.8, 0.27, 0.73, 0.35, 0.65].forEach(function (t) {
      [-1, 1].forEach(function (s) { const p = g1.sur(a, b, t); l.push([p[0] + s * n[0], p[1] + s * n[1]]); });
    });
    return l;
  };

  /* ---------- Textes : (d1) et (C1) avec un indice ---------- */

  const morceaux = function (t) { return t.split(/([dCO]\d)/).filter(Boolean); };
  g1.riche = function (texte) { // liste de textes et de nœuds pour la consigne et l'explication
    return morceaux(texte).reduce(function (l, m) { return l.concat(/^[dCO]\d$/.test(m) ? [m[0], MEP.html('sub', {}, m[1])] : m); }, []);
  };
  g1.ecrire = function (parent, x, y, texte, attributs) {
    const e = MEP.svg('text', Object.assign({ 'class': 'lettre', x: x, y: y, dy: '.35em' }, attributs), parent, '');
    remplir(e, texte);
    return e;
  };
  const remplir = function (e, texte) {
    morceaux(texte).forEach(function (m) {
      if (!/^[dCO]\d$/.test(m)) { e.append(m); return; }
      e.append(m[0]);
      MEP.svg('tspan', { 'font-size': '70%', dy: '.3em' }, e, m[1]);
      const suite = MEP.svg('tspan', { dy: '-.21em' }, e, '');
      suite.append(String.fromCharCode(8203));
    });
  };
  // Les noms écrits par le plan de travail reçoivent aussi leur indice.
  g1.indices = function (zone) {
    [].forEach.call(zone.querySelectorAll('text.lettre'), function (e) {
      const t = e.textContent;
      if (/[dCO]\d/.test(t)) { e.textContent = ''; remplir(e, t); }
    });
  };

  /* ---------- Dessin ---------- */

  g1.feuille = function (zone, L, H, etiquette, classe) {
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + L + ' ' + H, 'class': classe || '', role: 'img', 'aria-label': etiquette }, zone);
    return svg;
  };
  g1.cercle = function (parent, c, r, attributs) { return MEP.svg('circle', Object.assign({ cx: c[0], cy: c[1], r: r, 'class': 'trait' }, attributs), parent); };
  // Trait épais de couleur, pour montrer une partie d'une droite.
  g1.surligner = function (parent, a, b, couleur) {
    return MEP.svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: couleur || ROUGE, 'stroke-width': 6, 'stroke-linecap': 'butt' }, parent);
  };
  g1.entourer = function (parent, p, r) { return MEP.svg('circle', { cx: p[0], cy: p[1], r: r || 13, fill: 'none', stroke: VERT, 'stroke-width': 4 }, parent); };
  g1.VERT = VERT;
  g1.ROUGE = ROUGE;
  // Sur le plan de travail, le trait de l'élève est large et rouge : il « repasse » une droite noire.
  g1.repasser = function (zone) { zone.append(MEP.html('style', {}, '.calque-traces .trace,.calque-cours .trace{stroke:#c0282d;stroke-width:6;stroke-opacity:.65}.calque-correction .trace{stroke-width:7;stroke-opacity:.8}')); };

  /* ---------- Repère que l'on place au doigt : toucher, glisser, flèches, loupe ---------- */

  // o : L, H (taille de la feuille), scene (groupe agrandi par la loupe), depart (position de départ),
  //     dessiner(groupe, p) (sinon : une mire), aimants (points où le repère s'arrête)
  g1.pointeur = function (zone, svg, o) {
    const RAYON = 74, ZOOM = 2.4, h = MEP.html, id = 'g1-scene';
    let p = o.depart ? o.depart.slice() : null, bloque = false, prise = null;
    o.scene.setAttribute('id', id);
    const groupe = MEP.svg('g', { 'class': 'repere' }, o.scene);
    const decoupe = MEP.svg('circle', { r: RAYON }, MEP.svg('clipPath', { id: 'g1-decoupe' }, svg));
    const loupe = MEP.svg('g', { visibility: 'hidden', 'pointer-events': 'none' }, svg);
    const vue = MEP.svg('g', { 'clip-path': 'url(#g1-decoupe)' }, loupe);
    MEP.svg('rect', { width: o.L, height: o.H, fill: '#fff' }, vue);
    const copie = MEP.svg('use', {}, vue);
    const bord = MEP.svg('circle', { r: RAYON, fill: 'none', stroke: '#1c2733', 'stroke-width': 3 }, loupe);
    const montrer = function () {
      MEP.vider(groupe);
      groupe.setAttribute('data-position', p ? p.join(' ') : '');
      if (!p) return;
      if (o.dessiner) o.dessiner(groupe, p);
      else MEP.svg('path', { d: 'M' + (p[0] - 20) + ' ' + p[1] + 'h13m14 0h13M' + p[0] + ' ' + (p[1] - 20) + 'v13m0 14v13', fill: 'none', stroke: ROUGE, 'stroke-width': 2.5 }, groupe);
    };
    const agrandir = function (oui) {
      loupe.setAttribute('visibility', oui && p ? 'visible' : 'hidden');
      if (!oui || !p) { copie.removeAttribute('href'); return; }
      const c = [p[0] > o.L / 2 ? RAYON + 3 : o.L - RAYON - 3, RAYON + 3];
      [decoupe, bord].forEach(function (e) { e.setAttribute('cx', c[0]); e.setAttribute('cy', c[1]); });
      copie.setAttribute('href', '#' + id);
      copie.setAttribute('transform', 'translate(' + (c[0] - p[0] * ZOOM) + ' ' + (c[1] - p[1] * ZOOM) + ') scale(' + ZOOM + ')');
    };
    const poser = function (q, libre) {
      p = [Math.max(6, Math.min(o.L - 6, q[0])), Math.max(6, Math.min(o.H - 6, q[1]))].map(function (v) { return Math.round(v * 10) / 10; });
      if (!libre) (o.aimants || []).forEach(function (a) { if (dist(a, q) < 22 && dist(a, q) <= Math.min.apply(null, o.aimants.map(function (b) { return dist(b, q); }))) p = a.slice(); });
      montrer();
    };
    const lieu = function (e) {
      const m = svg.getScreenCTM();
      return [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d];
    };
    svg.addEventListener('pointerdown', function (e) {
      if (bloque || prise) return;
      e.preventDefault();
      const d = lieu(e), pres = p && dist(d, p) < 45;
      prise = { id: e.pointerId, depart: d, ecart: pres ? [p[0] - d[0], p[1] - d[1]] : [0, 0], bouge: false };
      if (svg.setPointerCapture) svg.setPointerCapture(e.pointerId);
      if (!pres) poser(d);
      agrandir(true);
    });
    svg.addEventListener('pointermove', function (e) {
      if (!prise || e.pointerId !== prise.id) return;
      const d = lieu(e);
      if (dist(d, prise.depart) > 5) prise.bouge = true;
      if (prise.bouge) { poser([d[0] + prise.ecart[0], d[1] + prise.ecart[1]]); agrandir(true); }
    });
    const lacher = function (e) {
      if (!prise || e.pointerId !== prise.id) return;
      if (!prise.bouge && !bloque) poser(prise.depart); // un simple appui place le repère sous le doigt
      prise = null;
      agrandir(false);
    };
    svg.addEventListener('pointerup', lacher);
    svg.addEventListener('pointercancel', lacher);
    const bouton = function (texte, nom, clic) { return h('button', { type: 'button', 'class': 'touche', 'aria-label': nom, clic: function () { if (!bloque) clic(); } }, texte); };
    const pas = function (dx, dy) { return function () { if (p) poser([p[0] + dx, p[1] + dy], true); }; };
    zone.append(h('div', { 'class': 'outils', role: 'group', 'aria-label': 'Déplacer un tout petit peu' }, [
      bouton('←', 'Un peu à gauche', pas(-1, 0)), bouton('↑', 'Un peu plus haut', pas(0, -1)), bouton('↓', 'Un peu plus bas', pas(0, 1)), bouton('→', 'Un peu à droite', pas(1, 0)),
      bouton(o.depart ? 'Départ' : 'Effacer', o.depart ? 'Revenir au départ' : 'Effacer le repère', function () { p = o.depart ? o.depart.slice() : null; montrer(); })
    ]));
    montrer();
    return {
      lire: function () { return p ? { x: p[0], y: p[1] } : { x: null, y: null }; },
      poser: function (q) { poser(q, true); },
      bloquer: function () { bloque = true; prise = null; agrandir(false); }
    };
  };

  /* ---------- Droites, demi-droites, segments ---------- */

  g1.noter = function (type, a, b) { return type === 'droite' ? '(' + a + b + ')' : type === 'segment' ? '[' + a + b + ']' : '[' + a + b + ')'; };
  // Lit « [AB) » ; renvoie null si l'écriture ne convient pas. « (BA] » est lu [AB), avec retourne: true.
  g1.lireNotation = function (texte) {
    const m = /^([\[(])(\S)(\S)([\])])$/.exec(texte);
    if (!m || m[2] === m[3]) return null;
    if (m[1] === '(' && m[4] === ']') return { type: 'demi-droite', a: m[3], b: m[2], retourne: true };
    return { type: m[1] === '(' ? 'droite' : m[4] === ']' ? 'segment' : 'demi-droite', a: m[2], b: m[3] };
  };
  // Points nommés d'une ligne (liste ordonnée) qui appartiennent à (ab), [ab] ou [ab).
  g1.appartenant = function (type, a, b, ligne) {
    const i = ligne.indexOf(a), j = ligne.indexOf(b);
    return ligne.filter(function (x, k) { return type === 'droite' || (type === 'segment' ? (k - i) * (k - j) <= 0 : (k - i) * (j - i) >= 0); });
  };

  /* ---------- Exercices « Retrouver le(s) bon(s) point(s) » ---------- */

  // question : { mode: 'et' | 'ou' | '', pris: [[type, a, b], …], sauf: [[type, a, b], …] } ; lignes : listes ordonnées de points
  g1.points = function (question, lignes) {
    const ensemble = function (o) {
      return g1.appartenant(o[0], o[1], o[2], lignes.filter(function (l) { return l.indexOf(o[1]) >= 0 && l.indexOf(o[2]) >= 0; })[0]);
    };
    const pris = question.pris.map(ensemble), sauf = question.sauf.map(ensemble), tous = [];
    lignes.forEach(function (l) { l.forEach(function (x) { if (tous.indexOf(x) < 0) tous.push(x); }); });
    return tous.filter(function (x) {
      const dans = function (e) { return e.indexOf(x) >= 0; };
      return (question.mode === 'et' ? pris.every(dans) : pris.some(dans)) && !sauf.some(dans);
    });
  };
  g1.phrase = function (question, lettres, combien) {
    const n = function (o) { return g1.noter(o[0], lettres[o[1] - 1], lettres[o[2] - 1]); };
    const p = question.pris.map(n), s = question.sauf.map(n);
    return (combien > 1 ? 'Les points nommés qui appartiennent ' : 'Le point nommé qui appartient ')
      + (question.mode === 'et' ? 'à la fois à ' + p.join(' et à ') : 'à ' + p.join(' ou à '))
      + (s.length ? ' mais ' + (combien > 1 ? 'n’appartiennent' : 'n’appartient') + ' pas à ' + s.join(' ni à ') : '');
  };
  // Ce qui est commun à 6G1s3ex3 et 6G1s3ex4 : cases à cocher, messages selon le nombre d'erreurs.
  g1.retrouver = function (exo) {
    const MOTS = ['', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq'];
    return Object.assign({
      essais: 2,
      remarques: { vide: 'Coche ta réponse !' },
      messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', plus: 'Plus de 5 erreurs !' },
      verifier: function (q, r) {
        if (!r || !r.length) return 'vide';
        const bons = exo.solution(q), n = r.filter(function (x) { return bons.indexOf(x) < 0; }).length + bons.filter(function (x) { return r.indexOf(x) < 0; }).length;
        return !n ? 'juste' : MOTS[n] ? 'e' + n : 'plus';
      },
      exemples: function (q) {
        const bons = exo.solution(q), autres = q.lettres.filter(function (x) { return bons.indexOf(x) < 0; }), l = [];
        for (let n = 1; n <= 6; n++) {
          const plus = autres.slice(0, n), moins = bons.slice(0, n - plus.length), r = bons.filter(function (x) { return moins.indexOf(x) < 0; }).concat(plus);
          if (r.length && plus.length + moins.length === n) l.push([r, n > 5 ? 'plus' : 'e' + n]);
        }
        return l;
      },
      consigne: function (q) { return [g1.phrase(q.question, q.lettres, exo.solution(q).length) + (exo.solution(q).length > 1 ? ' sont :' : ' est :')]; },
      explication: function (q) {
        const s = exo.solution(q);
        return (s.length > 1 ? 'Les points cherchés sont ' : 'Le point cherché est ') + (s.length > 1 ? s.slice(0, -1).join(', ') + ' et ' + s[s.length - 1] : s[0]) + '.';
      },
      aide: function (zone) {
        const h = MEP.html, svg = g1.feuille(zone, 460, 74, 'Droite qui passe par les points E, F, G et H, dans cet ordre', 'schema');
        MEP.trait([10, 48], [450, 48], svg);
        ['E', 'F', 'G', 'H'].forEach(function (n, i) { const x = 60 + 110 * i; MEP.svg('path', { 'class': 'trait', d: 'M' + x + ' 41v14' }, svg); MEP.lettre(x, 20, n, svg); });
        zone.append(h('p', {}, 'Représente-toi chaque ligne en la suivant du doigt sur la figure :'),
          h('ul', {}, ['[FG] est un segment : il s’arrête en F et en G ;', '[FG) est une demi-droite : elle part de F, passe par G et continue ;', '(FG) est une droite : elle ne s’arrête ni en F ni en G.'].map(function (t) { return h('li', {}, t); })),
          h('p', {}, '« À la fois à … et à … » : le point doit être sur les deux lignes. « À … ou à … » : il suffit qu’il soit sur l’une des deux. « N’appartiennent pas à » : enlève les points qui sont sur cette ligne.'),
          h('p', {}, 'Exemple : les points qui appartiennent à [FG) mais pas à [EF] sont G et H. F est sur les deux lignes, on l’enlève.'));
      }
    }, exo);
  };

  // Une couleur par cercle, pour le trait et pour le nom : on voit à quel cercle va chaque nom.
  g1.TEINTES = ['#0b4f9e', '#a3340a', '#5b2a91', '#00665c', '#8a0f55'];

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
