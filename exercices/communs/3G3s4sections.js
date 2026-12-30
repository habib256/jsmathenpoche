/*
 * 3G3s4sections.js — sections, assemblages, réductions : questions à plusieurs champs et figures (3G3 séries 4 à 6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une « fiche » décrit une question ; S.temps(fiche) en fait un temps (guide-composants/deroulement.md).
//   consigne(champ), figure(zone), explication (liste), essais, titre, piege(r, fautes) -> code, exemples, messages, remarques
//   champs { nom: S.nb(calcul, { rang, pi, aussi, max, etiquette }) | S.nom('OA', touches) | S.mot('milieu') | S.liste(choix, bon) | S.expr('h−12') }
//   groupes [{ champs: ['a', 'b'], cas: [{ a: ['OH', 'HO'], b: ['AH', 'HA'] }, …] }]  réponses liées, la première est donnée en correction
//   fractions [{ champs: ['num', 'den'], valeur: [5, 7] }]                           fraction irréductible
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const CHIFFRES = '1234567890'.split('');
  const TEXTES = {
    vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', signes: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !',
    simplifier: 'C’est le bon quotient, mais simplifie la fraction !', quotient: 'Le quotient est correct, mais une fraction s’écrit avec des nombres entiers !', denominateur_nul: 'On ne divise pas par zéro !',
    faux: 'Faux !', pi: 'Faux ! La valeur exacte doit être exprimée en fonction de π !', tronque: 'Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Regarde bien l’arrondi demandé !',    non_reduite: 'Tu peux encore réduire ton expression !', non_developpee: 'Il reste des parenthèses : développe et réduis !'
  };
  const LIBRES = ['vide', 'incomplet', 'ecriture', 'zeros', 'signes', 'parenthese', 'simplifier', 'quotient', 'denominateur_nul'];

  const S = MEP.sections3G3 = {
    CHIFFRES: CHIFFRES,
    RANGS: ['à l’unité', 'au dixième', 'au centième', 'au millième'],
    p: function (t) { return MEP.html('p', {}, t); },
    f: function (t, champ) { return MEP.formule(t, champ); },
    serre: function (t) { return MEP.html('span', { style: 'white-space:nowrap' }, t); },
    lignes: function (l) { return l.map(function (x) { return MEP.html('div', { style: 'margin:.35em 0' }, x); }); },
    aide: function (zone, l) { l.forEach(function (x) { zone.append(S.p(x)); }); },
    saisi: function (n) { return MEP.saisi(n).replace(/\s/g, ''); },
    dix: function (n, d) { return S.saisi(MEP.decimal(n, d === undefined ? 1 : d)); },     // n dixièmes, pour un calcul
    lire: function (n) { return MEP.nb(n).texte(); },                                       // pour lire
    exact: function (calcul) { return S.saisi(MEP.reel(calcul).nombre()); },                 // valeur décimale exacte
    arrondi: function (calcul, rang) { return S.saisi(MEP.arrondiReel(calcul, rang)); },
    montrer: function (calcul, rang) { return MEP.arrondiReel(calcul, rang).texte(); },
    points: function (nom) { return nom.match(/[A-Z]’?/g); },
    envers: function (nom) { return S.points(nom).reverse().join(''); },

    /* ---------- Champs ---------- */
    nb: function (calcul, o) { return Object.assign({ genre: 'nb', calcul: String(calcul), max: 8 }, o); },
    nom: function (nom, touches, o) { return Object.assign({ genre: 'nom', bons: nom.length > 1 ? [nom, S.envers(nom)] : [nom], touches: touches, max: 4 }, o); },
    mot: function (mots, o) { return Object.assign({ genre: 'mot', bons: [].concat(mots), max: 14 }, o); },
    liste: function (choix, bon, o) { return Object.assign({ genre: 'liste', choix: choix, bons: [bon] }, o); },
    expr: function (e, o) { return Object.assign({ genre: 'expr', expr: e, max: 12 }, o); },
    solutionDe: function (c) {
      if (c.genre !== 'nb') return c.genre === 'expr' ? c.expr : c.bons[0];
      if (c.pi) return S.exact(c.calcul) + 'π';
      return c.rang === undefined ? S.exact(c.calcul) : S.arrondi(c.calcul, c.rang);
    },
    zeros: function (t) { return /^0\d/.test(t) || /,\d*0$/.test(t); },                  // zéros inutiles
    codeNombre: function (c, r) {
      if (c.pi) return MEP.comparerReels(r, '(' + c.calcul + ')×π', { forme: 'exacte', renommer: { valeur_exacte: 'pi', pi_oublie: 'pi', signe: 'faux', denominateur: 'ecriture', non_simplifie: 'faux' } });
      if (c.rang === undefined) {
        const lu = MEP.lireNombre(r);
        if (!lu.valeur) return 'ecriture';
        if (S.zeros(r)) return 'zeros';
        return MEP.reel(lu.valeur).egale(MEP.reel(c.calcul)) ? 'juste' : 'faux';
      }
      const codes = [c.calcul].concat(c.aussi || []).map(function (v) { return MEP.comparerReels(r, v, { forme: 'arrondie', rang: c.rang, renommer: { signe: 'faux', approche: 'faux', valeur_exacte: 'faux' } }); });
      return codes.indexOf('juste') >= 0 ? 'juste' : codes[0];
    },
    code: function (c, r) {
      if (c.genre === 'nb') return S.codeNombre(c, r);
      if (c.genre === 'mot') return MEP.comparerMot(r, c.bons) === 'faux' ? 'faux' : 'juste'; // un accent oublié est accepté, comme dans l'original
      if (c.genre === 'expr') { const k = MEP.comparerExpressions(r, c.expr, { forme: 'reduite' }).code; return k === 'lettres' ? 'faux' : k; }
      return c.bons.indexOf(r) >= 0 ? 'juste' : 'faux';
    },

    /* ---------- Fiche -> temps ---------- */
    noms: function (f) { return Object.keys(f.champs); },
    // { code, fautes }
    analyser: function (f, r) {
      const noms = S.noms(f), pleins = noms.filter(function (n) { return r[n]; }), codes = {}, lies = {};
      if (!pleins.length) return { code: 'vide', fautes: [] };
      if (pleins.length < noms.length) return { code: 'incomplet', fautes: [] };
      (f.groupes || []).forEach(function (g) {
        const essais = g.cas.map(function (k) { return g.champs.filter(function (n) { return k[n].indexOf(r[n]) < 0; }); }).sort(function (a, b) { return a.length - b.length; });
        g.champs.forEach(function (n) { lies[n] = true; codes[n] = essais[0].indexOf(n) >= 0 ? 'faux' : 'juste'; });
      });
      (f.fractions || []).forEach(function (g) {
        const a = g.champs[0], b = g.champs[1], ca = S.codeNombre({ calcul: String(g.valeur[0]) }, r[a]), cb = S.codeNombre({ calcul: String(g.valeur[1]) }, r[b]);
        lies[a] = lies[b] = true;
        codes[a] = ca; codes[b] = cb;
        if ([ca, cb].some(function (c) { return c === 'ecriture' || c === 'zeros'; }) || (ca === 'juste' && cb === 'juste')) return;
        const q = MEP.reel('(' + r[a] + ')/(' + r[b] + ')');
        if (q.erreur) codes[b] = 'denominateur_nul';
        else if (q.egale(MEP.reel(g.valeur[0] + '/' + g.valeur[1]))) codes[a] = codes[b] = /,/.test(r[a] + r[b]) ? 'quotient' : 'simplifier';
      });
      noms.forEach(function (n) { if (!lies[n]) codes[n] = S.code(f.champs[n], r[n]); });
      const libre = LIBRES.filter(function (c) { return noms.some(function (n) { return codes[n] === c; }); })[0];
      if (libre) return { code: libre, fautes: [] };
      const fautes = noms.filter(function (n) { return codes[n] !== 'juste'; });
      if (!fautes.length) return { code: (f.piege && f.piege(r, fautes)) || 'juste', fautes: [] };
      return { code: (f.piege && f.piege(r, fautes)) || (fautes.length === 1 ? codes[fautes[0]] : 'faux'), fautes: fautes };
    },
    solution: function (f) {
      const s = {};
      S.noms(f).forEach(function (n) { s[n] = f.champs[n].libre || S.solutionDe(f.champs[n]); });
      return s;
    },
    autresJustes: function (f) {
      const s = S.solution(f), l = [], avec = function (x) { l.push(Object.assign({}, s, x)); }, un = function (n, v) { const x = {}; x[n] = v; return x; };
      S.noms(f).forEach(function (n) {
        const c = f.champs[n];
        if (c.genre === 'nom' || c.genre === 'mot') c.bons.slice(1).forEach(function (b) { avec(un(n, b)); });
        if (c.genre === 'mot' && /[éèê]/.test(c.bons[0])) avec(un(n, c.bons[0].replace(/[éèê]/g, 'e')));
        (c.aussi || []).forEach(function (v) { avec(un(n, S.arrondi(v, c.rang))); });
      });
      (f.groupes || []).forEach(function (g) { g.cas.forEach(function (k) { [0, 1].forEach(function (i) { const x = {}; g.champs.forEach(function (n) { x[n] = k[n][i] || k[n][0]; }); avec(x); }); }); });
      return l.concat(f.autresJustes || []).filter(function (x) { return JSON.stringify(x) !== JSON.stringify(s); });
    },
    // Réponses fausses, une par sorte d'erreur ; celles de la fiche (f.exemples) sont écrites à la main.
    exemples: function (f) {
      const s = S.solution(f), l = (f.exemples || []).map(function (e) { return [Object.assign({}, s, e[0]), e[1]]; }), un = function (n, v, c) { const x = {}; x[n] = v; const r = Object.assign({}, s, x); if (S.analyser(f, r).code === c) l.push([r, c]); };
      if (S.noms(f).length > 1) { const x = {}; x[S.noms(f)[0]] = ''; l.push([Object.assign({}, s, x), 'incomplet']); }
      S.noms(f).forEach(function (n) {
        const c = f.champs[n];
        if (c.genre === 'liste') c.choix.forEach(function (x) { un(n, x[0], 'faux'); });
        if (c.genre === 'nom') { const t = c.touches.filter(function (x) { return /[A-Z]/.test(x); }); t.forEach(function (x, i) { un(n, c.bons[0].length > 1 ? x + t[(i + 1) % t.length] : x, 'faux'); }); }
        if (c.genre === 'mot') un(n, 'carré', 'faux');
        if (c.genre === 'expr') { un(n, '1', 'faux'); un(n, '3×(' , 'parenthese'); un(n, '3×', 'ecriture'); un(n, '3+−2', 'signes'); un(n, c.expr + '+0', 'non_reduite'); un(n, '1×(' + c.expr + ')', 'non_developpee'); }
        if (c.genre !== 'nb') return;
        un(n, '1234', 'faux'); un(n, '2,,5', 'ecriture'); un(n, '0' + s[n], 'zeros');
        if (c.pi) un(n, s[n].replace('π', ''), 'pi');
        if (c.rang !== undefined) { un(n, S.arrondi(c.calcul, c.rang + 1), 'rang'); un(n, S.saisi(MEP.reel(c.calcul).tronque(c.rang)), 'tronque'); }
      });
      (f.fractions || []).forEach(function (g) {
        const x = {}, v = function (a, b, c) { x[g.champs[0]] = a; x[g.champs[1]] = b; l.push([Object.assign({}, s, x), c]); };
        v(String(2 * g.valeur[0]), String(2 * g.valeur[1]), 'simplifier'); v(S.exact(g.valeur[0] + '/2'), S.exact(g.valeur[1] + '/2'), /,/.test(S.exact(g.valeur[0] + '/2') + S.exact(g.valeur[1] + '/2')) ? 'quotient' : 'simplifier'); v(String(g.valeur[1]), String(g.valeur[0]), 'faux'); v('5', '0', 'denominateur_nul');
      });
      return l;
    },
    saisie: function (f) {
      const champs = {}, noms = S.noms(f), expr = noms.some(function (n) { return f.champs[n].genre === 'expr'; });
      noms.forEach(function (n) {
        const c = f.champs[n], o = { etiquette: c.etiquette || 'Réponse', max: c.max };
        if (c.genre === 'nb') o.touches = CHIFFRES.concat(',', c.pi ? 'π' : []);
        if (c.genre === 'nom') { o.touches = c.touches; o.accepte = /^[A-Za-z’']$/; }
        if (c.genre === 'mot') { o.touches = (c.majuscule ? [c.majuscule] : []).concat(MEP.TOUCHES.lettres); o.classe = 'mot-libre'; }
        if (c.genre === 'liste') { o.choix = c.choix; o.boutons = !!c.boutons; o.invite = 'Choisis…'; }
        champs[n] = o;
      });
      return expr ? { type: 'expressions', lettres: f.lettres, champs: champs } : { type: 'champs', champs: champs };
    },
    textes: function (f) {
      const g = S.noms(f).map(function (n) { return f.champs[n]; }), a = function (t) { return g.some(t); }, codes = ['vide', 'faux'];
      if (g.length > 1) codes.push('incomplet');
      if (a(function (c) { return c.genre === 'nb'; })) codes.push('ecriture', 'zeros');
      if (a(function (c) { return c.pi; })) codes.push('pi');
      if (a(function (c) { return c.rang !== undefined; })) codes.push('tronque', 'rang');
      if (a(function (c) { return c.genre === 'expr'; })) codes.push('ecriture', 'signes', 'parenthese', 'non_reduite', 'non_developpee');
      if (f.fractions) codes.push('simplifier', 'quotient', 'denominateur_nul');
      const t = { remarques: {}, messages: {} };
      codes.filter(function (c) { return (f.sans || []).indexOf(c) < 0; }).forEach(function (c) { t[LIBRES.indexOf(c) >= 0 ? 'remarques' : 'messages'][c] = TEXTES[c]; });
      Object.assign(t.remarques, f.remarques); Object.assign(t.messages, f.messages);
      return t;
    },
    temps: function (f) {
      if (f.temps) return f.temps;
      const t = S.textes(f), l = {
        titre: f.titre, essais: f.essais, remarques: t.remarques, messages: t.messages,
        consigne: function (q, champ) { return f.consigne(champ); },
        saisie: function () { return S.saisie(f); },
        verifier: function (q, r) { return S.analyser(f, r).code; },
        fautes: function (q, r) { return S.analyser(f, r).fautes; },
        solution: function () { return S.solution(f); },
        autresJustes: function () { return S.autresJustes(f); },
        exemples: function () { return S.exemples(f); },
        explication: function () { return S.lignes(f.explication); }
      };
      if (f.figure) l.figure = function (q, zone) { return f.figure(zone); };
      return l;
    },

    /* ---------- Morceaux de rédaction ---------- */
    // « {c}² = {a}² + {b}² » : hypoténuse, puis les deux autres côtés dans l'ordre voulu. n : préfixe des champs.
    pythagore: function (hyp, a, b, touches) {
      const n = function (x) { return [x, S.envers(x)]; };
      return { champs: { hyp: S.nom(hyp, touches, { etiquette: 'Hypoténuse' }), c1: S.nom(a, touches, { etiquette: 'Premier côté de l’angle droit' }), c2: S.nom(b, touches, { etiquette: 'Deuxième côté de l’angle droit' }) },
        groupe: { champs: ['hyp', 'c1', 'c2'], cas: [{ hyp: n(hyp), c1: n(a), c2: n(b) }, { hyp: n(hyp), c1: n(b), c2: n(a) }] } };
    },

    /* ---------- Figures ---------- */
    // Cône ou pyramide de sommet S coupé à la distance c.h × k du sommet. c : { cone, h, base, noms }, k : rapport ; o : cotes, sansSection
    reduit: function (parent, c, k, o) {
      const z = c.h * (1 - k), opt = o || {}, s = c.cone ? MEP.solide('cone', { rayon: c.base, hauteur: c.h }) : MEP.solide('pyramide', { cotes: 4, cote: c.base, hauteur: c.h, noms: 'ABCDS' });
      const pts = c.cone ? { O: 'base', S: 'sommet', H: [0, 0, z], A: ['cercle', 'base', 0], 'A’': [c.base * k, 0, z], _P: [-1.15 * c.base, 0, 0], _Q: [-1.15 * c.base, 0, c.h], _R: [-1.9 * c.base, 0, c.h / 2] } : { O: 'base', H: ['sur', 'S', 'O', k] };
      if (!c.cone) ['A', 'B', 'C', 'D'].forEach(function (n) { pts[n + '’'] = ['sur', 'S', n, k]; });
      MEP.dessinerSolide(parent, s, Object.assign({ vue: c.cone ? [0, 16] : [28, 18], section: { plan: { hauteur: z } }, points: pts, segments: [['S', 'O'], ['O', 'A'], ['H', 'A’']], droits: [['S', 'O', 'A']].concat(c.cone ? [['S', 'H', 'A’']] : []) }, opt));
    },
    // Placer H sur [SO] : réglage de SH au millimètre. Les réponses à 3 mm près au plus sont une remarque, comme dans l'original.
    placer: function (c, but) {
      const lire = function (r) { return MEP.nb(String(r.sh).replace('.', ',')); }, texte = MEP.nb(but).texte();
      return {
        remarques: { vide: 'Tu dois placer le point H sur [OS] !', proche: 'Le segment [SH] doit mesurer exactement ' + texte + ' cm ! Tu peux être plus précis !' },
        messages: { faux: function (q, r) { return 'Faux ! Le segment [SH] mesure ' + lire(r).texte() + ' cm et non pas ' + texte + ' cm !'; } },
        consigne: function () { return [S.p(c.texte), S.p('Place le point H sur [OS] pour que SH = ' + texte + ' cm.')]; },
        saisie: function () { return { type: 'figure-dynamique:reglage', titre: 'Place du point H sur [OS]', grandeurs: { sh: { nom: 'SH', min: 1, max: c.h - 1, pas: '0,1', initial: c.depart, unite: 'cm' } }, dessin: function (v, g) { S.reduit(g, c, v.sh / c.h, { cadre: [160, 24, 400, 370] }); } }; },
        figure: function (q, zone, champ) { zone.append(champ('reglage')); },
        verifier: function (q, r) { if (!r.sh) return 'vide'; const e = lire(r).moins(MEP.nb(but)); return !e.signe() ? 'juste' : Math.abs(Number(e.texte().replace(',', '.').replace('−', '-'))) < .35 ? 'proche' : 'faux'; },
        solution: function () { return { sh: but.replace(',', '.') }; },
        explication: function () { return 'SH = ' + texte + ' cm et SO = ' + c.h + ' cm.'; }
      };
    },
    // Aire puis volume d'une réduction de rapport k. o : { quoi, avant, unite, pi, base: 'calcul', exposant, notes, debut, figure }
    reduction: function (o) {
      const p = o.pi ? 'π ' : ' ', e = o.exposant, X = e === 2 ? 'A' : 'V', kn = o.k + (e === 2 ? '²' : '³'), u = p + o.unite;
      return {
        champs: { un: S.nb(o.base, { etiquette: o.un }), coef: S.nb(kn, { etiquette: 'Coefficient' }), coef2: S.nb(kn, { etiquette: 'Coefficient' }), deux: S.nb(kn + '×' + o.base, { etiquette: o.deux }) },
        consigne: function (champ) { return [S.p(o.debut), S.p([o.un + ' : ', S.serre([X, MEP.html('sub', {}, '1'), ' = ', champ('un'), ' ' + u + '.'])]), S.p([o.phrase + ', donc ' + (e === 2 ? 'les aires sont multipliées' : 'les volumes sont multipliés') + ' par ', S.serre([champ('coef'), '.'])]), S.p([o.deux + ' : ', S.serre([X, MEP.html('sub', {}, '2'), ' = ', champ('coef2'), ' × ', X, MEP.html('sub', {}, '1')]), ' ', S.serre(['= ', champ('deux'), ' ' + u + '.'])])]; },
        explication: [[o.un + ' : ', S.f(o.formule + ' = ' + S.exact(o.base) + (o.pi ? 'π' : '')), ' ' + o.unite + '.'], ['Dans une réduction de rapport k, ' + (e === 2 ? 'les aires sont multipliées par k²' : 'les volumes sont multipliés par k³') + ' : ', S.f(kn + ' = ' + S.exact(kn)), '.'], [o.deux + ' : ', S.f(S.exact(kn) + '×' + S.exact(o.base) + (o.pi ? 'π' : '') + ' = ' + S.exact(kn + '×' + o.base) + (o.pi ? 'π' : '')), ' ' + o.unite + '.']],
        figure: o.figure
      };
    },
    svg: function (zone, nom, l, h) { const s = MEP.svg('svg', { viewBox: '0 0 ' + (l || 420) + ' ' + (h || 360), 'class': 'figure', role: 'img', 'aria-label': nom }); zone.append(s); return s; },
    // Cylindre coupé par un plan parallèle à l'axe : O centre du disque du dessus, H milieu de [AB].
    cylindre: function (zone, r, h, d, cotes) {
      const a = Math.sqrt(r * r - d * d), w = -52 * Math.PI / 180, n = [Math.cos(w), Math.sin(w)], P = function (s, z) { return [d * n[0] - s * a * n[1], d * n[1] + s * a * n[0], z]; };
      const svg = S.svg(zone, 'Cylindre de révolution coupé par un plan parallèle à son axe : la section est ABCD', 420, 400);
      MEP.dessinerSolide(svg, MEP.solide('cylindre', { rayon: r, hauteur: h }), { vue: [0, 28], section: { plan: { point: [d * n[0], d * n[1], 0], normale: [n[0], n[1], 0] } },
        points: { O: [0, 0, h], 'O’': [0, 0, 0], H: [d * n[0], d * n[1], h], A: P(-1, h), B: P(1, h), C: P(1, 0), D: P(-1, 0) }, segments: [['O', 'A'], ['O', 'H'], ['O', 'B'], ['O', 'O’', 'fin']], droits: [['O', 'H', 'A']], cotes: cotes || [] });
    },
    // Sphère de rayon r coupée à la distance d de son centre. noms : [centre de la sphère, centre de la section, A, B]
    sphere: function (zone, r, d, noms, o) {
      const s = MEP.solide('sphere', { rayon: r }), z = MEP.pointSolide(s, 'centre')[2], a = Math.sqrt(r * r - d * d), opt = o || {}, pts = {}, w = (opt.angle === undefined ? 0 : opt.angle) * Math.PI / 180;
      const svg = S.svg(zone, 'Sphère coupée par un plan', 420, 380);
      pts[noms[0]] = [0, 0, z]; pts[noms[1]] = [0, 0, z + d]; pts[noms[2]] = [a * Math.cos(w), a * Math.sin(w), z + d];
      const seg = [[noms[0], noms[1]], [noms[1], noms[2]], [noms[0], noms[2]]];
      if (noms[3]) { pts[noms[3]] = [-a * Math.cos(w), -a * Math.sin(w), z + d]; seg.push([noms[1], noms[3]]); }
      MEP.dessinerSolide(svg, s, { vue: [0, 18], section: { plan: { hauteur: z + d } }, points: Object.assign(pts, opt.points), segments: seg.concat(opt.segments || []), droits: opt.sansDroit ? [] : [[noms[0], noms[1], noms[2]]], angles: opt.angles || [], cotes: opt.cotes || [], cercles: opt.cercles || [] });
      return svg;
    },
    // Verre conique de sommet S, posé sur la pointe, rempli jusqu'à la fraction k de sa hauteur (0 : vide). t : textes du diamètre et de la hauteur.
    verre: function (parent, r, h, k, t, o) {
      const c = MEP.solide('cone', { rayon: r, hauteur: h, renverse: true });
      MEP.dessinerSolide(parent, c, Object.assign({ vue: [0, 16], noms: false, liquide: k ? h * k : undefined, points: { _S: [0, 0, 0], _O: [0, 0, h], _A: [-r, 0, h], _B: [r, 0, h], _a: [-r, 0, h * 1.18], _b: [r, 0, h * 1.18], _c: [-1.15 * r, 0, 0], _d: [-1.15 * r, 0, h], _e: [1.15 * r, 0, 0], _f: [1.15 * r, 0, h * k], _g: [(t[1].length > 2 ? -2.1 : -1.5) * r, 0, h / 2], _i: [2.2 * r, 0, h / 2] }, // _g, _i : place des textes
        cadrer: ['_a', '_b', '_g'].concat(t[2] ? ['_i'] : []), cotes: (t[0] ? [['_a', '_b', t[0], 'fin', 'haut']] : []).concat(t[1] ? [['_c', '_d', t[1], 'fin', 'gauche']] : [], t[2] ? [['_e', '_f', t[2], 'fin', 'droite']] : []) }, o));
    },
    // Boule de rayon r coupée à la distance d au-dessus de son centre, vue de face : il reste la grande calotte. cone : le cône creusé, de sommet O.
    calotte: function (zone, r, d, cone, noms) {
      const g = S.svg(zone, cone ? 'Calotte creusée d’un cône de sommet O' : 'Calotte sphérique', 420, 380), R = 160, x = 210, y = 205, h = R * d / r, a = Math.sqrt(R * R - h * h), st = 'stroke:currentColor;stroke-width:2;fill:', b = .2 * a;
      MEP.svg('path', { d: 'M' + (x - a) + ' ' + (y - h) + 'A' + R + ' ' + R + ' 0 1 0 ' + (x + a) + ' ' + (y - h), style: st + '#e6eff8' }, g);
      MEP.svg('ellipse', { cx: x, cy: y - h, rx: a, ry: b, style: st + (cone ? '#f6e7c1' : '#fff') }, g);
      S.trait(g, [x, y - h], [x, y], true); S.trait(g, [x, y - h], [x + a, y - h], true); S.trait(g, [x, y], [x + a, y - h], true);
      if (cone) S.trait(g, [x, y], [x - a, y - h], true);
      if (!cone) { S.trait(g, [x, y], [x, y + R], true); MEP.svg('circle', { cx: x, cy: y + R, r: 4 }, g); }
      [['O', x, y, -16, 10], ['H', x, y - h, -16, -4], ['A', x + a, y - h, 18, -4]].forEach(function (p) { MEP.svg('circle', { cx: p[1], cy: p[2], r: 4 }, g); MEP.svg('text', { 'class': 'lettre', x: p[1] + p[3], y: p[2] + p[4], dy: '.35em' }, g, p[0]); });
    },
    ellipse: function (g, x, y, rx, ry) { // moitié avant en trait plein, moitié arrière en pointillés
      const st = 'fill:none;stroke:currentColor;stroke-width:2';
      MEP.svg('path', { d: 'M' + (x - rx) + ' ' + y + 'A' + rx + ' ' + ry + ' 0 0 0 ' + (x + rx) + ' ' + y, style: st }, g);
      MEP.svg('path', { d: 'M' + (x - rx) + ' ' + y + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (x + rx) + ' ' + y, style: st + ';stroke-dasharray:6 5' }, g);
    },
    trait: function (g, a, b, tirets) { MEP.svg('path', { d: 'M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1], style: 'fill:none;stroke:currentColor;stroke-width:2' + (tirets ? ';stroke-dasharray:6 5' : '') }, g); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
