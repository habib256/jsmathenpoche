/*
 * 4G5s5ex7.js — « Synthèse (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '4G5s5ex7',
    titre: 'Synthèse (niveau 2)',
    questions: 5,
    essais: 2,
    modules: ['solides', 'demonstration', 'nombres', 'nombres-reels', 'formules', 'champs', 'exercices/communs/4G5s3solides', 'exercices/communs/4G5s3mesures'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', '^', 'inverse', '×10^'] },
    brouillon: { avec: ['cos(', 'π', '≈'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      faux: function (q) {
        const l = q.l, A = l[1], B = l[2], C = l[3], M = l[4], N = l[5];
        return 'Faux ! ' + ['(' + M + N + ') est parallèle à (' + B + C + '), donc le triangle ' + A + M + N + ' est rectangle en ' + M + '.', 'La base ' + A + M + N + ' est un triangle rectangle en ' + M + ', et la hauteur est [' + A + l[0] + '].', 'Attention : ' + A + B + ' = ' + A + M + ' + ' + M + B + '. Écris ensuite des quotients égaux.', 'La base est un trapèze rectangle ; tu peux aussi soustraire les volumes de deux tétraèdres.', 'Utilise le cosinus dans un triangle rectangle qui contient cet angle.'][q.n - 1];
      },
      tronque: 'Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Regarde bien l’arrondi demandé !', une: 'Une des deux longueurs est fausse !', tiers: 'Faux ! As-tu bien divisé par 3 ?'
    },
    // l : sommet S, puis A, B, C, M sur [AB] et N sur [AC]. am, mn, an en dixièmes ; c : AB = AM × c ÷ 10 ; AS = 3 × AM.
    preparer: function (alea) {
      const K = MEP.mesures4G5, l = alea.parmi(6, 'ABCDEFGHIJK'.split('')), u = K.unite(alea);
      return K.jusqua(function () {
        const am = alea.entier(120, 220), mn = alea.entier(120, 220), an = K.racine(am * am + mn * mn);
        if (!an) return null;
        const q = { l: l, u: u, am: am, mn: mn, an: an, c: alea.entier(20, 28) };
        return [4, 5].every(function (n) { return K.net(exo.calcul(Object.assign({ n: n }, q)), 0); }) ? q : null;
      });
    },
    tirer: function (numero, alea, partie) { return Object.assign({ n: numero }, partie.serie); },
    valeurs: function (q) { const k = function (n) { return MEP.saisi(MEP.decimal(n, 2)); }; return { AM: k(10 * q.am), MN: k(10 * q.mn), AN: k(10 * q.an), AS: k(30 * q.am), MB: k(q.am * (q.c - 10)), AB: k(q.am * q.c), BC: k(q.mn * q.c), AC: k(q.an * q.c) }; },
    calcul: function (q) {
      const v = exo.valeurs(q);
      if (q.n === 2) return MEP.saisi(MEP.decimal(5 * q.am * q.am * q.mn, 4)); // AM × MN ÷ 2 × 3 AM ÷ 3
      return q.n === 1 ? v.MN : q.n === 4 ? '(' + v.MN + '+' + v.BC + ')×' + v.MB + '×' + v.AS + '/6' : 'acos(' + v.AM + '/' + v.AN + ')';
    },
    verifier: function (q, r) {
      if (q.n === 3) {
        const v = exo.valeurs(q), l = ['bc', 'ac'].filter(function (n) { return r && r[n]; });
        if (l.length < 2) return l.length ? 'incomplet' : 'vide';
        const c = [MEP.comparerReels(r.bc, v.BC), MEP.comparerReels(r.ac, v.AC)], mal = c.filter(function (x) { return x === 'ecriture' || x === 'zeros'; })[0], n = c.filter(function (x) { return x === 'juste'; }).length;
        return mal || ['faux', 'une', 'juste'][n];
      }
      const o = q.n < 3 ? { forme: 'libre' } : { forme: 'arrondie', rang: 0, renommer: { approche: 'rang' } };
      if (q.n === 2 || q.n === 4) o.confusions = { tiers: '(' + exo.calcul(q) + ')×3' };
      return MEP.comparerReels(r || '', exo.calcul(q), o);
    },
    fautes: function (q, r) { const v = exo.valeurs(q); return q.n !== 3 ? ['reponse'] : ['bc', 'ac'].filter(function (n) { return MEP.comparerReels(r[n], v[n.toUpperCase()]) !== 'juste'; }); },
    solution: function (q) { const v = exo.valeurs(q); return q.n === 3 ? { bc: v.BC, ac: v.AC } : q.n < 3 ? exo.calcul(q) : MEP.saisi(MEP.arrondiReel(exo.calcul(q), 0)); },
    exemples: function (q) {
      const v = exo.valeurs(q);
      if (q.n === 3) return [[{ bc: v.AC, ac: v.BC }, v.AC === v.BC ? 'juste' : 'faux'], [{ bc: v.BC, ac: '1' }, 'une'], [{ bc: '', ac: '1' }, 'incomplet']];
      const l = [['1', 'faux']], x = MEP.reel(exo.calcul(q));
      if (q.n === 2) l.push([MEP.saisi(MEP.decimal(15 * q.am * q.am * q.mn, 4)), 'tiers']);
      if (q.n > 3 && !x.tronque(0).egale(x.arrondi(0))) l.push([MEP.saisi(x.tronque(0)), 'tronque']);
      if (q.n > 3 && !x.arrondi(1).egale(x.arrondi(0)) && !x.arrondi(1).egale(x.tronque(1))) l.push([MEP.saisi(x.arrondi(1)), 'rang']);
      if (q.n === 4) l.push([MEP.saisi(MEP.arrondiReel('(' + exo.calcul(q) + ')×3', 0)), 'tiers']);
      return l;
    },
    explication: function (q) {
      const K = MEP.mesures4G5, l = q.l, S = l[0], A = l[1], B = l[2], C = l[3], M = l[4], N = l[5], v = exo.valeurs(q), u = ' ' + q.u, s = exo.solution(q);
      if (q.n === 1) return [K.p('(' + M + N + ') est parallèle à (' + B + C + ') et (' + B + C + ') est perpendiculaire à (' + A + B + '), donc le triangle ' + A + M + N + ' est rectangle en ' + M + '.'), K.p(M + N + '² = ' + A + N + '² − ' + A + M + '² = ' + v.AN + '² − ' + v.AM + '², donc ' + M + N + ' = ' + v.MN + u + '.')];
      if (q.n === 2) return K.p('Volume = (' + A + M + ' × ' + M + N + ' ÷ 2) × ' + A + S + ' ÷ 3 = (' + v.AM + ' × ' + v.MN + ' ÷ 2) × ' + v.AS + ' ÷ 3 = ' + s + u + '³.');
      if (q.n === 3) return [K.p([A + B + ' = ' + A + M + ' + ' + M + B + ' = ' + v.AB + u + '. D’après la propriété de Thalès : ', K.f(A + M + '/' + A + B + ' = ' + A + N + '/' + A + C + ' = ' + M + N + '/' + B + C), '.']), K.p(B + C + ' = (' + v.MN + ' × ' + v.AB + ') ÷ ' + v.AM + ' = ' + v.BC + u + ' et ' + A + C + ' = (' + v.AN + ' × ' + v.AB + ') ÷ ' + v.AM + ' = ' + v.AC + u + '.')];
      if (q.n === 4) return [K.p('La base ' + B + C + N + M + ' est un trapèze rectangle : son aire est (' + M + N + ' + ' + B + C + ') × ' + M + B + ' ÷ 2 = (' + v.MN + ' + ' + v.BC + ') × ' + v.MB + ' ÷ 2.'), K.p('Volume = aire de la base × ' + A + S + ' ÷ 3 ≈ ' + s.split(' ').join(K.NB) + u + '³.')];
      return K.p(['Dans le triangle ' + A + M + N + ' rectangle en ' + M + ' : ', K.f('cos(ang(' + B + A + C + ')) = ' + A + M + '/' + A + N + ' = ' + v.AM + '/' + v.AN), '. La touche cos⁻¹ donne environ ' + s + '°.']);
    },
    consigne: function (q, champ) {
      const K = MEP.mesures4G5, l = q.l, S = l[0], A = l[1], B = l[2], C = l[3], M = l[4], N = l[5], v = exo.valeurs(q), u = K.NB + q.u, e = function (n, x) { return n + K.NB + '=' + K.NB + x + u; };
      const ligne = function (avant, nom, unite) { return K.p([avant + ' ', MEP.html('span', { style: 'white-space:nowrap' }, [champ(nom), K.NB + unite])]); };
      const donnees = [e(A + M, v.AM), e(M + B, v.MB), e(A + N, v.AN), e(A + S, v.AS)].concat(q.n > 1 ? [e(M + N, v.MN)] : [], q.n > 3 ? [e(B + C, v.BC), e(A + C, v.AC)] : []);
      const debut = [K.p(S + A + B + C + ' est un tétraèdre. Les triangles ' + S + A + B + ' et ' + S + A + C + ' sont rectangles en ' + A + ', le triangle ' + A + B + C + ' est rectangle en ' + B + '. ' + M + ' est un point de [' + A + B + '], ' + N + ' est un point de [' + A + C + '] et (' + M + N + ') est parallèle à (' + B + C + ').'), K.p('On donne ' + K.et(donnees) + '. Tu peux faire tourner la figure.')];
      if (q.n === 1) return debut.concat([K.p('Calcule la longueur ' + M + N + '.'), ligne(M + N + ' =', 'reponse', q.u)]);
      if (q.n === 2) return debut.concat([K.p('Calcule le volume du tétraèdre ' + S + A + M + N + ' (valeur exacte).'), ligne('Volume =', 'reponse', q.u + '³')]);
      if (q.n === 3) return debut.concat([K.p('Calcule les longueurs ' + B + C + ' et ' + A + C + ' (valeurs exactes).'), ligne(B + C + ' =', 'bc', q.u), ligne(A + C + ' =', 'ac', q.u)]);
      if (q.n === 4) return debut.concat([K.p('Calcule le volume de la pyramide ' + S + B + C + N + M + ', de base ' + B + C + N + M + ', arrondi à l’unité.'), ligne('Volume ≈', 'reponse', q.u + '³')]);
      return debut.concat([K.p(['Calcule la mesure de l’angle ', K.f('ang(' + B + A + C + ')'), ', arrondie au degré.']), K.p([K.f('ang(' + B + A + C + ')'), ' ≈ ', champ('reponse'), ' °'])]);
    },
    saisie: function (q) { return { type: 'champs', touches: '1234567890, '.split(''), max: 11, champs: q.n === 3 ? { bc: { etiquette: 'Longueur ' + q.l[2] + q.l[3] }, ac: { etiquette: 'Longueur ' + q.l[1] + q.l[3] } } : { reponse: { etiquette: ['Longueur ' + q.l[4] + q.l[5], 'Volume', '', 'Volume', 'Angle en degrés'][q.n - 1] } } }; },
    figure: function (q, zone) {
      const l = q.l, S = l[0], A = l[1], B = l[2], C = l[3], M = l[4], N = l[5], k = q.c / 1000, points = {}, ab = q.am * k, bc = q.mn * k;
      points[M] = [q.am / 100, 0, 0]; points[N] = [q.am / 100, q.mn / 100, 0];
      const dessin = { fixe: false, segments: [[M, N, 'fort'], [S, M], [S, N]], droits: [[S, A, B], [A, B, C], [A, M, N]], cadre: [40, 34, 400, 332] };
      if (q.n === 2) dessin.polygones = [{ points: [A, M, N], style: 'choisi' }];
      if (q.n === 4) dessin.polygones = [{ points: [B, C, N, M], style: 'choisi' }];
      if (q.n === 5) dessin.angles = [{ points: [B, A, C], nom: '?' }];
      MEP.creerSolideTournant(zone, { solide: ['polyedre', { sommets: [[0, 0, 3 * q.am / 100], [0, 0, 0], [ab, 0, 0], [ab, bc, 0]], noms: [S, A, B, C] }], points: points, vue: [25, 25], largeur: 480, hauteur: 400, etiquette: 'Tétraèdre ' + S + A + B + C + ', à faire tourner', dessin: dessin });
    },
    aide: function (zone) {
      const K = MEP.mesures4G5;
      K.exemple(zone, ['Pour une longueur dans un triangle rectangle : propriété de Pythagore.', 'Volume d’une pyramide = (aire de la base × hauteur) ÷ 3. Exemple : base de 12 cm² et hauteur 5 cm : (12 × 5) ÷ 3 = 20 cm³.', ['Deux droites parallèles dans un triangle PQR, avec T sur [PQ], U sur [PR] et (TU) parallèle à (QR) : propriété de Thalès, ', K.f('PT/PQ = PU/PR = TU/QR'), '.'], 'Aire d’un trapèze = (petite base + grande base) × hauteur ÷ 2. On peut aussi enlever le volume d’un petit tétraèdre à celui du grand.', 'Pour un angle : cosinus = côté adjacent ÷ hypoténuse, puis la touche cos⁻¹.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
