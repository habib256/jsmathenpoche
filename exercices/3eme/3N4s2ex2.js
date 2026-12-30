/*
 * 3N4s2ex2.js — « Mise en balance »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s2ex2',
    titre: 'Mise en balance',
    questions: 5,
    essais: 2,
    large: true, // les deux balances côte à côte
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['faux', 'balance1', 'balance2', 'masse', 'lettre', 'valeur', 'enlevee', 'reste', 'non_reduite']); },
    // Un seul système pour les cinq questions : nx + my = p1 et 2nx + (2m + 1)y = p2.
    preparer: function (alea) {
      const s = S(), t = s.jusqua(function () { return { n: alea.entier(2, 3), m: 2, x: alea.entier(30, 39), y: alea.entier(10, 44) }; }, function (u) { return u.x !== u.y; }), d = function (v) { return s.d(v, 1); };
      return { n: t.n, m: t.m, x: d(t.x), y: d(t.y), p1: d(t.n * t.x + t.m * t.y), double: d(2 * (t.n * t.x + t.m * t.y)), p2: d(2 * t.n * t.x + (2 * t.m + 1) * t.y), my: d(t.m * t.y), nx: d(t.n * t.x), my2: d((2 * t.m + 1) * t.y), nx2: d(2 * t.n * t.x) };
    },
    tirer: function (numero, alea, partie) {
      const s = S(), t = partie.serie, g1 = t.n + 'x+' + t.m + 'y', g2 = 2 * t.n + 'x+' + (2 * t.m + 1) + 'y', g3 = 2 * t.n + 'x+' + 2 * t.m + 'y', systeme = [g1 + ' = ' + t.p1, g2 + ' = ' + t.p2];
      const q = { t: t, numero: numero, lettres: ['x', 'y'], nombres: numero !== 3, systeme: systeme, g1: g1, g2: g2, champs: [], textes: {}, balances: [] }, N = function (n, v, e, f) { return { n: n, g: 'n', v: v, e: e, f: f, max: 6 }; };
      const B1 = ['Balance n° 1', g1, t.p1], B2 = ['Balance n° 2', g2, t.p2];
      if (numero === 2) {
        q.balances = [B1];
        q.bas = [{ s: systeme }, 'Quelle masse obtient-on avec ' + 2 * t.n + ' masses $x$ (c’est-à-dire $2×' + t.n + 'x$) et ' + 2 * t.m + ' masses $y$ (c’est-à-dire $2×' + t.m + 'y$) ? Aide-toi de la balance n° 1.', 'Masse obtenue : {m}', 'On en conclut que : $' + g3 + ' =$ {c}'];
        q.champs = [N('m', t.double, 'Masse obtenue', 'masse'), N('c', t.double, 'Membre de droite', 'masse')];
        q.textes.masse = 'Il y a deux fois plus de masses que sur la balance n° 1 !';
        q.corr = ['On a doublé les masses de la balance n° 1, donc la masse totale double : $2×' + t.p1 + ' = ' + t.double + '$. Donc $' + g3 + ' = ' + t.double + '$.'];
      } else if (numero === 3) {
        q.balances = [B2];
        q.bas = [{ s: systeme }, 'On a trouvé précédemment que : $' + g3 + ' = ' + t.double + '$.', 'On enlève ' + 2 * t.n + ' masses $x$ et ' + 2 * t.m + ' masses $y$ du plateau de gauche de la balance n° 2, et on rétablit l’équilibre. Que reste-t-il sur chaque plateau ?', 'Sur le plateau de gauche : {g}', 'Sur le plateau de droite : {d}', 'On en conclut que : $y =$ {v}'];
        q.champs = [{ n: 'g', g: 'e', v: 'y', e: 'Plateau de gauche', f: 'lettre', max: 4 }, N('d', t.y, 'Plateau de droite', 'masse'), N('v', t.y, 'Valeur de y', 'valeur')];
        q.textes = { lettre: 'La masse qui reste à gauche est fausse !', masse: 'La masse qui reste à droite est fausse !', valeur: 'La valeur de y est fausse !' };
        q.corr = ['À gauche, il reste une seule masse $y$. À droite, il reste $' + t.p2 + '−' + t.double + ' = ' + t.y + '$. Donc $y = ' + t.y + '$.'];
      } else if (numero === 4) {
        q.balances = [B1, B2];
        q.textes = { enlevee: 'La masse enlevée est fausse !', reste: 'La masse qui reste est fausse !' };
      } else if (numero === 5) {
        const c = [t.n + 'x', t.nx];
        q.balances = [B1, B2];
        q.bas = [{ s: systeme }, 'On sait maintenant que $y = ' + t.y + '$ et que $' + c[0] + ' = ' + c[1] + '$.', 'On en conclut que : $x =$ {v}', 'La solution du système est donc le couple ( {x} ; {y} ).'];
        q.champs = [N('v', t.x, 'Valeur de x', 'valeur')].concat(s.champsCouple('x', 'y', t.x, t.y)); q.couple = ['x', 'y'];
        q.textes = { valeur: 'La valeur de x est fausse !', faux: 'Le couple est faux !' };
        q.corr = ['$x = (' + c[1] + ')/' + t.n + ' = ' + t.x + '$. Le couple solution est (' + t.x + ' ; ' + t.y + ').'];
      } else q.textes = { balance1: 'La balance n° 1 n’est pas en équilibre !', balance2: 'La balance n° 2 n’est pas en équilibre !' };
      return q;
    },
    figure: function (q, zone) {
      if (!q.balances.length) { zone.hidden = true; return; }
      q.balances.forEach(function (b) {
        const v = MEP.svg('svg', { viewBox: '0 0 720 304' });
        MEP.dessinerBalance(v, { gauche: b[1], droite: b[2], etat: 'equilibre' });
        zone.append(MEP.html('p', {}, b[0] + ' :'), v);
      });
    },
    saisie: function (q) {
      const t = q.t;
      if (q.numero === 1) return [t.p1, t.p2].map(function (p, i) { return { type: 'equations:balance', nom: 'b' + (i + 1), droite: p, masses: ['x', 'y'], plateaux: 'gauche', valeurs: { x: t.x, y: t.y } }; });
      if (q.numero !== 4) return S().saisie.call(exo, q);
      const suite = function (nx) { return function (champ) { return [MEP.html('p', {}, ['Quelle masse faut-il enlever de chaque plateau pour ne garder que ', MEP.formule(nx), ' à gauche, la balance restant en équilibre ? ', champ('m')]), MEP.html('p', {}, ['On en conclut que : ', MEP.formule(nx + ' ='), ' ', champ('r')])]; }; };
      return { type: 'champs', touches: '1234567890,'.split(''), selon: { champ: 'bal', valeurs: { b1: suite(t.n + 'x'), b2: suite(2 * t.n + 'x') } },
        champs: { bal: { choix: [['b1', 'balance n° 1'], ['b2', 'balance n° 2']], boutons: true, etiquette: 'Balance choisie' }, m: { max: 6, etiquette: 'Masse enlevée' }, r: { max: 6, etiquette: 'Masse qui reste' } } };
    },
    consigne: function (q, champ) {
      const s = S(), b = function (x) { return s.bloc(x, champ); };
      if (q.numero === 1) return [b('Place le bon nombre de masses $x$ et de masses $y$ sur les plateaux de gauche pour que les deux balances soient en équilibre. Le système t’aide.'), b({ s: q.systeme }),
        MEP.html('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(520px,1fr));grid-column-gap:12px' }, ['b1', 'b2'].map(function (n, i) { return MEP.html('div', { style: 'min-width:0' }, [b('Balance n° ' + (i + 1) + ' :'), champ(n)]); }))];
      if (q.numero === 4) return [b({ s: q.systeme }), b('On a trouvé précédemment que : $y = ' + q.t.y + '$. Choisis une balance pour déterminer la valeur de $x$ : {bal}'), champ('zone:selon')];
      return s.consigne(q, champ);
    },
    quatre: function (q, bal) { return bal === 'b1' ? { bal: bal, m: q.t.my, r: q.t.nx } : { bal: bal, m: q.t.my2, r: q.t.nx2 }; },
    controle: function (q, r) { // questions 1 et 4 : { code, fautes }
      const s = S(), e = q.numero === 1 ? ['b1', 'b2'] : ['bal', 'm', 'r'], pleins = e.filter(function (n) { return r[n]; });
      if (pleins.length < e.length) return { code: pleins.length ? 'incomplet' : 'vide', fautes: [] };
      if (q.numero === 1) {
        const f = e.filter(function (n) { const b = MEP.lireBalance(r[n]); return b.code || MEP.etatBalance(b.gauche, b.droite, { x: q.t.x, y: q.t.y }) !== 'equilibre'; });
        return { code: f.length ? 'balance' + f[0][1] : 'juste', fautes: f };
      }
      const a = exo.quatre(q, r.bal), c = ['m', 'r'].map(function (n) { return [n, s.nombre(r[n], a[n])]; }).filter(function (x) { return x[1] !== 'juste'; }), g = c.filter(function (x) { return x[1] !== 'faux'; })[0];
      return { code: g ? g[1] : !c.length ? 'juste' : c[0][0] === 'm' ? 'enlevee' : 'reste', fautes: c.map(function (x) { return x[0]; }) };
    },
    verifier: function (q, r) { return q.numero === 1 || q.numero === 4 ? exo.controle(q, r).code : S().verifier(q, r); },
    fautes: function (q, r) { return q.numero === 1 || q.numero === 4 ? exo.controle(q, r).fautes : S().fautes(q, r); },
    solution: function (q) { return q.numero === 1 ? { b1: q.g1 + '|' + q.t.p1, b2: q.g2 + '|' + q.t.p2 } : q.numero === 4 ? exo.quatre(q, 'b1') : S().solution(q); },
    autresJustes: function (q) { return q.numero === 4 ? [exo.quatre(q, 'b2')] : q.numero === 1 ? [] : S().autresJustes(q); },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); };
      if (q.numero === 1) return [[a({ b1: 'x+y|' + q.t.p1 }), 'balance1'], [a({ b2: 'x+y|' + q.t.p2 }), 'balance2'], [a({ b2: '' }), 'incomplet']];
      if (q.numero === 4) return [[a({ m: '137' }), 'enlevee'], [a({ r: '137' }), 'reste'], [a({ r: '' }), 'incomplet'], [a({ bal: 'b2' }), 'enlevee'], [a({ m: '05' }), 'zeros'], [a({ m: '5,' }), 'ecriture']];
      return S().exemples(q);
    },
    explication: function (q) {
      const s = S(), t = q.t;
      if (q.numero === 1) return [s.bloc('Chaque équation du système décrit une balance : ' + t.n + ' masses $x$ et ' + t.m + ' masses $y$ sur la première, ' + 2 * t.n + ' masses $x$ et ' + (2 * t.m + 1) + ' masses $y$ sur la seconde.')];
      if (q.numero === 4) return [s.bloc('Avec la balance n° 1, on enlève les ' + t.m + ' masses $y$ : $' + t.m + '×' + t.y + ' = ' + t.my + '$. Il reste $' + t.n + 'x = ' + t.p1 + '−' + t.my + ' = ' + t.nx + '$.'), s.bloc('Avec la balance n° 2, on enlève les ' + (2 * t.m + 1) + ' masses $y$ : $' + (2 * t.m + 1) + '×' + t.y + ' = ' + t.my2 + '$. Il reste $' + 2 * t.n + 'x = ' + t.p2 + '−' + t.my2 + ' = ' + t.nx2 + '$.')];
      return s.explication(q);
    },
    aide: function (zone) {
      const v = MEP.svg('svg', { viewBox: '0 0 720 304' });
      MEP.dessinerBalance(v, { gauche: '3x+y', droite: '11', etat: 'equilibre' });
      zone.append(v);
      S().aide(zone, ['Cette balance en équilibre traduit l’équation $3x+y = 11$. Elle reste en équilibre si on double tout, ou si on enlève la même masse des deux côtés.', 'Exemple : si $y = 5$, on enlève 5 de chaque côté. Il reste $3x = 6$, donc $x = 2$.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
