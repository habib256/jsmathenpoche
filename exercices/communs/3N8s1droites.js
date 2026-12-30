/*
 * 3N8s1droites.js — fonctions linéaires et affines : tirages exacts, droites à lire, à choisir et à tracer (3N8)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Coefficient directeur a et ordonnée à l'origine b sont gardés en texte exact ('7/6', '-2.5') et calculés par MEP.lireRepere (fraction exacte).
// Une question « de série » porte aff : fonction affine (série 3) ou linéaire (série 2). Les nombres à virgule de JavaScript ne servent qu'à dessiner.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const F = function () { return MEP.fonctions3N7; };
  const Q = function (v) { return MEP.lireRepere(v); };
  const ecrire = function (v) { return MEP.ecrireRepere(v); };
  const fr = function (v) { return MEP.nombreRepere(v); };
  const entier = function (v) { return Q(v).fois(1).den === BigInt(1); };

  const D = MEP.droites3N8 = {
    Q: Q, fr: fr, ecrire: ecrire, entier: entier,
    demi: function (n) { return ecrire(n / 2); },
    image: function (a, b, x) { return Q(a).fois(Q(x)).plus(Q(b)); },
    expr: function (a, b) { return MEP.expressionAffine(a, b); },
    serrer: function (t) { return t.replace(/ /g, ''); },
    nom: function (q) { return q.aff ? 'affine' : 'linéaire'; },
    // Tirage repris tant qu'il ne convient pas, ou qu'il redonne une question déjà posée
    neuf: function (partie, f, cle) {
      const vues = ((partie || {}).precedentes || []).map(function (q) { return cle(q); });
      let q, k = 0;
      do q = f(); while (!q || k++ < 400 && vues.indexOf(cle(q)) >= 0);
      return q;
    },

    /* ---------- Réponses : { x: '3', y: '-2.5' } attendues, dans un ou plusieurs champs ---------- */
    lire: function (r) { // nombre décimal ou fraction : { code, valeur (fraction exacte) }
      const p = String(r || '').split('/'), l = p.map(function (t) { return F().lire(t); }), mal = l.filter(function (k) { return k.code; })[0];
      if (!r) return { code: 'vide' };
      if (p.length > 2 || p.length === 2 && (mal || !l[1].valeur || l[1].valeur.signe() === 0)) return { code: 'ecriture' };
      return mal ? { code: mal.code } : { code: '', valeur: p.length === 2 ? MEP.quotient(l[0].valeur, l[1].valeur) : MEP.quotient(l[0].valeur) };
    },
    seul: function (r) { return typeof r === 'string' ? { reponse: r } : r; },
    verifier: function (att, r) {
      const v = D.seul(r) || {}, noms = Object.keys(att), vides = noms.filter(function (n) { return !v[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const mal = noms.map(function (n) { return D.lire(v[n]).code; }).filter(Boolean)[0];
      return mal || (D.fautes(att, r).length ? 'faux' : 'juste');
    },
    fautes: function (att, r) { const v = D.seul(r) || {}; return Object.keys(att).filter(function (n) { const l = D.lire(v[n]); return !l.valeur || !l.valeur.egale(Q(att[n])); }); },
    solution: function (att) { const s = {}; Object.keys(att).forEach(function (n) { s[n] = fr(att[n]); }); return 'reponse' in s ? s.reponse : s; },
    erreurs: function (n) { return ['', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !'][n]; },
    remarques: function (plus) { return F().remarques(F().NOMBRE.concat('incomplet'), plus); },
    champs: function (noms, max) {
      const c = {};
      noms.forEach(function (n) { c[n] = { max: max || 5 }; });
      return { type: 'champs', touches: MEP.TOUCHES.relatif, champs: c };
    },

    /* ---------- Repères ---------- */
    repere: function (objets, plus) { // plus : ux, uy (valeur d'un carreau), titre, tout (toutes les graduations écrites)
      const p = plus || {}, ux = p.ux || 1, uy = p.uy || 1;
      return { x: { min: -7.5 * ux, max: 9.5 * ux, pas: ux, unite: 30 / ux, ecrire: [0, ux], nom: 'x' }, y: { min: -7.5 * uy, max: 7.5 * uy, pas: uy, unite: 30 / uy, ecrire: [0, uy], nom: 'y' }, titre: p.titre || 'Droite représentative de la fonction f', objets: objets };
    },
    droite: function (q, nom) { return ['droite', q.a, q.b, nom || '', { style: 1 }]; },
    cadre: function (zone, large) { const d = h('div', { style: 'max-width:' + (large || 560) + 'px;margin:0 auto' }); zone.append(d); return d; },
    // Droite avec un point que l'on fait glisser pour s'aider ; objets(q) : ce qui s'ajoute avec la correction
    lecture: function (zone, q, objets, plus) {
      const l = MEP.creerLecture(D.cadre(zone), Object.assign({ repere: D.repere([D.droite(q)].concat(plus || [])), mode: ['point', 'horizontale'], finesse: .5 }));
      return D.montrer(function () { l.corriger(objets); }, function () { l.bloquer(); });
    },
    dessin: function (zone, q, objets) {
      const d = MEP.dessinerRepere(D.cadre(zone), D.repere([D.droite(q)], q));
      return D.montrer(function () { d.ajouter(objets, 'correction'); });
    },
    // Comme dans l'original, la lecture est montrée à la fin de la question, même après une réponse juste
    montrer: function (tracer, fin) {
      let fait = false;
      const f = function () { if (!fait) { fait = true; tracer(); } };
      return { corriger: f, bloquer: function () { f(); if (fin) fin(); } };
    },
    exemple: function (zone, a, b, objets, plus) { MEP.dessinerRepere(D.cadre(zone, 330), Object.assign({ x: { min: -3.5, max: 6.5, ecrire: [0, 1], nom: 'x' }, y: { min: -3.5, max: 5.5, ecrire: [0, 1], nom: 'y' }, titre: 'Exemple de droite', objets: [['droite', a, b, '', { style: 1 }]].concat(objets || []) }, plus)); },
    blocs: function (zone, l) { F().blocs(l).forEach(function (e) { zone.append(e); }); },

    /* ---------- Image d'un nombre (s2ex1, s3ex3) ---------- */
    formes: function (alea) { return alea.melange([1, 2, 3]).concat(alea.entier(1, 3), 4, alea.melange([1, 2, 3]), alea.entier(1, 3), 4); },
    tirerImage: function (numero, alea, partie, aff) {
      const forme = partie.serie[numero - 1], zeros = partie.precedentes.filter(function (q) { return q.n === '0'; }).length;
      return D.neuf(partie, function () {
        const a = MEP.quotient(alea.signe() * alea.entier(1, 7), alea.entier(1, 6)), n = numero < 6 ? 2 * alea.entier(-7, 9) : alea.entier(-14, 18);
        const b = !aff || numero % 2 ? 0 : numero < 6 ? 2 * alea.signe() * alea.entier(1, 5) : alea.signe() * alea.entier(3, 10), y = D.image(a, D.demi(b), D.demi(n));
        if (a.compare(4) >= 0 || a.compare(-4) <= 0 || y.compare(7) > 0 || y.compare(-7) < 0 || !entier(numero < 6 ? y : y.fois(2)) || !n && zeros > (aff ? 2 : 0)) return null;
        return { aff: aff, forme: forme, a: ecrire(a), b: D.demi(b), n: D.demi(n), y: ecrire(y) };
      }, function (q) { return q.n + '|' + q.y; });
    },
    attenduImage: function (q) { return q.forme === 4 ? { reponse: q.n } : q.forme === 3 ? { reponse: q.y } : { x: q.n, y: q.y }; },
    consigneImage: function (q, champ) {
      const n = fr(q.n), y = fr(q.y);
      return F().blocs(['La droite tracée dans le repère représente la fonction ' + D.nom(q) + ' $f$. Complète :', {
        1: 'L’image par la fonction $f$ du nombre ' + n + ' se note $f({x})$ et ce nombre est égal à {y}.',
        2: 'L’image par la fonction $f$ du nombre ' + n + ' est le nombre $f({x}) = {y}$.',
        3: 'Le nombre ' + n + ' a pour image par $f$ le nombre $f(' + n + ') = {reponse}$.',
        4: 'Le nombre ayant pour image ' + y + ' par la fonction $f$ est {reponse}.'
      }[q.forme]], champ);
    },
    explicationImage: function (q) {
      const n = fr(q.n), y = fr(q.y);
      return F().blocs(['Le point de la droite ' + (q.forme === 4 ? 'd’ordonnée ' + y + ' a pour abscisse ' + n : 'd’abscisse ' + n + ' a pour ordonnée ' + y) + '. Donc $f(' + n + ') = ' + y + '$.'].concat(q.aff && q.n === '0' ? 'L’image de 0 s’appelle l’ordonnée à l’origine de la droite représentative de $f$.' : []));
    },
    exemplesImage: function (q) {
      const s = D.solution(D.attenduImage(q)), n = fr(q.n), y = fr(q.y);
      return typeof s === 'string' ? [[fr(Q(s.replace(',', '.')).plus(1)), 'faux'], ['−', 'signes']] : [[{ x: s.x, y: '' }, 'incomplet'], [{ x: s.x, y: fr(Q(q.y).plus(1)) }, 'faux'], [{ x: '−', y: s.y }, 'signes']].concat(n === y ? [] : [[{ x: y, y: n }, 'faux']]);
    },
    aideImage: function (zone, aff) {
      D.blocs(zone, ['Exemple : pour lire l’image de 2 par une fonction $g$, on cherche le point de la droite qui a pour abscisse 2. Son ordonnée est l’image de 2.']);
      D.exemple(zone, aff ? '-0.5' : '1.5', aff ? 2 : 0, [['point', 2, aff ? 1 : 3], ['pointilles', 2, aff ? 1 : 3, { valeurs: true }]]);
      D.blocs(zone, ['Ici, $g(2) = ' + (aff ? 1 : 3) + '$. On dit aussi que ' + (aff ? 1 : 3) + ' est l’image de 2, ou que 2 a pour image ' + (aff ? 1 : 3) + '.', 'Pour trouver le nombre qui a pour image ' + (aff ? 1 : 3) + ', on fait le chemin inverse : on part de l’axe des ordonnées et on lit l’abscisse.', 'Dans ton repère, tu peux faire glisser le point sur la droite.']);
    },

    /* ---------- Coefficient directeur et ordonnée à l'origine (s2ex2, s2ex4, s3ex4, s3ex6) ---------- */
    // Nœuds du quadrillage que traverse la droite de pente m/2 et d'ordonnée k/2 (en carreaux)
    noeuds: function (m, k) { const l = []; for (let x = -7; x <= 9; x++) { const y = m * x + k; if (y % 2 === 0 && Math.abs(y) <= 14) l.push([x, y / 2]); } return l; },
    // m, k : pente et ordonnée à l'origine en demi-carreaux ; rend null si la droite ne se lit pas bien
    pente: function (m, k, ux, uy, quoi, aff) {
      const l = D.noeuds(m, k);
      if (k % 2 && m % 2 === 0 || m * uy % ux || l.length < 2) return null;
      let i = 0; // l'escalier : deux nœuds voisins, le plus près possible de l'origine
      for (let j = 1; j < l.length - 1; j++) if (Math.abs(l[j][0] + l[j + 1][0]) + Math.abs(l[j][1] + l[j + 1][1]) / 9 < Math.abs(l[i][0] + l[i + 1][0]) + Math.abs(l[i][1] + l[i + 1][1]) / 9) i = j;
      return { aff: aff, quoi: quoi, ux: ux, uy: uy, a: ecrire(MEP.quotient(m * uy, 2 * ux)), b: ecrire(MEP.quotient(k * uy, 2)), p: l[i], s: l[i + 1] };
    },
    unites: function (alea) { return [alea.un([2, 5, 10]), alea.un([2, 5, 10])]; },
    tirerPente: function (numero, alea, partie, aff) {
      return D.neuf(partie, function () {
        const u = numero < 7 ? [1, 1] : D.unites(alea), m = numero < 4 ? 2 * alea.entier(1, 4) : alea.signe() * (numero < 6 ? 2 * alea.entier(1, 4) : alea.entier(1, 7));
        const k = !aff ? 0 : numero < 4 ? 2 * alea.entier(1, 5) : alea.signe() * (numero < 6 ? 2 * alea.entier(1, 5) : alea.entier(3, 10));
        return D.pente(m, k, u[0], u[1], aff && numero % 2 ? 'b' : 'a', aff);
      }, function (q) { return [q.a, q.b, q.ux, q.uy].join('|'); });
    },
    escalier: function (q) {
      const x1 = q.p[0] * q.ux, y1 = q.p[1] * q.uy, x2 = q.s[0] * q.ux, y2 = q.s[1] * q.uy, dy = y2 - y1;
      return [['point', x1, y1], ['point', x2, y2], ['segment', x1, y1, x2, y1, '', { style: 'tirets' }], ['segment', x2, y1, x2, y2, '', { style: 'tirets' }],
        ['texte', (x1 + x2) / 2, y1 - (dy > 0 ? .55 : -.55) * q.uy, '+' + (x2 - x1)], ['texte', x2 + .75 * q.ux, (y1 + y2) / 2, (dy > 0 ? '+' : '−') + Math.abs(dy)]];
    },
    calculPente: function (q) {
      const dx = (q.s[0] - q.p[0]) * q.ux, dy = (q.s[1] - q.p[1]) * q.uy;
      return 'Entre les deux points marqués, quand $x$ augmente de ' + dx + ', $y$ ' + (dy > 0 ? 'augmente' : 'diminue') + ' de ' + Math.abs(dy) + ' : le coefficient directeur est ' + (dx === 1 ? '' : fr(dy) + ' ÷ ' + dx + ' = ') + fr(q.a) + '.';
    },
    calculOrdonnee: function (q) { return 'La droite coupe l’axe des ordonnées au point d’ordonnée ' + fr(q.b) + ' : l’ordonnée à l’origine est ' + fr(q.b) + '.'; },
    lireOrdonnee: function (q) { return q.b === '0' ? [] : [['point', 0, q.b], ['pointilles', 0, q.b, { valeurs: true }]]; },
    attention: function (q) { return q.ux > 1 || q.uy > 1 ? ['Attention aux unités graphiques !'] : []; },
    consignePente: function (q) {
      return ['La droite tracée dans le repère représente la fonction ' + D.nom(q) + ' $f$.', (q.quoi === 'a' ? 'Le coefficient directeur (ou la pente) de cette droite est' : 'L’ordonnée à l’origine de cette droite est') + ' {reponse}.'].concat(D.attention(q));
    },
    aidePente: function (zone, aff) {
      D.blocs(zone, (aff ? ['L’ordonnée à l’origine est l’ordonnée du point où la droite coupe l’axe des ordonnées.'] : []).concat('Pour trouver le coefficient directeur, on choisit deux points de la droite placés sur des nœuds du quadrillage. On va de l’un à l’autre, de gauche à droite.'));
      D.exemple(zone, '-1.5', aff ? 4 : 0, aff ? [['point', 0, 4], ['point', 2, 1], ['segment', 0, 4, 2, 4, '', { style: 'tirets' }], ['segment', 2, 4, 2, 1, '', { style: 'tirets' }], ['texte', 1, 4.6, '+2'], ['texte', 2.8, 2.6, '−3']]
        : [['point', 0, 0], ['point', 2, -3], ['segment', 0, 0, 2, 0, '', { style: 'tirets' }], ['segment', 2, 0, 2, -3, '', { style: 'tirets' }], ['texte', 1, .6, '+2'], ['texte', 2.8, -1.5, '−3']]);
      D.blocs(zone, ['Ici, quand $x$ augmente de 2, $y$ diminue de 3. Le coefficient directeur est −3 ÷ 2 = −1,5.' + (aff ? ' L’ordonnée à l’origine est 4. La fonction est donc définie par $g(x) = −1,5x + 4$.' : ' La fonction est donc définie par $g(x) = −1,5x$.'), 'Si la droite monte (de gauche à droite), le coefficient directeur est positif ; si elle descend, il est négatif.', 'Attention : un carreau ne vaut pas toujours 1. Regarde le nombre écrit sur chaque axe.']);
    },
    // Écrire toute l'expression
    verifierExpression: function (q, r) { return MEP.comparerExpressions(r, D.serrer(D.expr(q.a, q.b)), { forme: 'reduite' }).code; },
    exemplesExpression: function (q) {
      const s = D.serrer(D.expr(q.a, q.b)), a = Q(q.a), b = Q(q.b), nul = !b.num;
      return [[s + '+', 'ecriture'], [D.serrer(D.expr(a.fois(-1), b)), 'faux'], [s + '+x−x', 'non_reduite']].concat(nul ? [] : [[D.serrer(D.expr(b, a)), a.egale(b) ? 'juste' : 'faux']]);
    },

    /* ---------- Associer une formule et une droite (s2ex3, s3ex5) ---------- */
    choisir: function (alea, essai) { // essai() rend [[a, b], …] : la première proposition est la bonne ; un texte facultatif suit
      for (;;) {
        const l = essai(), cles = l.map(function (p) { return ecrire(p[0]) + '|' + ecrire(p[1]); });
        if (cles.every(function (c, i) { return cles.indexOf(c) === i; })) return { p: l.map(function (p) { return [ecrire(p[0]), ecrire(p[1]), p[2] || D.expr(p[0], p[1])]; }), ordre: alea.melange([0, 1, 2]) };
      }
    },
    LETTRES: ['a', 'b', 'c'],
    bonneProposition: function (q) { return D.LETTRES[q.ordre.indexOf(0)]; },
    verifierAssocier: function (q, r) { return !r ? 'vide' : r === D.bonneProposition(q) ? 'juste' : 'faux'; },
    consigneAssocier: function (q) { return F().blocs(q.graphe ? ['Touche la représentation graphique de la fonction ' + (q.aff ? '' : 'linéaire ') + '$f$ définie par $f(x) = ' + q.p[0][2] + '$.'] : ['Quelle est l’expression de $f(x)$ correspondant à la droite tracée dans le repère ?']); },
    saisieAssocier: function (q) {
      return { type: 'choix', colonnes: q.graphe ? 3 : 1, choix: q.ordre.map(function (k, i) {
        if (!q.graphe) return [D.LETTRES[i], F().riche('$f(x) = ' + q.p[k][2] + '$')];
        const d = h('div', { style: 'width:275px' });
        MEP.dessinerRepere(d, { x: { min: -6.6, max: 7.6, pas: 1, ecrire: [0, 1], nom: 'x' }, y: { min: -6.5, max: 6.5, pas: 1, ecrire: [0, 1], nom: 'y' }, titre: 'Graphique ' + (i + 1), objets: [['droite', q.p[k][0], q.p[k][1], '', { style: 1 }]] });
        return [D.LETTRES[i], d];
      }) };
    },
    figureAssocier: function (q, zone, champ) {
      if (q.graphe) { const c = champ('reponse'); c.style.gridTemplateColumns = 'repeat(auto-fit, minmax(330px, 1fr))'; zone.append(c); return undefined; }
      const d = { a: q.p[0][0], b: q.p[0][1] }, n = function (v) { return Number(ecrire(Q(v).fois(2))); }, p = D.pente(n(d.a), n(d.b), 1, 1, '', q.aff);
      return D.dessin(zone, d, (p ? D.escalier(p) : []).concat(D.lireOrdonnee(d)));
    },
    explicationAssocier: function (q) {
      const a = fr(q.p[0][0]), b = fr(q.p[0][1]);
      return F().blocs([q.aff ? 'L’ordonnée à l’origine de la droite représentative de $f$ est ' + b + ' et sa pente (ou coefficient directeur) est ' + a + '.' : 'La pente (ou le coefficient directeur) de la droite représentative de la fonction linéaire $f$ est ' + a + '.', 'Donc $f(x) = ' + q.p[0][2] + '$.']);
    },

    /* ---------- Résolution graphique et antécédents (s2ex6, s2ex7, s3ex8, s3ex9) ---------- */
    // mode : 'equation' (f(x) = k), 'antecedent' ; calcul : l'équation est écrite avec l'expression de f ; q.a2 : seconde droite
    tirerResoudre: function (numero, alea, partie, aff, mode) {
      const s = function () { return alea.signe(); }, n = function (a, b) { return alea.entier(a, b); };
      return D.neuf(partie, function () {
        const calcul = mode === 'equation' && (numero > 8 || numero > 3 && numero < 6);
        if (numero > 5) {
          let q;
          if (numero < 9) {
            const e = s(), a = MEP.quotient(e * n(1, 7), n(1, 6)), c = MEP.quotient(-e * n(1, 7), n(1, 6)), x = n(-6, 6), y = n(-6, 6);
            if ([a, c].some(function (p) { return p.compare(3) >= 0 || p.compare(-3) <= 0; }) || a.moins(c).fois(e).compare(1) <= 0) return null;
            q = { a: ecrire(a), b: ecrire(a.fois(-x).plus(y)), a2: ecrire(c), b2: ecrire(c.fois(-x).plus(y)), n: String(x), k: String(y) };
          } else {
            const x = s() * n(1, 6), y = n(-6, 6), b = s() * n(1, 9), d = s() * n(1, 9), a = MEP.quotient(2 * y - b, 2 * x), c = MEP.quotient(2 * y - d, 2 * x);
            if (Math.abs(b - d) <= 4 || !a.num || !c.num || !entier(a.fois(4)) || !entier(c.fois(4))) return null;
            q = { a: ecrire(a), b: D.demi(b), a2: ecrire(c), b2: D.demi(d), n: String(x), k: String(y) };
          }
          return Object.assign({ aff: aff, mode: mode, calcul: calcul }, q);
        }
        const a = numero < 4 ? MEP.quotient(s() * n(1, 7), n(1, 6)) : MEP.quotient(s() * n(2, 8), 4), b = !aff ? 0 : numero < 4 ? n(-4, 4) : s() * n(1, 5), x = n(-7, 9), k = D.image(a, b, x);
        if (a.compare(3) > 0 || a.compare(-3) < 0 || !entier(k) || k.compare(7) > 0 || k.compare(-7) < 0 || !x && !b) return null;
        return { aff: aff, mode: mode, calcul: calcul, a: ecrire(a), b: String(b), n: String(x), k: ecrire(k) };
      }, function (q) { return [q.a, q.b, q.n].join('|'); });
    },
    equation: function (q) { return q.a2 ? q.calcul ? D.expr(q.a, q.b) + ' = ' + D.expr(q.a2, q.b2) : 'f(x) = g(x)' : (q.calcul ? D.expr(q.a, q.b) : 'f(x)') + ' = ' + fr(q.k); },
    consigneResoudre: function (q, champ) {
      const nom = D.nom(q);
      return F().blocs([q.a2 ? 'Les droites tracées dans le repère représentent les fonctions ' + nom + 's $f$ et $g$' + (q.calcul ? ' définies par $f(x) = ' + D.expr(q.a, q.b) + '$ et $g(x) = ' + D.expr(q.a2, q.b2) + '$.' : '.')
        : 'La droite tracée dans le repère représente la fonction ' + nom + ' $f$' + (q.calcul ? ' définie par $f(x) = ' + D.expr(q.a, q.b) + '$.' : '.'),
        q.mode === 'antecedent' ? 'Lis sur le graphique l’antécédent de ' + fr(q.k) + ' par la fonction $f$.' : 'Résous graphiquement l’équation $' + D.equation(q) + '$.',
        q.mode === 'antecedent' ? 'L’antécédent de ' + fr(q.k) + ' par $f$ est {reponse}.' : 'Solution : $x = {reponse}$'], champ);
    },
    figureResoudre: function (q, zone) {
      return D.lecture(zone, { a: q.a, b: q.b }, [['point', q.n, q.k], ['pointilles', q.n, q.k, { valeurs: true }]].concat(q.a2 ? [] : [['horizontale', q.k, '', { style: 'tirets' }]]), q.a2 ? [['droite', q.a2, q.b2, 'C_g', { style: 2 }], ['droite', q.a, q.b, 'C_f', { style: 1 }]] : []);
    },
    explicationResoudre: function (q) {
      const n = fr(q.n), k = fr(q.k);
      if (q.a2) return F().blocs([(q.calcul ? 'Résoudre l’équation $' + D.equation(q) + '$ revient à déterminer $x$ tel que $f(x) = g(x)$. ' : '') + 'La solution de l’équation $f(x) = g(x)$ est l’abscisse du point d’intersection des deux droites : c’est ' + n + '.']);
      if (q.mode === 'antecedent') return F().blocs(['Il faut déterminer le nombre qui a pour image ' + k + ' par $f$ : c’est ' + n + '.']);
      return F().blocs([q.calcul ? 'Résoudre l’équation $' + D.equation(q) + '$ revient à déterminer $x$ tel que $f(x) = ' + k + '$. Il faut donc déterminer le nombre qui a pour image ' + k + ' par $f$ : c’est ' + n + '.' : 'Le nombre qui a pour image ' + k + ' par $f$ est le nombre ' + n + '.']);
    },
    exemplesNombre: function (v, autre) { const s = fr(v); return [[fr(Q(v).plus(1)), 'faux'], ['−', 'signes']].concat(s.indexOf(',') < 0 ? [[s + ',', 'virgule']] : [], autre === undefined || Q(autre).egale(Q(v)) ? [] : [[fr(autre), 'faux']]); },
    aideResoudre: function (zone, q, aff) {
      const b = aff ? 1 : 0, y = aff ? 3 : 2;
      if (q && q.a2) {
        D.blocs(zone, ['Exemple : les deux droites représentent des fonctions $h$ et $k$. On cherche le nombre $x$ qui a la même image par $h$ et par $k$. C’est l’abscisse du point qui est sur les deux droites.']);
        D.exemple(zone, '0.5', 1, [['droite', -1, 7, '', { style: 2 }], ['point', 4, 3], ['pointilles', 4, 3, { valeurs: true }]]);
        D.blocs(zone, ['Ici, l’équation $h(x) = k(x)$ a pour solution $x = 4$ : on lit l’abscisse du point d’intersection, pas son ordonnée.']);
        return;
      }
      D.blocs(zone, ['Exemple avec une fonction $g$ : on cherche le nombre qui a pour image ' + y + '. On part de ' + y + ' sur l’axe des ordonnées, on rejoint la droite, puis on lit l’abscisse.']);
      D.exemple(zone, '0.5', b, [['point', 4, y], ['pointilles', 4, y, { valeurs: true }]]);
      D.blocs(zone, ['Ici, 4 a pour image ' + y + ' par $g$. On dit que 4 est l’antécédent de ' + y + ' par $g$, ou que 4 est la solution de l’équation $g(x) = ' + y + '$.', 'Dans ton repère, tu peux faire glisser le point sur la droite, ou déplacer une droite horizontale.']);
    },

    /* ---------- Tracer (s2ex5, s3ex7) ---------- */
    // Droite par (x1 ; y1) et (x2 ; y2)
    parPoints: function (q) { const a = MEP.quotient(q.y2 - q.y1, q.x2 - q.x1); return Object.assign(q, { a: ecrire(a), b: ecrire(a.fois(-q.x1).plus(q.y1)) }); },
    repereTracer: function () { return { x: { min: -7, max: 9, pas: 1, nom: 'x' }, y: { min: -7, max: 7, pas: 1, nom: 'y' }, titre: 'Repère gradué' }; },
    verifierTracer: function (q, r) { return !r.droite ? 'vide' : MEP.fautesDroite(r.droite, MEP.droiteRepere(q.a, q.b)) === 'juste' ? 'juste' : 'faux'; },
    solutionTracer: function (q) { return { droite: MEP.droiteRepere(q.a, q.b), droiteNoeuds: MEP.pointRepere([q.x1, q.y1]) + ' ' + MEP.pointRepere([q.x2, q.y2]) }; },
    saisieTracer: function (q) { return { type: 'repere:droite', repere: D.repereTracer(), noeuds: true, correction: [['point', q.x1, q.y1], ['point', q.x2, q.y2]] }; },
    explicationTracer: function (q) {
      const p = function (x, y) { return '(' + fr(x) + ' ; ' + fr(y) + ')'; };
      return F().blocs([q.aff ? 'La représentation graphique d’une fonction affine est une droite : deux points suffisent.' : 'La représentation graphique d’une fonction linéaire est une droite qui passe par l’origine du repère : un autre point suffit.',
        'Elle passe par les points ' + p(q.x1, q.y1) + ' et ' + p(q.x2, q.y2) + '.']);
    },
    casTracer: function (q, juste) { // pour tests/constructions
      const d = function (a, b) { return { droite: MEP.droiteRepere(a, b), droiteNoeuds: '' }; }, a = Q(q.a), b = Q(q.b);
      return [[d(a, b.plus(1)), 'faux'], [d(a.fois(-1), b), 'faux'], [d(a, b), 'juste'], [{ droite: 'x=' + q.x1, droiteNoeuds: '' }, 'faux'], [{ droite: '', droiteNoeuds: '' }, 'vide']];
    },
    aideTracer: function (zone, aff) {
      D.blocs(zone, [aff ? 'La représentation graphique d’une fonction affine est une droite. Pour la tracer, il suffit de connaître deux de ses points.' : 'La représentation graphique d’une fonction linéaire est une droite qui passe par l’origine du repère. Il suffit donc de connaître un autre point.', 'Si l’image de 2 par $g$ est ' + (aff ? 1 : 3) + ', alors le point de coordonnées (2 ; ' + (aff ? 1 : 3) + ') est sur la droite.' + (aff ? ' Si l’ordonnée à l’origine est 2, alors la droite passe par le point (0 ; 2).' : '')]);
      D.exemple(zone, aff ? '-0.5' : '1.5', aff ? 2 : 0, [['point', 0, aff ? 2 : 0], ['point', 2, aff ? 1 : 3]]);
      D.blocs(zone, ['L’abscisse se lit sur l’axe horizontal et l’ordonnée sur l’axe vertical.', 'Pour tracer la droite, touche deux points, ou fais glisser ton doigt de l’un à l’autre.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
