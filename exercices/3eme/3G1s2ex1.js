/*
 * 3G1s2ex1.js — « Conjecture et démonstration (cas extérieur) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; }, U = function () { return MEP.thales3G1; };
  const PALE = { inerte: true }, CACHE = { cache: true, inerte: true };
  const p = function (t) { return MEP.html('p', {}, t); };
  const exo = {
    id: '3G1s2ex1',
    titre: 'Conjecture et démonstration (cas extérieur)',
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales', 'exercices/communs/3G1s1thales', 'figure-dynamique', 'choix'],
    remarques: {
      vide: function (q) { return q && exo.place(q) ? 'Il faut déplacer le point ' + q.n.I + ' !' : q && q.numero === 5 ? 'Il faut construire les points ' + exo.primes(q).join(' et ') + ' !' : q && q.numero === 9 ? 'Il faut cocher au moins une case !' : 'Il faut compléter toutes les réponses !'; },
      incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !',
      place: function (q) { return 'Le point ' + q.n.I + ' n’est pas correctement placé !'; }, choix: 'Le point est bien placé. Il reste à cocher une case !',
      absent: function (q) { return 'Il faut construire les points ' + exo.primes(q).join(' et ') + ', et leur donner leur nom !'; },
      primes: function (q) { return q.numero === 6 ? 'Utilise les points ' + exo.primes(q).join(' et ') + ' !' : 'C’est vrai, mais écris l’égalité avec ' + q.n.I + ' et ' + q.n.J + ' !'; },
      meme: 'C’est la même longueur ! Écris une longueur de la figure de départ.'
    },
    messages: {
      cotes: 'Faux ! Regarde bien sur quel côté se trouve chaque point !', triangle: 'Faux ! Ce n’est pas le nom du grand triangle !', paralleles: 'Faux ! Ces droites ne sont pas les droites parallèles !',
      renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !',
      plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); },
      egaux: 'Faux ! Regarde bien les valeurs des trois rapports quand la figure change !',
      construction: function (q) { return 'Faux ! ' + q.n.A + ' doit être le milieu de [' + exo.nom(q, 'II*') + '] et de [' + exo.nom(q, 'JJ*') + '] !'; },
      echange: function (q) { return 'Faux ! Tu as échangé les noms ' + exo.primes(q).join(' et ') + ' !'; },
      deforme: 'Faux ! Quand on déplace les points, la figure n’est plus juste !',
      symetrie: 'Faux ! Une symétrie centrale conserve les longueurs : cherche le segment symétrique !',
      figures: function (q) { return 'Faux ! Sur chaque figure, regarde bien quelles droites se coupent en ' + q.n.A + ' et quelles droites sont parallèles !'; }
    },

    /* ---------- Tirage : les mêmes lettres pour les huit premières questions ---------- */

    preparer: function (alea) {
      const pres = function (x, y) { return [x + alea.entier(-15, 15), y + alea.entier(-12, 12)]; };
      return { n: MEP.t4.lettres(alea, ['I', 'J']), emboite: { A: pres(350, 65), B: pres(240, 215), C: pres(470, 195) }, papillon: { A: pres(360, 200), B: pres(200, 350), C: pres(470, 365) }, k: alea.entier(55, 72) / 100 };
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie, base = { numero: numero, n: s.n };
      if (numero === 1) return Object.assign(H().tirer(alea), base);
      if (numero === 9) { // trois figures justes ; trois où les noms sont mal placés : (BN) et (CM) se coupent en A, ou bien sont les droites parallèles
        base.figures = alea.melange([[1, 45], [1, 160], [1, -60], ['secantes', -60, { I: 'J', J: 'I' }, ['BJ', 'CI', 'IJ', 'BC']], ['paralleles', -60, { C: 'J', J: 'C' }, ['BI', 'CJ', 'BJ', 'CI']], ['paralleles', 45, { B: 'I', I: 'B' }, ['AI', 'AC', 'BJ', 'CI']]]).map(function (f) {
          const P = { A: [0, 0], B: [-80 + alea.entier(-15, 15), 120 + alea.entier(-10, 10)], C: [70 + alea.entier(-15, 15), 110 + alea.entier(-10, 10)] };
          if (alea.entier(0, 1)) Object.keys(P).forEach(function (r) { P[r] = [P[r][0], -P[r][1]]; });
          const place = exo.placer(P, f[1] / 100, f[1] / 100), N = {};
          Object.keys(place).forEach(function (r) { N[(f[2] || {})[r] || r] = place[r]; });
          return { juste: f[0] === 1, defaut: f[0] === 1 ? '' : f[0], u: f[1], v: f[1], P: N, droites: f[3] };
        });
      }
      if (numero === 10) { base.n = MEP.t4.lettres(alea, ['I', 'J']); base.figures = [alea.entier(38, 48), alea.entier(150, 165), -alea.entier(53, 63)].map(function (k) { return { juste: true, u: k, v: k, P: exo.placer({ A: [0, 0], B: [alea.entier(-70, -45), alea.entier(100, 120)], C: [alea.entier(60, 90), alea.entier(90, 110)] }, k / 100, k / 100) }; }); }
      return Object.assign({ P: numero < 4 ? s.emboite : s.papillon, k: s.k }, base);
    },
    placer: function (P, u, v) {
      const s = MEP.t4.sur, l = [P.A, P.B, P.C, s(P.A, P.B, u), s(P.A, P.C, v)], f = MEP.g3.cadrer(l, [0, 0, 170, 190]);
      return { A: f[0], B: f[1], C: f[2], I: f[3], J: f[4] };
    },
    // Noms affichés ; I* et J* : les symétriques M' et N'.
    nom: function (q, r) { return r.replace(/[ABCIJ]/g, function (x) { return q.n[x]; }).replace(/\*/g, "'"); },
    primes: function (q) { return [q.n.I + "'", q.n.J + "'"]; },
    place: function (q) { return q.numero === 2 || q.numero === 4; },
    ecrit: function (q) { return [1, 3, 6, 8, 10].indexOf(q.numero) >= 0; },
    // Question 3 : le grand triangle est AMN ; les rôles de B et M, de C et N sont échangés.
    vue: function (q) { return q.numero === 3 ? Object.assign({}, q, { n: { A: q.n.A, B: q.n.I, C: q.n.J, I: q.n.B, J: q.n.C } }) : q; },
    places: function (q) {
      const c = [{ genre: 'cote', nom: 'c1', juste: 'AB' }, { genre: 'cote', nom: 'c2', juste: 'AC' }, { genre: 'paralleles', noms: ['p1', 'p2'] }], r = [{ genre: 'rapports', pose: H().PAIRES }];
      return (q.numero === 1 ? [{ genre: 'triangle', nom: 't' }].concat(c) : q.numero === 3 ? c : []).concat(r);
    },

    /* ---------- Figure qui bouge ---------- */

    fig: function (q) {
      const n = q.n, P = q.P, k = q.numero, T = MEP.t4, o = {}, droites = k > 3, sur = function (r, t) { return ['point'].concat(T.arrondi(T.sur(P.A, P[r], t))); }, U = exo.primes(q);
      ['A', 'B', 'C'].forEach(function (r) { o[n[r]] = ['point'].concat(P[r]); });
      const libre = function (nom, t, fin) { o.u = ['calcul', function (g) { const a = g.point(n.A), b = g.point(n.B); return [a[0] + fin * (b[0] - a[0]), a[1] + fin * (b[1] - a[1])]; }, CACHE]; o.g = ['segment', k === 4 ? n.B : n.A, 'u', CACHE]; o[nom] = ['sur', 'g', t]; };
      o.d1 = [droites ? 'droite' : 'demi-droite', n.A, n.B]; o.d2 = [droites ? 'droite' : 'demi-droite', n.A, n.C]; o.d3 = ['droite', n.B, n.C, { style: 'epais' }];
      if (k === 2) libre(n.I, .4, 1.7); // de A jusqu'au-delà de B
      else if (k === 4) libre(n.I, .2, -.95); // de B jusqu'au-delà de A
      else if (k === 3) o[n.I] = sur('B', 1.5);
      else o[n.I] = sur('B', -q.k);
      o.d4 = ['parallele', 'd3', n.I, { style: 'epais' }]; o[n.J] = ['intersection', 'd2', 'd4'];
      if (k > 5 && k < 9) { o[U[0]] = ['symetrique', n.I, n.A]; o[U[1]] = ['symetrique', n.J, n.A]; o.d5 = ['droite', U[0], U[1], { style: 'tirets' }]; }
      const f = { objets: o, mobiles: [], titre: 'Droites (' + exo.nom(q, 'IJ') + ') et (' + exo.nom(q, 'BC') + ') parallèles' };
      if (exo.place(q)) {
        f.mobiles = [n.I, n.A, n.B, n.C]; f.pas = 3;
        f.mesures = H().PAIRES.map(function (x) { const a = exo.nom(q, x[0]), b = exo.nom(q, x[1]); return { nom: a + ' ÷ ' + b, valeur: function (g) { return g.distance(a[0], a[1]) / g.distance(b[0], b[1]); } }; });
        f.conseil = 'Déplace le point ' + n.I + '. Tu peux aussi déplacer ' + T.liste([n.A, n.B, n.C]) + '.';
        f.garder = [n.J];
        f.accepte = function (g) { return exo.ouvert(g, q) && g.distance(n.A, n.I) > 12; };
      }
      if (k === 5) { f.mobiles = [n.A, n.B, n.C]; f.garder = [n.I, n.J]; f.accepte = function (g) { return exo.ouvert(g, q); }; delete o[n.I]; delete o[n.J]; delete o.d4; o[n.I] = ['image', n.B, 'homothetie', n.A, -q.k]; o.d4 = ['parallele', 'd3', n.I, { style: 'epais' }]; o[n.J] = ['intersection', 'd2', 'd4']; }
      return f;
    },
    // Triangle ABC assez grand et ouvert.
    ouvert: function (g, q) {
      const n = q.n, a = [[n.B, n.A, n.C], [n.A, n.B, n.C], [n.A, n.C, n.B]];
      return a.every(function (t) { return g.angle(t[0], t[1], t[2]) > 18; }) && g.distance(n.A, n.B) > 70 && g.distance(n.A, n.C) > 70 && g.distance(n.B, n.C) > 70;
    },
    bienPlace: function (q, g) {
      const AB = g.distance(q.n.A, q.n.B), AM = g.distance(q.n.A, q.n.I), BM = g.distance(q.n.B, q.n.I);
      return q.numero === 2 ? AM > AB + 1 : BM > AB + 1 && BM > AM;
    },
    condition: function (q) {
      const n = q.n, U = exo.primes(q);
      return function (g) {
        if (!g.existe(U[0]) || !g.existe(U[1])) return 'absent';
        if (g.estMilieu(n.A, n.I, U[0]) && g.estMilieu(n.A, n.J, U[1])) return true;
        return g.estMilieu(n.A, n.I, U[1]) && g.estMilieu(n.A, n.J, U[0]) ? 'echange' : 'construction';
      };
    },

    /* ---------- Réponses ---------- */

    // Questions 6 et 8 : on lit les quotients sans les primes, puis on regarde les primes.
    sans: function (r) { const o = {}; Object.keys(r).forEach(function (c) { o[c] = r[c].replace(/'/g, ''); }); return o; },
    quotients: function (q, r) {
      const v = exo.vue(q), l = exo.places(q);
      if (q.numero !== 6 && q.numero !== 8) return H().verifier(v, l, r);
      const noms = Object.keys(r);
      if (noms.every(function (c) { return r[c]; }) && noms.some(function (c) { return !/^([A-Z]'?){2}$/.test(r[c]) || r[c].match(/[A-Z]'?/g).some(function (x) { return x.length > 1 && [q.n.I, q.n.J].indexOf(x[0]) < 0; }); })) return 'lettres';
      const code = H().verifier(v, l, exo.sans(r)), mobile = noms.join('') && noms.map(function (c) { return r[c]; }).join(' ').match(new RegExp('[' + q.n.I + q.n.J + "]'?", 'g')) || [];
      if (code !== 'juste') return code;
      return mobile.every(function (x) { return (x.length > 1) === (q.numero === 6); }) ? 'juste' : 'primes';
    },
    verifier: function (q, r) {
      const k = q.numero, n = q.n;
      if (exo.ecrit(q)) return exo.quotients(q, r);
      if (exo.place(q)) {
        if (!r.figure) return 'vide';
        if (!exo.bienPlace(q, MEP.figureDe(exo.fig(q), r.figure))) return 'place';
        return !r.c ? 'choix' : r.c === 'oui' ? 'juste' : 'egaux';
      }
      if (k === 5) return MEP.verifierConstruction(exo.fig(q), r.figure, exo.condition(q));
      if (k === 7) {
        if (!r.m && !r.n) return 'vide';
        if (!r.m || !r.n) return 'incomplet';
        const lu = [r.m, r.n].map(function (x) { return (x.match(/[A-Z]'?/g) || []).sort().join(' '); });
        if ([r.m, r.n].some(function (x, i) { return !/^([A-Z]'?){2}$/.test(x) || lu[i].split(' ')[0] === lu[i].split(' ')[1] || /[^IJ]\*/.test(x.replace(n.I, 'I').replace(n.J, 'J').replace(/'/g, '*')); })) return 'lettres';
        if (lu[0] === [n.A, n.I + "'"].sort().join(' ') || lu[1] === [n.A, n.J + "'"].sort().join(' ')) return 'meme';
        return exo.fautes(q, r).length ? 'symetrie' : 'juste';
      }
      if (!r.length) return 'vide';
      return r.slice().sort().join('') === exo.solution(q).join('') ? 'juste' : 'figures';
    },
    fautes: function (q, r) {
      if (exo.ecrit(q)) return H().fautes(exo.vue(q), exo.places(q), q.numero === 6 || q.numero === 8 ? exo.sans(r) : r);
      if (exo.place(q)) return ['c'];
      if (q.numero === 7) return ['m', 'n'].filter(function (c, i) { const s = [q.n.A, q.n[i ? 'J' : 'I']]; return r[c] !== s[0] + s[1] && r[c] !== s[1] + s[0]; });
      return [];
    },
    prime: function (q, r) { const o = {}; Object.keys(r).forEach(function (c) { o[c] = r[c].split('').map(function (l) { return l === q.n.I || l === q.n.J ? l + "'" : l; }).join(''); }); return o; },
    solution: function (q) {
      const n = q.n, U = exo.primes(q), o = {};
      if (exo.ecrit(q)) { const s = H().solution(exo.vue(q), exo.places(q)); return q.numero === 6 ? exo.prime(q, s) : s; }
      if (exo.place(q)) { o[n.I] = q.numero === 2 ? .8 : .85; return { figure: MEP.ecrireFigure(exo.fig(q), o), c: 'oui' }; }
      if (q.numero === 5) { o[U[0]] = ['symetrique', n.I, n.A]; o[U[1]] = ['symetrique', n.J, n.A]; return { figure: MEP.ecrireConstruction(o) }; }
      if (q.numero === 7) return { m: n.A + n.I, n: n.A + n.J };
      return q.figures.map(function (f, i) { return f.juste ? String(i + 1) : ''; }).filter(Boolean);
    },
    exemples: function (q) {
      const s = exo.solution(q), n = q.n;
      if (exo.ecrit(q)) {
        const v = exo.vue(q), pur = H().solution(v, exo.places(q)), l = H().exemples(v, exo.places(q)).concat(U().pieges(pur));
        if (q.numero === 6) return l.map(function (e) { return [exo.prime(q, e[0]), e[1]]; }).concat([[pur, 'primes']]);
        return q.numero === 8 ? l.concat([[exo.prime(q, pur), 'primes']]) : l;
      }
      if (q.numero === 7) return [[{ m: s.n, n: s.m }, 'symetrie'], [{ m: n.A + n.B, n: s.n }, 'symetrie'], [{ m: n.I + n.A, n: n.J + n.A }, 'juste'], [{ m: n.A + n.I + "'", n: s.n }, 'meme'], [{ m: n.A, n: s.n }, 'lettres'], [{ m: '', n: s.n }, 'incomplet']];
      if (q.numero === 9) return [[['1', '2', '3', '4', '5', '6'], 'figures'], [s.slice(1), 'figures']];
      return [];
    },

    /* ---------- Affichage ---------- */

    egalite: function (q, paires) { const l = []; paires.forEach(function (x, i) { if (i) l.push(' = '); l.push(MEP.fraction(exo.nom(q, x[0]), exo.nom(q, x[1]))); }); return MEP.html('span', { style: 'white-space:nowrap' }, l); },
    explication: function (q) {
      const n = function (r) { return exo.nom(q, r); }, k = q.numero, P = H().PAIRES, S = [['AI*', 'AB'], ['AJ*', 'AC'], ['I*J*', 'BC']];
      if (k === 1) return 'Le petit triangle ' + n('AIJ') + ' et le grand triangle ' + n('ABC') + ' ont le sommet ' + n('A') + ' en commun. On peut aussi renverser les trois quotients.';
      if (k === 2) return 'Quand ' + n('B') + ' est entre ' + n('A') + ' et ' + n('I') + ', les trois rapports sont plus grands que 1, mais ils restent égaux entre eux.';
      if (k === 3) return ['Le grand triangle est maintenant ' + n('AIJ') + '. En renversant les trois quotients, on a aussi : ', exo.egalite(q, P), '.'];
      if (k === 4) return 'Même quand ' + n('A') + ' est entre ' + n('B') + ' et ' + n('I') + ', les trois rapports restent égaux entre eux.';
      if (k === 5) return n('A') + ' est le milieu de [' + n('II*') + '] et de [' + n('JJ*') + '].';
      if (k === 6) return ['Dans le triangle ' + n('ABC') + ', ' + n('I*') + ' est sur [' + n('AB') + '], ' + n('J*') + ' est sur [' + n('AC') + '] et (' + n('I*J*') + ') est parallèle à (' + n('BC') + '). On peut aussi renverser les trois quotients.'];
      if (k === 7) return 'Une symétrie centrale conserve les longueurs : [' + n('AI*') + '] est le symétrique de [' + n('AI') + '] et [' + n('AJ*') + '] est le symétrique de [' + n('AJ') + '].';
      if (k === 8) return ['On remplace ' + n('AI*') + ' par ' + n('AI') + ', ' + n('AJ*') + ' par ' + n('AJ') + ' et ' + n('I*J*') + ' par ' + n('IJ') + ' dans ', exo.egalite(q, S), '.'];
      if (k === 9) return 'Sur les trois autres figures, les noms des points ne conviennent pas. ' + q.figures.map(function (f, i) { return f.juste ? '' : 'Figure ' + (i + 1) + ' : ce sont (' + n('BJ') + ') et (' + n('CI') + ') qui ' + (f.defaut === 'secantes' ? 'se coupent en ' + n('A') : 'sont parallèles') + '.'; }).filter(Boolean).join(' ');
      return 'La même égalité est vraie dans les trois cas. On peut aussi renverser les trois quotients.';
    },
    consigne: function (q, champ) {
      const n = function (r) { return exo.nom(q, r); }, k = q.numero, F = MEP.fraction, S = [['AI*', 'AB'], ['AJ*', 'AC'], ['I*J*', 'BC']], v = exo.vue(q), donc = p('Donc, d’après la propriété de Thalès, on a :');
      const quotients = function () { const l = exo.places(q); return H().rapports(v, l[l.length - 1], champ); }, demi = k < 4, gauche = demi ? '[' : '(';
      const enonce = p(n('I') + ' est un point de la ' + (demi ? 'demi-droite' : 'droite') + ' ' + gauche + n('AB') + ') et ' + n('J') + ' un point de la ' + (demi ? 'demi-droite' : 'droite') + ' ' + gauche + n('AC') + ') tels que (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.');
      if (k === 1) return [p('Complète cette application de la propriété de Thalès.'), H().situation(q, champ, { t: true, c1: true, c2: true, p1: true, p2: true }), donc, quotients()];
      if (exo.place(q)) return [enonce, p('Déplace le point ' + n('I') + ' sur ' + gauche + n('AB') + ') de sorte que ' + (k === 2 ? n('B') + ' soit un point du segment [' + n('AI') : n('A') + ' soit un point du segment [' + n('BI')) + '].'),
        p(['Les rapports ', F(n('AI'), n('AB')), ' ; ', F(n('AJ'), n('AC')), ' et ', F(n('IJ'), n('BC')), ' restent-ils égaux ?']), champ('c')];
      const titre = p(MEP.html('strong', {}, 'Démonstration'));
      if (k === 3) return [titre, enonce, p('On se place dans le triangle ' + n('AIJ') + '.'), H().situation(v, champ, { c1: true, c2: true, p1: true, p2: true }), donc, quotients()];
      if (k === 5) return [titre, enonce, p('Construis les points ' + n('I*') + ' et ' + n('J*') + ', symétriques de ' + n('I') + ' et ' + n('J') + ' dans la symétrie de centre ' + n('A') + '.')];
      const debut = [titre, enonce, p(n('I*') + ' et ' + n('J*') + ' sont les symétriques de ' + n('I') + ' et ' + n('J') + ' dans la symétrie de centre ' + n('A') + '. Les droites (' + n('I*J*') + ') et (' + n('BC') + ') sont alors parallèles' + (k === 6 ? ', car ' + n('IJI*J*') + ' est un parallélogramme.' : '.')),
        p(['La propriété de Thalès dans le triangle ' + n('ABC') + ', avec ' + n('I*') + ' et ' + n('J*') + ', donne : '].concat(k === 6 ? [] : [exo.egalite(q, S), '.']))];
      if (k === 6) return debut.concat(quotients());
      if (k === 7) return debut.concat(p(['Par la symétrie de centre ' + n('A') + ', on obtient : ', H().serrer(n('AI*') + ' = ', champ('m'), ''), ' et ', H().serrer(n('AJ*') + ' = ', champ('n'), '.')]));
      if (k === 8) return debut.concat(p('Par la symétrie de centre ' + n('A') + ', on obtient : ' + n('AI*') + ' = ' + n('AI') + ', ' + n('AJ*') + ' = ' + n('AJ') + ' et ' + n('I*J*') + ' = ' + n('IJ') + ', ce qui donne :'), quotients());
      const secantes = 'es droites (' + n('BI') + ') et (' + n('CJ') + ') sont sécantes en un point ' + n('A') + ' et ', par = 'les droites (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles';
      if (k === 9) return [p('L' + secantes + par + '.'), p('Parmi les six figures, coche celles qui correspondent à une configuration possible. Sur chaque figure, deux des quatre droites tracées sont parallèles.')];
      return [p('Si l' + secantes + 'si ' + par + ', alors on est dans l’un de ces trois cas.'), p('D’après la propriété de Thalès, on peut alors écrire :'), quotients()];
    },
    saisie: function (q) {
      const n = q.n, k = q.numero;
      if (exo.ecrit(q)) {
        const s = H().saisie(exo.vue(q), exo.places(q));
        if (k === 6 || k === 8) { s.touches = s.touches.concat("'"); Object.keys(s.champs).forEach(function (c) { s.champs[c].max = 4; }); }
        return s;
      }
      if (exo.place(q)) return [Object.assign({ type: 'figure-dynamique' }, exo.fig(q)), { type: 'choix', groupes: { c: { choix: [['oui', 'Oui'], ['non', 'Non']], etiquette: 'Les rapports restent-ils égaux ?' } }, colonnes: 2 }];
      if (k === 5) return { type: 'figure-dynamique:outils', outils: ['symetrique', 'milieu', 'intersection', 'mediatrice', 'cercle', 'compas', 'nommer'], noms: exo.primes(q), depart: exo.fig(q) };
      if (k === 7) return { type: 'champs', touches: Object.keys(n).map(function (r) { return n[r]; }).sort().concat("'"), majuscules: true, max: 4, champs: { m: { etiquette: 'Longueur égale à ' + exo.nom(q, 'AI*') }, n: { etiquette: 'Longueur égale à ' + exo.nom(q, 'AJ*') } } };
      return { type: 'cases', colonnes: 3, choix: q.figures.map(function (f, i) { return [String(i + 1), 'Figure ' + (i + 1)]; }) };
    },
    figure: function (q, zone, champ) {
      const T = MEP.t4;
      if (q.numero === 1) { H().figure(q, zone); return; }
      if (exo.place(q) || q.numero === 5) { zone.append(champ('figure')); return; }
      if (!q.figures) { MEP.creerFigure(zone, exo.fig(q)); return; }
      const boite = MEP.html('div', { style: 'display:flex;flex-wrap:wrap;justify-content:center' });
      q.figures.forEach(function (f, i) {
        const z = MEP.html('div', { style: 'flex:0 0 32%;margin:.5%;text-align:center;border:1px solid #c5d0da' }, q.numero === 9 ? [p(MEP.html('strong', {}, 'Figure ' + (i + 1)))] : []);
        MEP.preuves4G2.figure(z, { points: T.renommer(q, f.P), droites: (f.droites || [f.u < 0 ? 'BI' : f.u > 100 ? 'AI' : 'AB', f.v < 0 ? 'CJ' : f.v > 100 ? 'AJ' : 'AC', 'IJ', 'BC']).map(function (r) { return T.nom(q, r); }), depasse: 18, large: 220, titre: 'Figure ' + (i + 1) });
        boite.append(z);
      });
      zone.append(boite);
    },
    aide: function (zone) {
      U().aide(zone, ['Dans un triangle, on place le petit triangle et le grand triangle l’un sur l’autre : chaque quotient compare deux côtés qui se correspondent.', 'Pour savoir si des rapports restent égaux, compare leurs valeurs affichées pendant que la figure change.', 'Le symétrique d’un point E dans la symétrie de centre O est le point F tel que O est le milieu de [EF]. Une symétrie centrale conserve les longueurs : OE = OF.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
