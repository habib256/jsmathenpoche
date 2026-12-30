/*
 * 4N4s5ex5.js — « Géométrie plane »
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
    id: '4N4s5ex5',
    titre: 'Géométrie plane',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'nombres', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules', 'figures'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', lettres: 'Tu as employé une lettre qui n’est pas dans l’énoncé !' },
    messages: { faux: 'Faux !', non_reduite: 'Il faut réduire le résultat !', non_developpee: 'Il reste des parenthèses : il faut développer le résultat !' },
    // Dimensions : ax + b et cx + d (b et d avec leur signe).
    tirer: function (numero, alea) {
      const x = MEP.litteral.lettre(alea), n = function () { return alea.entier(2, 9); };
      if (numero === 5) return { numero: numero, x: x };
      const t = MEP.litteral.jusqua(function () { return { a: n(), b: n(), c: n(), d: n() }; }, function (t) {
        const e = t.a * t.d - t.b * t.c, paire = function (u, v) { return u % 2 === 0 && v % 2 === 0; };
        return numero === 1 ? t.a < t.c : numero === 2 ? Math.abs(e) > 1 : numero === 3 ? t.a * t.d + t.b * t.c < 100 && (t.a < t.c || t.b > t.d) : t.a < t.c && (paire(t.a, t.b) || paire(t.c, t.d));
      });
      return { numero: numero, x: x, a: t.a, b: numero === 2 || numero === 3 ? -t.b : t.b, c: t.c, d: numero === 3 ? -t.d : t.d };
    },
    lettres: function (q) { return [q.x]; },
    dimensions: function (q) { const P = MEP.resultat4N4s5.plus; return [q.a + q.x + P(q.b), q.c + q.x + P(q.d)]; },
    nom: function (q) { return q.numero === 5 ? 'Longueur' : 'Aire'; },
    // Lignes de la correction.
    calcul: function (q) {
      const R = MEP.resultat4N4s5, P = R.plus, x = q.x;
      if (q.numero === 5) return ['2π' + x + '÷2+2π(' + x + '+1)÷2+2π(' + x + '+2)÷2', 'π' + x + '+π' + x + '+π+π' + x + '+2π', '3π' + x + '+3π'];
      const D = exo.dimensions(q), k = q.numero === 4 ? 2 : 1, ac = q.a * q.c / k, ad = q.a * q.d / k, bc = q.b * q.c / k, bd = q.b * q.d / k;
      return ['(' + D[0] + ')(' + D[1] + ')' + (k === 2 ? '÷2' : ''), R.mono(ac, x + '²') + P(ad, x) + P(bc, x) + P(bd), R.mono(ac, x + '²') + P(ad + bc, x) + P(bd)];
    },
    attendu: function (q) { const l = exo.calcul(q); return l[l.length - 1]; },
    verifier: function (q, r) { return MEP.resultat4N4s5.juger(r.fin, exo.attendu(q), exo.lettres(q)); },
    fautes: function () { return ['fin']; },
    solution: function (q) { return { ligne: exo.calcul(q)[0], fin: exo.attendu(q) }; },
    explication: function (q) {
      const t = q.numero === 5 ? 'Un demi-cercle de rayon r a pour longueur 2πr ÷ 2, c’est-à-dire πr. On ajoute les trois longueurs :' :
        q.numero === 4 ? 'L’aire d’un losange est le produit de ses diagonales, divisé par 2 :' : 'L’aire d’un rectangle est le produit de sa longueur par sa largeur :';
      return [t, MEP.resultat4N4s5.lignes(q.numero === 5 ? 'L' : 'A', exo.calcul(q))];
    },
    consigne: function (q, champ) {
      const R = MEP.resultat4N4s5, F = R.F;
      const but = q.numero === 5 ? 'Calcule la longueur du chemin rouge, formé de trois demi-cercles. Le nombre écrit sous chaque demi-cercle est son rayon.' : 'Calcule l’aire ' + (q.numero === 4 ? 'du losange.' : 'du rectangle.');
      const cond = q.numero === 2 ? ' désigne un nombre supérieur à ' + limite([[-q.b, q.a]]) + '.' : q.numero === 3 ? ' désigne un nombre supérieur à ' + limite([[-q.b, q.a], [-q.d, q.c]]) + '.' : ' désigne un nombre positif.';
      return [R.p(but), R.p([F(q.x), cond])].concat(R.champs(exo.nom(q), champ));
    },
    saisie: function (q) { return MEP.resultat4N4s5.saisie([q.x], q.numero === 5 ? ['÷', 'π'] : ['÷'], 20); },
    exemples: function (q) {
      const f = function (t) { return { ligne: '', fin: t }; }, l = exo.calcul(q), fin = exo.attendu(q);
      return [[f(l[1]), 'non_reduite'], [f(q.numero === 5 ? '3π(' + q.x + '+1)' : l[0]), 'non_developpee'], [f(fin + '+'), 'ecriture'], [{ ligne: '3+', fin: fin }, 'juste'], [{ ligne: fin, fin: '' }, 'vide']];
    },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 620 330', role: 'img', style: 'width:100%;max-height:330px', 'aria-label': q.numero === 5 ? 'Trois demi-cercles mis bout à bout' : q.numero === 4 ? 'Losange et ses diagonales' : 'Rectangle' }, zone);
      const trait = function (x1, y1, x2, y2, s) { MEP.svg('line', { x1: x1, y1: y1, x2: x2, y2: y2, style: 'stroke:#1c2733;stroke-width:2;' + (s || '') }, svg); };
      const dire = function (t, x, y, ancre) { svg.append(MEP.formuleSvg(t, { x: x, y: y, taille: 26, ancre: ancre || 'milieu', gras: true })); };
      const fleche = function (x1, y1, x2, y2) { // double flèche horizontale ou verticale
        trait(x1, y1, x2, y2, 'stroke:#0b4f9e');
        const v = x1 === x2, s = 'stroke:#0b4f9e;';
        [[x1, y1, 1], [x2, y2, -1]].forEach(function (p) { [-5, 5].forEach(function (e) { trait(p[0], p[1], p[0] + (v ? e : 9 * p[2]), p[1] + (v ? 9 * p[2] : e), s); }); });
      };
      if (q.numero === 5) {
        let x = 100;
        [48, 64, 80].forEach(function (r, i) {
          MEP.svg('path', { d: 'M' + x + ' 170A' + r + ' ' + r + ' 0 0 1 ' + (x + 2 * r) + ' 170', style: 'fill:none;stroke:#c0181f;stroke-width:4' }, svg);
          trait(x + r, 163, x + r, 177); trait(x + r, 170, x + 2 * r, 170, 'stroke-dasharray:4 4;stroke-width:1.5'); fleche(x + r + 1, 190, x + 2 * r - 1, 190);
          dire(q.x + (i ? '+' + i : ''), x + 1.5 * r, 222);
          x += 2 * r;
        });
        return;
      }
      const D = exo.dimensions(q);
      if (q.numero === 4) {
        MEP.svg('path', { d: 'M90 140L270 40L450 140L270 240Z', style: 'fill:#dbe9f7;stroke:#1c2733;stroke-width:2.5' }, svg);
        trait(90, 140, 450, 140, 'stroke-dasharray:6 5'); trait(270, 40, 270, 240, 'stroke-dasharray:6 5');
        MEP.svg('path', { d: 'M284 140V126H270', style: 'fill:none;stroke:#1c2733;stroke-width:1.8' }, svg);
        [[180, 90, 1], [360, 90, -1], [180, 190, -1], [360, 190, 1]].forEach(function (p) { [-4, 4].forEach(function (e) { trait(p[0] + e - 4 * p[2], p[1] - 8, p[0] + e + 4 * p[2], p[1] + 8, 'stroke:#8a4b00;stroke-width:1.6'); }); });
        fleche(480, 40, 480, 240); dire(D[0], 492, 149, 'debut'); fleche(90, 268, 450, 268); dire(D[1], 270, 302);
        return;
      }
      MEP.svg('rect', { x: 150, y: 70, width: 360, height: 180, style: 'fill:#dbe9f7;stroke:#1c2733;stroke-width:2.5' }, svg);
      MEP.svg('path', { d: 'M150 86H166V70M494 70V86H510M510 234H494V250M166 250V234H150', style: 'fill:none;stroke:#1c2733;stroke-width:1.8' }, svg);
      dire(D[0], 138, 169, 'fin'); dire(D[1], 330, 52);
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.p('Écris la formule, puis remplace chaque longueur par son expression, entre parenthèses.'),
        R.liste(['Aire d’un rectangle : longueur × largeur.', 'Aire d’un losange : produit des diagonales, divisé par 2.', 'Longueur d’un demi-cercle : la moitié de 2 × π × rayon.']),
        R.p(['Exemple 1 : un rectangle a pour dimensions ', F('5+3k'), ' et ', F('2k−1'), '.']),
        R.lignes('A', ['(5+3k)(2k−1)', '10k−5+6k²−3k', '6k²+7k−5']),
        R.p(['Exemple 2 : un losange a pour diagonales ', F('3k+5'), ' et ', F('2k+4'), '.']),
        R.lignes('A', ['(3k+5)(2k+4)÷2', '(6k²+12k+10k+20)÷2', '3k²+11k+10']),
        R.p(['Exemple 3 : deux demi-cercles de rayons ', F('k'), ' et ', F('k+5'), '.']),
        R.lignes('L', ['πk+π(k+5)', 'πk+πk+5π', '2πk+5π']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
