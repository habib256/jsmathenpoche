/*
 * 3G1s5ex4.js — « Théorème de Ménélaüs »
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
    id: '3G1s5ex4',
    titre: 'Théorème de Ménélaüs',
    questions: 10,
    essais: 2,
    large: true,
    outils: ['calculatrice'],
    modules: ['figure-dynamique', 'nombres-reels', 'nombres', 'figures', 'champs', 'choix', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves'],
    remarques: {
      vide: function (q) { return !q || q.numero > 2 ? 'Il faut compléter toutes les réponses !' : q.numero === 1 ? 'Il faut déplacer les points A, B et C !' : 'Il faut construire les trois points !'; },
      incomplet: function (q) { return q && q.numero === 1 ? 'Il faut compléter la réponse !' : 'Il faut compléter toutes les réponses !'; },
      deplacer: function (q, r) { const l = q && r ? exo.immobiles(q, r) : []; return l.length === 1 ? 'Déplace aussi le point ' + l[0] + ' !' : l.length === 2 ? 'Déplace aussi les points ' + l.join(' et ') + ' !' : 'Il faut déplacer les points A, B et C !'; },
      absent: 'Il faut construire les trois points, et leur donner leur nom !', lettres: 'Une longueur ou une droite se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !',
      autre: 'C’est vrai, mais écris une égalité semblable aux deux premières !',
      arrondi: 'Les quotients affichés sont arrondis. Quelle valeur simple retrouve-t-on à chaque fois ?'
    },
    messages: {
      faux: 'Faux !', construction: 'Faux ! Chaque point doit être sur (d) et sur la perpendiculaire à (d) qui passe par le sommet de même nom !', echange: 'Faux ! Tu as échangé des noms !', deforme: 'Faux ! Quand on déplace les points, la figure n’est plus juste !',
      mot: 'Faux ! Vérifie les mots choisis !', propriete: 'Faux ! Cette propriété ne permet pas de conclure ici !', droites: 'Faux ! Ces droites ne sont pas les droites parallèles qui conviennent !',
      rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', renverse: 'Faux ! Un quotient est renversé !', double: 'Faux ! Tu as écrit deux fois le même quotient !', valeur: 'Faux ! Vérifie les nombres !',
      segment: 'Faux ! Vérifie le nom du segment !', triangle: 'Faux ! Cherche un triangle dont deux côtés ont leur milieu sur la figure !', point: 'Faux ! Vérifie le point d’intersection !', centre: 'Faux ! Vérifie le nom du point de concours !', plusieurs: 'Faux ! Il y a plusieurs erreurs !'
    },
    // Q1-7 : la même figure, conjecture puis démonstration ; Q8-10 : une application, avec les mêmes lettres.
    preparer: function (alea) {
      const pres = function (x, y) { return [x + alea.entier(-10, 10), y + alea.entier(-8, 8)]; };
      return { P: { A: pres(300, 60), B: pres(90, 330), C: pres(430, 322), P: [80, 122 + alea.entier(-6, 6)], Q: [650, 312] }, m: alea.parmi(6, 'DEFGHLMNPRST'.split('')) };
    },
    tirer: function (numero, alea, partie) {
      const q = Object.assign({ numero: numero }, partie.serie);
      if (numero === 3 || numero === 9) q.ordre = alea.melange(['a', 'b', 'c']);
      if (numero === 10) q.ordre = alea.melange(['g', 'o', 'c', 'i']);
      return q;
    },
    n: function (q, t) { return t.replace(/[1-6]/g, function (i) { return q.m[i - 1]; }); }, // 1 2 3 : triangle ; 4 : intersection ; 5 : au tiers ; 6 : milieu
    PRIMES: ["A'", "B'", "C'"],

    /* ---------- Figure des questions 1 à 7 ---------- */

    fig: function (q) {
      const P = q.P, k = q.numero, F = { style: 'fin', inerte: true }, o = {}, bouge = k < 3, pt = function (r, v) { return ['point'].concat(P[r], { lettre: v }); };
      o.A = pt('A', bouge ? [22, -16] : [0, -18]); o.B = pt('B', [-16, 14]); o.C = pt('C', [12, 18]);
      o.P = ['point'].concat(P.P, { cache: true, inerte: true }); o.Q = ['point'].concat(P.Q, { cache: true, inerte: true });
      o.d = ['droite', 'P', 'Q', { nom: '(d)', style: 'epais' }];
      o.e1 = ['droite', 'A', 'B', F]; o.e2 = ['droite', 'A', 'C', F]; o.e3 = ['droite', 'B', 'C', F];
      o.I = ['intersection', 'd', 'e1', { inerte: true, lettre: [-14, -14] }]; o.J = ['intersection', 'd', 'e2', { inerte: true, lettre: [16, -12] }]; o.K = ['intersection', 'd', 'e3', { inerte: true, lettre: [2, -18] }];
      if (k > 2) ['A', 'B', 'C'].forEach(function (r) {
        o[r + "'"] = ['projete', r, 'd', { inerte: true, lettre: r === 'A' ? [-4, 20] : r === 'B' ? [6, -18] : [10, -16] }];
        o['h' + r] = ['droite', r, r + "'", { style: 'fin', inerte: true }]; o['g' + r] = ['angle', r, r + "'", 'Q', { droit: true }];
      });
      const f = { objets: o, mobiles: bouge ? ['A', 'B', 'C'] : [], titre: 'Triangle ABC coupé par la droite (d)' };
      if (bouge) f.accepte = function (g) { return exo.permis(g); };
      if (k === 1) {
        f.garder = ['I', 'J', 'K'];
        const rap = function (a, b) { return function (g) { return g.distance.apply(g, a) / g.distance.apply(g, b); }; };
        f.mesures = [{ nom: 'KB ÷ KC', valeur: rap(['K', 'B'], ['K', 'C']), arrondi: 3 }, { nom: 'JC ÷ JA', valeur: rap(['J', 'C'], ['J', 'A']), arrondi: 3 }, { nom: 'IA ÷ IB', valeur: rap(['I', 'A'], ['I', 'B']), arrondi: 3 }];
      }
      return f;
    },
    permis: function (g) { // triangle ouvert, points d'intersection distincts des sommets
      const S = [['A', 'B'], ['A', 'C'], ['B', 'C']], M = [['I', 'A'], ['I', 'B'], ['J', 'A'], ['J', 'C'], ['K', 'B'], ['K', 'C']];
      return ['I', 'J', 'K'].every(function (r) { return g.existe(r); }) && S.every(function (s) { return g.distance(s[0], s[1]) > 70; }) && M.every(function (s) { return g.distance(s[0], s[1]) > 12; })
        && [['B', 'A', 'C'], ['A', 'B', 'C'], ['A', 'C', 'B']].every(function (t) { return g.angle(t[0], t[1], t[2]) > 15; });
    },
    // Question 1 : les points encore à leur place de départ, à deux unités près.
    immobiles: function (q, r) {
      const lu = MEP.figureInterne.lireReponse(r.figure), p = lu ? lu.positions : {};
      return ['A', 'B', 'C'].filter(function (n) { return !p[n] || Math.abs(p[n][0] - q.P[n][0]) + Math.abs(p[n][1] - q.P[n][1]) < 2; });
    },
    // Les trois points déplacés l'un après l'autre, sans jamais passer par une figure refusée.
    deplacer: function (q) {
      const F = exo.fig(q), p = {};
      ['A', 'B', 'C'].forEach(function (n, i) {
        const pas = [[30, 12], [24, 0], [22, -12], [-24, 0], [0, 24], [0, -24], [16, 16], [-16, -16]], place = function (v) { const o = Object.assign({}, p); o[n] = [q.P[n][0] + v[0], q.P[n][1] + v[1]]; return o; };
        pas.unshift(pas.splice(i, 1)[0]);
        Object.assign(p, place(pas.filter(function (v) { return exo.permis(MEP.figureDe(F, MEP.ecrireFigure(F, place(v)))); })[0]));
      });
      return MEP.ecrireFigure(F, p);
    },
    condition: function (g) {
      if (exo.PRIMES.some(function (x) { return !g.existe(x); })) return 'absent';
      const a = g.point('P'), b = g.point('Q'), u = [b[0] - a[0], b[1] - a[1]], n2 = u[0] * u[0] + u[1] * u[1];
      const pied = function (r) { const p = g.point(r), t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / n2; return [a[0] + t * u[0], a[1] + t * u[1]]; }, sur = function (x, r) { const p = g.point(x), h = pied(r); return Math.abs(p[0] - h[0]) + Math.abs(p[1] - h[1]) < 2; };
      if (exo.PRIMES.every(function (x) { return sur(x, x[0]); })) return true;
      return exo.PRIMES.every(function (x) { return ['A', 'B', 'C'].some(function (r) { return sur(x, r); }); }) ? 'echange' : 'construction';
    },

    /* ---------- Réponses ---------- */

    TROIS: { 4: [['KC', 'KB'], ["KC'", "KB'"], ["CC'", "BB'"]], 5: [['JA', 'JC'], ["JA'", "JC'"], ["AA'", "CC'"]], 6: [["AA'", "BB'"]], 7: [["BB'", "CC'"], ["CC'", "AA'"], ["AA'", "BB'"]] },
    solution: function (q) {
      const k = q.numero, n = function (t) { return exo.n(q, t); }, s = {};
      if (k === 1) return { figure: exo.deplacer(q), r: '1' };
      if (k === 2) { const o = {}; ['A', 'B', 'C'].forEach(function (r, i) { o['d' + (i + 1)] = ['perpendiculaire', 'd', r]; o[r + "'"] = ['intersection', 'd', 'd' + (i + 1)]; }); return { figure: MEP.ecrireConstruction(o) }; }
      if (k === 3) return { w1: 'perp', p: 'a', w2: 'par' };
      if (k === 8) return { v1: '1', v2: '2', v3: '1/2', w: 'milieu', s: n('42') };
      if (k === 9) return { t: n('234'), w1: 'milieu', w2: 'milieu', p: 'a', w3: 'par' };
      if (k === 10) return { w: 'medianes', o: n('5'), c: 'g' };
      if (k === 4) { s.x1 = "BB'"; s.x2 = "CC'"; }
      if (k === 5) { s.x1 = "AA'"; s.x2 = "CC'"; }
      exo.TROIS[k].forEach(function (x, i) { s['n' + (i + 1)] = x[0]; s['d' + (i + 1)] = x[1]; });
      if (k === 7) s.r = '1';
      return s;
    },
    cle: function (v) { return (v.match(/[A-Z]'?/g) || []).sort().join(' '); },
    quotients: function (q, r) { // -> { code, fautes }
      const E = exo.TROIS[q.numero], c = exo.cle, slots = E.map(function (x, i) { return ['n' + (i + 1), 'd' + (i + 1)]; });
      const est = function (s, x, retourne) { return c(r[s[0]]) === c(x[retourne ? 1 : 0]) && c(r[s[1]]) === c(x[retourne ? 0 : 1]); }, rang = function (s, inv) { let j = -1; E.forEach(function (x, i) { if (est(s, x, inv)) j = i; }); return j; };
      if (q.numero === 6 && est(slots[0], ["IA'", "IB'"])) return { code: 'autre', fautes: [] }; // égalité vraie, mais ce n'est pas celle qui sert ensuite
      const compte = function (inv) { return slots.filter(function (s) { return rang(s, inv) >= 0; }).length; }, inv = q.numero < 6 && compte(true) > compte(false), vus = {}, f = [], codes = [];
      slots.forEach(function (s) {
        const j = rang(s, inv);
        if (j >= 0 && !vus[j]) { vus[j] = true; return; }
        f.push(s[0], s[1]); codes.push(j >= 0 ? 'double' : rang(s, !inv) >= 0 ? 'renverse' : 'rapports');
      });
      return { code: codes.indexOf('rapports') >= 0 ? 'rapports' : codes[0] || 'juste', fautes: f };
    },
    analyser: function (q, r) {
      const k = q.numero, s = exo.solution(q), l = Object.keys(s), codes = [], fautes = [], faux = function (code, noms) { codes.push(code); fautes.push.apply(fautes, noms); }, c = exo.cle, fini = function (x) { return { code: x, fautes: [] }; };
      if (k === 1) {
        if (!r.figure) return fini('vide');
        if (exo.immobiles(q, r).length) return fini('deplacer');
        if (!r.r) return fini('incomplet');
        const v = MEP.lireNombre(r.r).valeur;
        return !v ? fini('ecriture') : v.egale(MEP.decimal(1, 0)) ? fini('juste') : v.compare(MEP.decimal(97, 2)) > 0 && v.compare(MEP.decimal(103, 2)) < 0 ? fini('arrondi') : { code: 'faux', fautes: ['r'] };
      }
      if (k === 2) return fini(MEP.verifierConstruction(exo.fig(q), r.figure, exo.condition));
      const vides = l.filter(function (n) { return !r[n]; }).length;
      if (vides) return fini(vides === l.length ? 'vide' : 'incomplet');
      const permis = k < 8 ? 'ABCIJK' : q.m.join(''), deux = function (v) { return new RegExp('^([' + permis + "]'?){2}$").test(v) && c(v).split(' ')[0] !== c(v).split(' ')[1]; };
      if (l.some(function (n) { return (/^[xnd]\d$/.test(n) || n === 's') && !deux(r[n]); })) return fini('lettres');
      l.filter(function (n) { return /^w/.test(n) && r[n] !== s[n]; }).forEach(function (n, i) { if (i) fautes.push(n); else faux('mot', [n]); });
      if (s.p && r.p !== s.p) faux('propriete', ['p']);
      if (s.x1 && [c(r.x1), c(r.x2)].sort().join() !== [c(s.x1), c(s.x2)].sort().join()) faux('droites', ['x1', 'x2'].filter(function (n) { return [c(s.x1), c(s.x2)].indexOf(c(r[n])) < 0 || c(r.x1) === c(r.x2); }));
      if (s.n1) { const a = exo.quotients(q, r); if (a.code !== 'juste') faux(a.code, a.fautes); }
      const nombres = l.filter(function (n) { return /^(v\d|r)$/.test(n); }), lus = nombres.map(function (n) { return MEP.comparerReels(r[n], s[n]); });
      if (lus.some(function (x) { return ['ecriture', 'incomplet', 'zeros', 'denominateur_nul'].indexOf(x) >= 0; })) return fini('ecriture');
      const mal = nombres.filter(function (n, i) { return lus[i] !== 'juste'; });
      if (mal.length) faux('valeur', mal);
      if (s.s && c(r.s) !== c(s.s)) faux('segment', ['s']);
      if (s.t && r.t.split('').sort().join('') !== s.t.split('').sort().join('')) faux('triangle', ['t']);
      if (s.o && r.o !== s.o) faux('point', ['o']);
      if (s.c && r.c !== s.c) faux('centre', ['c']);
      return { code: codes.length > 1 ? 'plusieurs' : codes[0] || 'juste', fautes: fautes };
    },
    verifier: function (q, r) { return exo.analyser(q, r || {}).code; },
    fautes: function (q, r) { return exo.analyser(q, r).fautes; },
    exemples: function (q) {
      const s = exo.solution(q), k = q.numero, avec = function (o) { return Object.assign({}, s, o); }, n = function (t) { return exo.n(q, t); };
      if (k === 1) return [[avec({ r: '1,0' }), 'juste'], [avec({ r: ',' }), 'ecriture'], [avec({ r: '1,002' }), 'arrondi']];
      if (k === 2) return [];
      if (k === 3) return [[avec({ w1: 'par' }), 'mot'], [avec({ p: 'b' }), 'propriete'], [avec({ p: 'c', w2: 'perp' }), 'plusieurs'], [avec({ p: '' }), 'incomplet']];
      if (k === 8) return [[avec({ v3: '0,5' }), 'juste'], [avec({ v1: '3/3', v2: '4/2', v3: '2/4', s: n('24') }), 'juste'], [avec({ v2: '1/2' }), 'valeur'], [avec({ v3: '2' }), 'valeur'], [avec({ v1: ',' }), 'ecriture'], [avec({ v1: '1/0' }), 'ecriture'], [avec({ w: 'centre' }), 'mot'], [avec({ s: n('12') }), 'segment'], [avec({ s: n('11') }), 'lettres']];
      if (k === 9) return [[avec({ t: n('432') }), 'juste'], [avec({ t: n('123') }), 'triangle'], [avec({ p: 'c' }), 'propriete'], [avec({ w1: 'sommet' }), 'mot'], [avec({ w3: 'sec' }), 'mot']];
      if (k === 10) return [[avec({ w: 'hauteurs' }), 'mot'], [avec({ o: n('1') }), 'point'], [avec({ c: 'o' }), 'centre'], [avec({ o: n('6'), c: 'i' }), 'plusieurs']];
      const l = [[avec({ n1: s.d1, d1: s.n1 }), 'renverse'], [avec({ n1: 'AB' }), 'rapports'], [avec({ n1: 'A' }), 'lettres'], [avec({ n1: s.n1.match(/[A-Z]'?/g).reverse().join('') }), 'juste']];
      if (k === 6) l.push([avec({ n1: "IA'", d1: "IB'" }), 'autre']);
      if (k !== 6) l.push([avec({ n1: s.n2, d1: s.d2 }), 'double'], [avec({ n1: s.n3, d1: s.d3, n3: s.n1, d3: s.d1 }), 'juste']);
      if (k < 6) { const o = { x1: s.x2, x2: s.x1 }; [1, 2, 3].forEach(function (i) { o['n' + i] = s['d' + i]; o['d' + i] = s['n' + i]; }); l.push([avec(o), 'juste'], [avec({ x1: 'AB' }), 'droites'], [avec({ x1: 'AB', n1: 'AB' }), 'plusieurs']); }
      if (k === 7) l.push([avec({ r: '2' }), 'valeur']);
      return l;
    },

    /* ---------- Textes ---------- */

    PERP: { a: 'Si deux droites sont perpendiculaires à une même droite, alors ces deux droites sont parallèles.', b: 'Si deux droites sont parallèles et si une troisième droite est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre.', c: 'Si deux droites sont parallèles et si une troisième droite est parallèle à l’une, alors elle est parallèle à l’autre.' },
    CENTRES: { g: 'le centre de gravité du triangle ', o: 'l’orthocentre du triangle ', c: 'le centre du cercle circonscrit au triangle ', i: 'le centre du cercle inscrit dans le triangle ' },
    produit: function (l) { // [['a', 'b'], …] ou nœuds déjà prêts
      return [].concat.apply([], l.map(function (x, i) { return [i ? ' ' : '', MEP.html('span', { style: 'white-space:nowrap' }, [i ? '× ' : '', MEP.fraction(x[0], x[1])])]; }));
    },
    explication: function (q) {
      const p = MEP.t4.p, k = q.numero, n = function (t) { return exo.n(q, t); }, f = MEP.fraction, P = exo.produit;
      if (k === 1) return p('Le produit reste égal à 1 quand la figure change. Ce résultat a été établi par Ménélaüs, mathématicien grec du premier siècle après J.-C. Les questions suivantes vont permettre de le démontrer.');
      if (k === 2) return p('On trace la perpendiculaire à (d) qui passe par A : elle coupe (d) en A\'. On recommence avec B et C.');
      if (k === 3) return p('Les trois droites sont perpendiculaires à (d), donc elles sont parallèles entre elles.');
      if (k === 4) return p('K est le point commun des droites (BC) et (d). K et C correspondent à K et B, K et C\' à K et B\'. On peut renverser les trois quotients.');
      if (k === 5) return p('J est le point commun des droites (AC) et (d), entre A et C. On peut renverser les trois quotients.');
      if (k === 6) return p('Ici, les deux triangles ont le sommet I en commun, et (AA\') et (BB\') sont parallèles.');
      if (k === 7) return p('Chaque longueur AA\', BB\' et CC\' est une fois au numérateur et une fois au dénominateur : le produit est égal à 1. On a ainsi démontré la propriété de Ménélaüs.');
      if (k === 8) return MEP.html('div', {}, [p([n('15') + ' = ', f('1', '3'), ' ' + n('13') + ', donc ' + n('53') + ' = ', f('2', '3'), ' ' + n('13') + ' : ' + n('53') + ' est le double de ' + n('51') + '.']), p(['1 × 2 × ', f(n('41'), n('42')), ' = 1, donc ' + n('42') + ' est le double de ' + n('41') + '.'])]);
      if (k === 9) return p('Dans le triangle ' + n('234') + ', la droite (' + n('16') + ') passe par les milieux de [' + n('42') + '] et de [' + n('23') + '].');
      return p('(' + n('31') + ') passe par le sommet ' + n('3') + ' et par le milieu de [' + n('42') + '] ; (' + n('46') + ') passe par le sommet ' + n('4') + ' et par le milieu de [' + n('23') + ']. Deux médianes suffisent pour trouver le centre de gravité.');
    },
    // Figure à gauche, texte à droite ; l'un sous l'autre sur un écran étroit.
    consigne: function (q, champ) {
      const gauche = MEP.html('div', { style: 'flex:3 1 ' + (q.numero < 3 ? 560 : 420) + 'px;min-width:0;max-width:' + (q.numero < 3 ? 860 : 620) + 'px;margin:0 16px 0 0' });
      exo.dessiner(q, gauche, champ);
      return MEP.html('div', { style: 'display:flex;flex-wrap:wrap;align-items:flex-start' }, [gauche, MEP.html('div', { style: 'flex:2 1 340px;min-width:0' }, exo.enonce(q, champ))]);
    },
    enonce: function (q, champ) {
      const p = MEP.t4.p, k = q.numero, n = function (t) { return exo.n(q, t); }, f = MEP.fraction, h = MEP.html, P = exo.produit, S = function (l) { return h('span', { style: 'white-space:nowrap' }, l); };
      const but = [['KB', 'KC'], ['JC', 'JA'], ['IA', 'IB']], libre = function (i) { return [champ('n' + i), champ('d' + i)]; }, coupe = 'ABC est un triangle quelconque. Une droite (d) coupe les droites (AB), (AC) et (BC) en I, J et K.';
      if (k === 1) return [p(coupe), p('Déplace les points A, B et C, et calcule à chaque fois le produit des trois quotients affichés. Il semble que l’on ait toujours :'), p(P(but).concat([' ', S(['= ', champ('r')])]))];
      const pieds = ' Les perpendiculaires à (d) qui passent par A, B et C coupent (d) en A\', B\' et C\'.';
      if (k === 2) return [p(coupe + pieds), p('Construis les points A\', B\' et C\'.')];
      if (k < 8) {
        const t = [p(coupe + pieds)];
        if (k === 3) t.push(p(['Les droites (AA\'), (BB\') et (CC\') sont toutes les trois ', champ('w1'), ' à (d).']), p('Or :'), champ('p'), p(['Donc (AA\'), (BB\') et (CC\') sont ', champ('w2'), '.']));
        if (k === 4 || k === 5) t.push(p([(k === 4 ? 'Les points K, C, B et K, C\', B\'' : 'Les points A, J, C et A\', J, C\'') + ' sont alignés et les droites ', S(['(', champ('x1'), ')']), ' et ', S(['(', champ('x2'), ')']), ' sont parallèles, donc, d’après la propriété de Thalès :']),
          h('p', { style: 'line-height:3.4' }, [].concat.apply([], [1, 2, 3].map(function (i) { return [S([i > 1 ? '= ' : '', MEP.fraction(champ('n' + i), champ('d' + i))]), ' ']; }))));
        if (k === 6) t.push(p(['En utilisant la propriété de Thalès, on a établi que ', S([f('KB', 'KC'), ' = ', f("BB'", "CC'")]), ' et ', S([f('JC', 'JA'), ' = ', f("CC'", "AA'"), '.'])]), p('Une troisième application de cette propriété donne une égalité semblable :'), p(S([f('IA', 'IB'), ' = ', MEP.fraction(champ('n1'), champ('d1'))])));
        if (k === 7) t.push(p(['On a établi trois égalités : ', S([f('KB', 'KC'), ' = ', f("BB'", "CC'"), ' ;']), ' ', S([f('JC', 'JA'), ' = ', f("CC'", "AA'")]), ' et ', S([f('IA', 'IB'), ' = ', f("AA'", "BB'"), '.'])]), p('Ainsi :'), p(P(but)), h('p', { style: 'line-height:3.4' }, ['= '].concat(P([1, 2, 3].map(libre)), [' ', S(['= ', h('span', { style: 'line-height:1.4' }, champ('r'))])])));
        return t;
      }
      const debut = p([n('123') + ' est un triangle quelconque, ' + n('6') + ' est le milieu de [' + n('23') + '] et ' + n('5') + ' est le point de [' + n('13') + '] tel que ', S([n('15') + ' = ', f('1', '3'), ' ' + n('13') + '.']), ' La droite (' + n('65') + ') coupe (' + n('12') + ') en ' + n('4') + '.' + (k > 8 ? ' On a prouvé que ' + n('1') + ' est le milieu de [' + n('42') + '].' : '')]);
      if (k === 8) return [debut, p(['La propriété de Ménélaüs nous donne : ', S(P([[n('62'), n('63')], [n('53'), n('51')], [n('41'), n('42')]]).concat(' = 1.'))]),
        p([n('6') + ' étant le milieu de [' + n('23') + '], on a : ', S([f(n('62'), n('63')), ' = ', champ('v1')])]), p(['La définition du point ' + n('5') + ' nous donne : ', S([f(n('53'), n('51')), ' = ', champ('v2')])]), p(['Ainsi ', S([f(n('41'), n('42')), ' = ', champ('v3')])]),
        p(['Comme ' + n('1') + ' appartient à [' + n('42') + '], ' + n('1') + ' est le ', champ('w'), ' de ', S(['[', champ('s'), '].'])])];
      if (k === 9) return [debut, p('Complète la démonstration suivante :'), p(['Dans le triangle ', S([champ('t'), ' :']), ' ' + n('6') + ' est le ', champ('w1'), ' de [' + n('23') + '] et ' + n('1') + ' est le ', champ('w2'), ' de [' + n('24') + '].']), p('Or :'), champ('p'), p(['Donc (' + n('16') + ') et (' + n('43') + ') sont ', champ('w3'), '.'])];
      return [debut, p(['Dans le triangle ' + n('234') + ', (' + n('31') + ') et (' + n('46') + ') sont deux ', S([champ('w'), '.'])]), p(['Leur point d’intersection est le point ', champ('o'), ', qui est alors :']), champ('c')];
    },
    saisie: function (q) {
      const k = q.numero, s = exo.solution(q), n = function (t) { return exo.n(q, t); }, chiffres = MEP.t4.DECIMAL;
      if (k === 1) return [Object.assign({ type: 'figure-dynamique' }, exo.fig(q)), { type: 'champs', touches: chiffres, champs: { r: { max: 5, etiquette: 'Valeur du produit' } } }];
      if (k === 2) return { type: 'figure-dynamique:outils', outils: ['perpendiculaire', 'parallele', 'intersection', 'nommer'], noms: exo.PRIMES, depart: exo.fig(q) };
      const PAR = [['par', 'parallèles'], ['perp', 'perpendiculaires'], ['sec', 'sécantes']], MIL = [['milieu', 'milieu'], ['centre', 'centre'], ['sommet', 'sommet']], lettres = k < 8 ? ['A', 'B', 'C', 'I', 'J', 'K', "'"] : q.m.slice().sort(), champs = {};
      Object.keys(s).forEach(function (c) {
        if (c === 'p' || c === 'c') return;
        if (c[0] === 'w') champs[c] = { choix: k === 10 ? [['hauteurs', 'hauteurs'], ['medianes', 'médianes'], ['mediatrices', 'médiatrices'], ['bissectrices', 'bissectrices']] : k === 3 || c === 'w3' ? PAR : MIL, etiquette: 'Mot manquant' };
        else if (/^(v\d|r)$/.test(c)) champs[c] = { touches: k === 7 ? chiffres : chiffres.concat('/'), max: 5, etiquette: 'Nombre' };
        else champs[c] = { touches: lettres, majuscules: true, max: c === 'o' ? 1 : c === 't' ? 3 : k < 8 ? 4 : 2, etiquette: c === 'o' ? 'Nom du point' : c === 't' ? 'Nom du triangle' : c[0] === 'n' ? 'Numérateur ' + c[1] : c[0] === 'd' ? 'Dénominateur ' + c[1] : c === 's' ? 'Nom du segment' : 'Nom de la droite' };
      });
      const l = [{ type: 'champs', touches: lettres, majuscules: true, champs: champs }], textes = k === 3 ? exo.PERP : k === 9 ? { a: MEP.preuves4G2.MILIEUX.parallele, b: MEP.preuves4G2.MILIEUX.longueur, c: MEP.preuves4G2.MILIEUX.reciproque } : null;
      if (textes) l.push({ type: 'choix', groupes: { p: { etiquette: 'Propriété', choix: q.ordre.map(function (c) { return [c, textes[c]]; }) } } });
      if (k === 10) l.push({ type: 'choix', groupes: { c: { etiquette: 'Nature du point', choix: q.ordre.map(function (c) { return [c, exo.CENTRES[c] + n('234')]; }) } } });
      return l;
    },
    dessiner: function (q, zone, champ) {
      if (q.numero < 3) { zone.append(champ('figure')); return; }
      if (q.numero < 8) { if (typeof window !== 'undefined') MEP.creerFigure(zone, exo.fig(q)); return; } // la figure a besoin d’un navigateur, pas l’énoncé
      const n = function (t) { return exo.n(q, t); }, P = {}, B = { 2: [40, 280], 3: [400, 262], 1: [150, 160], 4: [260, 40], 6: [220, 271], 5: [700 / 3, 194] }, m = {};
      Object.keys(B).forEach(function (r) { P[n(r)] = B[r].map(Math.round); });
      m[n('26')] = m[n('63')] = 1; if (q.numero > 8) m[n('21')] = m[n('14')] = 2;
      MEP.preuves4G2.figure(zone, { points: P, segments: ['24', '23', '13', '46'].concat(q.numero > 8 ? ['43'] : [], q.numero === 9 ? ['16'] : []).map(n), marques: m, titre: 'Triangle ' + n('123') + ' coupé par la droite (' + n('65') + ')' });
    },
    aide: function (zone) {
      const p = MEP.t4.p, f = MEP.fraction;
      MEP.preuves4G2.figure(zone, { points: { R: [150, 110], S: [40, 200], T: [270, 210], U: [238, 38], V: [54, 30] }, segments: ['US', 'VT', 'ST', 'UV'], classe: 'schema', titre: 'Les droites (US) et (VT) se coupent en R' });
      zone.append(p(['Propriété de Thalès : si les points U, R, S et V, R, T sont alignés et si (UV) et (ST) sont parallèles, alors ', MEP.html('span', { style: 'white-space:nowrap' }, [f('RU', 'RS'), ' = ', f('RV', 'RT'), ' = ', f('UV', 'ST'), '.'])]),
        p('Pour écrire les quotients : repère le point où les deux droites se coupent, puis compare les deux triangles dans le même ordre.'),
        p('Pour construire le point demandé sur une droite : trace d’abord la perpendiculaire à cette droite qui passe par le sommet, puis prends le point d’intersection et donne-lui son nom.'),
        p(['Un produit de quotients se simplifie quand un même nombre est au numérateur et au dénominateur : ', f('2', '7'), ' × ', f('7', '9'), ' = ', f('2', '9'), '.']),
        p('Dans un triangle : une médiane passe par un sommet et par le milieu du côté opposé ; une hauteur passe par un sommet et est perpendiculaire au côté opposé ; une médiatrice coupe un côté en son milieu, perpendiculairement ; une bissectrice partage un angle en deux angles de même mesure. Les médianes sont concourantes en un seul point : cherche son nom dans ton cours.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
