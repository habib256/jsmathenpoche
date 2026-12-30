/*
 * 4N5s6ex3.js — « Produits en croix »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Questions 1 à 5 : une même figure de Thalès (partie.serie). Questions 6 à 10 : une fraction à trouver.
  const exo = {
    id: '4N5s6ex3',
    titre: 'Produits en croix',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'nombres-reels', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide', 'exercices/communs/4N5resolution', 'exercices/communs/4N5figures'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter la zone de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', resolue: 'Écris l’équation qui traduit le problème, sans la résoudre !', operation: 'Écris aussi l’opération devant le nombre !', inacheve: 'Tu n’as pas achevé la résolution avant de conclure : écris les étapes jusqu’à la valeur de l’inconnue !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !' },
    // Le petit triangle a pour côtés x, c et a : il doit exister, sans être trop aplati.
    preparer: function (alea) {
      const e = function () { return alea.entier(2, 9); };
      const q = MEP.guide4N5.jusqua(function () { const t = { a: e(), b: e(), c: e(), d: e() }; t.x = t.a * t.d / (t.b - t.a); return t; }, function (t) { return t.b > t.a && t.a !== t.c && t.x !== t.c && t.x !== t.a && 10 * Math.abs(t.x - t.c) < 9 * t.a && 10 * t.a < 9 * (t.x + t.c) && 10 * (t.b - t.a) > 2 * t.a; });
      q.p = alea.lettres(5);
      return q;
    },
    tirer: function (numero, alea, partie) {
      const G = MEP.guide4N5, J = G.jusqua, R = MEP.resolution4N5, S = R.somme, e = function (min, max) { return alea.entier(min, max); }, h = function () { return e(2, 9); }, p = G.pgcd;
      const N = function (n, quoi) { return { but: String(n).replace('-', '−'), nombre: true, etiquette: quoi || 'Réponse' }; }, L = function (but, quoi) { return { but: String(but), libre: true, max: 9, etiquette: quoi }; }, un = function (m, c) { return S([[m, 'x'], [c]]); };
      const quoi = ['Numérateur du premier rapport', 'Dénominateur du premier rapport', 'Numérateur du deuxième rapport', 'Dénominateur du deuxième rapport', 'Numérateur du troisième rapport', 'Dénominateur du troisième rapport'];
      if (numero < 6) {
        const s = partie && partie.serie || exo.preparer(alea), P = s.p, a = s.a, b = s.b, c = s.c, d = s.d, y = R.quotient(b * c, a), x = R.quotient(a * d, b - a), seg = [[P[0] + P[3], P[0] + P[1]], [P[0] + P[4], P[0] + P[2]], [P[3] + P[4], P[1] + P[2]]], val = [['x', 'x+' + d], [String(c), 'y'], [String(a), String(b)]];
        const f = function (l) { return '(' + l[0] + ')/(' + l[1] + ')'; }, trois = '$({n0})/({d0})=({n1})/({d1})=({n2})/({d2})$', F = { dessin: ['thales', { p: P, x: a * d / (b - a), a: a, b: b, c: c, d: d }] }, tous = function (l) { return '$' + l.map(f).join('=') + '$'; };
        const champs = function (l, type) { const r = {}; l.forEach(function (R2, i) { ['n', 'd'].forEach(function (k, j) { r[k + i] = { but: R2[j], max: 6, etiquette: quoi[2 * i + j] }; r[k + i][type] = true; }); }); return r; };
        const bon = function (l, ordre) { const r = {}; ordre.forEach(function (i, k) { r['n' + k] = l[i][1]; r['d' + k] = l[i][0]; }); return r; }, double = function (l) { return { n0: l[0][0], d0: l[0][1], n1: l[0][0], d1: l[0][1], n2: l[2][0], d2: l[2][1] }; };
        const debut = 'Dans le triangle ' + P[0] + P[1] + P[2] + ', ' + P[3] + ' appartient à [' + P[0] + P[1] + '], ' + P[4] + ' appartient à [' + P[0] + P[2] + '], et les droites (' + P[1] + P[2] + ') et (' + P[3] + P[4] + ') sont parallèles.', croix = '$x/(x+' + d + ')=' + a + '/' + b + '$';
        const M = { deux_fois: 'Tu as écrit deux fois le même rapport !' };
        let t;
        if (numero === 1) t = { lignes: ['On souhaite calculer $x$ et $y$ en utilisant la propriété de Thalès. ' + debut, 'Donc, d’après la propriété de Thalès, on a :', trois], segments: true, points: P.slice().sort(), rapports: seg, champs: champs(seg, 'segment'), justes: [bon(seg, [2, 0, 1])], exemples: [[double(seg), 'deux_fois']], messages: M,
          cor: ['Les côtés du triangle ' + P[0] + P[3] + P[4] + ' sont proportionnels à ceux du triangle ' + P[0] + P[1] + P[2] + '.', 'On a donc : $' + seg.map(function (l) { return l.join('/'); }).join('=') + '$.'] };
        else if (numero === 2) t = { lignes: ['On a $' + seg.map(function (l) { return l.join('/'); }).join('=') + '$.', 'Exprime ' + P[0] + P[1] + ' en fonction de $x$, afin de compléter l’égalité avec les longueurs de la figure :', trois], rapports: val, champs: champs(val, 'libre'), justes: [bon(val, [1, 2, 0])], exemples: [[double(val), 'deux_fois']], messages: M, cor: ['Comme ' + P[3] + ' est sur [' + P[0] + P[1] + '], la longueur ' + P[0] + P[1] + ' est égale à $x+' + d + '$.', 'On a donc : ' + tous(val) + '.'] };
        else if (numero === 3) t = { lignes: ['On a ' + tous(val) + '.', 'Puisque $' + c + '/y=' + a + '/' + b + '$, en utilisant la méthode de ton choix : $y=$ {s}', 'Si nécessaire, tu peux répondre par une fraction simplifiée.'], champs: { s: N(y, 'Valeur de y') }, cor: ['Avec les produits en croix : $' + a + 'y=' + b + '×' + c + '=' + b * c + '$.', 'On obtient $y=' + y + '$.'] };
        else if (numero === 4) t = { lignes: ['De même, puisque ' + croix + ', en utilisant les produits en croix, on obtient l’équation :', '{g} $=$ {d}'], touches: ['×', '('], equation: b + 'x=' + a + '(x+' + d + ')', champs: { g: L(b + 'x', 'Membre de gauche'), d: { but: a + 'x+' + a * d, libre: true, max: 12, etiquette: 'Membre de droite' } }, justes: [{ g: a + '(x+' + d + ')', d: b + 'x' }], exemples: [[{ g: 'x', d: x }, 'resolue']], messages: {},
          cor: ['Les produits en croix sont égaux : $' + b + '×x=' + a + '×(x+' + d + ')$.', 'On obtient $' + b + 'x=' + a + 'x+' + a * d + '$.'] };
        else t = { lignes: ['Les produits en croix donnent l’équation $' + b + 'x=' + a + 'x+' + a * d + '$.', 'D’où, après avoir résolu l’équation : $x=$ {s}', 'Si nécessaire, tu peux répondre par une fraction simplifiée.'], champs: { s: N(x, 'Valeur de x') }, cor: ['On enlève $' + a + 'x$ aux deux membres : $' + un(b - a, 0) + '=' + a * d + '$.', 'La solution est $x=' + x + '$.'] };
        return { lettres: numero === 2 ? ['x', 'y'] : ['x'], t: [Object.assign(t, { figure: F, simple: true, touchesNombre: ',/' })] };
      }
      let q, l, t, eq, g, d;
      const champs = function (n1, d1, n2, d2, x) { const r = { n1: L(n1, quoi[0]), d1: L(d1, quoi[1]), n2: L(n2, quoi[2]) }; if (d2) r.d2 = L(d2, quoi[3]); r.g = { but: g, libre: true, max: 12, etiquette: 'Membre de gauche' }; r.d = { but: d, libre: true, max: 12, etiquette: 'Membre de droite' }; r.s = N(x, 'Valeur de x'); return r; };
      const croise = 'En utilisant les produits en croix : {g} $=$ {d}', complete = 'complète l’équation qui traduit l’énoncé :';
      if (numero === 6 || numero === 8) {
        q = J(function () { const u = { a: h(), b: h() }; u.c = e(u.a + u.b + 1, u.a + u.b + 200); u.x = u.a * u.c / (u.a + u.b); return u; }, function (u) { return u.x % 1 === 0 && p(u.a, u.b) === 1; });
        const a = q.a, b = q.b, c = q.c, x = q.x; g = b + 'x'; d = a * c + '−' + a + 'x'; eq = g + '=' + d;
        l = ['Trouve une fraction égale à $' + a + '/' + b + '$ dont la somme du numérateur et du dénominateur est égale à ' + c + '.', 'On appelle $x$ le numérateur de la fraction cherchée ; ' + complete, '$({n1})/({d1})=({n2})/({d2})$', croise, 'D’où $x=$ {s}', 'Donc la fraction cherchée est : $({n})/({m})$'];
        t = { champs: Object.assign(champs('x', c + '−x', a, b, x), { n: N(x, 'Numérateur de la fraction cherchée'), m: N(c - x, 'Dénominateur de la fraction cherchée') }), proportion: { champs: ['n1', 'd1', 'n2', 'd2'], produits: [b + 'x', a + '(' + c + '−x)'] },
          cor: ['Le numérateur est $x$, donc le dénominateur est $' + c + '−x$ : $x/(' + c + '−x)=' + a + '/' + b + '$.', 'Avec les produits en croix : $' + b + 'x=' + a + '(' + c + '−x)$, soit $' + eq + '$, donc $' + (a + b) + 'x=' + a * c + '$ et $x=' + x + '$.', 'La fraction cherchée est $' + x + '/' + (c - x) + '$.'] };
        t.justes = [{ n1: String(a), d1: String(b), n2: 'x', d2: c + '−x' }, { n1: c + '−x', d1: 'x', n2: String(b), d2: String(a) }].map(function (o) { return Object.assign({ g: a + '(' + c + '−x)', d: b + 'x', s: String(x), n: String(x), m: String(c - x) }, o); });
      } else if (numero === 10) {
        q = J(function () { const u = { a: h(), b: h(), c: e(2, 11) }; u.x = -(u.b * u.c + u.a) / (u.c + 1); return u; }, function (u) { return u.x % 1 === 0 && p(u.a, u.b) === 1 && u.x < -1; });
        const a = q.a, b = q.b, c = q.c, x = G.n(q.x); g = a + '+x'; d = '−' + b * c + '−' + c + 'x'; eq = g + '=' + d;
        l = ['Quel nombre faut-il ajouter au numérateur et au dénominateur de la fraction $' + a + '/' + b + '$ pour qu’elle soit égale à −' + c + ' ?', 'On appelle $x$ le nombre à ajouter au numérateur et au dénominateur ; ' + complete, '$({n1})/({d1})=$ {n2}', croise, 'D’où $x=$ {s}'];
        t = { champs: champs(a + '+x', b + '+x', '−' + c, '', x), proportion: { champs: ['n1', 'd1', 'n2'], produits: [a + '+x', '−' + c + '(' + b + '+x)'] },
          cor: ['On obtient l’équation $(' + a + '+x)/(' + b + '+x)=−' + c + '$.', 'Comme $−' + c + '=(−' + c + ')/1$, les produits en croix donnent $' + a + '+x=−' + c + '(' + b + '+x)$, soit $' + eq + '$.', 'Donc $' + (c + 1) + 'x=−' + (b * c + a) + '$ et $x=' + x + '$.'] };
      } else {
        const m = numero === 9 ? -1 : 1, o = m < 0 ? '−' : '+';
        q = J(function () { const u = { a: h(), b: h(), c: e(1, 20), d: e(1, 20) }; u.x = m * (u.b * u.c - u.a * u.d) / (u.d - u.c); return u; }, function (u) { return u.c !== u.d && u.x % 1 === 0 && u.x > 10 && p(u.a, u.b) === 1 && p(u.c, u.d) === 1 && u.a + m * u.x !== u.c; });
        const a = q.a, b = q.b, c = q.c, D = q.d, x = q.x, dx = S([[D, 'x']]), cx = S([[c, 'x']]); g = a * D + o + dx; d = b * c + o + cx; eq = g + '=' + d;
        const k = m * (D - c), n = b * c - a * D, verbe = m < 0 ? 'soustraire' : 'ajouter';
        l = ['Quel nombre faut-il ' + verbe + ' au numérateur et au dénominateur de la fraction $' + a + '/' + b + '$ pour qu’elle soit égale à $' + c + '/' + D + '$ ?', 'On appelle $x$ le nombre à ' + verbe + ' au numérateur et au dénominateur ; ' + complete, '$({n1})/({d1})=({n2})/({d2})$', croise, 'D’où $x=$ {s}'];
        t = { champs: champs(a + o + 'x', b + o + 'x', c, D, x), proportion: { champs: ['n1', 'd1', 'n2', 'd2'], produits: [D + '(' + a + o + 'x)', c + '(' + b + o + 'x)'] },
          cor: ['On obtient l’équation $(' + a + o + 'x)/(' + b + o + 'x)=' + c + '/' + D + '$.', 'Avec les produits en croix : $' + D + '(' + a + o + 'x)=' + c + '(' + b + o + 'x)$, soit $' + eq + '$.', 'Donc $' + un(k, 0) + '=' + G.n(n) + '$' + (k === 1 ? '.' : ' et $x=' + x + '$.')] };
      }
      const sol = {};
      Object.keys(t.champs).forEach(function (k) { sol[k] = String(t.champs[k].but); });
      t.exemples = [[Object.assign({}, sol, { g: 'x', d: sol.s }), 'resolue']];
      return { lettres: ['x'], t: [Object.assign(t, { lignes: l, equation: eq, touches: ['×', '('], simple: true, touchesNombre: ',−/' })] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Propriété de Thalès : dans le triangle RST, si U est sur [RS], V sur [RT] et si (UV) est parallèle à (ST), alors $RU/RS=RV/RT=UV/ST$.'), I.para('Produits en croix : si $a/b=c/d$, alors $a×d=b×c$ (avec $b$ et $d$ différents de 0).'),
        I.para('Exemple : $(t+1)/(t+4)=11/12$. Les produits en croix donnent $12(t+1)=11(t+4)$, soit $12t+12=11t+44$. On enlève $11t$, puis 12 : $t=32$.'), I.para('On vérifie : $33/36=11/12$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
