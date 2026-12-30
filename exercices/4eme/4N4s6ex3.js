/*
 * 4N4s6ex3.js — « Développements complexes »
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
    id: '4N4s6ex3',
    titre: 'Développements complexes',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules'],
    remarques: { vide: 'Il faut compléter la dernière ligne !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', lettres: 'Tu as employé une lettre qui n’est pas dans l’énoncé !' },
    messages: { faux: 'Faux !', non_reduite: 'Il faut réduire le résultat final au maximum !', non_developpee: 'Il reste des parenthèses : il faut développer le résultat !' },
    tirer: function (numero, alea) {
      const l = alea.melange(alea.un([['a', 'b', 'c'], ['x', 'y', 'z']])), n = function () { return alea.entier(2, 9); };
      const lettres = l.slice(0, numero === 1 ? 2 : numero === 4 ? 3 : 1);
      const t = MEP.litteral.jusqua(function () { return { a: n(), b: n(), c: n(), d: n(), e: n() }; }, function (t) {
        const a = t.a, b = t.b, c = t.c, d = t.d, e = t.e;
        if (numero === 1) return Math.abs(b - a * c) > 1;
        if (numero === 2) return Math.abs(b - a * d) > 1 && a * c + b * d < 100;
        if (numero === 3) return Math.abs(a * b - c - b) > 1 && Math.abs(c - a * c - a * b) > 1 && Math.abs(c - a * c - a * b) < 100;
        if (numero === 4) return a * e + b * d < 100 && a + c * d < 100 && b + c * e < 100;
        return a * b * d < 100 && a * b * e + a * c * d < 100 && Math.abs(a * c * e - a * d) > 1;
      });
      return Object.assign({ numero: numero, lettres: lettres, nom: MEP.litteral.nom(alea, lettres) }, t);
    },
    lettres: function (q) { return q.lettres; },
    // Expression, puis étapes ; la dernière est la réponse.
    calcul: function (q) {
      const R = MEP.resultat4N4s5, P = R.plus, a = q.a, b = q.b, c = q.c, d = q.d, e = q.e, x = q.lettres[0], y = q.lettres[1], z = q.lettres[2], x2 = x + '²', x3 = x + '³';
      const deux = function (u, v) { return [u, v].sort().join(''); };
      if (q.numero === 1) return ['(' + a + x + '+' + b + ')(' + x + '+' + y + '−' + c + ')', a + x2 + '+' + a + deux(x, y) + '−' + a * c + x + '+' + b + x + '+' + b + y + '−' + b * c,
        a + x2 + '+' + a + deux(x, y) + P(b - a * c, x) + '+' + b + y + '−' + b * c];
      if (q.numero === 2) return ['(' + a + '−' + b + x + ')(' + c + x2 + '−' + d + x + '−1)', a * c + x2 + '−' + a * d + x + '−' + a + '−' + b * c + x3 + '+' + b * d + x2 + '+' + b + x,
        '−' + b * c + x3 + '+' + (a * c + b * d) + x2 + P(b - a * d, x) + '−' + a];
      if (q.numero === 3) return ['(' + x + '−1)(' + x + '+' + a + ')(' + b + x + '−' + c + ')', '(' + x2 + P(a - 1, x) + '−' + a + ')(' + b + x + '−' + c + ')',
        b + x3 + '−' + c + x2 + '+' + (a - 1) * b + x2 + '−' + (a - 1) * c + x + '−' + a * b + x + '+' + a * c, b + x3 + P(a * b - c - b, x2) + P(c - a * c - a * b, x) + '+' + a * c];
      if (q.numero === 4) return ['(' + a + x + '+' + b + y + '+' + c + z + ')(' + d + x + '+' + e + y + '+' + z + ')',
        a * d + x2 + '+' + a * e + deux(x, y) + '+' + a + deux(x, z) + '+' + b * d + deux(x, y) + '+' + b * e + y + '²+' + b + deux(y, z) + '+' + c * d + deux(x, z) + '+' + c * e + deux(y, z) + '+' + c + z + '²',
        a * d + x2 + '+' + b * e + y + '²+' + c + z + '²+' + (a * e + b * d) + deux(x, y) + '+' + (a + c * d) + deux(x, z) + '+' + (b + c * e) + deux(y, z)];
      return [a + '(' + b + x2 + '−' + c + x + '−1)(' + d + x + '−' + e + ')', '(' + a * b + x2 + '−' + a * c + x + '−' + a + ')(' + d + x + '−' + e + ')',
        a * b * d + x3 + '−' + a * b * e + x2 + '−' + a * c * d + x2 + '+' + a * c * e + x + '−' + a * d + x + '+' + a * e, a * b * d + x3 + '−' + (a * b * e + a * c * d) + x2 + P(a * c * e - a * d, x) + '+' + a * e];
    },
    attendu: function (q) { const c = exo.calcul(q); return c[c.length - 1]; },
    verifier: function (q, r) { return MEP.resultat4N4s5.juger(r.fin, exo.attendu(q), exo.lettres(q)); },
    fautes: function () { return ['fin']; },
    solution: function (q) { return { ligne: exo.calcul(q)[1], fin: exo.attendu(q) }; },
    explication: function (q) { return ['On multiplie chaque terme par chaque terme, puis on regroupe les termes semblables :', MEP.resultat4N4s5.lignes(q.nom, exo.calcul(q))]; },
    consigne: function (q, champ) {
      const R = MEP.resultat4N4s5, F = R.F, l = q.lettres.slice().sort(), n = q.nom + ' = ';
      const qui = l.length === 1 ? [F(l[0]), ' désigne un nombre quelconque.'] : l.length === 2 ? [F(l[0]), ' et ', F(l[1]), ' désignent deux nombres quelconques.'] : [F(l[0]), ', ', F(l[1]), ' et ', F(l[2]), ' désignent trois nombres quelconques.'];
      return [R.p(qui.concat(' Développe puis réduis :')), R.lignes(q.nom, [exo.calcul(q)[0]]), R.p('Tu peux te servir de cette ligne, qui ne sera pas évaluée. Sers-toi de ton brouillon si nécessaire !'), R.p([n, champ('ligne')]), R.p('Donne le résultat final réduit :'), R.p([n, champ('fin')])];
    },
    saisie: function (q) {
      const s = MEP.resultat4N4s5.saisie(q.lettres.slice().sort(), q.lettres.length === 1 ? ['³'] : [], 36);
      s.champs.ligne.max = 60;
      return s;
    },
    exemples: function (q) {
      const f = function (t) { return { ligne: '', fin: t }; }, c = exo.calcul(q), x = q.lettres[0], fin = exo.attendu(q);
      return [[f(c[c.length - 2]), 'non_reduite'], [f(c[0]), 'non_developpee'], [f(fin + '+'), 'ecriture'], [{ ligne: '3+', fin: fin }, 'juste'], [{ ligne: fin, fin: '' }, 'vide'], [f(fin.replace(x + '²', x)), 'faux']];
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.p('On distribue chaque terme du premier facteur à chaque terme du deuxième. Compte les produits pour n’en oublier aucun.'),
        R.p('Exemple 1 : 2 termes × 3 termes = 6 produits.'),
        R.lignes('G', ['(11−5k)(−k+3+2n)', '−11k+33+22n+5k²−15k−10kn', '5k²−26k−10kn+22n+33']),
        R.p('Exemple 2 : avec trois facteurs, on développe d’abord les deux premiers, on réduit, puis on multiplie par le troisième.'),
        R.lignes('H', ['(9k−2)(k+7)(3k+1)', '(9k²+61k−14)(3k+1)', '27k³+9k²+183k²+61k−42k−14', '27k³+192k²+19k−14']),
        R.p(['Rappel : ', F('k²×k = k³'), '. On ne regroupe que des termes qui ont exactement la même partie littérale.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
