/*
 * solides-saisies.js — solides : tourner et choisir, globe terrestre, perspective à tracer
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples : guide-composants/solides.md.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  MEP.declarer('solides-saisies', { requiert: ['solides'], styles: ['solides'] });
  const valeurDe = function (v, q) { return typeof v === 'function' ? v(q) : v; };
  const mots = function (t) { return t ? String(t).split(' ') : []; };
  const borner = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  const solideDe = function (s) { return Array.isArray(s) ? MEP.solide(s[0], s[1]) : s; };

  /* ---------- Un solide que l'on fait tourner ---------- */

  const PAS = 15;
  // Met dans la surface s le dessin, la rotation au doigt, les quatre boutons et la vue de départ. apres(dessin) à chaque image.
  const tournant = function (s, solide, options, apres, toucher) {
    const depart = options.vue === undefined ? [30, 20] : options.vue, dessin = MEP.svg('g', {}, s.svg);
    const secours = Array.isArray(depart) ? depart : [20, 20]; // d'une perspective cavalière, on passe à une vue qui tourne
    let vue = depart, attente = false;
    const r = { tourne: false, etat: {} };
    const dessiner = r.dessiner = function () {
      attente = false;
      MEP.vider(dessin);
      const o = Object.assign({ fixe: true, cadre: [24, 22, s.largeur - 48, s.hauteur - 44] }, options.dessin || {}, { vue: vue });
      if (options.points) o.points = options.points;
      r.rendu = MEP.dessinerSolide(dessin, solide, Object.assign(o, r.etat));
      if (apres) apres(r.rendu);
    };
    const demander = function () { if (attente) return; attente = true; (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(function () { if (attente) dessiner(); }); };
    r.vers = function (v, sansSuivre) {
      vue = Array.isArray(v) ? [((v[0] + 180) % 360 + 360) % 360 - 180, borner(v[1], -90, 90)] : v;
      if (!sansSuivre && !r.tourne) { r.tourne = true; if (options.apresTour) options.apresTour(); }
      demander();
    };
    r.vue = function () { return Array.isArray(vue) ? vue : secours; };
    const tourner = r.tourner = function (dx, dy) { const v = r.vue(); r.vers([v[0] + dx, v[1] + dy]); };
    s.glisser(s.svg, function (p) {
      const v = r.vue();
      return function (x) { r.vers([v[0] - (x[0] - p[0]) * .5, v[1] + (x[1] - p[1]) * .5]); };
    }, function (p, appui, annule) { if (appui && !annule && toucher) toucher(p); });
    [['◄', 'Tourner vers la gauche', PAS, 0], ['►', 'Tourner vers la droite', -PAS, 0], ['▲', 'Basculer vers le haut', 0, -PAS], ['▼', 'Basculer vers le bas', 0, PAS]].forEach(function (b) { s.bouton(b[0], b[1], function () { tourner(b[2], b[3]); }); });
    s.bouton('Vue de départ', '', function () { r.vers(depart, true); });
    r.fleche = function (cle) { // flèches du clavier
      const d = { ArrowLeft: [PAS, 0], ArrowRight: [-PAS, 0], ArrowUp: [0, -PAS], ArrowDown: [0, PAS] }[cle];
      if (!d || s.bloquee) return false;
      tourner(d[0], d[1]);
      return true;
    };
    s.svg.classList.add('sol-tourne');
    return r;
  };
  // Dans une figure, sans réponse : MEP.creerSolideTournant(zone, { solide, vue, points, dessin, largeur, hauteur, etiquette }).
  MEP.creerSolideTournant = function (zone, options) {
    const solide = solideDe(options.solide), s = MEP.surface(options.nom || 'solide', 'solides:tournant', options.largeur || 480, options.hauteur || 380, options.etiquette || 'Solide à faire tourner');
    s.noeud.removeAttribute('data-champ'); s.noeud.removeAttribute('data-manipuler');
    const t = tournant(s, solide, options);
    s.svg.setAttribute('tabindex', '0');
    s.svg.addEventListener('keydown', function (e) { if (t.fleche(e.key)) { e.preventDefault(); e.stopPropagation(); } });
    zone.append(s.noeud);
    t.dessiner();
    return {
      noeud: s.noeud, svg: s.svg, solide: solide,
      vue: function (v) { if (v) t.vers(v, true); return t.vue(); },
      changer: function (etat) { Object.assign(t.etat, etat); t.dessiner(); }, // par exemple { aretes: ['AG'] } à la correction
      rendu: function () { return t.rendu; }, tourne: function () { return t.tourne; }
    };
  };

  const listeDe = function (solide, options) {
    const c = options.choisir;
    if (!c) return [];
    const l = c === 'sommets' ? solide.noms : c === 'aretes' ? solide.nomsAretes : c === 'faces' ? solide.nomsFaces : Object.keys(options.points || {}).filter(function (n) { return !/^_/.test(n); });
    return options.parmi ? l.filter(function (n) { return options.parmi.indexOf(n) >= 0; }) : l;
  };
  const NATURES = { sommets: 'sommet ', aretes: 'arête ', faces: 'face ', points: 'point ' };
  /*
   * { type: 'solides:tourner', nom: 'solide', solide, vue, choisir: 'sommets' | 'aretes' | 'faces' | 'points', nombre, ordre, points, parmi, dessin }
   * nombre : 1 (défaut : libre) ; ordre: true : les points sont reliés dans l'ordre des appuis (section à tracer).
   * Réponse : noms choisis (solide.nomsAretes, solide.nomsFaces), dans l'ordre alphabétique ou celui des appuis ; sans choisir, '' puis 'vu'.
   */
  MEP.saisies['solides:tourner'] = function (options, q, changer) {
    const h = MEP.html, nom = options.nom || 'solide', solide = solideDe(valeurDe(options.solide, q)), choisir = options.choisir, liste = listeDe(solide, options);
    const s = MEP.surface(nom, 'solides:tourner', options.largeur || 560, options.hauteur || 400, options.etiquette || 'Solide à faire tourner' + (choisir ? ' ; touche ce qui est demandé' : ''));
    let choix = [], bonnes = null, refusees = [], reperes = {};
    const lireTexte = function () { return choisir ? (options.ordre ? choix : choix.slice().sort()).join(' ') : t.tourne ? 'vu' : ''; };
    const dit = h('span', { 'class': 'mode', role: 'status' }), elements = {};
    const points = function (n) { return choisir === 'aretes' ? solide.aretes[solide.nomsAretes.indexOf(n)] : solide.faces[solide.nomsFaces.indexOf(n)]; };
    const t = tournant(s, solide, Object.assign({}, options, { apresTour: function () { if (!choisir) { montrer(); changer(); } } }), function (d) { placer(d); }, function (p) { const n = viser(p); if (n) basculer(n); });
    const cleDe = function (n) { return MEP.outilsSolides.lettres(n).sort().join(' '); }; // BA et AB, FEAB et ABFE : le même élément
    const nomDuSolide = function (n) { return liste.filter(function (x) { return x === n || cleDe(x) === cleDe(n); })[0] || n; };
    // Éléments choisis, corrigés ou refusés : trait, hachures et forme changent, pas seulement la couleur.
    const etat = function () {
      const e = {}, style = function (n) { return bonnes ? bonnes.indexOf(n) >= 0 ? 'correction' : 'refuse' : 'choisi'; }, l = bonnes ? bonnes.concat(refusees) : choix, base = options.dessin || {};
      if (choisir === 'aretes') e.aretes = (base.aretes || []).concat(l.map(function (n) { const a = points(n); return [a[0], a[1], style(n)]; }));
      if (choisir === 'faces') e.polygones = (base.polygones || []).concat(l.map(function (n) { return { points: points(n), style: style(n) }; }));
      if (choisir === 'sommets' || choisir === 'points') {
        e.sommets = l.map(function (n) { return [n, style(n)]; });
        if (options.ordre) {
          const suite = bonnes || choix, ferme = suite.length > 2 && (bonnes || options.nombre && suite.length >= options.nombre);
          if (ferme) e.polygones = (base.polygones || []).concat([{ points: suite, style: bonnes ? 'correction' : 'choisi' }]);
          else e.segments = (base.segments || []).concat(suite.slice(1).map(function (n, i) { return [suite[i], n, 'choisi']; }));
        }
      }
      return e;
    };
    // Pour le clavier et les lecteurs d'écran : un repère par élément, qui suit la rotation.
    const groupe = MEP.svg('g', {}, s.svg);
    liste.forEach(function (n) {
      const g = MEP.svg('g', { 'class': 'sol-element', tabindex: '0', role: 'checkbox', 'aria-checked': 'false', 'aria-label': NATURES[choisir] + n, 'data-element': n }, groupe);
      MEP.svg('circle', { 'class': 'sol-focus', r: 17 }, g);
      reperes[n] = { g: g, p: [0, 0] };
    });
    const interieur = function (c, p) { let oui = false; for (let i = 0, j = c.length - 1; i < c.length; j = i++) if (c[i][1] > p[1] !== c[j][1] > p[1] && p[0] < (c[j][0] - c[i][0]) * (p[1] - c[i][1]) / (c[j][1] - c[i][1]) + c[i][0]) oui = !oui; return oui; };
    const contourDe = function (n) { return points(n).map(function (i) { return t.rendu.ecran(i); }); };
    // Face tournée vers l'œil : le contour projeté tourne dans le même sens que vu de l'extérieur.
    const versOeil = function (n) {
      const V = MEP.vecteurs3, l = points(n).map(function (i) { return solide.sommets[i]; }), v = V.unite(V.normale(l)), dehors = V.scalaire(v, V.moins(l[0], V.moyenne(solide.sommets))) < 0 ? -1 : 1;
      return dehors * V.scalaire(v, t.rendu.regard.oeil) > 1e-6;
    };
    const placer = function (d) {
      liste.forEach(function (n) {
        const r = reperes[n];
        if (choisir === 'sommets' || choisir === 'points') r.p = d.ecran(n);
        else { const c = contourDe(n); r.p = [0, 1].map(function (k) { return c.reduce(function (a, x) { return a + x[k]; }, 0) / c.length; }); }
        r.g.setAttribute('transform', 'translate(' + r.p[0].toFixed(1) + ' ' + r.p[1].toFixed(1) + ')');
      });
    };
    let echelle = 1;
    s.taille(function (k) { echelle = k; });
    function viser(p) {
      if (choisir === 'faces') return liste.filter(function (n) { return versOeil(n) && interieur(contourDe(n), p); })[0];
      let mieux = 30 / echelle, r = null;
      liste.forEach(function (n) {
        let d;
        if (choisir === 'aretes') { const c = contourDe(n); d = MEP.outilsSolides.distanceSegment(p, [c[0][0], c[0][1], c[1][0], c[1][1]]); } else d = Math.hypot(p[0] - reperes[n].p[0], p[1] - reperes[n].p[1]);
        if (!t.rendu.visible(choisir === 'aretes' ? ['milieu'].concat(points(n)) : n)) d += 2; // à égalité, l'élément visible
        if (d < mieux) { mieux = d; r = n; }
      });
      return r;
    }
    const montrer = function () {
      s.noeud.setAttribute('data-valeur', lireTexte());
      liste.forEach(function (n) { reperes[n].g.setAttribute('aria-checked', choix.indexOf(n) >= 0 ? 'true' : 'false'); });
      if (!choisir) return;
      const l = mots(lireTexte());
      dit.textContent = MEP.typographie(!l.length ? 'Rien de choisi.' : (options.ordre ? 'Tracé : ' + l.join(', puis ') : 'Choisi : ' + l.join(', ')) + (options.nombre > 1 ? ' (' + l.length + ' sur ' + options.nombre + ')' : '') + '.');
      t.etat = etat();
      t.dessiner();
    };
    function basculer(n) {
      if (s.bloquee) return;
      const i = choix.indexOf(n);
      if (i >= 0) { if (options.ordre && i < choix.length - 1) return; choix.splice(i, 1); } // dans un tracé, seul le dernier point s'enlève
      else if (options.nombre === 1) choix = [n];
      else if (options.nombre && choix.length >= options.nombre) return;
      else choix.push(n);
      montrer();
      changer();
    }
    if (choisir) {
      if (options.ordre) s.bouton('Enlever le dernier point', '', function () { if (choix.length) { choix.pop(); montrer(); changer(); } });
      if (options.nombre !== 1) s.bouton('Tout effacer', '', function () { if (choix.length) { choix = []; montrer(); changer(); } });
      s.bas.append(dit);
    }
    s.noeud.addEventListener('keydown', function (e) {
      if (s.bloquee || e.target.tagName === 'BUTTON') return;
      const ici = liste.filter(function (n) { return reperes[n].g === e.target; })[0];
      if (e.key === ' ' && ici ? (basculer(ici), true) : t.fleche(e.key)) { e.preventDefault(); e.stopPropagation(); }
    });
    // Pour les tests : endroit de l'écran où le doigt prend cet élément, ou null (il faut tourner).
    s.noeud.position = function (n) {
      t.dessiner();
      let l = [reperes[n].p];
      if (choisir === 'aretes') { const c = contourDe(n); l = [.5, .35, .65, .2, .8].map(function (f) { return [c[0][0] + (c[1][0] - c[0][0]) * f, c[0][1] + (c[1][1] - c[0][1]) * f]; }); }
      const p = l.filter(function (x) { return viser(x) === n; })[0];
      return p ? s.ecran(p[0], p[1]) : null;
    };
    montrer();
    if (!choisir) t.dessiner();
    elements[nom] = s.noeud;
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = lireTexte(); return r; },
      clavier: function (e) { return !s.noeud.contains(document.activeElement) && !document.querySelector('.champ.actif') && t.fleche(e.key); },
      marquer: function (fautes) { if (choisir && fautes.indexOf(nom) >= 0) s.noeud.classList.add('sol-faute'); },
      remplir: function (v) { if (nom in v && choisir) { choix = mots(v[nom]).map(nomDuSolide); montrer(); } },
      corriger: function (bonne) {
        if (!choisir || bonne[nom] === undefined) return;
        const avant = choix;
        bonnes = mots(bonne[nom]).map(nomDuSolide);
        refusees = avant.filter(function (n) { return bonnes.indexOf(n) < 0; });
        choix = bonnes.slice();
        s.noeud.classList.remove('sol-faute');
        montrer();
        s.noeud.setAttribute('data-valeur', bonne[nom]);
        s.noeud.append(h('p', { 'class': 'sol-bilan' }, 'Bonne réponse : ' + bonnes.join(', ') + '.' + (refusees.length ? ' Barré : ' + refusees.join(', ') + '.' : '')));
      },
      // Après la correction, on peut encore tourner le solide ; on ne choisit plus.
      bloquer: function () { const c = basculer; basculer = function () {}; s.noeud.classList.add('sol-lu'); liste.forEach(function (n) { reperes[n].g.setAttribute('tabindex', '-1'); }); [].forEach.call(s.bas.querySelectorAll('button'), function (b) { if (/ffacer|Enlever/.test(b.textContent)) b.hidden = true; }); return c; }
    };
  };
  MEP.saisies['solides:tourner'].gestes = true;

  /* ---------- Globe terrestre ---------- */

  const sphere = function (lat, lon) { const a = lat * Math.PI / 180, l = lon * Math.PI / 180; return [Math.cos(a) * Math.sin(l), -Math.cos(a) * Math.cos(l), Math.sin(a)]; };
  const degres = function (v) { return String(v).replace('-', '').replace('.', ','); };
  // [latitude, longitude] en écriture machine : -20;55
  MEP.coordonneesTerre = function (lat, lon) { return Number(lat) + ';' + (Number(lon) === -180 ? 180 : Number(lon)); };
  // « 20° de latitude Sud et 55° de longitude Est »
  MEP.ecrireLatitude = function (v) { v = Number(v); return degres(v) + '°' + (v ? v > 0 ? ' Nord' : ' Sud' : ''); };
  MEP.ecrireLongitude = function (v) { v = Number(v); return degres(v) + '°' + (v && Math.abs(v) !== 180 ? v > 0 ? ' Est' : ' Ouest' : ''); };
  // options : { vue: [longitude du milieu, latitude du milieu], pas: { longitude: 10, latitude: 15 }, points: [{ nom, latitude, longitude, style }],
  //   noms (Équateur, Greenwich, pôles), lignes: true (parallèle et méridien des points), cadre }
  MEP.dessinerGlobe = function (svg, options) {
    const o = options || {}, vue = o.vue || [0, 20], R = MEP.regardSolide(vue), V = MEP.vecteurs3, c = o.cadre || MEP.outilsSolides.cadreDe(svg, 34), m = [c[0] + c[2] / 2, c[1] + c[3] / 2], r = Math.min(c[2], c[3]) / 2, pas = o.pas || { longitude: 10, latitude: 15 };
    const g = MEP.svg('g', { 'class': 'globe' }, svg), ecran = function (p) { return [m[0] + r * V.scalaire(R.X, p), m[1] - r * V.scalaire(R.Y, p)]; }, devant = function (p) { return V.scalaire(R.oeil, p) >= -1e-9; };
    const ici = function (lat, lon) { return ecran(sphere(lat, lon)); };
    MEP.svg('circle', { 'class': 'globe-mer', cx: m[0], cy: m[1], r: r }, g);
    const ligne = function (f, de, a, classe, cachee) { // partie visible, en traits d'un seul tenant
      let p = [];
      const poser = function () { if (p.length > 1) MEP.svg('path', { 'class': classe, d: MEP.outilsSolides.chemin(p) }, g); p = []; };
      for (let i = 0; i <= 72; i++) { const x = f(de + (a - de) * i / 72); if (devant(x) !== !!cachee) p.push(ecran(x)); else poser(); }
      poser();
    };
    const meridien = function (lon, classe, cachee) { ligne(function (t) { return sphere(t, lon); }, -90, 90, classe, cachee); };
    const parallele = function (lat, classe, cachee) { ligne(function (t) { return sphere(lat, t); }, vue[0] - 180, vue[0] + 180, classe, cachee); };
    for (let l = -180 + pas.longitude; l <= 180; l += pas.longitude) if (l) meridien(l, 'globe-ligne');
    for (let l = pas.latitude; l < 90; l += pas.latitude) { parallele(l, 'globe-ligne'); parallele(-l, 'globe-ligne'); }
    parallele(0, 'globe-equateur');
    meridien(0, 'globe-greenwich');
    const textes = [], ecrire = function (p, t, classe, dx, dy) { textes.push([p[0] + (dx || 0), p[1] + (dy || 0), t, classe]); };
    if (o.noms !== false) {
      const cote = Math.abs(vue[0] % 360) < 180 && vue[0] >= 0 ? -1 : 1; // loin du point étudié
      // Un nom ne se pose ni sur la croix d'un point, ni sur sa lettre, ni sur un autre nom : la première place libre, sinon la plus dégagée.
      const pris = [];
      (o.points || []).forEach(function (x) {
        const lat = Number(x.latitude), lon = Number(x.longitude), p = ici(lat, lon), t = x.nom || '';
        if (!devant(sphere(lat, lon))) return;
        pris.push([p[0], p[1], 10, 10]);
        if (t) pris.push([p[0] + (p[0] > m[0] + r * .7 ? -18 - 4 * t.length : 18 + 4 * (t.length - 1)), p[1] - 14, 6 * t.length + 2, 10]);
      });
      const nommer = function (t, places) {
        const large = 4 * t.length + 2;
        let mieux = -Infinity, choix = null;
        places.forEach(function (p) {
          if (!p) return;
          const libre = Math.min.apply(null, pris.map(function (b) { return Math.max(Math.abs(b[0] - p[0]) - b[2] - large, Math.abs(b[1] - p[1]) - b[3] - 8); }).concat(0));
          if (libre > mieux) { mieux = libre; choix = p; }
        });
        if (!choix) return;
        pris.push([choix[0], choix[1], large, 8]);
        ecrire(choix, t, 'legende petite globe-texte');
      };
      const place = function (lat, lon, dy) { const p = ici(lat, lon); return devant(sphere(lat, lon)) ? [p[0], p[1] + dy] : null; };
      nommer('Équateur', [[62, 13], [50, 13], [62, -13], [38, 13], [50, -13], [-62, 13], [-50, 13], [-62, -13], [25, 13]].map(function (k) { return place(0, vue[0] + k[0] * cote, k[1]); }));
      nommer('Greenwich', devant(sphere(-52, 0)) ? [-52, -40, -62, 40, 52, -28].map(function (lat) { return place(lat, 0, 0); }) : []);
      if (devant(sphere(90, 0))) ecrire(ici(90, 0), 'N', 'lettre globe-texte', 0, -14);
      if (devant(sphere(-90, 0))) ecrire(ici(-90, 0), 'S', 'lettre globe-texte', 0, 14);
    }
    const rendus = {};
    (o.points || []).forEach(function (x, i) {
      const lat = Number(x.latitude), lon = Number(x.longitude), p = ici(lat, lon), vu = devant(sphere(lat, lon)), st = ' globe-' + (x.style || 'p' + (i % 2 + 1));
      rendus[x.nom || i] = { p: p, vu: vu };
      if (o.lignes) { meridien(lon, 'globe-trait' + st); parallele(lat, 'globe-trait globe-pointille' + st); }
      if (!vu) return;
      MEP.svg('path', { 'class': 'globe-croix' + st, d: 'M' + (p[0] - 8) + ' ' + (p[1] - 8) + 'l16 16m0 -16l-16 16' }, g);
      if (x.nom) ecrire(p, x.nom, 'lettre globe-texte' + st, p[0] > m[0] + r * .7 ? -18 - 4 * x.nom.length : 18 + 4 * (x.nom.length - 1), -14);
    });
    textes.forEach(function (t) { MEP.svg('text', { 'class': t[3], x: t[0].toFixed(1), y: t[1].toFixed(1), dy: '.35em' }, g, t[2]); });
    return {
      groupe: g, points: rendus, ecran: ici, visible: function (lat, lon) { return devant(sphere(lat, lon)); },
      // Point du dessin -> [latitude, longitude], ramené au bord si le doigt est hors du disque.
      lire: function (p) {
        let x = (p[0] - m[0]) / r, y = (m[1] - p[1]) / r;
        const d = Math.hypot(x, y); if (d > .999) { x *= .999 / d; y *= .999 / d; }
        const w = V.plus(V.plus(V.fois(R.X, x), R.Y, y), V.unite(R.oeil), Math.sqrt(1 - x * x - y * y));
        return [Math.asin(borner(w[2], -1, 1)) * 180 / Math.PI, Math.atan2(w[0], -w[1]) * 180 / Math.PI];
      }
    };
  };
  /*
   * { type: 'solides:globe', nom: 'globe', pas: { longitude: 10, latitude: 15 }, depart: '0;0', vue, point: 'M', affiche: true, points: […] }
   * Réponse '-20;55' (latitude ; longitude) ; Nord et Est positifs ; '' tant que le point n'a pas bougé.
   */
  MEP.saisies['solides:globe'] = function (options, q, changer) {
    const h = MEP.html, nom = options.nom || 'globe', pas = options.pas || { longitude: 10, latitude: 15 }, s = MEP.surface(nom, 'solides:globe', options.largeur || 440, options.hauteur || 400, options.etiquette || 'Globe terrestre : place le point');
    const depart = String(options.depart || '0;0').split(';').map(Number), dessin = MEP.svg('g', {}, s.svg), elements = {}, point = options.point || 'M';
    let ici = depart.slice(), vue = options.vue || [borner(depart[1], -180, 180) + 15, 20], touche = false, bonne = null, rendu = null;
    const dit = h('span', { 'class': 'mode', role: 'status' });
    const rond = function (v, p) { return Math.round(v / p) * p || 0; };
    const lonDe = function (l) { l = ((l + 180) % 360 + 360) % 360 - 180; return l === -180 ? 180 : l; };
    const lireTexte = function () { return touche ? MEP.coordonneesTerre(ici[0], ici[1]) : ''; };
    const dessiner = function () {
      MEP.vider(dessin);
      const l = (options.points || []).concat([{ nom: point, latitude: ici[0], longitude: ici[1], style: bonne ? 'correction' : 'p1' }]).concat(bonne && bonne.avant ? [{ nom: '', latitude: bonne.avant[0], longitude: bonne.avant[1], style: 'refuse' }] : []);
      rendu = MEP.dessinerGlobe(dessin, { vue: vue, pas: pas, points: l, lignes: options.lignes, noms: options.noms, cadre: [22, 26, s.largeur - 44, s.hauteur - 52] });
      s.noeud.setAttribute('data-valeur', lireTexte());
      dit.textContent = MEP.typographie(options.affiche === false && !bonne ? touche ? 'Point ' + point + ' placé.' : 'Déplace le point ' + point + '.' : 'Point ' + point + ' : latitude ' + MEP.ecrireLatitude(ici[0]) + ', longitude ' + MEP.ecrireLongitude(ici[1]) + '.');
    };
    const montrerPoint = function () { // tourne juste assez pour garder le point bien visible
      const d = lonDe(ici[1] - vue[0]);
      vue = [vue[0] + (d > 55 ? d - 55 : d < -55 ? d + 55 : 0), ici[0] < -45 ? -20 : ici[0] > -15 ? 20 : vue[1]];
    };
    const poser = function (lat, lon, tourner) {
      const n = [borner(lat, -90, 90), lonDe(lon)], bouge = n[0] !== ici[0] || n[1] !== ici[1];
      ici = n;
      if (bouge) touche = true;
      if (tourner) montrerPoint();
      dessiner();
      if (bouge) changer();
    };
    s.glisser(s.svg, function (p) {
      const suivre = function (x) { const c = rendu.lire(x), max = Math.floor(89.9 / pas.latitude) * pas.latitude; poser(borner(rond(c[0], pas.latitude), -max, max), rond(c[1], pas.longitude)); };
      suivre(p);
      return suivre;
    }, function () { montrerPoint(); dessiner(); });
    const pousser = function (dlat, dlon) { const max = Math.floor(89.9 / pas.latitude) * pas.latitude; poser(borner(ici[0] + dlat * pas.latitude, -max, max), ici[1] + dlon * pas.longitude, true); };
    [['▲ Nord', 1, 0], ['▼ Sud', -1, 0], ['◄ Ouest', 0, -1], ['► Est', 0, 1]].forEach(function (b) { s.bouton(b[0], 'Déplacer le point vers ' + (b[1] ? 'le ' : 'l’') + b[0].slice(2), function () { pousser(b[1], b[2]); }); });
    s.bouton('Tourner le globe ◄', '', function () { vue = [vue[0] + 30, vue[1]]; dessiner(); });
    s.bouton('Tourner le globe ►', '', function () { vue = [vue[0] - 30, vue[1]]; dessiner(); });
    s.bas.append(dit);
    const fleche = function (cle) { const d = { ArrowUp: [1, 0], ArrowDown: [-1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[cle]; if (!d || s.bloquee) return false; pousser(d[0], d[1]); return true; };
    s.svg.setAttribute('tabindex', '0');
    s.noeud.addEventListener('keydown', function (e) { if (e.target.tagName !== 'BUTTON' && fleche(e.key)) { e.preventDefault(); e.stopPropagation(); } });
    s.noeud.position = function (t) { const c = t.split(';').map(Number); if (!rendu.visible(c[0], c[1])) return null; const p = rendu.ecran(c[0], c[1]), v = rendu.lire(p); return rond(v[0], pas.latitude) === c[0] && lonDe(rond(v[1], pas.longitude)) === c[1] ? s.ecran(p[0], p[1]) : null; };
    dessiner();
    elements[nom] = s.noeud;
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = lireTexte(); return r; },
      clavier: function (e) { return !s.noeud.contains(document.activeElement) && !document.querySelector('.champ.actif') && fleche(e.key); },
      marquer: function (fautes) { if (fautes.indexOf(nom) >= 0) s.noeud.classList.add('sol-faute'); },
      remplir: function (v) { if (v[nom]) { ici = v[nom].split(';').map(Number); touche = true; montrerPoint(); dessiner(); } },
      corriger: function (b) {
        if (!b[nom]) return;
        const c = b[nom].split(';').map(Number), change = c[0] !== ici[0] || c[1] !== ici[1];
        bonne = { avant: change && touche ? ici : null };
        ici = c; touche = true;
        s.noeud.classList.remove('sol-faute');
        montrerPoint();
        dessiner();
      },
      bloquer: function () { s.bloquer(); if (dit.textContent) s.noeud.append(h('p', { 'class': 'sol-bilan' }, dit.textContent)); }
    };
  };
  MEP.saisies['solides:globe'].gestes = true;

  // Coordonnées écrites : r = { latitude: '20', ns: 'S', longitude: '55', eo: 'E' } (O ou W pour l'ouest) ; attendues : [-20, 55].
  // vide incomplet ecriture juste ; inverse (latitude et longitude échangées) ; hemisphere (bons degrés, mauvaise lettre) ; latitude, longitude (une seule est fausse) ; faux.
  MEP.comparerCoordonneesTerre = function (r, attendues) {
    const c = [r.latitude, r.longitude].map(function (t) { return String(t || '').replace('°', '').trim(); }), l = [r.ns, r.eo].map(function (t) { return String(t || '').trim().charAt(0).toUpperCase().replace('W', 'O'); }), a = attendues.map(Number);
    if (!c[0] && !c[1] && !l[0] && !l[1]) return 'vide';
    if (!c[0] || !c[1]) return 'incomplet';
    const lus = c.map(function (t) { return MEP.lireNombre(t); });
    if (lus.some(function (x) { return x.code || !x.valeur; }) || c.some(function (t) { return /[-−+]/.test(t); })) return 'ecriture'; // le signe est dit par la lettre
    const n = lus.map(function (x) { return x.valeur; }), pole = Math.abs(a[0]) === 90, libre = [a[0] === 0, pole || a[1] === 0 || Math.abs(a[1]) === 180]; // la lettre ne sert à rien
    if (l.some(function (x, i) { return !x && !libre[i]; })) return 'incomplet';
    const egal = function (i, j) { return n[i].egale(MEP.nb(String(Math.abs(a[j])).replace('.', ','))); };
    const lettre = [libre[0] || l[0] === (a[0] > 0 ? 'N' : 'S'), libre[1] || l[1] === (a[1] > 0 ? 'E' : 'O')], d = [egal(0, 0), pole || egal(1, 1)];
    if (d[0] && d[1]) return lettre[0] && lettre[1] ? 'juste' : 'hemisphere';
    if (egal(0, 1) && egal(1, 0)) return 'inverse';
    if (d[0] && lettre[0]) return 'longitude';
    if (d[1] && lettre[1]) return 'latitude';
    return 'faux';
  };

  /* ---------- Perspective à tracer sur quadrillage ---------- */

  // Traits : [[style, [x, y], [x, y]], …], style 'p' (plein) ou 'c' (caché, en pointillé). Une seule écriture par dessin.
  const avant = function (a, b) { return a[0] - b[0] || a[1] - b[1]; };
  const ranger = function (t) { return avant(t[1], t[2]) <= 0 ? t : [t[0], t[2], t[1]]; };
  const texteTrait = function (t) { return t[0] + ':' + t[1].join(';') + '_' + t[2].join(';'); };
  MEP.ecrireTraits = function (traits) { return traits.map(ranger).sort(function (s, t) { return avant(s[1], t[1]) || avant(s[2], t[2]) || (s[0] < t[0] ? 1 : -1); }).map(texteTrait).join(' '); };
  MEP.lireTraits = function (texte) { return mots(texte).map(function (m) { const p = m.split(':'), l = p[1].split('_').map(function (x) { return x.split(';').map(Number); }); return [p[0], l[0], l[1]]; }); };
  // Arêtes d'un solide à faces planes en perspective cavalière, sur les nœuds : { origine: [x, y] (point (0, 0, 0)), fuyante: [dx, dy] } ; y vers le bas.
  // Chaque unité du solide vaut un carreau ; fuyante : ce que devient une unité vers le fond (dy négatif : vers le haut).
  MEP.traitsSolide = function (solide, options) {
    const s = solideDe(solide), o = options, f = o.fuyante || [.5, -.5], R = MEP.regardSolide({ fuyante: [f[0], -f[1]] }), V = MEP.vecteurs3, U = MEP.outilsSolides;
    const p = s.sommets.map(function (q) { return [o.origine[0] + V.scalaire(R.X, q), o.origine[1] - V.scalaire(R.Y, q)].map(function (v) { return Number(v.toFixed(6)); }); });
    return s.aretes.map(function (a) { const m = V.entre(s.sommets[a[0]], s.sommets[a[1]], .5); return ranger([s.corps.some(function (c) { return !!U.traverse(c, m, R.oeil, 1e-4 * s.taille, 0); }) ? 'c' : 'p', p[a[0]], p[a[1]]]); });
  };
  // Traits bout à bout, de même style et sur la même droite : un seul trait.
  const souder = function (l) {
    const r = l.map(ranger).slice();
    for (let suite = true; suite;) {
      suite = false;
      for (let i = 0; i < r.length && !suite; i++) for (let j = 0; j < r.length && !suite; j++) {
        const a = r[i], b = r[j];
        if (i === j || a[0] !== b[0] || avant(a[1], b[1]) > 0) continue;
        const u = [a[2][0] - a[1][0], a[2][1] - a[1][1]], aligne = function (p) { return Math.abs(u[0] * (p[1] - a[1][1]) - u[1] * (p[0] - a[1][0])) < 1e-9; };
        if (!aligne(b[1]) || !aligne(b[2]) || avant(b[1], a[2]) > 0) continue;
        r[i] = [a[0], a[1], avant(a[2], b[2]) > 0 ? a[2] : b[2]];
        r.splice(j, 1);
        suite = true;
      }
    }
    return r;
  };
  // attendus : un texte, une liste de traits, ou plusieurs dessins possibles [texte, texte]. Un trait fait en deux morceaux est accepté.
  // -> { code, fautes: [traits en trop ou mal faits], manque: n } ; codes : vide juste incomplet trop style faux.
  MEP.comparerTraits = function (r, attendus) {
    const enListe = function (x) { return typeof x === 'string' ? MEP.lireTraits(x) : x; }, plusieurs = Array.isArray(attendus) && typeof attendus[0] === 'string';
    const faits = souder(MEP.lireTraits(r));
    if (!faits.length) return { code: 'vide', fautes: [], manque: 0 };
    const place = function (t) { return texteTrait(t).slice(2); };
    const rang = ['juste', 'incomplet', 'trop', 'style', 'faux'];
    return (plusieurs ? attendus : [attendus]).map(function (x) {
      const buts = souder(enListe(x)), textes = buts.map(texteTrait), places = buts.map(place);
      const bons = faits.filter(function (t) { return textes.indexOf(texteTrait(t)) >= 0; }), mal = faits.filter(function (t) { return textes.indexOf(texteTrait(t)) < 0; });
      const style = mal.length && mal.every(function (t) { return places.indexOf(place(t)) >= 0; }), manque = buts.length - bons.length;
      const code = !mal.length ? manque ? 'incomplet' : 'juste' : style ? 'style' : !manque ? 'trop' : 'faux';
      return { code: code, fautes: mal.map(texteTrait), manque: manque };
    }).sort(function (a, b) { return rang.indexOf(a.code) - rang.indexOf(b.code) || a.fautes.length - b.fautes.length; })[0];
  };
  /*
   * { type: 'solides:perspective', nom: 'traits', colonnes: 14, lignes: 10, donnes: 'p:1;2_3;4 …' (traits déjà là, ineffaçables), nombre: 3, noms: [['A', 1, 2]], fond }
   * Réponse : 'p:1;2_3;4 c:3;4_5;4', seulement les traits de l'élève. Toujours écrite avec MEP.ecrireTraits.
   */
  MEP.saisies['solides:perspective'] = function (options, q, changer) {
    const h = MEP.html, nom = options.nom || 'traits', C = options.colonnes, L = options.lignes, m = 24, k = Math.min(48, (options.largeur || 720) / C, (options.hauteur || 440) / L);
    const s = MEP.surface(nom, 'solides:perspective', C * k + 2 * m, L * k + 2 * m, options.etiquette || 'Quadrillage : trace les arêtes demandées'), svg = s.svg;
    const X = function (p) { return [m + k * p[0], m + k * p[1]]; }, elements = {}, donnes = typeof options.donnes === 'string' ? MEP.lireTraits(options.donnes) : options.donnes || [];
    let traits = [], style = 'p', debut = null, vise = null, curseur = null, bonnes = null, refus = [];
    let d = ''; for (let i = 0; i <= C; i++) d += 'M' + X([i, 0]).join(' ') + 'V' + (m + k * L); for (let i = 0; i <= L; i++) d += 'M' + X([0, i]).join(' ') + 'H' + (m + k * C);
    MEP.svg('path', { 'class': 'sol-grille', d: d }, svg);
    if (options.fond) options.fond(MEP.svg('g', {}, svg), X);
    const calque = MEP.svg('g', {}, svg);
    const trait = function (t, classe) { const a = X(t[1]), b = X(t[2]); MEP.svg('path', { 'class': 'persp ' + classe + (t[0] === 'c' ? ' persp-cache' : ''), d: 'M' + a.join(' ') + 'L' + b.join(' ') }, calque); };
    const boutons = {}, dit = h('span', { 'class': 'mode', role: 'status' });
    const lireTexte = function () { return MEP.ecrireTraits(traits); };
    const montrer = function () {
      MEP.vider(calque);
      donnes.forEach(function (t) { trait(t, 'persp-donne'); });
      if (bonnes) { bonnes.forEach(function (t) { trait(t, 'persp-bon'); }); refus.forEach(function (t) { trait(t, 'persp-refus'); }); } else traits.forEach(function (t) { trait(t, 'persp-fait'); });
      (options.noms || []).forEach(function (n) { const p = X([n[1], n[2]]); MEP.svg('text', { 'class': 'lettre sol-nom', x: p[0] + (n[3] === undefined ? -13 : n[3]), y: p[1] + (n[4] === undefined ? -12 : n[4]), dy: '.35em' }, calque, n[0]); });
      if (debut) { const p = X(debut); MEP.svg('circle', { 'class': 'persp-debut', cx: p[0], cy: p[1], r: 9 }, calque); if (vise && avant(debut, vise)) trait([style, debut, vise], 'persp-vise'); }
      if (vise && !bonnes) { const p = X(vise); MEP.svg('circle', { 'class': 'persp-noeud', cx: p[0], cy: p[1], r: 6 }, calque); }
      if (curseur && !bonnes) { const p = X(curseur); MEP.svg('path', { 'class': 'persp-curseur', d: 'M' + (p[0] - 14) + ' ' + p[1] + 'h28M' + p[0] + ' ' + (p[1] - 14) + 'v28' }, calque); }
      s.noeud.setAttribute('data-valeur', lireTexte());
      ['p', 'c', 'gomme'].forEach(function (n) { boutons[n].setAttribute('aria-pressed', style === n ? 'true' : 'false'); });
      const n = traits.length;
      dit.textContent = debut ? 'Touche l’autre extrémité.' : (n ? n + (n > 1 ? ' traits' : ' trait') : 'Aucun trait') + (options.nombre ? ' sur ' + options.nombre : '') + '.';
    };
    const pareil = function (t, a, b) { const u = ranger([0, a, b]); return !avant(t[1], u[1]) && !avant(t[2], u[2]); };
    const relier = function (a, b) {
      debut = null;
      if (!avant(a, b) || donnes.map(ranger).some(function (t) { return pareil(t, a, b); })) { montrer(); return; }
      const i = traits.map(function (t) { return pareil(t, a, b); }).indexOf(true);
      if (i >= 0) traits.splice(i, 1); // retracer un trait change son style
      traits.push(ranger([style, a, b]));
      montrer();
      changer();
    };
    const gommer = function (p) {
      let mieux = 24, r = -1;
      traits.forEach(function (t, i) { const a = X(t[1]), b = X(t[2]), e = MEP.outilsSolides.distanceSegment(p, [a[0], a[1], b[0], b[1]]); if (e < mieux) { mieux = e; r = i; } });
      if (r >= 0) { traits.splice(r, 1); montrer(); changer(); }
    };
    const noeudDe = function (p) { return [borner(Math.round((p[0] - m) / k), 0, C), borner(Math.round((p[1] - m) / k), 0, L)]; };
    let depart = null;
    s.glisser(svg, function (p) {
      if (style === 'gomme') return null;
      curseur = null; vise = noeudDe(p); depart = vise;
      montrer();
      return function (x) { if (!debut) debut = depart; vise = noeudDe(x); montrer(); };
    }, function (p, appui, annule) {
      if (style === 'gomme') { if (!annule) gommer(p); return; }
      const fin = noeudDe(p);
      vise = null;
      if (annule) debut = null;
      else if (appui) { if (debut && avant(debut, fin)) { relier(debut, fin); return; } debut = debut ? null : fin; }
      else if (debut) { relier(debut, fin); return; }
      montrer();
    });
    const mode = function (n) { return function () { style = n; if (n === 'gomme') debut = null; montrer(); }; };
    boutons.p = s.bouton('Trait plein', '', mode('p'));
    boutons.c = s.bouton('Pointillé', '', mode('c'));
    boutons.gomme = s.bouton('Gomme', '', mode('gomme'));
    [['p', ''], ['c', ' persp-cache']].forEach(function (x) { const v = MEP.svg('svg', { 'class': 'persp-modele', viewBox: '0 0 44 8', width: 44, height: 8, 'aria-hidden': 'true' }); MEP.svg('path', { 'class': 'persp persp-modele-trait' + x[1], d: 'M2 4H42' }, v); boutons[x[0]].append(v); });
    s.bouton('Tout effacer', '', function () { if (!traits.length && !debut) return; traits = []; debut = null; montrer(); changer(); });
    s.bas.append(dit);
    const touche = function (cle) {
      const f = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[cle];
      if (f) { curseur = curseur ? [borner(curseur[0] + f[0], 0, C), borner(curseur[1] + f[1], 0, L)] : [Math.round(C / 2), Math.round(L / 2)]; vise = debut ? curseur : null; montrer(); return true; }
      if (cle === ' ' && curseur) { vise = null; if (style === 'gomme') gommer(X(curseur)); else if (debut) relier(debut, curseur); else { debut = curseur; montrer(); } return true; }
      if (cle === 'p' || cle === 'P') { style = style === 'p' ? 'c' : 'p'; montrer(); return true; }
      if (cle === 'Backspace' && traits.length) { traits.pop(); montrer(); changer(); return true; }
      if (cle === 'Escape' && debut) { debut = null; vise = null; montrer(); return true; }
      return false;
    };
    s.noeud.position = function (x, y) { const p = X([x, y]); return s.ecran(p[0], p[1]); };
    montrer();
    elements[nom] = s.noeud;
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = lireTexte(); return r; },
      clavier: function (e) { if (s.bloquee || document.querySelector('.champ.actif') || e.key === ' ' && document.activeElement && document.activeElement.tagName === 'BUTTON') return false; return touche(e.key); },
      marquer: function (fautes) { if (fautes.indexOf(nom) >= 0) s.noeud.classList.add('sol-faute'); },
      remplir: function (v) { if (nom in v) { traits = MEP.lireTraits(v[nom]); montrer(); } },
      corriger: function (b) {
        if (b[nom] === undefined) return;
        bonnes = MEP.lireTraits(b[nom]);
        const l = bonnes.map(texteTrait);
        refus = souder(traits).filter(function (t) { return l.indexOf(texteTrait(t)) < 0 && !bonnes.some(function (u) { return pareil(u, t[1], t[2]); }); });
        traits = bonnes.slice(); debut = vise = null;
        s.noeud.classList.remove('sol-faute');
        montrer();
      },
      bloquer: function () { s.bloquer(); }
    };
  };
  MEP.saisies['solides:perspective'].gestes = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
