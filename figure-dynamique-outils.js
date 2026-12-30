/*
 * figure-dynamique-outils.js — figure dynamique : outils de construction
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Chargé par figure-dynamique.js. L'élève choisit un outil, puis touche les objets demandés, sur la figure ou dans la liste de
// boutons. Les objets restent liés : MEP.verifierConstruction déforme la figure. Exemples : guide-composants/figure-dynamique.md.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  const I = MEP.figureInterne = MEP.figureInterne || {};
  const LETTRES = 'EFGHIJKLMNPQRSTUVWXYZABCDO'.split('');

  // Pour solution() et les cas de test : MEP.ecrireConstruction({ d: ['droite', 'A', 'B'], I: ['milieu', 'A', 'B'] }, { A: [100, 80] }).
  MEP.ecrireConstruction = function (objets, positions) {
    const p = positions || {};
    return Object.keys(p).map(function (n) { return I.ecrirePosition(n, p[n]); }).concat(Object.keys(objets).map(function (n) { return I.ecrireObjet(n, objets[n]); })).join(' ');
  };

  // attend : ce qu'il faut toucher à chaque étape ; aide : les mots de la consigne ; libre : dans l'ordre que l'on veut.
  // Genres : point, ligne (droites, segments, côtés d'un polygone), segment (segments et côtés), rond, objet (tout, sauf un côté).
  const deux = function (type) { return function (a) { return [type].concat(a); }; };
  const OUTILS = {
    deplacer: { nom: 'Déplacer' },
    point: { nom: 'Point' },
    segment: { nom: 'Segment', attend: ['point', 'point'], aide: ['une extrémité', 'l’autre extrémité'], faire: deux('segment') },
    droite: { nom: 'Droite', attend: ['point', 'point'], aide: ['un point de la droite', 'un autre point de la droite'], faire: deux('droite') },
    'demi-droite': { nom: 'Demi-droite', attend: ['point', 'point'], aide: ['l’origine', 'un autre point de la demi-droite'], faire: deux('demi-droite') },
    vecteur: { nom: 'Vecteur', attend: ['point', 'point'], aide: ['l’origine', 'l’extrémité'], faire: deux('vecteur') },
    polygone: { nom: 'Triangle', attend: ['point', 'point', 'point'], aide: ['un sommet', 'un deuxième sommet', 'le troisième sommet'], faire: deux('polygone') },
    parallele: { nom: 'Parallèle', attend: ['ligne', 'point'], libre: true, aide: ['la droite', 'le point par où passe la parallèle'], faire: deux('parallele') },
    perpendiculaire: { nom: 'Perpendiculaire', attend: ['ligne', 'point'], libre: true, aide: ['la droite', 'le point par où passe la perpendiculaire'], faire: deux('perpendiculaire') },
    milieu: { nom: 'Milieu', attend: ['point|segment', 'point'], aide: ['un segment, ou une extrémité', 'l’autre extrémité'], faire: deux('milieu') },
    mediatrice: { nom: 'Médiatrice', attend: ['point|segment', 'point'], aide: ['un segment, ou une extrémité', 'l’autre extrémité'], faire: deux('mediatrice') },
    bissectrice: { nom: 'Bissectrice', attend: ['point', 'point', 'point'], aide: ['un point d’un côté de l’angle', 'le sommet de l’angle', 'un point de l’autre côté'], faire: deux('bissectrice') },
    intersection: { nom: 'Intersection', attend: ['ligne|rond', 'ligne|rond'], aide: ['une ligne', 'l’autre ligne'] },
    cercle: { nom: 'Cercle', attend: ['point', 'point'], aide: ['le centre', 'un point du cercle'], faire: deux('cercle') },
    compas: { nom: 'Compas', attend: ['point', 'point', 'point'], aide: ['le centre', 'une extrémité de l’écartement', 'l’autre extrémité'], faire: deux('cercle') },
    symetrique: { nom: 'Symétrique', attend: ['objet', 'point|ligne'], aide: ['l’objet à transformer', 'le centre ou l’axe'], faire: deux('symetrique') },
    translation: { nom: 'Translation', attend: ['objet', 'point', 'point'], aide: ['l’objet à transformer', 'l’origine du vecteur', 'l’extrémité du vecteur'], faire: function (a) { return ['image', a[0], 'translation', a[1], a[2]]; } },
    rotation: { nom: 'Rotation', attend: ['objet', 'point'], aide: ['l’objet à transformer', 'le centre'], faire: function (a, o) { return ['image', a[0], 'rotation', a[1], o.angle, o.sens || 'direct']; } },
    nommer: { nom: 'Nommer', attend: ['eleve'], aide: ['l’objet à nommer'] },
    gomme: { nom: 'Gomme', attend: ['eleve'], aide: ['l’objet à effacer'] }
  };
  const CREE = { segment: 's', droite: 'd', 'demi-droite': 'd', vecteur: 'v', polygone: 't', parallele: 'd', perpendiculaire: 'd', mediatrice: 'd', bissectrice: 'd', cercle: 'c' };
  const MOTS = { segment: 'segment', droite: 'droite', 'demi-droite': 'demi-droite', cercle: 'cercle', arc: 'arc', polygone: 'polygone', point: 'point' };
  const ENTOURE = { segment: ['[', ']'], droite: ['(', ')'], 'demi-droite': ['[', ')'], vecteur: ['', ''] };

  MEP.saisies['figure-dynamique:outils'] = function (options, question, changer) {
    const h = MEP.html, type = 'figure-dynamique:outils', nom = options.nom || 'figure', G = MEP.geo;
    const depart = I.description(options.depart), premiers = depart.mobiles, d = Object.assign({}, depart, { mobiles: premiers.slice() });
    const permis = ['deplacer'].concat(options.outils.filter(function (n) { return n !== 'deplacer' && n !== 'gomme'; }), 'gomme').filter(function (n) {
      if (!OUTILS[n]) throw new Error('Figure dynamique : outil inconnu, ' + n);
      return n !== 'deplacer' || premiers.length || options.outils.indexOf('point') >= 0;
    });
    const nommer = permis.indexOf('nommer') >= 0, alphabet = options.noms || LETTRES;
    let objets = {}, passe = [], outil = null, pris = [], aNommer = null, corrige = false, dernier = null, clavier = false; // clavier : le bouton de la liste a été actionné sans le doigt
    const F = I.creer(d, { nom: nom, type: type, changer: changer, valeur: function () { return valeur(); }, choisir: function () { if (outil !== 'deplacer') choisirOutil('deplacer', true); else afficher(); } });
    const s = F.s, barre = h('div', { 'class': 'fd-outils', role: 'group', 'aria-label': 'Outils' }), liste = h('div', { 'class': 'fd-noms', role: 'group', 'aria-label': 'Objets à choisir' }), boutons = {}, fleches = [];
    s.noeud.insertBefore(barre, s.noeud.firstChild);
    s.noeud.insertBefore(liste, s.bas);
    const vise = MEP.svg('g', { 'class': 'fd-vises' });
    s.svg.insertBefore(vise, F.toucher);

    /* ---------- État ---------- */

    const libre = function (def) { return def[0] === 'point' || def[0] === 'sur'; };
    const valeur = function () {
      const p = {}, o = {};
      if (premiers.some(function (n) { return F.pos[n] !== undefined; })) premiers.forEach(function (n) { p[n] = F.position(n); });
      Object.keys(objets).forEach(function (n) {
        const x = F.pos[n], def = objets[n];
        o[n] = x === undefined ? def : def[0] === 'sur' ? ['sur', def[1], x] : ['point', x[0], x[1]];
      });
      return MEP.ecrireConstruction(o, p);
    };
    const anonyme = function (n) { return /^p\d+$/.test(n); };
    // Remet la figure en accord avec la liste des objets de l'élève.
    const accorder = function () {
      F.ajoutes = {};
      Object.keys(objets).forEach(function (n) {
        const def = objets[n], ligne = CREE[def[0]] || !estPoint(n);
        F.ajoutes[n] = def.concat(ligne ? /^[a-z]\d+$/.test(n) && alphabet.indexOf(n) < 0 ? {} : { nom: def[0] === 'cercle' || def[0] === 'vecteur' ? n : '(' + n + ')' } : { nom: anonyme(n) ? '' : n });
      });
      const mobiles = premiers.concat(Object.keys(objets).filter(function (n) { return libre(objets[n]); }));
      d.mobiles.slice().forEach(function (n) { if (mobiles.indexOf(n) < 0) { d.mobiles.splice(d.mobiles.indexOf(n), 1); F.oterPrise(n); } });
      mobiles.forEach(function (n) { if (d.mobiles.indexOf(n) < 0) { d.mobiles.push(n); F.ajouterPrise(n); } });
      if (d.mobiles.indexOf(F.choisi) < 0) F.choisi = d.mobiles[0];
    };
    const estPoint = function (n) { // nature d'un objet de l'élève, même s'il n'existe pas dans cette position
      const def = objets[n] || d.objets[n];
      if (def[0] === 'symetrique' || def[0] === 'image') return estNom(def[1]) && estPoint(def[1]);
      return ['point', 'sur', 'milieu', 'intersection', 'projete', 'centre', 'calcul'].indexOf(def[0]) >= 0;
    };
    const estNom = function (n) { return !!(objets[n] || d.objets[n]); };
    const copie = function () { return JSON.stringify({ o: objets, p: F.pos }); };
    const remettre = function (t) { const e = JSON.parse(t); objets = e.o; F.pos = e.p; };
    const memoriser = function () { passe.push(copie()); if (passe.length > 60) passe.shift(); };
    const fini = function (texte) { pris = []; aNommer = null; accorder(); F.change(); afficher(texte); };

    /* ---------- Objets que l'on peut toucher ---------- */

    const cotes = function () { // côtés des polygones de départ, s'il n'y a pas déjà un segment
      const l = [], vus = {};
      const cle = function (a, b) { return a < b ? a + ',' + b : b + ',' + a; };
      Object.keys(d.objets).forEach(function (n) { const o = d.objets[n]; if (o[0] === 'segment') vus[cle(o[1], o[2])] = true; });
      Object.keys(d.objets).forEach(function (n) {
        if (d.objets[n][0] !== 'polygone' || I.options(d.objets[n]).cache) return;
        const a = d.objets[n].slice(1).filter(function (x) { return typeof x === 'string'; });
        a.forEach(function (x, i) { const y = a[(i + 1) % a.length]; if (!vus[cle(x, y)]) { vus[cle(x, y)] = true; l.push(x < y ? [x + y, x, y] : [y + x, y, x]); } });
      });
      return l;
    };
    // -> [{ n, texte, o }] : les objets permis à cette étape
    const candidats = function (genre) {
      const g = F.g, l = [], veut = function (x) { return genre.split('|').indexOf(x) >= 0; }, tous = F.objets();
      Object.keys(tous).forEach(function (n) {
        const o = g.objets[n], eleve = !!objets[n];
        if (I.DECORS[tous[n][0]] || I.options(tous[n]).cache || I.options(tous[n]).inerte || !o && !(eleve && veut('eleve'))) return;
        const bon = veut('objet') || veut('eleve') && eleve || o && (veut(o.type) || veut('ligne') && I.estLigne(o) || veut('rond') && I.estRond(o) || veut('segment') && o.type === 'segment');
        if (bon) l.push({ n: n, texte: libelle(n), o: o });
      });
      if (veut('ligne') || veut('segment')) cotes().forEach(function (c) { const A = g.point(c[1]), B = g.point(c[2]); if (A && B) l.push({ n: c[0], texte: '[' + c[0] + ']', o: { type: 'segment', a: A, b: B }, cote: true }); });
      return l;
    };
    const libelle = function (n) {
      const def = F.def(n), op = I.options(def), e = ENTOURE[def[0]];
      if (op.nom) return op.nom;
      if (estPoint(n)) return anonyme(n) ? 'point ' + n.slice(1) : n;
      if (e && [def[1], def[2]].every(function (x) { return typeof x === 'string' && !anonyme(x); })) return (def[0] === 'vecteur' ? 'vecteur ' : '') + e[0] + def[1] + def[2] + e[1];
      const rang = Object.keys(objets).filter(function (k) { return !estPoint(k) && objets[k][0] === def[0]; }).indexOf(n) + 1;
      const mot = OUTILS[def[0]] && CREE[def[0]] ? OUTILS[def[0]].nom.toLowerCase() : def[0] === 'image' || def[0] === 'symetrique' ? 'image' : MOTS[(F.g.objets[n] || {}).type] || def[0];
      if (!rang && /^[a-z]+\d+$/.test(n)) { // objet de départ sans nom : son nom interne ne dit rien à l'élève
        const autres = Object.keys(d.objets).filter(function (k) { return d.objets[k][0] === def[0] && /^[a-z]+\d+$/.test(k) && !I.options(d.objets[k]).nom && !I.options(d.objets[k]).cache; });
        return mot + ' de départ' + (autres.length > 1 ? ' ' + (autres.indexOf(n) + 1) : '');
      }
      return mot + ' ' + (rang || n);
    };
    const ecart = function (o, p) {
      if (!o) return Infinity;
      if (o.type === 'point') return G.distance(o.p, p);
      if (o.type !== 'polygone') return G.distanceObjet(o, p);
      return Math.min.apply(null, o.points.map(function (q, i) { return G.distanceObjet({ type: 'segment', a: q, b: o.points[(i + 1) % o.points.length] }, p); }));
    };
    const touche = function (p, l) { // un point passe avant une ligne
      const k = s.svg.getScreenCTM().a || 1;
      let m = Math.max(26, 24 / k), r = null;
      l.forEach(function (c) { const e = c.o && c.o.type === 'point' ? ecart(c.o, p) : Infinity; if (e < m) { m = e; r = c; } });
      if (r) return r;
      m = Math.max(20, 20 / k);
      l.forEach(function (c) { const e = c.o && c.o.type !== 'point' ? ecart(c.o, p) : Infinity; if (e < m) { m = e; r = c; } });
      return r;
    };

    /* ---------- Créer ---------- */

    const nouveau = function (def) {
      const point = libre(def) || ['milieu', 'intersection'].indexOf(def[0]) >= 0 || (def[0] === 'symetrique' || def[0] === 'image') && estPoint(def[1]);
      if (point && !nommer) {
        const l = alphabet.concat(LETTRES).filter(function (n) { return /^[A-Z]/.test(n) && !estNom(n); });
        if (l.length) return l[0];
      }
      const c = point ? 'p' : CREE[def[0]] || 'e';
      let i = 1;
      while (estNom(c + i) || alphabet.indexOf(c + i) >= 0) i++; // un nom proposé n'est jamais donné tout seul
      return c + i;
    };
    const SANS_ORDRE = { segment: 1, droite: 1, milieu: 1, mediatrice: 1 };
    const cle = function (def) { // même objet demandé deux fois
      const a = def.slice(1);
      if (SANS_ORDRE[def[0]]) a.sort();
      if (def[0] === 'intersection') { const b = a.slice(0, 2).sort(); a[0] = b[0]; a[1] = b[1]; }
      if (def[0] === 'bissectrice' && a[0] > a[2]) a.reverse();
      return def[0] + '(' + a.join(',') + ')';
    };
    const creer = function (defs) {
      const dejaLa = Object.keys(objets).map(function (n) { return cle(objets[n]); }), l = defs.filter(function (x) { return dejaLa.indexOf(cle(x)) < 0; });
      if (!l.length) { pris = []; afficher('Cet objet est déjà construit.'); return; }
      const essai = I.calculer(Object.assign({}, F.objets(), l.reduce(function (r, x, i) { r['?' + i] = x; return r; }, {})), F.pos);
      if (l.some(function (x, i) { return !essai.objets['?' + i]; })) { pris = []; afficher('Cet objet n’existe pas : les points choisis sont confondus.'); return; }
      memoriser();
      const faits = l.map(function (x) { const n = nouveau(x); objets[n] = x; dernier = n; return n; });
      const loin = l.some(function (x, i) { const p = essai.point('?' + i); return p && !essai.dans('?' + i); });
      const noms = faits.filter(function (n) { return estPoint(n) && !anonyme(n); });
      fini(loin ? 'Un point construit est en dehors de la feuille : déplace la figure pour le voir.' : noms.length ? (noms.length > 1 ? 'Points construits : ' : 'Point construit : ') + noms.join(' et ') + '.' : 'C’est construit.');
    };
    const croiser = function (a, b) {
      if (a > b) { const x = a; a = b; b = x; } // toujours le même ordre : 1 et 2 désignent alors les mêmes points
      const l = I.croiser(F.g.objet(a), F.g.objet(b)), dedans = l.map(function (p, i) { return p ? i : -1; }).filter(function (i) { return i >= 0; });
      if (!dedans.length) { pris = []; afficher('Ces deux lignes ne se coupent pas ici.'); return; }
      if (l.length === 1) { creer([['intersection', a, b]]); return; }
      if (dedans.length === 2 && G.distance(l[0], l[1]) < 1e-3) dedans.pop(); // tangence : un seul point
      const neufs = dedans.filter(function (i) { return !Object.keys(F.g.objets).some(function (n) { const p = !I.options(F.def(n)).cache && F.g.point(n); return p && G.distance(p, l[i]) < 1e-4; }); });
      creer((neufs.length ? neufs : dedans).map(function (i) { return ['intersection', a, b, i + 1]; }));
    };
    const poserPoint = function (p) {
      const c = touche(p, candidats('point|ligne|rond'));
      if (c && c.o.type === 'point') { afficher('Il y a déjà le point ' + c.texte + ' ici.'); return; }
      const q = [Math.max(12, Math.min(I.LARGE - 12, p[0])), Math.max(12, Math.min(I.HAUTE - 12, p[1]))];
      creer([c ? ['sur', c.n, I.nombre(I.parametre(F.g.objet(c.n), p), 5)] : ['point', I.nombre(q[0], 1), I.nombre(q[1], 1)]]);
    };
    const poserAuCentre = function () { // au clavier : le point arrive à une place dégagée, puis les flèches le déplacent
      const g = F.g, l = Object.keys(g.objets).filter(function (n) { return g.objets[n]; });
      let but = [360, 210], m = -1;
      for (let x = 90; x <= 630; x += 45) for (let y = 60; y <= 360; y += 50) {
        const e = Math.min.apply(null, [90 - .1 * G.distance([x, y], [360, 210])].concat(l.map(function (n) { return ecart(g.objets[n], [x, y]); })));
        if (e > m) { m = e; but = [x, y]; }
      }
      creer([['point', but[0], but[1]]]);
      F.choisir(dernier);
    };
    const dependants = function (n) { // n et tout ce qui en vient
      const l = [n];
      for (let i = 0; i < l.length; i++) Object.keys(objets).forEach(function (k) { if (l.indexOf(k) < 0 && objets[k].slice(1).indexOf(l[i]) >= 0) l.push(k); });
      return l;
    };
    const effacer = function (n) {
      memoriser();
      const l = dependants(n);
      l.forEach(function (k) { delete objets[k]; delete F.pos[k]; });
      fini(l.length > 1 ? 'Effacé, avec ce qui en dépendait.' : 'Effacé.');
    };
    const renommer = function (n, neuf) { // un nom déjà donné par l'élève : les deux noms sont échangés
      const change = function (x) { return x === n ? neuf : x === neuf ? n : x; }, r = {}, p = {};
      memoriser();
      Object.keys(objets).forEach(function (k) { r[change(k)] = [objets[k][0]].concat(objets[k].slice(1).map(change)); });
      Object.keys(F.pos).forEach(function (k) { p[objets[k] ? change(k) : k] = F.pos[k]; });
      objets = r; F.pos = p;
      dernier = neuf;
      fini('C’est nommé : ' + neuf + '.');
    };

    /* ---------- Étapes d'un outil ---------- */

    const genre = function () { const o = OUTILS[outil]; if (!o.attend) return ''; return o.libre && !pris.length ? o.attend.join('|') : o.libre ? o.attend[estLigneNom(pris[0]) ? 1 : 0] : o.attend[pris.length]; };
    const estLigneNom = function (n) { const o = F.g.objet(n); return I.estLigne(o); };
    const prendre = function (c) {
      const o = OUTILS[outil];
      if (outil === 'gomme') { effacer(c.n); return; }
      if (outil === 'nommer') { aNommer = c.n; pris = [c.n]; afficher(); return; }
      if (pris.indexOf(c.n) >= 0 && !((outil === 'compas' || outil === 'translation') && pris[1] !== c.n)) { afficher('Tu as déjà choisi cet objet : choisis-en un autre.'); return; }
      pris.push(c.n);
      const seul = pris.length === 1 && (outil === 'milieu' || outil === 'mediatrice') && c.o.type === 'segment';
      if (!seul && pris.length < o.attend.length) { afficher(); return; }
      const a = pris.slice();
      if (o.libre && !estLigneNom(a[0])) a.reverse();
      if (outil === 'intersection') croiser(a[0], a[1]); else creer([o.faire(a, options.rotation || { angle: 90 })]);
    };
    const consigne = function () {
      const o = OUTILS[outil];
      if (outil === 'deplacer') return 'Fais glisser un point rond : la figure se déforme.';
      if (outil === 'point') return 'Touche la feuille, ou une ligne, pour y poser un point.';
      if (aNommer) return 'Choisis son nom.';
      if (outil === 'rotation' && !pris.length) return 'Rotation de ' + options.rotation.angle + '°, ' + (options.rotation.sens === 'indirect' ? 'dans le sens des aiguilles d’une montre' : 'dans le sens contraire des aiguilles d’une montre') + '. Touche ' + o.aide[0] + '.';
      if (o.libre) return !pris.length ? 'Touche la droite, puis le point (ou l’inverse).' : 'Touche ' + (estLigneNom(pris[0]) ? o.aide[1] : o.aide[0]) + '.';
      return 'Touche ' + o.aide[pris.length] + '.';
    };
    const montrerVises = function (l) {
      MEP.vider(vise);
      l.forEach(function (n) {
        const o = F.g.objet(n);
        if (!o) return;
        if (o.type === 'point') { MEP.svg('circle', { 'class': 'fd-vise', cx: o.p[0], cy: o.p[1], r: 16 }, vise); return; }
        const b = I.estLigne(o) ? I.visible(!objets[n] && !d.objets[n] ? Object.assign({}, o, { type: 'segment' }) : o, 0) : null;
        if (b) MEP.svg('path', { 'class': 'fd-vise', d: 'M' + b[0].join(' ') + 'L' + b[1].join(' ') }, vise);
        else if (I.estRond(o)) MEP.svg('circle', { 'class': 'fd-vise', cx: o.centre[0], cy: o.centre[1], r: o.rayon }, vise);
        else if (o.points) MEP.svg('path', { 'class': 'fd-vise', d: 'M' + o.points.map(function (p) { return p.join(' '); }).join('L') + 'Z' }, vise);
      });
    };
    const afficher = function (texte) {
      const actif = clavier && liste.contains(document.activeElement);
      clavier = false;
      Object.keys(boutons).forEach(function (n) { boutons[n].setAttribute('aria-pressed', String(n === outil)); });
      fleches.forEach(function (b) { b.style.display = outil === 'deplacer' && d.mobiles.length ? '' : 'none'; });
      s.noeud.classList.toggle('fd-construit', outil !== 'deplacer');
      montrerVises(pris);
      F.dire((texte ? texte + ' ' : '') + consigne());
      MEP.vider(liste);
      const puce = function (t, voix, agir, n) {
        const b = h('button', { type: 'button', 'class': 'touche', clic: function (e) { clavier = !!e && e.detail === 0; if (!s.bloquee) agir(); } }, t);
        if (voix) b.setAttribute('aria-label', voix);
        if (n) { b.setAttribute('data-objet', n); b.addEventListener('focus', function () { if (!s.bloquee) montrerVises(pris.concat(n)); }); b.addEventListener('blur', function () { montrerVises(pris); }); }
        liste.append(b);
        return b;
      };
      if (outil === 'deplacer') { if (d.mobiles.length > 1) d.mobiles.forEach(function (n) { puce(libelle(n), 'Choisir le point ' + n, function () { F.choisir(n); }, n).setAttribute('aria-pressed', String(F.choisi === n)); }); }
      else if (outil === 'point') puce('Poser un point au centre', null, poserAuCentre);
      else if (aNommer) {
        const point = estPoint(aNommer);
        alphabet.filter(function (n) { return /^[A-Z]/.test(n) === point && !d.objets[n] && n !== aNommer; }).forEach(function (n) { puce(point ? n : '(' + n + ')', 'Nommer ' + n, function () { renommer(aNommer, n); }).setAttribute('data-nommer', n); });
        puce('Annuler le choix', null, function () { aNommer = null; pris = []; afficher(); });
      } else {
        const l = candidats(genre());
        l.forEach(function (c) { if (pris.indexOf(c.n) < 0 || (outil === 'compas' || outil === 'translation') && pris[1] !== c.n) puce(c.texte, null, function () { prendre(c); }, c.n); });
        if (!l.length) F.dire((texte ? texte + ' ' : '') + (outil === 'gomme' || outil === 'nommer' ? 'Tu n’as encore rien construit.' : 'Il n’y a pas encore d’objet à toucher pour cet outil.'));
      }
      if (actif && liste.firstChild) liste.firstChild.focus(); // le clavier garde sa place
    };
    const choisirOutil = function (n, garde) {
      outil = n;
      pris = [];
      aNommer = null;
      F.deplace = n === 'deplacer';
      if (!garde) F.montrer();
      afficher();
    };

    permis.forEach(function (n) {
      const b = boutons[n] = h('button', { type: 'button', 'class': 'touche', 'data-outil': n, 'aria-pressed': 'false', clic: function () { if (!s.bloquee) choisirOutil(n); } }, (options.intitules || {})[n] || OUTILS[n].nom);
      barre.append(b);
    });
    s.glisser(F.toucher, function (p) {
      if (outil !== 'deplacer') return null;
      const avant = copie(), suite = F.saisir(p);
      let note = false;
      return suite && function (q) { if (!note) { note = true; passe.push(avant); } suite(q); };
    }, function (p, appui, annule) {
      if (outil === 'deplacer' || !appui || annule) return;
      if (outil === 'point') { poserPoint(p); return; }
      if (aNommer) return;
      const g = genre(), c = touche(p, candidats(g));
      if (c) prendre(c); else afficher(/eleve/.test(g) ? 'Touche un objet que tu as construit.' : g === 'point' ? 'Il n’y a pas de point ici.' : 'Il n’y a rien à choisir ici.');
    });
    F.boutonsDeplacer();
    [].slice.call(s.bas.children).forEach(function (b) { if (b.getAttribute('data-fleche')) fleches.push(b); else b.parentNode.removeChild(b); });
    s.bouton('Annuler', 'Annuler la dernière action', function () { if (passe.length) { remettre(passe.pop()); fini('Annulé.'); } else afficher('Il n’y a rien à annuler.'); });
    s.bouton('Recommencer la figure', 'Effacer toute la construction et remettre la figure de départ', function () { if (!Object.keys(objets).length && !Object.keys(F.pos).length) return; memoriser(); objets = {}; F.pos = {}; F.bouge = false; fini('Tout est effacé.'); });
    F.boutonsMontrer();
    F.surChangement.push(function () { montrerVises(pris); });
    F.montrer();
    F.noter();
    choisirOutil(permis.filter(function (n) { return n !== 'deplacer' && n !== 'gomme' && n !== 'nommer'; })[0] || 'deplacer');
    s.noeud.dernier = function () { return dernier; }; // pour les tests
    const elements = {};
    elements[nom] = F.noeud;
    return {
      elements: elements, ou: 'reponse',
      lire: function () { const r = {}; r[nom] = F.noeud.getAttribute('data-valeur'); return r; },
      clavier: function (e) { return F.clavier(e); },
      marquer: F.marquer,
      corriger: function (bonne) { // la construction attendue se refait objet par objet
        if (!bonne[nom]) return;
        const r = I.lireReponse(bonne[nom]), ordre = Object.keys(r.objets);
        corrige = true;
        pris = [];
        objets = r.objets;
        F.pos = r.positions;
        accorder();
        F.noter(bonne[nom]);
        let vus = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? ordre.length : Math.min(1, ordre.length); // le premier objet tout de suite
        const suite = function () {
          F.vue.jusque = ordre.slice(vus);
          F.vue.marques = vus && vus < ordre.length ? [ordre[vus - 1]] : [];
          F.montrer();
          if (vus < ordre.length && s.noeud.isConnected) { vus++; setTimeout(suite, 800); }
        };
        suite();
      },
      bloquer: function () { pris = []; barre.hidden = liste.hidden = true; barre.style.display = liste.style.display = 'none'; MEP.vider(vise); F.vue.fige = true; F.fermer(corrige); }
    };
  };
  MEP.saisies['figure-dynamique:outils'].manipulable = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
