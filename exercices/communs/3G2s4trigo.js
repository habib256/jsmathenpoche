/*
 * exercices/communs/3G2s4trigo.js — sinus, cosinus et tangente d’un angle aigu
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const R = MEP.trigo3G2s4 = MEP.trigo3G2s4 || {};
  const RAD = Math.PI / 180, NB = String.fromCharCode(160), h = function (b, c) { return MEP.html(b, {}, c); };

  R.FONCTIONS = ['cos', 'sin', 'tan'];
  R.NOMS = { cos: 'cosinus', sin: 'sinus', tan: 'tangente' };
  R.LE = { cos: 'le cosinus', sin: 'le sinus', tan: 'la tangente' };
  R.DU = { cos: 'du cosinus', sin: 'du sinus', tan: 'de la tangente' };
  // Triangle de rôles A (bout de l'hypoténuse), B (sommet de l'angle étudié), C (angle droit).
  R.HAUT = { cos: 'BC', sin: 'AC', tan: 'AC' };
  R.BAS = { cos: 'AB', sin: 'AB', tan: 'BC' };
  R.COTE = { BC: 'le côté adjacent', AC: 'le côté opposé', AB: 'l’hypoténuse' };

  /* ---------- Tirages ---------- */

  // Arrondi sans ambiguïté, d'un nombre qui n'est pas déjà exact à ce rang.
  R.net = function (calcul, rang) { const v = MEP.reel(calcul); return MEP.loinDuMilieu(calcul, rang) && !v.arrondi(rang).egale(v.arrondi(rang + 5)); };
  R.nouveau = function (partie, tirer) { return MEP.cos4G4.nouveau(partie, tirer); };
  R.serie = function (partie, nom, numero, alea, liste) { const s = partie && partie.serie && partie.serie[nom]; return s ? s[numero - 1] : alea.un(liste); };
  // Deux côtés entiers dont le quotient donne un angle de 15° à 75°.
  R.quotient = function (alea, fn, min, max) {
    for (;;) {
      const n = alea.entier(min, max), d = alea.entier(min, max);
      if (n === d || MEP.cos4G4.pgcd(n, d) > 1 || fn !== 'tan' && n > d) continue;
      const m = Math['a' + fn](n / d) / RAD;
      if (m > 15 && m < 75 && Math.abs(m - 45) > 3 && R.net('a' + fn + '(' + n + '/' + d + ')', 0)) return { n: n, d: d, m: m };
    }
  };
  // Un angle et un côté ; haut : on cherche le numérateur (produit), sinon le dénominateur (quotient).
  R.produit = function (alea, fn, haut) {
    for (;;) {
      const m = alea.entier(15, 75), c = alea.entier(3, 22);
      if (m !== 45 && R.net(c + (haut ? '×' : '/') + fn + '(' + m + ')', 1)) return haut ? { m: m, d: c } : { m: m, n: c };
    }
  };

  /* ---------- Réponses attendues : q.att, q.ech, q.variantes ----------
   * q.att = { champ: attendu }, attendu de MEP.cos4G4, ou { mots: ['milieu'] }.
   * q.ech = [['n1', 'n2']] : champs dont les réponses s'échangent. q.variantes : autres jeux complets de réponses. */

  R.mots = function (mots, etiquette) { return { mots: [].concat(mots), etiquette: etiquette || 'Mot à écrire' }; };
  R.liste = function (valeur, choix, etiquette, boutons) { return { valeur: valeur, choix: choix, etiquette: etiquette, boutons: boutons }; };
  R.choixFonction = function (fn, boutons) { return R.liste(fn, R.FONCTIONS.map(function (x) { return [x, boutons ? R.NOMS[x] : x]; }), 'Cosinus, sinus ou tangente', boutons); };

  const jugerChamp = function (a, v) {
    if (a.mots) return MEP.comparerMot(v, a.mots);
    if (a.noms) return a.noms.indexOf(v) >= 0 ? 'juste' : a.seul && v.length === 1 ? 'trois' : 'faux';
    if (a.valeur) return v === a.valeur ? 'juste' : 'faux';
    return MEP.comparerReels(v, a.calcul, { forme: 'arrondie', rang: a.rang });
  };
  const GRATUITS = ['ecriture', 'zeros', 'accent', 'trois'];
  const jugerJeu = function (att, r) {
    const j = { code: '', fautes: [], codes: {} };
    Object.keys(att).forEach(function (n) {
      const c = j.codes[n] = jugerChamp(att[n], r[n]);
      if (GRATUITS.indexOf(c) >= 0) j.code = c; else if (c !== 'juste') j.fautes.push(n);
    });
    j.code = j.code || (j.fautes.length ? 'faux' : 'juste');
    return j;
  };
  const permutations = function (l) { return l.length < 2 ? [l] : [].concat.apply([], l.map(function (x, i) { return permutations(l.slice(0, i).concat(l.slice(i + 1))).map(function (p) { return [x].concat(p); }); })); };
  // Tous les jeux de réponses attendues : variantes, puis champs échangés.
  const jeux = function (q) {
    let l = [q.att].concat(q.variantes || []);
    (q.ech || []).forEach(function (g) {
      const suite = [];
      l.forEach(function (att) { permutations(g).forEach(function (p) { const o = Object.assign({}, att); g.forEach(function (n, i) { o[n] = att[p[i]]; }); suite.push(o); }); });
      l = suite;
    });
    return l;
  };
  R.juger = function (q, r) {
    const lu = r || {}, noms = Object.keys(q.att), vides = noms.filter(function (n) { return !lu[n]; }).length;
    if (vides) return { code: vides === noms.length ? 'vide' : 'incomplet', fautes: [], codes: {} };
    let mieux = null;
    jeux(q).forEach(function (att) { const j = jugerJeu(att, lu); if (!mieux || j.fautes.length < mieux.fautes.length) mieux = j; });
    return mieux;
  };
  R.fautes = function (q, r) { return R.juger(q, r).fautes; };
  // Un seul champ faux, et c'est un résultat : on dit si le nombre est coupé, ou arrondi au mauvais rang.
  R.verifier = function (q, r) {
    const j = R.juger(q, r);
    if (j.code !== 'faux' || j.fautes.length > 1) return j.code;
    const f = j.fautes[0], c = j.codes[f];
    return q.att[f].final && (c === 'tronque' || c === 'rang') ? c : 'faux';
  };
  const ecrire = function (att) {
    const s = {};
    Object.keys(att).forEach(function (n) { const a = att[n]; s[n] = a.mots ? a.mots[0] : a.noms ? a.noms[0] : a.valeur || MEP.t4.arrondiSaisi(a.calcul, a.rang).replace(/\s/g, ''); }); // 1254 se tape sans espace
    return s;
  };
  R.solution = function (q) { return ecrire(q.att); };
  R.autresJustes = function (q) {
    const l = [], s = R.solution(q);
    Object.keys(q.att).forEach(function (n) { (q.att[n].noms || q.att[n].mots || []).slice(1).forEach(function (x) { const o = {}; o[n] = x; l.push(Object.assign({}, s, o)); }); });
    return l.concat(jeux(q).slice(1).map(ecrire));
  };
  R.exemples = function (q) {
    const s = R.solution(q), noms = Object.keys(q.att), l = [], avec = function (n, v) { const o = {}; o[n] = v; return Object.assign({}, s, o); };
    noms.forEach(function (n) {
      const a = q.att[n];
      if (a.mots) { l.push([avec(n, 'parallèle'), 'faux']); return; }
      if (a.noms) { if (a.genre === 'longueur' || a.genre === 'angle') l.push([avec(n, a.genre === 'longueur' ? s[n][0] : s[n][0] + s[n][2] + s[n][1]), 'faux']); if (a.seul) l.push([avec(n, s[n][1]), 'trois']); return; }
      if (a.valeur) { const autre = a.choix.filter(function (c) { return [].concat(c)[0] !== a.valeur; })[0]; if (!q.variantes && !q.ech) l.push([avec(n, [].concat(autre)[0]), 'faux']); return; }
      l.push([avec(n, s[n] + ','), 'ecriture'], [avec(n, '0' + s[n]), 'zeros'], [avec(n, MEP.saisi(MEP.nb(s[n]).plus(/3$/.test(s[n]) ? 8 : 7))), 'faux']);
      if (!a.final) return;
      const v = MEP.reel(a.calcul), t = v.tronque(a.rang), loin = v.arrondi(a.rang + 1);
      if (!t.egale(v.arrondi(a.rang))) l.push([avec(n, MEP.saisi(t)), 'tronque']);
      if (!loin.egale(v.arrondi(a.rang)) && !loin.egale(v.tronque(a.rang + 1))) l.push([avec(n, MEP.saisi(loin)), 'rang']);
    });
    if (noms.length > 1) l.push([avec(noms[0], ''), 'incomplet']);
    return l;
  };
  R.saisie = function (q) {
    const c = {}, mots = {}, lettres = Object.keys(q.n || {}).map(function (r) { return q.n[r]; }).concat(q.autresLettres || []).sort(), l = [];
    Object.keys(q.att).forEach(function (n) {
      const a = q.att[n];
      if (a.mots) { mots[n] = { max: 14, etiquette: a.etiquette }; return; }
      c[n] = a.choix ? { choix: a.choix, etiquette: a.etiquette } : a.noms ? { touches: lettres, max: { longueur: 2, angle: 3, triangle: 3, point: 1 }[a.genre], etiquette: a.etiquette } : { etiquette: a.etiquette };
      if (a.boutons) c[n].boutons = true;
    });
    if (Object.keys(c).length) l.push({ type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: c });
    if (Object.keys(mots).length) l.push({ type: 'deroulement:mot', champs: mots });
    return l.length > 1 ? l : l[0];
  };
  R.erreurs = function (q, r) { return Object.keys(q.att).length > 1 ? MEP.g3.erreurs(R.juger(q, r).fautes.length) : 'Faux !'; };
  R.messages = function (q) { return { faux: function (x, r) { return R.erreurs(q, r); } }; };
  // Un temps d'une question (composant deroulement) dont les réponses sont o.att, o.ech, o.variantes.
  R.temps = function (q, o) {
    const v = Object.assign({}, q, { att: o.att, ech: o.ech, variantes: o.variantes }), t = Object.assign({
      saisie: function () { return R.saisie(v); }, verifier: function (x, r) { return R.verifier(v, r); }, fautes: function (x, r) { return R.fautes(v, r); },
      solution: function () { return R.solution(v); }, autresJustes: function () { return R.autresJustes(v); }, exemples: function () { return R.exemples(v); }, messages: R.messages(v)
    }, o);
    ['att', 'ech', 'variantes'].forEach(function (k) { delete t[k]; });
    return t;
  };
  // Le même, avec une rédaction à trous de MEP.modeleTrigo.
  R.modele = function (q) {
    const n = q.n, t = n.A + n.B + n.C, valeurs = {}, nom = function (s) { return n[s[0]] + n[s[1]]; };
    if (q.haut) valeurs[nom(R.HAUT[q.fn])] = String(q.haut);
    if (q.bas) valeurs[nom(R.BAS[q.fn])] = String(q.bas);
    return MEP.modeleTrigo({ triangle: t, droit: n.C, angle: n.B, fonction: q.fn, cherche: q.m ? { BC: 'adjacent', AC: 'oppose', AB: 'hypotenuse' }[q.haut ? R.BAS[q.fn] : R.HAUT[q.fn]] : 'angle', mesure: q.m ? String(q.m) : undefined, valeurs: valeurs, ordre: q.ordre }, { lignes: ['lettres', 'nombres', 'calcul', 'resultat'] });
  };
  R.calcul = function (q) { return q.m ? q.bas ? q.bas + '×' + q.fn + '(' + q.m + ')' : q.haut + '/' + q.fn + '(' + q.m + ')' : 'a' + q.fn + '(' + q.haut + '/' + q.bas + ')'; };
  R.tempsModele = function (q, o) {
    const analyser = function (r) { return R.modele(q).analyser(r); }, rang = q.m ? 1 : 0;
    return Object.assign({
      saisie: function () { return R.modele(q).saisie; }, solution: function () { return R.modele(q).solution; }, fautes: function (x, r) { return analyser(r).fautes; },
      verifier: function (x, r) { const a = analyser(r); return a.code === 'faux' && a.nombre === 1 && (a.detail.r === 'tronque' || a.detail.r === 'rang') ? a.detail.r : a.code; },
      messages: { faux: function (x, r) { return MEP.direFautes(analyser(r).nombre); } },
      autresJustes: function () {
        const s = R.modele(q).solution;
        return ['n', 'd'].map(function (k) { const o = {}; o[k] = s[k][1] + s[k][0]; return Object.assign({}, s, o); }).concat(Object.assign({}, s, { g: s.g[2] + s.g[1] + s.g[0] }));
      },
      exemples: function () {
        const s = R.modele(q).solution, v = MEP.reel(R.calcul(q)), l = [[Object.assign({}, s, { n: s.d }), 'faux'], [Object.assign({}, s, { r: s.r + ',' }), 'ecriture'], [Object.assign({}, s, { r: '' }), 'incomplet']];
        if (!v.tronque(rang).egale(v.arrondi(rang))) l.push([Object.assign({}, s, { r: MEP.saisi(v.tronque(rang)) }), 'tronque']);
        if (!v.arrondi(rang + 1).egale(v.arrondi(rang)) && !v.arrondi(rang + 1).egale(v.tronque(rang + 1))) l.push([Object.assign({}, s, { r: MEP.saisi(v.arrondi(rang + 1)) }), 'rang']);
        return l;
      }
    }, o);
  };

  /* ---------- Textes ---------- */

  R.p = function () { return h('p', [].slice.call(arguments)); };
  // Le signe ° est ajouté à cos(35), sin(35), tan(35) ; acos(0,5), affiché cos⁻¹(0,5), reste tel quel.
  R.f = function (t, champ) { return MEP.formule(t.replace(/(a?)(cos|sin|tan)\((\d+(?:,\d+)?)\)/g, function (m, a, fn, x) { return a ? m : fn + '(' + x + '"°")'; }), champ); };
  R.nom = function (q, roles) { return MEP.t4.nom(q, roles); };
  R.ang = function (q, roles) { return 'ang(' + R.nom(q, roles) + ')'; };
  R.chapeau = function (q, roles) { return MEP.chapeau(R.nom(q, roles)); };
  // « sin ( … ) = …/… » dont les places vides sont des champs.
  R.egalite = function (fn, a, n, d) { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, [fn, NB, '( ', a, ' ) = ', MEP.fraction(n, d)]); };
  // La même en deux morceaux, qui peuvent aller à la ligne : quatre places à remplir.
  R.egaliteLongue = function (fn, a, n, d) {
    const bloc = function (c) { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, c); };
    return MEP.html('span', {}, [bloc([fn, NB, '( ', a, ' )']), ' ', bloc(['= ', MEP.fraction(n, d)])]);
  };
  R.quotientDe = function (fn, q) { return R.nom(q, R.HAUT[fn]) + '/' + R.nom(q, R.BAS[fn]); };
  R.DEFINITIONS = function () {
    return R.FONCTIONS.map(function (fn) { return [R.LE[fn].charAt(0).toUpperCase() + R.LE[fn].slice(1) + ' d’un angle aigu est le quotient ' + { cos: 'du côté adjacent par l’hypoténuse', sin: 'du côté opposé par l’hypoténuse', tan: 'du côté opposé par le côté adjacent' }[fn] + '.']; });
  };
  // Phrases de correction ; roles : 'ABC' (hypoténuse AB, angle de sommet B, angle droit en C) ; v : { haut, bas, m } ; o : { unite, signe }.
  R.expliquer = function (q, roles, fn, v, resultat, o) {
    const lire = function (s) { return R.nom(q, s.split('').map(function (x) { return roles['ABC'.indexOf(x)]; }).join('')); }, ang = 'ang(' + lire('ABC') + ')', haut = lire(R.HAUT[fn]), bas = lire(R.BAS[fn]), l = [], c = v.m ? fn + '(' + v.m + ')' : '';
    l.push(['Dans le triangle ' + lire('ABC') + ' rectangle en ' + lire('C') + ' : ', R.f(fn + '(' + ang + ') = ' + haut + '/' + bas + (v.m ? '' : ' = ' + v.haut + '/' + v.bas)), '.']);
    if (!v.m) l.push(['Donc ', R.f(ang + ' = a' + fn + '(' + v.haut + '/' + v.bas + ') ≈ ' + resultat + '"°"'), '.']);
    else l.push(['Donc ', R.f(v.bas ? haut + ' = ' + bas + '×' + c + ' = ' + v.bas + '×' + c + ' ≈ ' + resultat : bas + ' = ' + haut + '/' + c + ' = ' + v.haut + '/' + c + ' ≈ ' + resultat), o && o.unite || '', '.']);
    return l;
  };
  R.lignes = function (l) { return l.map(MEP.t4.ligne); };
  R.puces = function (zone, l) { MEP.cos4G4.liste(zone, l); };

  /* ---------- Figures ---------- */

  // Triangle ABC rectangle en C, à l'échelle. o : { arc: true, texte: '35°', mesures: { AB: '12 cm' } }
  R.triangle = function (zone, q, o) {
    const oppose = { AB: 'C', BC: 'A', AC: 'B' }, t = R.nom(q, 'ABC');
    return MEP.cos4G4.figure(zone, q, { titre: 'Triangle ' + t + ' rectangle en ' + q.n.C, points: MEP.cos4G4.rectangle(q.degres, 10), polygones: ['ABC'], droits: ['ACB'], tour: q.tour, cote: q.cote,
      angles: o.arc || o.texte ? [['ABC', o.texte || '', 40]] : [], mesures: Object.keys(o.mesures || {}).map(function (s) { return [s, o.mesures[s], oppose[s]]; }) });
  };
  // Pavé droit ABCDEFGH à tourner (ABCD au-dessus, E sous A) ; d : { AB, AD, AE } en cm ; dessin : options de MEP.dessinerSolide.
  R.pave = function (zone, d, dessin) {
    return MEP.creerSolideTournant(zone, { solide: ['pave', { longueur: d.AB, largeur: d.AD, hauteur: d.AE, noms: 'EFGHABCD' }], vue: [15, 30], dessin: dessin });
  };
  // Figure mobile : triangle ABC rectangle en C, C sur un demi-cercle de diamètre [AB] ; mesures : [[nom, 'sin', 'A' ou 'B'], …].
  R.demiCercle = function (zone, mesures) {
    const angle = function (g, s) { return Math.round(s === 'A' ? g.angle('B', 'A', 'C') : g.angle('A', 'B', 'C')); };
    const f = MEP.creerFigure(zone, {
      objets: { A: ['point', 80, 370, { lettre: [-16, 16] }], B: ['point', 640, 370, { lettre: [16, 16] }], k: ['arc', 'O', 'A', 'B', { style: 'fin' }], O: ['milieu', 'A', 'B', { cache: true }], C: ['sur', 'k', 230], t: ['polygone', 'A', 'B', 'C'], d: ['angle', 'A', 'C', 'B', { droit: true }], a: ['angle', 'A', 'B', 'C', { rayon: 50 }], b: ['angle', 'B', 'A', 'C', { rayon: 50, traits: 1 }] },
      mobiles: ['C'], pas: 2, accepte: function (g) { const a = angle(g, 'B'); return a > 9 && a < 81; }, titre: 'Triangle ABC rectangle en C, C se déplace sur un demi-cercle',
      mesures: [{ nom: 'Angle ABC', valeur: function (g) { return angle(g, 'B'); }, unite: '°' }, { nom: 'Angle CAB', valeur: function (g) { return angle(g, 'A'); }, unite: '°' }].concat(mesures.map(function (m) { return { nom: m[0], arrondi: 3, valeur: function (g) { return Math[m[1]](angle(g, m[2]) * RAD); } }; }))
    });
    return { bloquer: f.bloquer, corriger: function () {} };
  };
  // Trois dimensions de 50 à 70 cm, deux à deux écartées de plus de 5 cm.
  R.dimensions = function (alea) { for (;;) { const a = [0, 1, 2].map(function () { return alea.entier(50, 70); }); if (Math.abs(a[0] - a[1]) > 5 && Math.abs(a[0] - a[2]) > 5 && Math.abs(a[1] - a[2]) > 5) return { AB: a[0], AD: a[1], AE: a[2] }; } };
  // Le calcul donne le même entier, sans ambiguïté, avec chacune de ses écritures (valeur exacte ou arrondie d'un premier résultat).
  R.memeEntier = function (calculs) { const v = MEP.reel(calculs[0]).arrondi(0); return R.net(calculs[0], 0) && calculs.slice(1).every(function (c) { return MEP.loinDuMilieu(c, 0) && MEP.reel(c).arrondi(0).egale(v); }); };
  R.entier = function (calcul) { return MEP.saisi(MEP.reel(calcul).arrondi(0)); };
  // Triangle au hasard, posé au hasard : degres, tour, cote, t (nom dans un ordre au hasard).
  R.poser = function (q, alea) { q.degres = Math.round(q.degres * 100) / 100; q.n = q.n || MEP.cos4G4.noms(alea, 3); q.t = alea.melange([q.n.A, q.n.B, q.n.C]).join(''); return MEP.cos4G4.pose(q, alea); };
  R.angleFigure = function (alea) { for (;;) { const m = alea.entier(24, 66); if (Math.abs(m - 45) > 4) return m; } }; // jamais presque isocèle
  // Figure redessinée à la correction, avec l'angle marqué ; cachee : elle n'apparaît qu'à la correction.
  R.montrer = function (zone, dessiner, avant, apres, cachee) {
    const boite = MEP.html('div', {});
    zone.append(boite);
    dessiner(boite, avant);
    zone.hidden = !!cachee;
    return { corriger: function () { boite.textContent = ''; dessiner(boite, apres); zone.hidden = false; }, bloquer: function () {} };
  };
  // Triangle d'exemple des aides, toujours le même : DFG rectangle en D ; angle : texte écrit dans l'angle de sommet F.
  R.exemple = function (zone, mesures, angle) {
    const G = MEP.g3, P = { F: [40, 160], D: [270, 160], G: [270, 30] }, svg = G.feuille(zone, [0, 0, 440, 200], 'Triangle DFG rectangle en D', 'schema'), c = G.centre([P.D, P.F, P.G]);
    G.dessiner(svg, { points: P, polygones: ['DFG'], droits: ['FDG'] });
    Object.keys(mesures).forEach(function (s) { MEP.t4.cotePlace(svg, P[s[0]], P[s[1]], c, mesures[s]); });
    MEP.t4.angle(svg, P.D, P.F, P.G, angle);
    return svg;
  };
  // Aide commune : les trois rapports, sur un triangle toujours le même.
  R.aideRapports = function (zone) {
    R.exemple(zone, { FG: 'hypoténuse', DG: 'côté opposé', DF: 'côté adjacent' }, '');
    zone.append(R.p('Dans le triangle DFG rectangle en D, pour l’angle ', MEP.chapeau('DFG'), ' :'));
    R.puces(zone, [
      [R.f('cos(ang(DFG)) = DF/FG'), ' (côté adjacent sur hypoténuse)'],
      [R.f('sin(ang(DFG)) = DG/FG'), ' (côté opposé sur hypoténuse)'],
      [R.f('tan(ang(DFG)) = DG/DF'), ' (côté opposé sur côté adjacent)']]);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
