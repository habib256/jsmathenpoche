/*
 * 3N7s4ex3.js — « Fonctions et signes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  function serrer(t) {
    if (!t.querySelectorAll) return t;
    t.style.padding = '0';
    [].forEach.call(t.querySelectorAll('th, td'), function (c) { c.style.fontSize = '18px'; c.style.paddingLeft = c.style.paddingRight = '1px'; });
    [].forEach.call(t.querySelectorAll('th'), function (c) { c.style.minWidth = '40px'; });
    [].forEach.call(t.querySelectorAll('.intervalle'), function (c) { c.style.minWidth = '36px'; });
    return t;
  }

  const exo = {
    id: '3N7s4ex3',
    titre: 'Fonctions et signes',
    questions: 5,
    essais: 1,
    modules: ['choix', 'repere', 'fonctions-et-donnees', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    remarques: { vide: 'Il faut cocher une case !' },
    messages: { faux: 'Non !' },
    preparer: function (alea) { return alea.melange([1, alea.entier(2, 3), alea.entier(4, 5), alea.entier(6, 7), alea.entier(8, 9)]); },
    // P : polynôme ; de, a : bornes en dixièmes ; bon, piege : [abscisses où le tableau écrit 0, signe du premier intervalle]
    tirer: function (numero, alea, partie) {
      const g = partie.serie[numero - 1], E = function (n) { return F().ecrit(n, 1); }, q = { g: g, ordre: alea.melange(['bon', 'piege', 'zero']) }, oppose = g % 2 === 1;
      const signer = function (P) { return oppose ? { c: P.c.map(function (c) { return -c; }), d: P.d } : P; };
      const extremums = function (c) { const s = 3 * c[3], D = c[2] * c[2] - 3 * c[3] * c[1]; return ['−', '+'].map(function (o) { return MEP.arrondiReel('((' + String(-c[2]).replace('-', '−') + ')' + o + '√(' + D + '))/' + s, 2).texte(); }); };
      if (g === 1) return Object.assign(q, F().jusqua(function () {
        const a = alea.signe() * alea.entier(40, 139), b = alea.entier(-6, 5), P = { c: [50 * b, a], d: 2 }, u = 500 * b - 37 * a, v = 500 * b + 38 * a; // valeurs aux bornes, en millièmes
        if (Math.abs(b) < 2 || u * v > 0 || Math.abs(u) < 1000 || Math.abs(v) < 1000) return null;
        const s = a > 0 ? '−' : '+';
        return { P: P, de: -37, a: 38, bon: [[MEP.arrondiReel('(' + String(-50 * b).replace('-', '−') + ')/(' + String(a).replace('-', '−') + ')', 2).texte()], s], piege: [[], a > 0 ? '+' : '−'], approche: 5000 * b % a !== 0 };
      }));
      if (g < 6) {
        const r = F().jusqua(function () { const l = [alea.entier(-3, 2), alea.entier(-3, 2)].sort(function (x, y) { return x - y; }); return l[0] === l[1] || l[0] === -l[1] ? null : l; }), P = F().racines([10 * r[0], 10 * r[1]], 0);
        const bornes = { de: Math.min(10 * r[0] - 10 - 5 * alea.entier(0, 2), -13), a: Math.max(10 * r[1] + 10 + 5 * alea.entier(0, 2), 13) }, milieu = E(5 * (r[0] + r[1]));
        if (g > 3) P.c[0] += 100 * (Math.ceil((r[1] - r[0]) * (r[1] - r[0]) / 4) + 1); // courbe entièrement du même côté de l'axe
        const s = oppose ? '−' : '+';
        return Object.assign(q, bornes, { P: signer(P), bon: g < 4 ? [[E(10 * r[0]), E(10 * r[1])], s] : [[], s], piege: [[milieu], oppose ? '+' : '−'], approche: false });
      }
      if (g < 8) {
        const r = F().jusqua(function () { const l = [0, 0, 0].map(function () { return alea.entier(-26, 25); }).sort(function (x, y) { return x - y; }); return l[1] - l[0] < 10 || l[2] - l[1] < 10 ? null : l; }), P = F().racines(r, 0);
        return Object.assign(q, { P: signer(P), de: Math.min(r[0] - 5, -13), a: Math.max(r[2] + 5, 13), bon: [r.map(E), oppose ? '+' : '−'], piege: [extremums(P.c), oppose ? '−' : '+'], approche: true });
      }
      // (x − r)(x² + x + 1) : une seule fois zéro, assez loin de 0 pour distinguer le troisième tableau
      const r = F().jusqua(function () { const n = alea.entier(-30, 29); return Math.abs(n) < 5 ? null : n; }), c = [-r, 10 - r, 10 - r, 10], deux = (10 - r) * (-20 - r) > 0;
      return Object.assign(q, { P: signer({ c: c, d: 1 }), de: Math.min(r - 9 - 5 * alea.entier(0, 1), -18), a: Math.max(r + 9 + 5 * alea.entier(0, 1), 18), bon: [[E(r)], oppose ? '+' : '−'], piege: [deux ? extremums(c) : [], oppose ? '−' : '+'], approche: deux });
    },
    tableau: function (q, c) {
      const t = c === 'zero' ? [['0'], '−'] : q[c], autre = { '+': '−', '−': '+' };
      // Resserré : trois tableaux à côté de la courbe, avec la place de la marque « bonne réponse »
      return serrer(MEP.tableauSignes({ x: [F().ecrit(q.de, 1)].concat(t[0], F().ecrit(q.a, 1)), lignes: [{ nom: 'f(x)', signes: t[0].concat('').map(function (x, i) { return i % 2 ? autre[t[1]] : t[1]; }), bornes: t[0].map(function () { return '0'; }) }] }));
    },
    verifier: function (q, r) { return !r ? 'vide' : r === 'bon' ? 'juste' : 'faux'; },
    solution: function () { return 'bon'; },
    explication: function (q) {
      const x = [F().ecrit(q.de, 1)].concat(q.bon[0], F().ecrit(q.a, 1)), l = { '+': [], '−': [] };
      let s = q.bon[1];
      for (let i = 1; i < x.length; i++) { l[s].push('entre ' + x[i - 1] + ' et ' + x[i]); s = s === '+' ? '−' : '+'; }
      return F().blocs([['+', 'au-dessus', 'positif'], ['−', 'au-dessous', 'négatif']].filter(function (e) { return l[e[0]].length; }).map(function (e) { return 'La courbe est ' + e[1] + ' de l’axe des abscisses ' + l[e[0]].join(' et ') + ' : $f(x)$ y est ' + e[2] + '.'; }).concat(q.bon[0].length ? ['$f(x)$ est égal à 0 là où la courbe coupe l’axe des abscisses.'] : []));
    },
    // L'énoncé et les tableaux sont à côté de la courbe : les tableaux sont trop larges pour le panneau de réponse
    consigne: function () { return 'Coche le bon tableau, puis valide.'; },
    saisie: function (q) { return { type: 'choix', choix: q.ordre.map(function (c) { return [c, exo.tableau(q, c)]; }) }; },
    figure: function (q, zone, champ) {
      const h = MEP.html, dessin = h('div', { style: 'flex:1 1 300px;min-width:0;max-width:520px' });
      zone.append(h('div', { style: 'padding:0 8px' }, F().blocs(['On a représenté une fonction $f$. Choisis le tableau qui indique les bons signes des valeurs $f(x)$ prises par cette fonction.'].concat(q.approche ? ['(Certaines valeurs sont approchées à 0,01 près.)'] : []))),
        h('div', { style: 'display:flex;flex-wrap:wrap;justify-content:center;align-items:center' }, [dessin, h('div', { style: 'flex:0 1 550px;min-width:0' }, [champ('reponse')])]));
      const f = F().js(q.P), de = q.de / 10, a = q.a / 10;
      let bas = 0, haut = 0;
      for (let i = 0; i <= 400; i++) { const v = f(de + (a - de) * i / 400); bas = Math.min(bas, v); haut = Math.max(haut, v); }
      const x0 = Math.floor(de - .2), x1 = Math.ceil(a + .2), y0 = Math.floor(Math.min(bas - 1, -2)), y1 = Math.ceil(Math.max(haut + 1, 2));
      const L = MEP.creerLecture(dessin, { repere: { x: { min: x0, max: x1, pas: 1, petit: .1, nom: 'x', unite: 400 / (x1 - x0) }, y: { min: y0, max: y1, nom: 'y', unite: 400 / (y1 - y0) }, titre: 'Courbe représentative de f', objets: [['courbe', f, 'C_f', { de: de, a: a, bornes: true, style: 1 }]] }, mode: ['point'], finesse: .1 });
      return { bloquer: L.bloquer };
    },
    aide: function (zone) {
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      zone.append(F().p('$k(x)$ est l’ordonnée du point de la courbe d’abscisse $x$. Quand la courbe est au-dessus de l’axe des abscisses, $k(x)$ est positif ; quand elle est au-dessous, $k(x)$ est négatif.'), d);
      MEP.dessinerRepere(d, { x: { min: -1, max: 8, nom: 'x' }, y: { min: -3, max: 4, nom: 'y' }, objets: [['courbe', [[0, 3], [4, 0], [5.5, -2], [7, 0], [7.8, 2]], 'C_k', { style: 1 }], ['point', 4, 0], ['point', 7, 0]] });
      zone.append(F().p('Exemple : pour $x$ entre 0 et 7,8, voici le signe de $k(x)$.'), MEP.tableauSignes({ x: ['0', '4', '7', '7,8'], lignes: [{ nom: 'k(x)', signes: ['+', '−', '+'], bornes: ['0', '0'] }] }), F().p('Le tableau change de signe là où la courbe coupe l’axe des abscisses, pas là où elle change de sens.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
