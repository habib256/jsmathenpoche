/*
 * 4G1s5ex4.js — « Triplets pythagoriciens »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const ERREURS = ['Aucune erreur', 'Une erreur', 'Deux erreurs', 'Trois erreurs', 'Quatre erreurs', 'Cinq erreurs', 'Six erreurs'];
  const CHAMPS = [['a1', 'b1', 'c1', 'a2', 'b2', 'c2'], ['a', 'b', 'c'], ['reponse'], ['sommet', 'ca', 'cb', 'cc', 'somme', 'fin'], ['m', 'n']];
  const STYLE = 'min-width:48px;padding:0 12px;border:1.5px solid #1f4e79;background:#fff;color:#1f4e79;font-weight:bold';
  const carre = function (n) { return n * n; };
  const lire = function (t) { return /^\d+$/.test(t) ? Number(t) : NaN; }; // seules les touches 0 à 9 sont proposées
  // Longueur dont le carré est l'entier N : exacte si N est un carré, arrondie au centième sinon.
  const racine2 = function (N) {
    const r = MEP.g41.racineArrondie(N, 1);
    return carre(r) === N ? '= ' + r : '≈ ' + MEP.decimal(MEP.g41.racineArrondie(N * 10000, 1), 2).texte();
  };

  // Une grandeur entière et ses deux boutons.
  const reglage = function (nom, dire, moins, plus) {
    const bouton = function (signe, quoi, agir) {
      const b = MEP.html('button', { type: 'button', 'aria-label': quoi + ' ' + dire }, signe);
      b.style.cssText = STYLE;
      b.addEventListener('click', agir);
      return b;
    };
    const valeur = MEP.html('span', {}, ''), boite = MEP.html('span', {}, [bouton('−', 'Diminuer', moins), valeur, bouton('+', 'Augmenter', plus)]);
    boite.style.cssText = 'display:inline-flex;align-items:center;margin:0 14px 6px 0';
    valeur.style.cssText = 'min-width:104px;padding:0 8px;white-space:nowrap;text-align:center';
    return { element: boite, ecrire: function (t) { valeur.textContent = nom + ' = ' + t; } };
  };
  // Triangle rectangle dont on règle les côtés de l'angle droit, en centimètres.
  const triangle = function (zone, l) {
    const etat = { b: 6, c: 10 }, h = MEP.html, dessin = h('div', {}), mesure = h('p', {}, '');
    const AB = l[0] + l[1], AC = l[0] + l[2], BC = l[1] + l[2];
    const changer = function (k, d, max) { return function () { etat[k] = Math.max(1, Math.min(max, etat[k] + d)); afficher(); }; };
    const rb = reglage(AB, 'la longueur ' + AB, changer('b', -1, 20), changer('b', 1, 20)), rc = reglage(AC, 'la longueur ' + AC, changer('c', -1, 40), changer('c', 1, 40));
    const afficher = function () {
      const P = {};
      P[l[0]] = [60, 270]; P[l[1]] = [60, 270 - 12 * etat.b]; P[l[2]] = [60 + 12 * etat.c, 270];
      MEP.vider(dessin);
      MEP.g3.dessiner(MEP.g3.feuille(dessin, [0, 0, 600, 310], 'Triangle ' + l.join('') + ' rectangle en ' + l[0], 'schema'), { points: P, polygones: [l.join('')], droits: etat.b > 1 && etat.c > 1 ? [l[1] + l[0] + l[2]] : [] });
      rb.ecrire(etat.b + ' cm');
      rc.ecrire(etat.c + ' cm');
      mesure.textContent = BC + ' ' + racine2(carre(etat.b) + carre(etat.c)) + ' cm';
    };
    afficher();
    zone.append(dessin, h('div', {}, [rb.element, rc.element]), mesure);
  };
  // m et n réglables, m supérieur à n ; montrer(m, n) est rappelé à chaque changement.
  const reglerMN = function (m, n, montrer) {
    const changer = function (dm, dn) { return function () { const a = m + dm, b = n + dn; if (a <= 9 && b >= 1 && a > b) { m = a; n = b; } afficher(); }; };
    const rm = reglage('m', 'm', changer(-1, 0), changer(1, 0)), rn = reglage('n', 'n', changer(0, -1), changer(0, 1));
    const afficher = function () { rm.ecrire(m); rn.ecrire(n); montrer(m, n); };
    afficher();
    return MEP.html('div', {}, [rm.element, rn.element]);
  };
  const tableau = function (zone) {
    const h = MEP.html, notes = [], boite = h('div', {}), noter = h('button', { type: 'button' }, 'Noter dans le tableau');
    let m = 2, n = 1;
    noter.style.cssText = STYLE + ';margin-bottom:8px';
    const montrer = function () {
      const cols = notes.concat([[m, n]]), lignes = [['m', function (c) { return c[0]; }], ['n', function (c) { return c[1]; }], ['a = m² + n²', function (c) { return carre(c[0]) + carre(c[1]); }], ['b = m² − n²', function (c) { return carre(c[0]) - carre(c[1]); }], ['c', function (c) { return 2 * c[0] * c[1]; }]];
      MEP.vider(boite);
      const t = h('table', {}, lignes.map(function (l) {
        return h('tr', {}, [h('th', { scope: 'row' }, l[0])].concat(cols.map(function (c) { return h('td', {}, String(l[1](c))); })));
      }));
      t.style.borderCollapse = 'collapse';
      [].forEach.call(t.querySelectorAll('th, td'), function (c) { c.style.cssText = 'border:1px solid #5b6b80;padding:4px 10px;min-width:44px;text-align:center'; });
      boite.append(t);
    };
    noter.addEventListener('click', function () {
      if (notes.some(function (c) { return c[0] === m && c[1] === n; })) return;
      notes.push([m, n]);
      if (notes.length > 3) notes.shift();
      montrer();
    });
    zone.append(reglerMN(m, n, function (a, b) { m = a; n = b; montrer(); }), noter, boite);
  };

  const exo = {
    id: '4G1s5ex4',
    titre: 'Triplets pythagoriciens',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'figures', 'champs', 'expressions', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer'],
    outils: ['calculatrice'],
    tirer: function (numero, alea) {
      const q = { t: numero, l: MEP.g3.lettres(alea, 3, 3) };
      if (numero === 2 || numero === 5) q.m = alea.entier(3, 5);
      if (numero === 4) q.m = alea.entier(2, 3);
      if (q.m) q.n = alea.entier(1, q.m - 1);
      return q;
    },
    remarques: {
      vide: function (q) { return q.t === 3 ? 'Il faut répondre à la question !' : 'Il faut compléter le calcul !'; },
      incomplet: 'Ta réponse est incomplète !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite !',
      ordre: 'Il faut choisir des valeurs telles que m est supérieur à n !'
    },
    messages: {
      entiers: 'Non ! Avec ces trois nombres, le triangle n’est pas rectangle.', deja: 'Oui, mais c’est deux fois le même triangle !',
      forme: 'Tu as la bonne idée, mais ton expression peut s’écrire plus simplement !',
      erreurs: function (q, r) { return ERREURS[exo.fautes(q, r).length] + ' !'; }
    },
    solution: function (q) {
      const m = q.m, n = q.n, a = m * m + n * n, b = m * m - n * n, c = 2 * m * n, t = function (o) { Object.keys(o).forEach(function (k) { o[k] = String(o[k]); }); return o; };
      return [null, t({ a1: 13, b1: 5, c1: 12, a2: 29, b2: 20, c2: 21 }), t({ a: a, b: b, c: c }), '2mn', t({ sommet: q.l[0], ca: a * a, cb: b * b, cc: c * c, somme: a * a, fin: q.l[0] }), t({ m: m, n: n })][q.t];
    },
    triangles: function (r) { // les deux triangles de la question 1 : [hypoténuse, petit côté, grand côté], ou null
      return [1, 2].map(function (i) {
        const a = lire(r['a' + i]), b = lire(r['b' + i]), c = lire(r['c' + i]);
        return a > 0 && b > 0 && c > 0 && a * a === b * b + c * c ? [a, Math.min(b, c), Math.max(b, c)].join(' ') : null;
      });
    },
    fautes: function (q, r) {
      if (q.t === 3) return ['reponse'];
      if (q.t === 5) return ['m', 'n'];
      const noms = CHAMPS[q.t - 1], s = exo.solution(q);
      if (q.t === 1) {
        const T = exo.triangles(r), S = exo.triangles(s);
        if (T[0] && T[0] === T[1]) return T[0] === S[1] ? noms : noms.slice(3);
        if (T[0] === S[1] || T[1] === S[0]) return noms; // la correction montrerait deux fois le même triangle
        return noms.filter(function (n, i) { return !T[i < 3 ? 0 : 1]; });
      }
      const f = noms.filter(function (n) { return /^\d+$/.test(s[n]) ? lire(r[n]) !== lire(s[n]) : r[n] !== s[n]; });
      return q.t === 4 && lire(r.cb) === lire(s.cc) && lire(r.cc) === lire(s.cb) ? f.filter(function (n) { return n !== 'cb' && n !== 'cc'; }) : f;
    },
    verifier: function (q, r) {
      if (q.t === 3) {
        const c = MEP.comparerExpressions(r, '2mn', { forme: 'reduite', lettres: ['m', 'n'] }).code;
        return ['juste', 'vide', 'ecriture', 'parenthese', 'signes'].indexOf(c) >= 0 ? c : c === 'non_reduite' || c === 'non_developpee' ? 'forme' : 'faux';
      }
      const noms = CHAMPS[q.t - 1], vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      if (q.t === 1) { const T = exo.triangles(r); return !T[0] || !T[1] ? 'entiers' : T[0] === T[1] ? 'deja' : 'juste'; }
      if (q.t === 5) { const m = lire(r.m), n = lire(r.n); return !(m > n) ? 'ordre' : m * n === q.m * q.n ? 'juste' : 'faux'; }
      return exo.fautes(q, r).length ? 'erreurs' : 'juste';
    },
    autresJustes: function (q) {
      const s = exo.solution(q);
      if (q.t === 1) return [{ a1: '5', b1: '4', c1: '3', a2: '25', b2: '7', c2: '24' }, { a1: '25', b1: '15', c1: '20', a2: '25', b2: '7', c2: '24' }];
      if (q.t === 3) return ['2nm'];
      if (q.t === 4) return [Object.assign({}, s, { cb: s.cc, cc: s.cb })];
      if (q.t === 5 && q.n > 1) return [{ m: String(q.m * q.n), n: '1' }];
      return [];
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
      return [null, [[avec({ a2: '13', b2: '12', c2: '5' }), 'deja'], [avec({ a1: '7', b1: '3', c1: '4' }), 'entiers'], [avec({ a1: '5', b1: '5', c1: '0' }), 'entiers'], [avec({ c2: '' }), 'incomplet']],
        [[avec({ c: String(q.m * q.n) }), 'erreurs'], [avec({ a: '' }), 'incomplet']],
        [['mn', 'faux'], ['2×m×n', 'forme'], ['m+n', 'faux'], ['2m+n', 'faux'], ['mn+mn', 'forme'], ['2m×', 'ecriture']],
        [[avec({ sommet: q.l[1] }), 'erreurs'], [avec({ cb: s.ca }), 'erreurs'], [avec({ somme: '' }), 'incomplet']],
        [[{ m: String(q.n), n: String(q.m) }, 'ordre'], [{ m: String(q.m + 1), n: String(q.n) }, 'faux'], [{ m: String(q.m), n: '' }, 'incomplet']]][q.t];
    },
    explication: function (q) {
      const m = q.m, n = q.n, a = m * m + n * n, b = m * m - n * n, c = 2 * m * n;
      return [null, '5² + 12² = 25 + 144 = 169 = 13², et 20² + 21² = 400 + 441 = 841 = 29². Il existe beaucoup d’autres réponses.',
        'a est le plus grand côté : c’est l’hypoténuse. c² = ' + a + '² − ' + b + '² = ' + a * a + ' − ' + b * b + ' = ' + c * c + ', donc c = ' + c + '.',
        'Par exemple, pour m = 4 et n = 1, c = 8 = 2 × 4 × 1 ; pour m = 5 et n = 3, c = 30 = 2 × 5 × 3. Il semble donc que c = 2mn.',
        'On compare le carré du plus grand côté, ' + a + '² = ' + a * a + ', avec la somme des carrés des deux autres : ' + b * b + ' + ' + c * c + ' = ' + a * a + '.',
        '2mn = ' + c + ', donc m × n = ' + m * n + '. Par exemple, m = ' + m + ' et n = ' + n + '.'][q.t];
    },
    consigne: function (q, champ) {
      const g = MEP.g41, l = q.l, nom = l.join(''), AB = l[0] + l[1], AC = l[0] + l[2], BC = l[1] + l[2], m = q.m, n = q.n, ligne = function (t) { return g.ligne(t, champ); };
      if (q.t === 1) return [g.enTete(['Avec les boutons, change les longueurs ' + AB + ' et ' + AC + ' du triangle ' + nom + ', rectangle en ' + l[0] + '.', 'Trouve deux triangles différents dont les trois côtés mesurent un nombre entier de centimètres.'], function (z) { triangle(z, l); }),
        ligne('Premier triangle : ' + BC + ' = {a1} cm, ' + AB + ' = {b1} cm et ' + AC + ' = {c1} cm.'), ligne('Second triangle : ' + BC + ' = {a2} cm, ' + AB + ' = {b2} cm et ' + AC + ' = {c2} cm.')];
      if (q.t === 2) return [g.enTete(['On prend m = ' + m + ' et n = ' + n + '. Calcule a et b.', 'Puis, en t’aidant du triangle ' + nom + ', trouve une valeur entière de c pour qu’un triangle de côtés a, b et c soit rectangle.'], function (z) { triangle(z, l); }),
        ligne('a = m² + n² = {a}'), ligne('b = m² − n² = {b}'), ligne('c = {c}')];
      if (q.t === 3) return [g.enTete(['Choisis plusieurs valeurs entières de m et de n, avec m supérieur à n. Un triangle de côtés a, b et c est toujours rectangle.', 'En observant le tableau, exprime c en fonction de m et de n.'], tableau), ligne('c = {reponse}')];
      const longueurs = function (m, n) { return BC + ' = m² + n² = ' + (m * m + n * n) + ', ' + AC + ' = m² − n² = ' + (m * m - n * n) + ' et ' + AB + ' = 2mn = ' + 2 * m * n; };
      if (q.t === 4) return [MEP.html('p', {}, 'On fixe m = ' + m + ' et n = ' + n + '. Soit le triangle ' + nom + ' tel que : ' + longueurs(m, n) + '. Démontre que ce triangle est rectangle.'),
        ligne('Si le triangle ' + nom + ' est rectangle, c’est en {sommet}, car [' + BC + '] est le plus long côté. On compare :'), ligne(BC + '² = {ca}'), ligne('et ' + AC + '² + ' + AB + '² = {cb} + {cc} = {somme}'),
        ligne('On a donc ' + BC + '² = ' + AC + '² + ' + AB + '². Ainsi, d’après la réciproque du théorème de Pythagore, le triangle ' + nom + ' est rectangle en {fin}.')];
      const preuve = MEP.html('div', {}), boutons = reglerMN(2, 1, function (m, n) {
        const a = m * m + n * n, b = m * m - n * n, c = 2 * m * n;
        MEP.vider(preuve);
        g.paragraphes(preuve, [longueurs(m, n) + '.', BC + '² = ' + a * a + ' et ' + AC + '² + ' + AB + '² = ' + b * b + ' + ' + c * c + ' = ' + (b * b + c * c) + '.', 'Donc ' + BC + '² = ' + AC + '² + ' + AB + '² : le triangle ' + nom + ' est rectangle en ' + l[0] + '.']);
      });
      return [MEP.html('p', {}, 'Change m et n avec les boutons : la démonstration est la même. m et n sont entiers et m est supérieur à n.'), boutons, preuve,
        MEP.html('p', {}, MEP.html('strong', {}, 'Trouve m et n pour que ' + AB + ' = ' + 2 * m * n + '.')), ligne('m = {m} et n = {n}')];
    },
    saisie: function (q) {
      if (q.t === 3) return { type: 'expressions', lettres: ['m', 'n'], champs: { reponse: { etiquette: 'c en fonction de m et n' } } };
      const chiffres = '1234567890'.split(''), lettres = q.l.slice().sort(), champs = {};
      const noms = { a1: 'Hypoténuse du premier triangle', a2: 'Hypoténuse du second triangle', ca: 'Carré du plus long côté', cb: 'Premier carré de la somme', cc: 'Second carré de la somme', somme: 'Somme des deux carrés', sommet: 'Sommet de l’angle droit', fin: 'Sommet de l’angle droit, conclusion',
        b1: 'Premier triangle, côté de l’angle droit', c1: 'Premier triangle, autre côté de l’angle droit', b2: 'Second triangle, côté de l’angle droit', c2: 'Second triangle, autre côté de l’angle droit' };
      CHAMPS[q.t - 1].forEach(function (n) { champs[n] = n === 'sommet' || n === 'fin' ? { max: 1, touches: lettres, etiquette: noms[n] } : { max: q.t === 4 ? 4 : 3, etiquette: noms[n] || n }; });
      return { type: 'champs', majuscules: q.t === 4, touches: chiffres, champs: champs };
    },
    aide: function (zone) {
      MEP.g41.paragraphes(zone, ['Un triangle est rectangle si le carré du plus grand côté est égal à la somme des carrés des deux autres.', 'Exemple : les côtés de l’angle droit mesurent 6 cm et 7 cm. Le carré de l’hypoténuse est 36 + 49 = 85. Or 9² = 81 et 10² = 100 : l’hypoténuse n’est pas un nombre entier.',
        'Pour les longueurs a, b et c calculées avec m et n, cherche d’abord laquelle est la plus grande : c’est l’hypoténuse.', 'Dans le tableau, compare seulement les lignes m, n et c : les deux autres lignes ne servent pas pour trouver c.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
