/*
 * figure-dynamique-ecran.js — figure dynamique à l’écran : points que l’on tire, mesures, relevés, grandeurs réglables
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Chargé par figure-dynamique.js. Options et exemples : guide-composants/figure-dynamique.md.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  const I = MEP.figureInterne = MEP.figureInterne || {}, BORD = 12, PORTEE = 42;
  const TOUCHES = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  const FLECHES = [['◄', 'la gauche', -1, 0], ['►', 'la droite', 1, 0], ['▲', 'le haut', 0, -1], ['▼', 'le bas', 0, 1]];
  const n2 = function (v) { return Math.round(v * 100) / 100; };
  const mouvementReduit = function () { return !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /* ---------- Dessin ---------- */

  // Partie visible d'une droite ou d'une demi-droite : [a, b], ou null. m : marge laissée au bord de la feuille.
  const visible = I.visible = function (o, m) {
    const d = [o.b[0] - o.a[0], o.b[1] - o.a[1]], haut = [I.LARGE - m, I.HAUTE - m];
    let t0 = o.type === 'droite' ? -1e6 : 0, t1 = o.type === 'segment' ? 1 : 1e6;
    if (o.type === 'segment' && !m) return [o.a, o.b, 0, 1];
    for (let i = 0; i < 2; i++) {
      if (Math.abs(d[i]) < 1e-9) { if (o.a[i] < m || o.a[i] > haut[i]) return null; continue; }
      const u = (m - o.a[i]) / d[i], v = (haut[i] - o.a[i]) / d[i];
      t0 = Math.max(t0, Math.min(u, v));
      t1 = Math.min(t1, Math.max(u, v));
    }
    return t0 < t1 ? [I.lieu(o, t0), I.lieu(o, t1), t0, t1] : null;
  };
  const chemin = function (o) {
    if (I.estLigne(o)) { const b = visible(o, 0); return b ? 'M' + n2(b[0][0]) + ' ' + n2(b[0][1]) + 'L' + n2(b[1][0]) + ' ' + n2(b[1][1]) : ''; }
    if (o.type === 'polygone') return 'M' + o.points.map(function (p) { return n2(p[0]) + ' ' + n2(p[1]); }).join('L') + 'Z';
    const p = function (t) { const q = I.lieu(o, t); return n2(q[0]) + ' ' + n2(q[1]); }, r = n2(o.rayon);
    if (o.type === 'cercle') return 'M' + p(0) + 'A' + r + ' ' + r + ' 0 0 1 ' + p(180) + 'A' + r + ' ' + r + ' 0 0 1 ' + p(360);
    return 'M' + p(o.depart) + 'A' + r + ' ' + r + ' 0 ' + (Math.abs(o.balayage) > 180 ? 1 : 0) + ' ' + (o.balayage > 0 ? 1 : 0) + ' ' + p(o.depart + o.balayage);
  };
  // Les segments d'un objet, pour écarter les noms.
  const obstacles = function (o) {
    if (I.estLigne(o)) { const b = visible(o, 0); return b ? [[b[0], b[1]]] : []; }
    if (o.type === 'polygone') return o.points.map(function (p, i) { return [p, o.points[(i + 1) % o.points.length]]; });
    if (!I.estRond(o)) return [];
    const l = [], d = o.type === 'arc' ? o.depart : 0, b = o.type === 'arc' ? o.balayage : 360;
    for (let i = 0; i < 24; i++) l.push([I.lieu(o, d + b * i / 24), I.lieu(o, d + b * (i + 1) / 24)]);
    return l;
  };
  const ecart = function (p, s) {
    const ux = s[1][0] - s[0][0], uy = s[1][1] - s[0][1], n = ux * ux + uy * uy, t = n ? Math.max(0, Math.min(1, ((p[0] - s[0][0]) * ux + (p[1] - s[0][1]) * uy) / n)) : 0;
    return Math.hypot(p[0] - s[0][0] - t * ux, p[1] - s[0][1] - t * uy);
  };
  const ecrire = function (parent, x, y, t, classe) { return MEP.svg('text', { 'class': classe || 'lettre', x: n2(x), y: n2(y), dy: '.35em' }, parent, t); };
  const siVrai = function (s, g, vus) { return s === undefined || (typeof s === 'string' ? s[0] === '!' ? !vus[s.slice(1)] : !!vus[s] : !!s(g)); };
  const styles = function (o) { return [].concat(o.style || []).map(function (s) { return ' fd-' + s; }).join(''); };

  // Dessine la figure g. v : { memoire (caps des noms), vus (boutons « montrer »), mobiles, choisi, eleve, marques (objets à épaissir), correction }
  const dessiner = I.dessiner = function (groupe, d, objets, g, v) {
    const calques = ['fond', 'traits', 'points', 'noms'].map(function (n) { return MEP.svg('g', { 'class': 'fd-' + n }, groupe); });
    const fond = calques[0], traits = calques[1], points = calques[2], noms = calques[3], lignes = [], aNommer = [], decors = [], G = MEP.geo;
    if (d.dessin) d.dessin(g, fond, v.vus);
    Object.keys(objets).forEach(function (n) {
      const def = objets[n], o = g.objets[n], op = I.options(def), eleve = g.eleve.indexOf(n) >= 0;
      if (op.cache || !siVrai(op.si, g, v.vus) || v.jusque && v.jusque.indexOf(n) >= 0) return;
      const a = def.slice(1).filter(function (x) { return x !== op; });
      if (I.DECORS[def[0]]) { decors.push([def[0], a, op]); return; }
      if (!o) return;
      const classe = (eleve ? ' fd-eleve' : '') + styles(op) + (v.marques && v.marques.indexOf(n) >= 0 ? ' fd-marque' : '');
      if (o.type === 'point') {
        aNommer.push(n);
        if (v.mobiles.indexOf(n) < 0 || v.fige) MEP.svg('path', { 'class': 'fd-croix' + classe, d: 'M' + n2(o.p[0] - 5) + ' ' + n2(o.p[1] - 5) + 'l10 10m0-10l-10 10' }, points);
        return;
      }
      lignes.push.apply(lignes, obstacles(o));
      const t = MEP.svg('path', { 'class': (o.type === 'polygone' ? 'fd-poly' : 'fd-trait') + classe, d: chemin(o) }, o.type === 'polygone' ? fond : traits);
      if (o.vecteur) {
        const c = G.cap(o.a, o.b), p = [G.polaire(o.b, 15, c + 156), G.polaire(o.b, 15, c - 156)];
        t.setAttribute('d', 'M' + n2(o.a[0]) + ' ' + n2(o.a[1]) + 'L' + n2((p[0][0] + p[1][0]) / 2) + ' ' + n2((p[0][1] + p[1][1]) / 2));
        MEP.svg('path', { 'class': 'fd-pointe' + classe, d: 'M' + n2(o.b[0]) + ' ' + n2(o.b[1]) + 'L' + n2(p[0][0]) + ' ' + n2(p[0][1]) + 'L' + n2(p[1][0]) + ' ' + n2(p[1][1]) + 'Z' }, traits);
      }
      if (op.nom) aNommer.push(n);
    });
    const place = []; // noms déjà écrits
    const pris = aNommer.filter(function (n) { return g.objets[n].type === 'point'; });
    const centre = pris.length ? pris.reduce(function (s, n) { const p = g.objets[n].p; return [s[0] + p[0] / pris.length, s[1] + p[1] / pris.length]; }, [0, 0]) : [360, 210];
    const libre = function (m, large) { // place dégagée autour de m, jusqu'à 16 unités
      let e = 16;
      lignes.forEach(function (s) { e = Math.min(e, ecart(m, s)); });
      place.forEach(function (q) { e = Math.min(e, Math.max(Math.abs(q[0] - m[0]) - q[2] - large + 10, Math.abs(q[1] - m[1]) - 10)); });
      if (m[0] - large < 4 || m[1] < 14 || m[0] + large > I.LARGE - 4 || m[1] > I.HAUTE - 14) e -= 40;
      return e;
    };
    // Écart e réduit s'il y a un point près du nom, dont large est la demi-largeur (0 : on compte depuis son milieu, pour la lettre d'un point). Le nom d'un trait s'éloigne davantage.
    const ecartPoints = function (m, large, sauf, e) {
      pris.forEach(function (k) {
        const p = g.objets[k].p;
        if (k !== sauf) e = Math.min(e, G.distance([Math.max(Math.abs(p[0] - m[0]) - large, 0), Math.max(Math.abs(p[1] - m[1]) - (large ? 8 : 0), 0)], [0, 0]) - (large ? 20 : v.mobiles.indexOf(k) < 0 ? 6 : 13));
      });
      return e;
    };
    // Mesures d'angle, longueurs, codages : placés avant les noms, qui s'en écartent.
    decors.forEach(function (x) { DECORS[x[0]](x[1], x[2], { g: g, d: d, fond: fond, traits: traits, noms: noms, place: place, lignes: lignes, centre: centre, vus: v.vus }); });
    aNommer.forEach(function (n) {
      const o = g.objets[n], op = I.options(objets[n]), nom = op.nom === undefined ? n : op.nom;
      if (!nom || o.type === 'point' && !g.dans(o.p)) return;
      const eleve = g.eleve.indexOf(n) >= 0, classe = 'lettre fd-nom' + (eleve ? ' fd-eleve' : ''), large = 7 * String(nom).length;
      if (o.type === 'point') {
        const r = v.mobiles.indexOf(n) < 0 || v.fige ? 19 : 25, ici = v.memoire[n], dehors = MEP.direction(centre, o.p);
        let cap = 0, mieux = -1e9, but = null;
        if (op.lettre) but = [o.p[0] + op.lettre[0], o.p[1] + op.lettre[1]];
        else for (let c = 0; c < 360; c += 15) {
          const m = G.polaire(o.p, r + Math.max(0, large - 8) * Math.abs(Math.cos(c * Math.PI / 180)), c);
          const e = ecartPoints(m, 0, n, libre(m, large));
          const note = e + 3 * Math.cos((c - dehors) * Math.PI / 180) + (c === ici ? 4 : 0);
          if (note > mieux) { mieux = note; cap = c; but = m; }
        }
        v.memoire[n] = cap;
        ecrire(noms, but[0], but[1], nom, classe);
        place.push([but[0], but[1], large]);
        return;
      }
      if (o.vecteur) { // nom surmonté d'une flèche, au milieu
        const m = G.milieu(o.a, o.b), c = G.cap(o.a, o.b), l = [G.polaire(m, 24, c - 90), G.polaire(m, 24, c + 90)], p = libre(l[0], 10) >= libre(l[1], 10) - 3 ? l[0] : l[1];
        const f = MEP.formuleSvg('vec(' + nom + ')', { x: p[0], y: p[1] + 7, taille: 21, ancre: 'milieu', gras: true });
        f.classList.add('fd-nom');
        noms.append(f);
        place.push([p[0], p[1], 10]);
        return;
      }
      const l = [];
      if (I.estLigne(o)) {
        const b = visible(o, 6), c = G.cap(o.a, o.b);
        if (!b) return;
        [[b[1], b[0]], [b[0], b[1]]].forEach(function (e) { [26, 60, 100].forEach(function (k) { const q = G.polaire(e[0], Math.min(k, G.distance(e[0], e[1]) / 2), G.cap(e[0], e[1])); [90, -90].forEach(function (s) { l.push(G.polaire(q, 15 + (large - 8) * Math.abs(Math.sin(c * Math.PI / 180)), c + s)); }); }); });
      } else if (I.estRond(o)) for (let c = -60; c < 300; c += 20) l.push(G.polaire(o.centre, o.rayon + 14 + large / 2, c));
      else l.push(centre);
      let but = l[0], mieux = -1e9;
      l.forEach(function (m, i) { const e = ecartPoints(m, large, n, libre(m, large)) - i / 4 + (v.memoire[n] === i ? 4 : 0); if (e > mieux) { mieux = e; but = m; v.memoire[n] = i; } });
      ecrire(noms, but[0], but[1], nom, classe);
      place.push([but[0], but[1], large]);
    });
  };

  const texteMesure = function (c, nom) { const m = (c.g.mesures || []).filter(function (k) { return k.nom === nom; })[0]; return m ? m.texte : nom; };
  const DECORS = {
    // angle(A, S, B, { mesure: true ou nom d'une mesure, rayon, traits: 1 à 3, rentrant, droit: false })
    angle: function (a, o, c) {
      const g = c.g, G = MEP.geo, A = g.point(a[0]), S = g.point(a[1]), B = g.point(a[2]), v = g.angle(a[0], a[1], a[2]);
      if (!isFinite(v)) return;
      const d = G.cap(S, A), r = o.rayon || 30, e = G.ecartAngle(d, G.cap(S, B)), b = o.rentrant ? e > 0 ? e - 360 : e + 360 : e;
      if (!o.rentrant && o.droit !== false && Math.abs(v - 90) <= (o.droit === undefined ? .5 : o.droit)) {
        const p = G.polaire(S, 17, d), q = G.polaire(S, 17, d + b), k = [p[0] + q[0] - S[0], p[1] + q[1] - S[1]];
        MEP.svg('path', { 'class': 'fd-droit', d: 'M' + n2(p[0]) + ' ' + n2(p[1]) + 'L' + n2(k[0]) + ' ' + n2(k[1]) + 'L' + n2(q[0]) + ' ' + n2(q[1]) }, c.traits);
      } else for (let i = 0; i < (o.traits || 1); i++) {
        const s = { type: 'arc', centre: S, rayon: r + 5 * i, depart: d, balayage: b };
        if (!i) MEP.svg('path', { 'class': 'fd-secteur' + styles(o), d: chemin(s) + 'L' + n2(S[0]) + ' ' + n2(S[1]) + 'Z' }, c.fond);
        MEP.svg('path', { 'class': 'fd-arc' + styles(o), d: chemin(s) }, c.traits);
      }
      if (!o.mesure) return;
      const t = typeof o.mesure === 'string' ? texteMesure(c, o.mesure) : Math.round(o.rentrant ? 360 - v : v) + '°';
      const loin = Math.abs(b) < 25 ? r + 40 : r + 24, p = G.polaire(S, loin, d + b / 2);
      p[0] = Math.max(24, Math.min(I.LARGE - 24, p[0])); p[1] = Math.max(14, Math.min(I.HAUTE - 14, p[1]));
      ecrire(c.noms, p[0], p[1], t, 'legende fd-mesure');
      c.place.push([p[0], p[1], 5 * t.length]);
    },
    texte: function (a, o, c) {
      const p = typeof a[0] === 'number' ? [a[0], a[1]] : c.g.point(a[0]), t = a[a.length - 1];
      if (!p) return;
      const e = o.lettre || [0, 0], v = typeof t === 'function' ? t(c.g) : texteMesure(c, t);
      ecrire(c.noms, p[0] + e[0], p[1] + e[1], v, 'legende fd-mesure' + styles(o));
      c.place.push([p[0] + e[0], p[1] + e[1], 5 * String(v).length]);
    },
    // cote(A, B, texte ou nom d'une mesure) : sans texte, la longueur en cm
    cote: function (a, o, c) {
      const G = MEP.geo, A = c.g.point(a[0]), B = c.g.point(a[1]);
      if (!A || !B || G.distance(A, B) < 8) return;
      const t = a[2] === undefined ? I.decimal(G.distance(A, B) / (c.d.echelle || 30), 1).texte() + String.fromCharCode(160) + 'cm' : texteMesure(c, a[2]);
      const m = G.milieu(A, B), k = G.cap(A, B), large = 4.6 * t.length, r = 15 + large * Math.abs(Math.sin(k * Math.PI / 180));
      const u = G.polaire(m, r, k + 90), v = G.polaire(m, r, k - 90), p = (G.distance(u, c.centre) > G.distance(v, c.centre)) === (o.dedans !== true) ? u : v;
      ecrire(c.noms, p[0], p[1], t, 'legende fd-mesure' + styles(o));
      c.place.push([p[0], p[1], large]);
    },
    codage: function (a, o, c) { // codage(A, B, n) : n petits traits au milieu
      const G = MEP.geo, A = c.g.point(a[0]), B = c.g.point(a[1]), n = a[2] || 1;
      if (!A || !B) return;
      const m = G.milieu(A, B), k = G.cap(A, B);
      for (let i = 0; i < n; i++) { const q = G.polaire(m, (i - (n - 1) / 2) * 6, k), u = G.polaire(q, 8, k + 70), v = G.polaire(q, 8, k - 110); MEP.svg('path', { 'class': 'fd-codage', d: 'M' + n2(u[0]) + ' ' + n2(u[1]) + 'L' + n2(v[0]) + ' ' + n2(v[1]) }, c.traits); }
    },
    graduations: function (a, o, c) { // graduations(A, B, n, { de: 0, jusque: n, ecrire: { 0: '0' } }) : [AB] partagé en n
      const G = MEP.geo, A = c.g.point(a[0]), B = c.g.point(a[1]);
      if (!A || !B) return;
      const k = G.cap(A, B), L = G.distance(A, B) / a[2];
      for (let i = o.de || 0; i <= (o.jusque === undefined ? a[2] : o.jusque); i++) {
        const q = G.polaire(A, i * L, k), u = G.polaire(q, 7, k + 90), v = G.polaire(q, 7, k - 90), t = (o.ecrire || {})[i];
        MEP.svg('path', { 'class': 'fd-graduation', d: 'M' + n2(u[0]) + ' ' + n2(u[1]) + 'L' + n2(v[0]) + ' ' + n2(v[1]) }, c.traits);
        if (t !== undefined) { const p = G.polaire(q, 22, k + 90); ecrire(c.noms, p[0], p[1], String(t), 'legende petite fd-mesure'); c.place.push([p[0], p[1], 8]); }
      }
    }
  };

  /* ---------- Boutons ---------- */

  const repeter = I.repeter = function (s, texte, etiquette, agir) { // bouton que l'on peut garder appuyé
    let attente = null, repete = false;
    const b = s.bouton(texte, etiquette, function () { if (repete) repete = false; else agir(); });
    const lacher = function () { clearTimeout(attente); attente = null; };
    b.addEventListener('pointerdown', function () {
      repete = false;
      const encore = function () { if (s.bloquee || !b.isConnected) { lacher(); return; } repete = true; agir(); attente = setTimeout(encore, 80); };
      lacher();
      attente = setTimeout(encore, 450);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (e) { b.addEventListener(e, lacher); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    return b;
  };
  // Ligne des mesures : chaque mesure garde sa largeur, pour que la feuille ne bouge pas sous le doigt.
  const ligneMesures = I.ligneMesures = function () {
    const noeud = MEP.html('div', { 'class': 'fd-mesures', hidden: '' }), cases = {};
    return {
      noeud: noeud,
      montrer: function (liste, g, vus) {
        const l = liste.filter(function (m) { return m.visible; });
        noeud.hidden = !l.length;
        l.forEach(function (m) {
          let c = cases[m.nom];
          if (!c) {
            const a = MEP.nomMesure(m.nom); // « Angle ABC » : le nom porte un chapeau
            c = cases[m.nom] = MEP.html('span', { 'class': 'fd-case' }, [].concat(a.length > 1 ? a : /[/(√²]/.test(m.nom) ? MEP.formule(m.nom.replace(/^(cos|sin|tan)\(([A-Z]{3})\)$/, '$1(ang($2))')) : m.nom, ' = ', MEP.html('span', { 'class': 'fd-valeur' })));
            c.style.minWidth = Math.max(8, .62 * (m.nom.length + 9)) + 'em';
            noeud.append(c);
          }
          c.lastChild.textContent = m.texte;
          c.style.visibility = siVrai(m.si, g, vus || {}) ? '' : 'hidden';
        });
      }
    };
  };

  /* ---------- La figure et ses points mobiles ---------- */

  // o : { nom, type, changer } ; renvoie ce qu'il faut à la saisie, à creerFigure et aux outils.
  const creer = I.creer = function (description, o) {
    const d = I.description(description), G = MEP.geo;
    const s = MEP.surface(o.nom, o.type, I.LARGE, I.HAUTE, d.titre || 'Figure à déplacer'), F = { d: d, s: s, noeud: s.noeud, ajoutes: {}, pos: {}, bouge: false, vus: {} };
    s.noeud.classList.add('figure-dynamique');
    const vue = { memoire: {}, vus: F.vus, mobiles: d.mobiles, marques: [], fige: false }, scene = MEP.svg('g', { 'class': 'fd-scene' }, s.svg), prises = {};
    const mesures = ligneMesures(), aide = MEP.html('p', { 'class': 'mode' });
    F.toucher = MEP.svg('rect', { 'class': 'toucher', width: I.LARGE, height: I.HAUTE }, s.svg);
    s.noeud.insertBefore(mesures.noeud, s.svg);
    s.noeud.insertBefore(aide, s.bas);
    F.vue = vue;
    F.dire = function (t) { t = MEP.typographie(t); if (aide.textContent !== t) aide.textContent = t; };
    F.choisi = d.mobiles[0];
    F.surChangement = [];
    const onglets = {};
    F.objets = function () { return Object.assign({}, d.objets, F.ajoutes); };
    F.def = function (n) { return F.ajoutes[n] || d.objets[n]; }; // un point posé par l'élève se déplace aussi
    F.calculer = function (pos) { return I.calculer(F.objets(), pos || F.pos, null, Object.keys(F.ajoutes)); };
    F.position = function (n) { return F.pos[n] === undefined ? I.positionDepart(F.ajoutes[n] ? { objets: F.ajoutes } : d, n) : F.pos[n]; };
    F.montrer = function () {
      const g = F.g = F.calculer();
      g.mesures = I.mesurer(d, g);
      MEP.vider(scene);
      dessiner(scene, d, F.objets(), g, vue);
      mesures.montrer(g.mesures, g, F.vus);
      Object.keys(prises).forEach(function (n) {
        const p = g.point(n);
        prises[n].setAttribute('visibility', p && !vue.fige && siVrai(I.options(F.def(n)).si, g, F.vus) ? 'visible' : 'hidden');
        if (p) prises[n].setAttribute('transform', 'translate(' + n2(p[0]) + ' ' + n2(p[1]) + ')');
        prises[n].classList.toggle('choisi', n === F.choisi && F.deplace);
        if (onglets[n]) onglets[n].setAttribute('aria-pressed', String(n === F.choisi && F.deplace));
      });
    };
    F.deplace = true; // faux quand un outil de construction est choisi
    F.ecrirePositions = function () { return d.mobiles.map(function (n) { return I.ecrirePosition(n, F.position(n)); }).join(' '); };
    F.valeur = function () { return F.bouge ? F.ecrirePositions() : ''; };
    F.noter = function (texte) { s.noeud.setAttribute('data-valeur', texte === undefined ? (o.valeur || F.valeur)() : texte); };
    // fautes : 'figure' (toute la figure) ou 'figure:E' (ce point seulement ; E : son nom dans « objets »)
    F.marquer = function (fautes) {
      if (fautes.indexOf(o.nom) >= 0) s.noeud.classList.add('faute');
      Object.keys(prises).forEach(function (n) { if (fautes.indexOf(o.nom + ':' + n) >= 0) prises[n].classList.add('faute'); });
    };
    const change = F.change = function () { // le point touché n'est plus marqué ; aucun ne l'est quand la figure est remise au départ
      s.noeud.classList.remove('faute');
      Object.keys(prises).forEach(function (n) { if (n === F.choisi || !F.bouge) prises[n].classList.remove('faute'); });
      F.montrer();
      F.noter();
      F.surChangement.forEach(function (f) { f(); });
      if (o.changer) o.changer();
    };

    // Où va le point n quand on le tire vers p ? null : nulle part.
    const pasDe = function (n) { return typeof d.pas === 'object' && d.pas ? d.pas[n] : d.pas; };
    const viser = function (n, p) {
      const def = F.def(n), pas = pasDe(n), bord = function (i) { return Math.max(BORD, Math.min((i ? I.HAUTE : I.LARGE) - BORD, p[i])); };
      const but = (d.aimants || []).map(function (a) { return typeof a === 'string' ? F.g.point(a) : a; }).filter(function (a) { return a && G.distance(a, p) < 9; })[0];
      if (def[0] === 'point') {
        if (but) return [I.nombre(but[0], 1), I.nombre(but[1], 1)];
        const q = [bord(0), bord(1)];
        return pas ? q.map(function (x, i) { const z = def[i + 1]; return I.nombre(z + Math.round((x - z) / pas) * pas, 1); }) : [I.nombre(q[0], 1), I.nombre(q[1], 1)];
      }
      const sup = F.g.objet(def[1]);
      if (!sup) return null;
      let t = I.parametre(sup, but || p);
      if (I.estRond(sup)) return I.nombre(I.borner(sup, pas && !but ? Math.round(t / pas) * pas : t), 5);
      const L = G.distance(sup.a, sup.b), v = sup.type === 'segment' ? [0, 0, 0, 1] : visible(sup, BORD);
      if (v) t = Math.max(v[2], Math.min(v[3], t));
      if (pas && !but) { t = Math.round(t * L / pas) * pas / L; if (sup.type === 'segment' && t > 1) t = Math.floor(L / pas) * pas / L; }
      return I.nombre(I.borner(sup, t), 5);
    };
    const permis = function (pos) {
      if (!d.accepte && !d.garder) return true;
      const g = F.calculer(pos);
      if (d.accepte) g.mesures = I.mesurer(d, g);
      return (d.garder || []).every(function (n) { return g.dans(n); }) && (!d.accepte || !!d.accepte(g));
    };
    const essayer = function (n, v) { // va jusqu'à la dernière position permise sur le chemin
      const avec = function (x) { const p = Object.assign({}, F.pos); p[n] = x; return p; };
      if (permis(avec(v))) return v;
      const de = F.position(n), entre = function (k) { return Array.isArray(v) ? [I.nombre(de[0] + k * (v[0] - de[0]), 1), I.nombre(de[1] + k * (v[1] - de[1]), 1)] : I.nombre(de + k * (v - de), 5); };
      if (pasDe(n)) return null;
      let a = 0, b = 1;
      for (let i = 0; i < 7; i++) { const m = (a + b) / 2; if (permis(avec(entre(m)))) a = m; else b = m; }
      return a ? entre(a) : null;
    };
    const poser = F.poser = function (n, v) {
      if (v === null || v === undefined) return false;
      const w = essayer(n, v);
      if (w === null || String(w) === String(F.position(n))) return false;
      F.pos[n] = w;
      F.bouge = true;
      return true;
    };
    F.tirer = function (n, p) { if (poser(n, viser(n, p))) change(); };
    // Un pas dans la direction (dx, dy) : une unité, ou le pas de la figure.
    F.decaler = function (dx, dy, fois) {
      const n = F.choisi, def = F.def(n), pas = pasDe(n) || 1, f = fois || 1, ici = F.position(n);
      arreterAnimation();
      if (def[0] === 'point') { if (poser(n, [0, 1].map(function (i) { return I.nombre(Math.max(BORD, Math.min((i ? I.HAUTE : I.LARGE) - BORD, ici[i] + [dx, dy][i] * pas * f)), 1); }))) change(); return; }
      const sup = F.g.objet(def[1]), p = F.g.point(n);
      if (!sup || !p) return;
      const rond = I.estRond(sup), c = (rond ? G.cap(sup.centre, p) + 90 : G.cap(sup.a, sup.b)) * Math.PI / 180, sens = dx * Math.cos(c) + dy * Math.sin(c);
      if (Math.abs(sens) < 1e-3 || Math.abs(sens) < .2 && deuxSens()) return;
      const e = (sens > 0 ? 1 : -1) * f * (rond ? pasDe(n) || Math.max(.25, 57.3 / sup.rayon) : pas / G.distance(sup.a, sup.b));
      let t = ici + e;
      if (!rond && sup.type !== 'segment') { const v = visible(sup, BORD); if (v) t = Math.max(v[2], Math.min(v[3], t)); }
      if (pasDe(n) && !rond && sup.type === 'segment' && t > 1 + 1e-6) return;
      if (poser(n, I.nombre(I.borner(sup, t), 5))) change();
    };
    const deuxSens = function () { return s.bas.querySelectorAll('[data-fleche]').length > 2; };
    F.choisir = function (n) { F.choisi = n; F.deplace = true; F.montrer(); if (o.choisir) o.choisir(); };

    let ech = 1;
    const ajouterPrise = F.ajouterPrise = function (n) {
      const p = prises[n] = MEP.svg('g', { 'class': 'fd-prise', 'data-mobile': n, role: 'button', tabindex: 0, 'aria-label': 'Point ' + (I.options(F.def(n)).nom || n) + ', à déplacer avec les flèches' }, s.svg);
      MEP.svg('circle', { 'class': 'prise', r: n2(Math.max(24, 22.5 / ech)) }, p);
      MEP.svg('circle', { 'class': 'fd-rond', r: 11 }, p);
      MEP.svg('path', { 'class': 'fd-croix', d: 'M-5-5l10 10m0-10l-10 10' }, p);
      p.addEventListener('focus', function () { if (!s.bloquee && (F.choisi !== n || !F.deplace)) F.choisir(n); });
      if (F.toucher.nextSibling) s.svg.append(F.toucher);
    };
    F.oterPrise = function (n) { if (prises[n]) { prises[n].parentNode.removeChild(prises[n]); delete prises[n]; } };
    d.mobiles.forEach(ajouterPrise);
    s.taille(function (k) { ech = k; Object.keys(prises).forEach(function (n) { prises[n].firstChild.setAttribute('r', n2(Math.max(24, 22.5 / k))); }); });
    F.toucher.parentNode.append(F.toucher); // au-dessus de tout : le point le plus proche du doigt est pris

    F.proche = function (p, portee) {
      let n = null, m = portee || Math.max(PORTEE, 26 / (s.svg.getScreenCTM().a || 1));
      [F.choisi].concat(d.mobiles).forEach(function (k) { const q = k && F.g.point(k); if (q && siVrai(I.options(F.def(k)).si, F.g, F.vus) && G.distance(p, q) < m - .01) { m = G.distance(p, q); n = k; } });
      return n;
    };
    F.saisir = function (p) { // début d'un glissé : renvoie la fonction du mouvement, ou null
      const n = F.proche(p);
      arreterAnimation();
      if (!n) return null;
      F.choisir(n);
      const q = F.g.point(n), e = [q[0] - p[0], q[1] - p[1]];
      return function (r) { F.tirer(n, [r[0] + e[0], r[1] + e[1]]); };
    };
    F.clavier = function (e) {
      const f = TOUCHES[e.key];
      if (s.bloquee || !f || !F.choisi || !F.deplace || e.target.classList && e.target.classList.contains('champ')) return false;
      F.decaler(f[0], f[1], e.shiftKey ? 10 : 1);
      return true;
    };

    // Boutons communs
    F.boutonsDeplacer = function () {
      if (!d.mobiles.length) return;
      if (d.mobiles.length > 1) d.mobiles.forEach(function (n) { onglets[n] = s.bouton(I.options(d.objets[n]).nom || n, 'Choisir le point ' + (I.options(d.objets[n]).nom || n), function () { F.choisir(n); }); });
      const lignes = d.mobiles.every(function (n) { return d.objets[n][0] === 'sur' && !I.estRond(F.g.objet(d.objets[n][1])); });
      FLECHES.slice(0, lignes ? 2 : 4).forEach(function (f) {
        repeter(s, f[0], 'Déplacer vers ' + f[1], function () {
          const sup = lignes && F.g.objet(d.objets[F.choisi][1]), c = sup ? G.cap(sup.a, sup.b) * Math.PI / 180 : 0;
          if (sup && Math.abs(Math.cos(c)) < .2) F.decaler(0, -f[2]); else F.decaler(f[2], f[3]); // support vertical : ► monte
        }).setAttribute('data-fleche', f[0]);
      });
    };
    F.boutonsMontrer = function () {
      Object.keys(d.montrer || {}).forEach(function (cle) {
        const b = s.bouton(d.montrer[cle], null, function () { F.vus[cle] = !F.vus[cle]; b.setAttribute('aria-pressed', String(F.vus[cle])); F.montrer(); });
        b.setAttribute('aria-pressed', 'false');
      });
    };
    // Un point qui bouge tout seul : animer: { M: [0, 1] }, duree en secondes.
    let image = 0, instant = 0, avance = 0, lecture = null;
    const arreterAnimation = function () { if (image) window.cancelAnimationFrame(image); image = 0; if (lecture) lecture.textContent = 'Animer'; };
    F.arreterAnimation = arreterAnimation;
    F.boutonAnimer = function () {
      const n = Object.keys(d.animer || {})[0], b = n && d.animer[n];
      if (!n) return;
      const aller = function (k) { const x = b[0] + k * (b[1] - b[0]); if (poser(n, I.nombre(x, 5))) change(); };
      lecture = s.bouton('Animer', 'Animer ou arrêter le point ' + n, function () {
        if (image) { arreterAnimation(); return; }
        F.choisir(n);
        if (mouvementReduit()) { avance = avance ? 0 : 1; aller(avance); return; }
        if (avance >= 1) avance = 0;
        lecture.textContent = 'Pause';
        instant = 0;
        const pas = function (t) {
          if (s.bloquee || !s.noeud.isConnected) { arreterAnimation(); return; }
          if (instant) avance = Math.min(1, avance + Math.min(100, t - instant) / 1000 / (d.duree || 6));
          instant = t;
          aller(avance);
          if (avance < 1) image = window.requestAnimationFrame(pas); else arreterAnimation();
        };
        image = window.requestAnimationFrame(pas);
      });
    };
    F.boutonDepart = function () {
      if (d.mobiles.length) s.bouton('Replacer', 'Remettre les points à leur place de départ', function () { arreterAnimation(); avance = 0; F.pos = {}; F.bouge = false; change(); });
    };

    // Correction : les points glissent jusqu'à leur place.
    F.amener = function (pos, fin) {
      const de = {}, finir = function () { F.pos = Object.assign({}, F.pos, pos); F.montrer(); if (fin) fin(); };
      arreterAnimation();
      Object.keys(pos).forEach(function (n) { de[n] = F.position(n); });
      if (mouvementReduit() || !s.noeud.isConnected) { finir(); return; }
      let t0 = 0;
      const pas = function (t) {
        if (!s.noeud.isConnected) return;
        t0 = t0 || t;
        const k = Math.min(1, (t - t0) / 900), x = k * k * (3 - 2 * k);
        if (k === 1) { finir(); return; }
        Object.keys(pos).forEach(function (n) { const a = de[n], b = pos[n]; F.pos[n] = Array.isArray(b) ? [a[0] + x * (b[0] - a[0]), a[1] + x * (b[1] - a[1])] : a + x * (b - a); });
        F.montrer();
        window.requestAnimationFrame(pas);
      };
      window.requestAnimationFrame(pas);
    };
    F.fermer = function (corrige) {
      arreterAnimation();
      s.bloquer();
      F.deplace = false;
      s.noeud.classList.add(corrige ? 'corrige' : 'bon');
      F.dire('');
      F.montrer();
    };
    // Point du dessin -> écran, pour les tests.
    s.noeud.position = function (x, y) { return s.ecran(x, y); };
    s.noeud.lieu = function (n) { const p = F.g.point(n); return p && s.ecran(p[0], p[1]); };
    s.noeud.point = function (n) { return F.g.point(n); };
    F.g = F.calculer();
    return F;
  };

  const conseil = function (F) {
    const n = F.d.mobiles.map(function (k) { return I.options(F.d.objets[k]).nom || k; });
    if (F.d.conseil !== undefined) return F.d.conseil;
    if (!n.length) return '';
    return 'Fais glisser ' + (n.length > 1 ? 'les points ronds' : 'le point ' + n[0]) + '. Pour finir au plus juste, utilise les flèches.';
  };
  const glisserPoints = function (F) { F.s.glisser(F.toucher, function (p) { return F.saisir(p); }, function () {}); };
  const auNoeud = function (F) { // flèches du clavier quand le point a la main, même sans saisie
    F.noeud.addEventListener('keydown', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-mobile') && F.clavier(e)) { e.preventDefault(); e.stopPropagation(); } });
  };

  // Figure à observer, sans réponse notée : dans figure(q, zone). Renvoie { placer, corriger, bloquer, position, figure, svg, noeud }.
  MEP.creerFigure = function (zone, description) {
    const F = creer(description, { nom: 'figure-libre', type: 'figure-libre' }), n = F.noeud;
    ['data-champ', 'data-manipuler'].forEach(function (a) { n.removeAttribute(a); });
    glisserPoints(F);
    auNoeud(F);
    F.boutonsDeplacer(); F.boutonAnimer(); F.boutonsMontrer(); F.boutonDepart();
    F.dire(conseil(F));
    F.montrer();
    zone.append(n);
    const libre = {
      noeud: n, svg: F.s.svg,
      figure: function () { return F.g; }, position: F.valeur,
      placer: function (positions, vite) { const p = I.lireReponse(MEP.ecrireFigure(F.d, positions)).positions; if (vite) { F.pos = p; F.montrer(); } else F.amener(p); },
      montrer: function (cle, oui) { F.vus[cle] = oui !== false; F.montrer(); },
      bloquer: function () { F.arreterAnimation(); F.s.bloquer(); vueFigee(F); }
    };
    return libre;
  };
  const vueFigee = function (F) { F.vue.fige = true; F.montrer(); };

  /* ---------- Relevés : tableau, et points dans un repère ---------- */

  // o : { min, max, colonnes, graphique } ; lire() -> mesures du moment ; suivi : appelée à chaque changement
  const creerReleves = function (o, type, s, lire, suivi, dire) {
    const h = MEP.html, min = o.min || 4, max = Math.max(min, o.max || min + 2), noeud = h('div', { 'class': 'fd-releves', 'data-champ': 'releves', 'data-manipuler': type, 'data-valeur': '' });
    const table = h('table', { 'class': 'tableau donnees' }), cadre = h('div', { 'class': 'fd-tableau' }, table), zone = h('div', { 'class': 'fd-graphique' }), R = { noeud: noeud, lignes: [] };
    let repere = null, traces = [], courbe = null;
    noeud.append(cadre, zone);
    s.noeud.classList.toggle('avec-releves', !!o.graphique);
    if (!o.graphique) noeud.removeChild(zone);
    if (o.graphique) repere = MEP.dessinerRepere(zone, o.graphique);
    const complet = function () { return R.lignes.length >= min; };
    const montrer = function () {
      MEP.vider(table);
      const l = lire(), n = Math.max(min, R.lignes.length);
      o.colonnes.forEach(function (c, i) {
        const m = l.filter(function (k) { return k.nom === c; })[0], titre = (o.entetes || [])[i];
        if (!m) throw new Error('Relevés : mesure inconnue, ' + c);
        const tr = h('tr', {}, h('th', { scope: 'row' }, titre !== undefined ? titre : [/[/(√²]/.test(c) ? MEP.formule(c) : c, m.unite ? ' (en ' + (m.unite === '°' ? 'degrés' : m.unite) + ')' : '']));
        for (let k = 0; k < n; k++) tr.append(h('td', {}, R.lignes[k] ? R.lignes[k][i].replace('.', ',').replace('-', '−') : ''));
        table.append(tr);
      });
      noeud.setAttribute('data-valeur', R.valeur());
      if (!repere) return;
      traces.forEach(function (t) { if (t.parentNode) t.parentNode.removeChild(t); });
      traces = R.lignes.map(function (r) { return repere.ajouter([['point', r[0], r[1], '', { style: 1 }]]); });
      if (courbe && !complet()) { courbe.parentNode.removeChild(courbe); courbe = null; }
      if (!courbe && complet() && o.graphique.courbe) courbe = repere.ajouter(o.graphique.courbe);
    };
    R.valeur = function () { return R.lignes.map(function (r) { return r.join('|'); }).join(' ; '); };
    R.relever = function () {
      const l = lire(), r = o.colonnes.map(function (c) { return I.machine(l.filter(function (k) { return k.nom === c; })[0].valeur); });
      if (r.some(function (t) { return !t; })) { dire('Cette position ne donne pas de mesure.'); return false; }
      if (R.lignes.some(function (k) { return k[0] === r[0]; })) { dire('Tu as déjà relevé cette valeur : change-la d’abord.'); return false; }
      if (R.lignes.length >= max) { dire('Le tableau est plein.'); return false; }
      R.lignes.push(r);
      dire(complet() ? 'Tu as assez de relevés.' : 'Relevé ' + R.lignes.length + ' sur ' + min + '.');
      montrer(); suivi();
      return true;
    };
    R.boutons = function () {
      s.bouton('Relever', 'Relever les mesures dans le tableau', R.relever).classList.add('fd-relever');
      s.bouton('Effacer le relevé', 'Effacer le dernier relevé', function () { if (R.lignes.length) { R.lignes.pop(); montrer(); suivi(); } });
    };
    R.corriger = function (texte) { R.lignes = texte ? texte.split(' ; ').map(function (l) { return l.split('|'); }) : []; montrer(); };
    R.montrer = montrer;
    return R;
  };

  MEP.saisies['figure-dynamique'] = function (options, question, changer) {
    const nom = options.nom || 'figure', d = Object.assign({}, options, { nom: undefined }), type = 'figure-dynamique', F = creer(d, { nom: nom, type: type, changer: changer }), elements = {};
    let corrige = false, R = null;
    glisserPoints(F);
    auNoeud(F);
    if (options.releves) R = creerReleves(options.releves, type, F.s, function () { return F.g.mesures; }, changer, F.dire);
    F.montrer();
    if (R) { R.montrer(); R.boutons(); }
    F.boutonsDeplacer(); F.boutonAnimer(); F.boutonsMontrer(); F.boutonDepart();
    F.noter();
    const seul = F.d.mobiles[0];
    F.dire(R && F.d.conseil === undefined ? 'Déplace ' + (F.d.mobiles.length > 1 ? 'un point' : 'le point ' + (I.options(F.d.objets[seul]).nom || seul)) + ', puis appuie sur « Relever ».' : conseil(F));
    elements[nom] = F.noeud;
    if (R) elements.releves = R.noeud;
    return {
      elements: elements, ou: 'reponse',
      lire: function () { const r = {}; r[nom] = F.noeud.getAttribute('data-valeur'); if (R) r.releves = R.valeur(); return r; },
      clavier: function (e) { return F.clavier(e); },
      marquer: F.marquer,
      corriger: function (bonne) {
        corrige = true;
        if (R && bonne.releves !== undefined) R.corriger(bonne.releves);
        if (bonne[nom] === undefined) return;
        F.noter(bonne[nom]);
        if (bonne[nom]) F.amener(I.lireReponse(bonne[nom]).positions);
      },
      bloquer: function () { F.fermer(corrige); }
    };
  };
  MEP.saisies['figure-dynamique'].manipulable = true;

  /* ---------- Grandeurs réglables ---------- */

  // grandeurs : { r: { nom, min, max, pas, initial, unite } } ; dessin(valeurs, groupe, g) ou objets(valeurs) ; mesures avec calcul ; releves
  MEP.saisies['figure-dynamique:reglage'] = function (options, question, changer) {
    const h = MEP.html, type = 'figure-dynamique:reglage', nom = options.nom || 'reglage', noms = Object.keys(options.grandeurs), rang = {}, touche = {}, champs = {}, elements = {}, larg = options.largeur || I.LARGE, haut = options.hauteur || I.HAUTE;
    const s = MEP.surface(nom, type, larg, haut, options.titre || 'Figure à régler'), mesures = ligneMesures(), aide = h('p', { 'class': 'mode' }), scene = MEP.svg('g', { 'class': 'fd-scene' }, s.svg), memoire = {}, reglages = h('div', { 'class': 'fd-reglages' });
    s.noeud.classList.add('figure-dynamique', 'fd-reglage');
    s.noeud.insertBefore(mesures.noeud, s.svg);
    s.noeud.insertBefore(reglages, s.bas);
    s.noeud.insertBefore(aide, s.bas);
    if (!options.dessin && !options.objets) s.svg.setAttribute('hidden', '');
    const dire = function (t) { aide.textContent = MEP.typographie(t); };
    const G = {}; // grandeurs en nombres exacts : valeur = min + rang × pas
    let corrige = false, R = null;
    noms.forEach(function (n) {
      const o = options.grandeurs[n], x = function (v) { return MEP.nb(String(v).replace('.', ',').replace('-', '−')); }, min = x(o.min), pas = x(o.pas === undefined ? 1 : o.pas), total = x(o.max).moins(min).euclide(pas);
      const k = x(o.initial === undefined ? o.min : o.initial).moins(min).euclide(pas);
      if (k[1].signe()) throw new Error('Grandeur réglable ' + n + ' : la valeur de départ n’est pas au pas');
      G[n] = { o: o, min: min, pas: pas, rangs: Number(total[0].entier), valeur: function (r) { return min.plus(pas.fois(r)); } };
      rang[n] = Number(k[0].entier);
    });
    const valeurs = function () { const v = {}; noms.forEach(function (n) { v[n] = I.machine(G[n].valeur(rang[n])); }); return v; };
    const lues = function () { return I.mesuresReglage(options, valeurs()); };
    const montrer = function () {
      const l = lues(), v = {};
      l.forEach(function (m) { v[m.nom] = m.valeur === null ? NaN : Number(I.machine(m.valeur)); });
      MEP.vider(scene);
      if (options.objets) {
        const d = I.description({ objets: options.objets(v), mobiles: [], echelle: options.echelle }), g = I.calculer(d.objets, {}, null, []);
        g.mesures = l;
        dessiner(scene, d, d.objets, g, { memoire: memoire, vus: {}, mobiles: [], marques: [], fige: true });
      }
      if (options.dessin) options.dessin(v, scene, l);
      mesures.montrer(l, null, {});
      noms.forEach(function (n) {
        const c = champs[n], m = l.filter(function (k) { return k.nom === n; })[0];
        c.noeud.setAttribute('data-valeur', touche[n] ? I.machine(m.valeur) : '');
        c.valeur.textContent = m.texte;
        c.curseur.value = rang[n];
        c.curseur.setAttribute('aria-valuetext', m.texte);
        c.moins.disabled = rang[n] <= 0;
        c.plus.disabled = rang[n] >= G[n].rangs;
      });
      s.noeud.setAttribute('data-valeur', noms.some(function (n) { return touche[n]; }) ? 'oui' : '');
    };
    const permis = function (n, r) { if (!options.accepte) return true; const avant = rang[n]; rang[n] = r; const v = {}; lues().forEach(function (m) { v[m.nom] = m.valeur === null ? NaN : Number(I.machine(m.valeur)); }); rang[n] = avant; return !!options.accepte(v); };
    const regler = function (n, r) {
      r = Math.max(0, Math.min(G[n].rangs, r));
      if (s.bloquee || !permis(n, r)) { montrer(); return; }
      noms.forEach(function (k) { touche[k] = true; }); // l'élève a répondu : ce qu'il n'a pas changé compte aussi
      rang[n] = r;
      champs[n].noeud.classList.remove('faute');
      montrer();
      changer();
    };
    noms.forEach(function (n) {
      const o = G[n].o, titre = o.nom || n, c = champs[n] = {};
      const bouton = function (t, e, sens) { return repeter({ get bloquee() { return s.bloquee; }, bouton: function (x, et, clic) { return h('button', { type: 'button', 'class': 'touche', 'aria-label': et, clic: function () { if (!s.bloquee) clic(); } }, x); } }, t, e, function () { regler(n, rang[n] + sens); }); };
      c.moins = bouton('−', 'Diminuer : ' + titre, -1);
      c.plus = bouton('+', 'Augmenter : ' + titre, 1);
      c.valeur = h('span', { 'class': 'fd-valeur' });
      c.curseur = h('input', { type: 'range', min: 0, max: G[n].rangs, step: 1, 'aria-label': titre });
      c.curseur.addEventListener('input', function () { regler(n, Number(c.curseur.value)); });
      if (o.curseur === false) c.curseur.hidden = true;
      c.noeud = h('div', { 'class': 'fd-grandeur', 'data-champ': n, 'data-valeur': '' }, [h('span', { 'class': 'fd-titre' }, MEP.nomMesure(titre)), c.moins, c.valeur, c.plus, c.curseur]);
      reglages.append(c.noeud);
    });
    if (options.releves) { R = creerReleves(options.releves, type, s, lues, changer, dire); }
    montrer();
    if (R) { R.montrer(); R.boutons(); elements.releves = R.noeud; dire('Change une grandeur, puis appuie sur « Relever ».'); }
    elements[nom] = s.noeud;
    return {
      elements: elements, ou: 'reponse',
      lire: function () { const r = {}; noms.forEach(function (n) { r[n] = champs[n].noeud.getAttribute('data-valeur'); }); if (R) r.releves = R.valeur(); return r; },
      clavier: function () { return false; },
      marquer: function (fautes) { fautes.forEach(function (n) { if (champs[n]) champs[n].noeud.classList.add('faute'); }); },
      corriger: function (bonne) {
        corrige = true;
        noms.forEach(function (n) {
          if (!bonne[n]) return;
          const r = Number(MEP.nb(bonne[n].replace('.', ',')).moins(G[n].min).euclide(G[n].pas)[0].entier);
          champs[n].noeud.classList.remove('faute');
          champs[n].noeud.classList.add(touche[n] && r === rang[n] ? 'bon' : 'corrige');
          rang[n] = r;
          touche[n] = true;
        });
        if (R && bonne.releves !== undefined) R.corriger(bonne.releves);
        montrer();
      },
      bloquer: function () {
        s.bloquer();
        s.noeud.classList.add(corrige ? 'corrige' : 'bon');
        noms.forEach(function (n) { const c = champs[n]; c.moins.hidden = c.plus.hidden = c.curseur.hidden = true; if (!corrige) c.noeud.classList.add('bon'); });
        dire('');
      }
    };
  };
  MEP.saisies['figure-dynamique:reglage'].manipulable = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
