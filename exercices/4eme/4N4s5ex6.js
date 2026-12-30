/*
 * 4N4s5ex6.js — « Volumes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Plus petit nombre à une décimale au moins égal aux quotients b/a donnés.
  const limite = function (l) { return MEP.decimal(Math.max.apply(null, l.map(function (t) { return Math.ceil(10 * t[0] / t[1]); })), 1).texte(); };
  const exo = {
    id: '4N4s5ex6',
    titre: 'Volumes',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'nombres', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules', 'figures'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', lettres: 'Tu as employé une lettre qui n’est pas dans l’énoncé !' },
    messages: { faux: 'Faux !', non_reduite: 'Il faut réduire le résultat !', non_developpee: 'Il reste des parenthèses : il faut développer le résultat !' },
    // Dimensions : ax + b, cx + d (b et d avec leur signe) et e. Questions 4 et 5 : la base est un triangle, puis un losange.
    tirer: function (numero, alea) {
      const x = MEP.litteral.lettre(alea), n = function () { return alea.entier(2, 9); };
      const t = MEP.litteral.jusqua(function () { return { a: n(), b: n(), c: n(), d: n(), e: n() }; }, function (t) {
        const k = numero > 3 ? 2 : 1, ac = t.e * t.a * t.c / k, bd = t.e * t.b * t.d / k, s = t.e * (t.a * t.d + t.b * t.c) / k, m = t.a * t.d - t.b * t.c, paire = function (u, v) { return u % 2 === 0 && v % 2 === 0; };
        if (numero === 2) return Math.abs(m) > 1 && Math.abs(t.e * m) < 100 && bd < 100 && ac < 100;
        if (numero === 3) return s < 100 && (t.a < t.c || t.b > t.d);
        return t.a < t.c && ac < 100 && s < 100 && bd < 100 && (k === 1 || paire(t.a, t.b) || paire(t.c, t.d));
      });
      return { numero: numero, x: x, a: t.a, b: numero === 2 || numero === 3 ? -t.b : t.b, c: t.c, d: numero === 3 ? -t.d : t.d, e: t.e };
    },
    lettres: function (q) { return [q.x]; },
    dimensions: function (q) { const P = MEP.resultat4N4s5.plus; return [q.a + q.x + P(q.b), q.c + q.x + P(q.d)]; },
    calcul: function (q) {
      const R = MEP.resultat4N4s5, P = R.plus, x = q.x, D = exo.dimensions(q), k = q.numero > 3 ? 2 : 1, ac = q.a * q.c / k, ad = q.a * q.d / k, bc = q.b * q.c / k, bd = q.b * q.d / k;
      return [q.e + '(' + D[0] + ')(' + D[1] + ')' + (k === 2 ? '÷2' : ''), q.e + '(' + R.mono(ac, x + '²') + P(ad, x) + P(bc, x) + P(bd) + ')',
        q.e + '(' + R.mono(ac, x + '²') + P(ad + bc, x) + P(bd) + ')', R.mono(q.e * ac, x + '²') + P(q.e * (ad + bc), x) + P(q.e * bd)];
    },
    attendu: function (q) { return exo.calcul(q)[3]; },
    verifier: function (q, r) { return MEP.resultat4N4s5.juger(r.fin, exo.attendu(q), exo.lettres(q)); },
    fautes: function () { return ['fin']; },
    solution: function (q) { return { ligne: exo.calcul(q)[0], fin: exo.attendu(q) }; },
    explication: function (q) {
      const t = q.numero < 4 ? 'Le volume d’un pavé droit est le produit de ses trois dimensions :' :
        'Le volume d’un prisme droit est le produit de l’aire de sa base par sa hauteur. Ici, l’aire de la base est ' + (q.numero === 4 ? 'base × hauteur du triangle ÷ 2 :' : 'le produit des diagonales du losange ÷ 2 :');
      return [t, MEP.resultat4N4s5.lignes('V', exo.calcul(q))];
    },
    consigne: function (q, champ) {
      const R = MEP.resultat4N4s5, F = R.F;
      const cond = q.numero === 2 ? ' désigne un nombre supérieur à ' + limite([[-q.b, q.a]]) + '.' : q.numero === 3 ? ' désigne un nombre supérieur à ' + limite([[-q.b, q.a], [-q.d, q.c]]) + '.' : ' désigne un nombre positif.';
      return [R.p('Calcule le volume ' + (q.numero < 4 ? 'du pavé droit.' : q.numero === 4 ? 'du prisme droit, dont la base est un triangle.' : 'du prisme droit, dont la base est un losange.')), R.p([F(q.x), cond])].concat(R.champs('Volume', champ));
    },
    saisie: function (q) { return MEP.resultat4N4s5.saisie([q.x], ['÷'], 20); },
    exemples: function (q) {
      const R = MEP.resultat4N4s5, f = function (t) { return { ligne: '', fin: t }; }, l = exo.calcul(q), fin = exo.attendu(q);
      return [[f(fin + '+' + q.x + '−' + q.x), 'non_reduite'], [f(l[2]), 'non_developpee'], [f(fin + '+'), 'ecriture'], [f(l[2].slice(2, -1)), 'faux'], [{ ligne: '3+', fin: fin }, 'juste'], [{ ligne: fin, fin: '' }, 'vide']];
    },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 620 370', role: 'img', style: 'width:100%;max-height:350px', 'aria-label': q.numero < 4 ? 'Pavé droit en perspective' : 'Prisme droit en perspective' }, zone);
      const TIRETS = 'stroke-dasharray:6 5;stroke-width:1.7';
      const trait = function (p, r, s) { MEP.svg('line', { x1: p[0], y1: p[1], x2: r[0], y2: r[1], style: 'stroke:#1c2733;stroke-width:2.5;' + (s || '') }, svg); };
      const dire = function (t, x, y, ancre) { svg.append(MEP.formuleSvg(t, { x: x, y: y, taille: 26, ancre: ancre || 'milieu', gras: true })); };
      const fleche = function (p, r) { // double flèche horizontale ou verticale
        const s = 'stroke:#0b4f9e;stroke-width:2', v = p[0] === r[0];
        trait(p, r, s);
        [[p, 1], [r, -1]].forEach(function (u) { [-5, 5].forEach(function (e) { trait(u[0], [u[0][0] + (v ? e : 9 * u[1]), u[0][1] + (v ? 9 * u[1] : e)], s); }); });
      };
      const contour = function (l, fond) { MEP.svg('path', { d: 'M' + l.map(function (p) { return p.join(' '); }).join('L') + 'Z', style: 'fill:' + fond + ';stroke:#1c2733;stroke-width:2.5;stroke-linejoin:round' }, svg); };
      const D = exo.dimensions(q), de = function (p, v) { return [p[0] + v[0], p[1] + v[1]]; };
      if (q.numero < 4) {
        const v = [80, -75], A = [150, 290], B = [450, 290], C = [450, 120], E = [150, 120], A2 = de(A, v);
        contour([A, B, de(B, v), de(C, v), de(E, v), E], '#dbe9f7');
        trait(E, C); trait(C, B); trait(C, de(C, v));
        [A, de(B, v), de(E, v)].forEach(function (p) { trait(A2, p, TIRETS); });
        dire(D[0], 138, 214, 'fin'); dire(D[1], 300, 325); dire(String(q.e), 176, 74, 'fin');
      } else if (q.numero === 4) {
        const v = [170, -95], A = [80, 300], B = [360, 300], S = [175, 165], H = [175, 300], A2 = de(A, v);
        contour([A, B, de(B, v), de(S, v), S], '#dbe9f7');
        trait(S, B);
        [A, de(B, v), de(S, v)].forEach(function (p) { trait(A2, p, TIRETS); });
        trait(S, H, 'stroke:#0b4f9e;' + TIRETS); MEP.svg('path', { d: 'M187 300V288H175', style: 'fill:none;stroke:#0b4f9e;stroke-width:1.8' }, svg);
        dire(D[0], 194, 291, 'debut'); dire(D[1], 220, 334); dire(String(q.e), 455, 275, 'debut');
      } else {
        const v = [150, -40], K = [170, 215], T = [300, 140], M = [430, 215], N = [300, 290], K2 = de(K, v);
        contour([K, T, de(T, v), de(M, v), de(N, v), N], '#dbe9f7');
        trait(T, M); trait(M, N); trait(M, de(M, v));
        [K, de(T, v), de(N, v)].forEach(function (p) { trait(K2, p, TIRETS); });
        const s = 'stroke:#0b4f9e;stroke-width:1.5;stroke-dasharray:3 4';
        trait(K, M, s); trait(T, N, s); MEP.svg('path', { d: 'M311 215V204H300', style: 'fill:none;stroke:#0b4f9e;stroke-width:1.8' }, svg);
        trait(T, [146, 140], s); trait(N, [146, 290], s); fleche([150, 140], [150, 290]); dire(D[0], 140, 224, 'fin');
        trait(K, [170, 324], s); trait(M, [430, 324], s); fleche([170, 320], [430, 320]); dire(D[1], 300, 352);
        dire(String(q.e), 375, 108);
      }
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.liste(['Volume d’un pavé droit : longueur × largeur × hauteur.', 'Volume d’un prisme droit : aire de la base × hauteur du prisme.', 'Aire d’un triangle : base × hauteur ÷ 2. Aire d’un losange : produit des diagonales ÷ 2.']),
        R.p(['Exemple 1 : un pavé droit a pour dimensions ', F('3k+1'), ', ', F('2'), ' et ', F('4k+7'), '. On met des parenthèses autour des sommes, et on place le nombre devant.']),
        R.lignes('V', ['2(3k+1)(4k+7)', '2(12k²+21k+4k+7)', '2(12k²+25k+7)', '24k²+50k+14']),
        R.p(['Exemple 2 : un prisme droit de hauteur ', F('k+6'), ' a pour base un triangle de base ', F('2k+4'), ' et de hauteur 3.']),
        R.lignes('V', ['3(2k+4)÷2×(k+6)', '3(k+2)(k+6)', '3(k²+8k+12)', '3k²+24k+36']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
