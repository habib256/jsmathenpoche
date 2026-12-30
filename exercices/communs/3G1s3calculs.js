/*
 * exercices/communs/3G1s3calculs.js — configurations de Thalès (triangle ou « papillon ») : longueurs exactes, figure à l'échelle, rédaction à compléter (3G1s3, 3G1s5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// q : { conf: 'triangle' | 'papillon', egal, fraction, n: lettres, unite, L: longueurs en centièmes, k, k2: rapports AI/AB et AJ/AC, P: points, choix: ordres des listes }
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const K = MEP.thales3G1s3 = MEP.thales3G1s3 || {};
  const NB = String.fromCharCode(160);
  K.modules = ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs'];
  K.TRIANGLE = [[1, 3], [2, 3], [2, 7], [3, 7], [4, 7], [5, 7], [3, 11], [4, 11], [5, 11], [6, 11], [7, 11], [8, 11], [3, 13], [4, 13], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13], [10, 13]];
  K.PAPILLON = [[2, 3], [4, 3], [5, 7], [6, 7], [8, 7], [9, 7], [10, 7], [11, 7], [8, 11], [9, 11], [13, 11], [14, 11], [15, 11], [8, 13], [9, 13], [10, 13], [11, 13], [15, 13], [16, 13], [17, 13], [18, 13], [19, 13]];

  /* ---------- Tirage ---------- */

  K.lettres = function (alea, autres) {
    const l = alea.parmi(3, 'ABCDEFGH'.split('')), m = alea.parmi(2, 'IJKLMN'.split('')), n = { A: l[0], B: l[1], C: l[2] };
    (autres || ['I', 'J']).forEach(function (r, i) { n[r] = m[i]; });
    return n;
  };
  // Trois sens successifs : oui, oui, non dans le désordre, puis oui et non ; triangle ou papillon : deux de chaque, puis un de chaque dans les fractions.
  K.serie = function (alea) {
    return { egal: alea.melange([true, true, false]).concat(alea.melange([true, false])), conf: alea.melange(['triangle', 'papillon', alea.un(['triangle', 'papillon'])]).concat(alea.melange(['triangle', 'papillon'])) };
  };
  // o : { conf, egal, fraction }. Longueurs en centièmes, toutes exactes.
  K.tirer = function (alea, o) {
    const T = MEP.t4, pap = o.conf === 'papillon';
    for (;;) {
      let k, k2, AB, AC, BC;
      if (o.fraction) {
        const l = pap ? K.PAPILLON : K.TRIANGLE;
        k = k2 = alea.un(l);
        if (!o.egal) k2 = l.filter(function (f) { return f !== k; }).sort(function (a, b) { return Math.abs(a[0] / a[1] - k[0] / k[1]) - Math.abs(b[0] / b[1] - k[0] / k[1]); })[0]; // le rapport de la liste le plus proche
        const tire = function (d) { return 10 * d * alea.entier(Math.ceil(50 / d), Math.floor(210 / d)); };
        AB = tire(k[1]); AC = tire(k2[1]); BC = tire(k[1]);
      } else {
        const n = alea.un(pap ? [6, 7, 8, 9, 11, 12, 13, 14, 15] : [2, 3, 4, 6, 7, 8, 9]);
        k = [n, 10]; k2 = o.egal ? k : [n === 9 ? 8 : n + 1, 10];
        AB = 10 * alea.entier(50, 210); AC = 10 * alea.entier(50, 210); BC = 10 * alea.entier(50, 210);
      }
      const L = { AB: AB, AC: AC, BC: BC, AI: AB * k[0] / k[1], AJ: AC * k2[0] / k2[1], IJ: BC * k[0] / k[1] };
      L.IB = pap ? AB + L.AI : AB - L.AI; L.JC = pap ? AC + L.AJ : AC - L.AJ;
      const v = Object.keys(L).map(function (c) { return L[c]; }), m = Math.max(AB, AC, BC), s = AB * AB + AC * AC + BC * BC;
      if (v.some(function (x, i) { return x !== Math.round(x) || v.indexOf(x) !== i; })) continue;
      if (Math.abs(AB - AC) < 60 || Math.abs(AB - BC) < 60 || Math.abs(AC - BC) < 60 || m * m > 1.25 * (s - m * m)) continue; // triangle bien ouvert
      if (BC < 0.55 * Math.max(AB, AC)) continue;
      const P = T.triangle(alea, AB, AC, BC, pap ? [0, 0, 250, 150] : [0, 0, 350, 235]), sens = pap ? -1 : 1;
      if (pap && alea.entier(0, 1)) ['A', 'B', 'C'].forEach(function (r) { P[r] = [P[r][1], P[r][0]]; }); // papillon couché
      P.I = T.arrondi(T.sur(P.A, P.B, sens * k[0] / k[1])); P.J = T.arrondi(T.sur(P.A, P.C, sens * k2[0] / k2[1]));
      return { conf: o.conf, egal: o.egal, fraction: !!o.fraction, n: K.lettres(alea), unite: alea.un(['dm', 'm']), L: L, k: k, k2: k2, P: P,
        choix: { s: alea.melange(['=', '≠']), p: alea.melange(['propriete', 'reciproque']), c: alea.melange(['oui', 'non']) } };
    }
  };

  /* ---------- Textes et figure ---------- */

  K.nom = function (q, r) { return MEP.t4.nom(q, r); };
  K.nombre = function (n) { return MEP.decimal(n, 2).texte(); };
  K.mesure = function (q, r) { return K.nombre(q.L[r]) + NB + q.unite; };
  K.egalite = function (q, r) { return K.nom(q, r) + NB + '=' + NB + K.mesure(q, r); };
  K.donnees = function (q, l) { return 'Données : ' + MEP.t4.liste(l.map(function (r) { return K.egalite(q, r); })) + '.'; };
  K.fraction = function (a, b) { return MEP.fraction(a, b); };
  K.frac = function (q, a, b) { return MEP.fraction(K.nom(q, a), K.nom(q, b)); };
  K.p = function (l) { return MEP.html('p', {}, l); };
  K.serre = function (l) { return MEP.html('span', { style: 'white-space:nowrap' }, l); };
  // Les points d'un côté, dans l'ordre où ils se suivent.
  K.ordre = function (q, cote) { return cote === 'B' ? (q.conf === 'papillon' ? 'IAB' : 'AIB') : (q.conf === 'papillon' ? 'JAC' : 'AJC'); };
  K.points = function (q, cote) { return K.nom(q, K.ordre(q, cote)).split('').join(', '); };
  // Énoncé long : figure à gauche, texte à droite (l'un sous l'autre sur un écran étroit). dessiner(zone) : la figure.
  K.page = function (dessiner, contenu) {
    const gauche = MEP.html('div', { style: 'flex:1 1 300px;max-width:430px;margin:0 16px 0 0' }), droite = MEP.html('div', { style: 'flex:2 1 380px;min-width:0' }, contenu);
    dessiner(gauche);
    return MEP.html('div', { style: 'display:flex;flex-wrap:wrap;align-items:flex-start' }, [gauche, droite]);
  };
  K.figure = function (q, zone, note) {
    const n = function (r) { return K.nom(q, r); }, pap = q.conf === 'papillon';
    // Droite (IJ) proche de (BC) : les lettres I et J se placent à l'extérieur, du côté de A, pour ne pas toucher (BC).
    const lettres = {}, dehors = function (r, autre) { const a = MEP.direction(q.P[r], q.P.A), b = MEP.direction(q.P[autre], q.P[r]), e = ((b - a + 540) % 360) - 180; lettres[n(r)] = MEP.polaire(0, 0, 21, a + e / 2).map(Math.round); };
    const long = function (r) { return Math.hypot(q.P[r][0] - q.P.A[0], q.P[r][1] - q.P.A[1]); };
    if (!pap && long('I') > 0.65 * long('B')) { dehors('I', 'J'); dehors('J', 'I'); }
    MEP.preuves4G2.figure(zone, { lettres: lettres, points: MEP.t4.renommer(q, q.P), segments: (pap ? ['IB', 'JC', 'BC', 'IJ'] : ['AB', 'AC', 'BC']).map(n), droites: pap ? [] : [n('IJ')], depasse: 26,
      titre: pap ? 'Les droites (' + n('IB') + ') et (' + n('JC') + ') se coupent en ' + n('A') : 'Triangle ' + n('ABC') + ', ' + n('I') + ' sur [' + n('AB') + '] et ' + n('J') + ' sur [' + n('AC') + ']' });
    if (note) zone.append(MEP.html('p', { 'class': 'note' }, note));
  };

  /* ---------- Lecture ---------- */

  K.net = function (x) { return String(x === undefined ? '' : x); };
  K.lire = function (x) { const l = MEP.lireNombre(K.net(x)); return l.valeur || null; };
  K.meme = function (a, b) { return MEP.g3.memesLettres(K.net(a), b); };
  // Un quotient de deux nombres décimaux écrits par l'élève, comparé à la fraction k.
  K.quotientJuste = function (n, d, k) { const a = K.lire(n), b = K.lire(d), z = MEP.decimal(0, 0); return !!a && !!b && !b.egale(z) && a.fois(k[1]).egale(b.fois(k[0])); };
  K.saisi = function (n, decimales) { return MEP.saisi(MEP.decimal(n, decimales)); };
  // Suite de trois points : juste, ordre (bons points, mal rangés), faux.
  K.suite = function (q, l, cote) {
    const bon = K.nom(q, K.ordre(q, cote)), m = l.join('');
    return m === bon || m === MEP.g3.retourne(bon) ? 'juste' : K.meme(m, bon) ? 'ordre' : 'faux';
  };
  // Les deux suites, dans un ordre ou dans l'autre -> [code, code]
  K.suites = function (q, a, b) {
    const essai = function (x, y) { return [K.suite(q, a, x), K.suite(q, b, y)]; }, note = function (c) { return c.reduce(function (s, v) { return s + (v === 'juste' ? 3 : v === 'ordre' ? 2 : 0); }, 0); };
    const u = essai('B', 'C'), v = essai('C', 'B');
    return note(v) > note(u) ? v : u;
  };

  /* ---------- Rédaction : rapports, comparaison, propriété, conclusion (3G1s3ex3, ex4, ex6) ---------- */

  const LISTES = {
    s: [['=', '='], ['≠', '≠']], p: [['propriete', 'la propriété'], ['reciproque', 'la réciproque de la propriété']],
    c: [['oui', 'sont parallèles'], ['non', 'ne sont pas parallèles']]
  };
  const NOMS = { s: 'Égal ou différent', p: 'Propriété ou réciproque', c: 'Conclusion' };
  // noms : l'élève écrit aussi les points et les longueurs (à trous).
  K.solution = function (q, noms) {
    const s = {};
    if (noms) {
      K.nom(q, K.ordre(q, 'B')).split('').forEach(function (l, i) { s['a' + (i + 1)] = l; });
      K.nom(q, K.ordre(q, 'C')).split('').forEach(function (l, i) { s['b' + (i + 1)] = l; });
      s.d1 = K.nom(q, 'AB'); s.n2 = K.nom(q, 'AJ'); s.d2 = K.nom(q, 'AC');
    }
    if (q.fraction) { s.x1 = K.saisi(q.L.AI, 2); s.y1 = K.saisi(q.L.AB, 2); s.x2 = K.saisi(q.L.AJ, 2); s.y2 = K.saisi(q.L.AC, 2); }
    else { s.x1 = K.saisi(q.k[0], 1); s.x2 = K.saisi(q.k2[0], 1); }
    s.s = q.egal ? '=' : '≠'; s.p = q.egal ? 'reciproque' : 'propriete'; s.c = q.egal ? 'oui' : 'non';
    return s;
  };
  K.codes = function (q, r, noms) {
    const c = {}, s = K.solution(q, noms);
    if (noms) {
      const l = function (x) { return [1, 2, 3].map(function (i) { return r[x + i]; }); }, u = K.suites(q, l('a'), l('b'));
      [1, 2, 3].forEach(function (i) { c['a' + i] = u[0]; c['b' + i] = u[1]; });
      c.d1 = K.meme(r.d1, s.d1) ? 'juste' : 'faux'; c.n2 = K.meme(r.n2, s.n2) ? 'juste' : 'faux'; c.d2 = K.meme(r.d2, s.d2) ? 'juste' : 'faux';
    }
    [1, 2].forEach(function (i) {
      const k = i === 1 ? q.k : q.k2, x = 'x' + i, y = 'y' + i;
      if (q.fraction) { c[x] = !K.lire(r[x]) || !K.lire(r[y]) ? 'ecriture' : K.quotientJuste(r[x], r[y], k) ? 'juste' : 'faux'; c[y] = c[x]; return; }
      const v = K.lire(r[x]);
      if (!v) { c[x] = 'ecriture'; return; }
      const e = v.moins(MEP.decimal(k[0], 1)), m = MEP.decimal(1, 3);
      c[x] = v.egale(MEP.decimal(k[0], 1)) ? 'juste' : e.compare(m) < 0 && m.fois(-1).compare(e) < 0 ? 'approche' : 'faux';
    });
    ['s', 'p', 'c'].forEach(function (n) { c[n] = r[n] === s[n] ? 'juste' : 'faux'; });
    return c;
  };
  K.fautes = function (q, r, noms) { const c = K.codes(q, r, noms); return Object.keys(c).filter(function (n) { return c[n] === 'faux'; }); };
  const GROUPES = [['points', /^[ab]\d$/], ['noms', /^(d1|n2|d2)$/], ['rapports', /^[xy]\d$/], ['signe', /^s$/], ['thales', /^p$/], ['conclusion', /^c$/]];
  K.verifier = function (q, r, noms) {
    const l = Object.keys(K.solution(q, noms)), vides = l.filter(function (n) { return !r[n]; });
    if (vides.length) return vides.length === l.length ? 'vide' : 'incomplet';
    const c = K.codes(q, r, noms), a = function (v) { return l.some(function (n) { return c[n] === v; }); };
    if (a('ecriture')) return 'ecriture';
    const g = GROUPES.filter(function (x) { return l.some(function (n) { return x[1].test(n) && c[n] === 'faux'; }); });
    if (g.length) return g.length > 1 ? 'plusieurs' : g[0][0];
    return a('ordre') ? 'ordre' : a('approche') ? 'approche' : 'juste';
  };
  K.remarques = {
    vide: 'Il faut donner toutes les réponses !', incomplet: 'Il faut donner toutes les réponses !', ecriture: 'Un nombre est mal écrit !',
    approche: 'Donne la valeur exacte du rapport : elle s’écrit avec un seul chiffre après la virgule.', ordre: 'Ce sont les bons points, mais regarde la figure : ils ne sont pas alignés dans cet ordre !'
  };
  K.messages = {
    points: 'Faux ! Vérifie les points alignés : il en faut trois sur chaque droite.', noms: 'Faux ! Vérifie les longueurs des rapports.',
    rapports: 'Faux ! Vérifie le calcul des rapports.', signe: 'Faux ! Compare bien les deux rapports.', thales: 'Faux ! La réciproque sert à prouver que des droites sont parallèles.',
    conclusion: 'Faux ! Vérifie la conclusion.', plusieurs: 'Faux ! Il y a plusieurs erreurs.', faux: 'Faux !'
  };
  K.exemples = function (q, noms) {
    const s = K.solution(q, noms), avec = function (o) { return Object.assign({}, s, o); }, l = [];
    if (noms) {
      l.push([avec({ a1: s.a2, a2: s.a1 }), 'ordre'], [avec({ a1: s.b1, a2: s.b2, a3: s.b3, b1: s.a3, b2: s.a2, b3: s.a1 }), 'juste'], [avec({ b1: s.a1, b2: s.a2, b3: s.a3 }), 'points']);
      l.push([avec({ d1: K.nom(q, 'BA') }), 'juste'], [avec({ d1: K.nom(q, 'IB') }), 'noms'], [avec({ n2: s.d2, d2: s.n2 }), 'noms']);
    }
    if (q.fraction) l.push([avec({ x1: String(q.k[0]), y1: String(q.k[1]) }), 'juste'], [avec({ x1: s.y1, y1: s.x1 }), 'rapports'], [avec({ x2: '0', y2: '0' }), 'rapports']);
    else l.push([avec({ x1: K.saisi(q.k[0] * 1000 + 4, 4) }), 'approche'], [avec({ x1: K.saisi(q.k[0] + 1, 1) }), 'rapports'], [avec({ x1: K.saisi(q.k[0] * 10, 2) }), 'juste']);
    l.push([avec({ x1: ',' }), 'ecriture'], [avec({ s: q.egal ? '≠' : '=' }), 'signe'], [avec({ p: q.egal ? 'propriete' : 'reciproque' }), 'thales'], [avec({ c: q.egal ? 'non' : 'oui' }), 'conclusion']);
    l.push([avec({ p: q.egal ? 'propriete' : 'reciproque', c: q.egal ? 'non' : 'oui' }), 'plusieurs'], [avec({ s: '' }), 'incomplet']);
    return l;
  };
  K.consigne = function (q, champ, noms) {
    const suite = function (x) { return K.serre([champ(x + '1'), ', ', champ(x + '2'), ', ', champ(x + '3')]); };
    const f = q.fraction, v = function (i) { return f ? MEP.fraction(champ('x' + i), champ('y' + i)) : champ('x' + i); };
    return [
      K.p(K.donnees(q, q.donnees || ['AJ', 'AC', 'AI', 'AB'])),
      K.p(noms ? ['D’une part, les points ', suite('a'), ' et d’autre part les points ', suite('b'), ' sont alignés dans cet ordre.']
        : 'D’une part, les points ' + K.points(q, 'B') + ' et d’autre part les points ' + K.points(q, 'C') + ' sont alignés dans cet ordre.'),
      K.p(['De plus, ', K.serre([noms ? MEP.fraction(K.nom(q, 'AI'), champ('d1')) : K.frac(q, 'AI', 'AB'), ' = ', v(1)]), ' et ', K.serre([noms ? MEP.fraction(champ('n2'), champ('d2')) : K.frac(q, 'AJ', 'AC'), ' = ', v(2), '.'])]),
      K.p(['Donc ', K.serre([K.frac(q, 'AI', 'AB'), ' ', champ('s'), ' ', K.frac(q, 'AJ', 'AC')]), ' et, d’après ', champ('p'), ' de Thalès, les droites (' + K.nom(q, 'IJ') + ') et (' + K.nom(q, 'BC') + ') ', champ('c'), '.'])
    ];
  };
  K.saisie = function (q, noms) {
    const champs = {}, lettres = Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), dec = MEP.t4.DECIMAL;
    Object.keys(K.solution(q, noms)).forEach(function (n) {
      if (LISTES[n]) champs[n] = { etiquette: NOMS[n], choix: q.choix[n].map(function (v) { return LISTES[n].filter(function (x) { return x[0] === v; })[0]; }) };
      else if (/^[ab]/.test(n)) champs[n] = { touches: lettres, majuscules: true, max: 1, classe: 'chiffre', etiquette: 'Nom d’un point' };
      else if (/^(d1|n2|d2)$/.test(n)) champs[n] = { touches: lettres, majuscules: true, max: 2, etiquette: 'Nom d’une longueur' };
      else champs[n] = { touches: dec, max: q.fraction ? 7 : 6, etiquette: q.fraction ? (n[0] === 'x' ? 'Numérateur' : 'Dénominateur') : 'Valeur du rapport' };
    });
    return { type: 'champs', touches: dec, champs: champs, avance: true };
  };
  K.produit = function (q, a, b) { return K.nom(q, a) + ' × ' + K.nom(q, b) + ' = ' + K.nombre(q.L[a]) + ' × ' + K.nombre(q.L[b]) + ' = ' + MEP.decimal(q.L[a], 2).fois(MEP.decimal(q.L[b], 2)).texte(); };
  K.explication = function (q) {
    const n = function (r) { return K.nom(q, r); }, l = [];
    if (q.fraction) l.push('Pour comparer les deux rapports, on calcule les produits en croix : ' + K.produit(q, 'AI', 'AC') + ' et ' + K.produit(q, 'AJ', 'AB') + '. ' + (q.egal ? 'Ils sont égaux, donc les rapports aussi.' : 'Ils sont différents, donc les rapports aussi.'));
    if (q.egal) l.push('Les points sont alignés dans le même ordre et les rapports sont égaux : la réciproque de la propriété de Thalès prouve que les droites sont parallèles.');
    else l.push(K.p(['Si les droites (' + n('IJ') + ') et (' + n('BC') + ') étaient parallèles, alors, d’après la propriété de Thalès, on aurait ', K.serre([K.frac(q, 'AI', 'AB'), ' = ', K.frac(q, 'AJ', 'AC')]), '. Ce n’est pas le cas.']));
    return l;
  };
  K.dessinAide = function (zone, pap) {
    MEP.preuves4G2.figure(zone, pap ? { points: { R: [150, 110], S: [40, 200], T: [270, 210], U: [238, 38], V: [54, 30] }, segments: ['US', 'VT', 'ST', 'UV'], classe: 'schema', titre: 'Les droites (US) et (VT) se coupent en R' }
      : { points: { R: [150, 0], S: [0, 150], T: [330, 165], U: [90, 60], V: [222, 66] }, segments: ['RS', 'ST', 'TR'], droites: ['UV'], depasse: 26, classe: 'schema', titre: 'Triangle RST coupé par la droite (UV)' });
  };
  K.aide = function (zone, fraction) {
    K.dessinAide(zone);
    zone.append(K.p(['On calcule séparément ', MEP.fraction('RU', 'RS'), ' et ', MEP.fraction('RV', 'RT'), ', puis on compare.']),
      K.p('Si les rapports sont égaux et si les points R, U, S et les points R, V, T sont alignés dans le même ordre, la réciproque de la propriété de Thalès permet d’affirmer que (UV) et (ST) sont parallèles.'),
      K.p('Si les rapports sont différents, les droites ne peuvent pas être parallèles : sinon, la propriété de Thalès donnerait des rapports égaux.'),
      fraction ? K.p(['Exemple : ', MEP.fraction('2,4', '7,2'), ' = ', MEP.fraction('3,5', '10,5'), ' car 2,4 × 10,5 = 3,5 × 7,2 (= 25,2).']) : K.p('Exemple : RU = 1,5 cm et RS = 6 cm donnent 1,5 ÷ 6 = 0,25.'),
      K.p('L’ordre des points se lit sur la figure : si le point commun est entre les deux autres, il s’écrit au milieu.'));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
