/*
 * 4N2s2ex4.js — « Comparer (dénominateur multiple) »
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
    id: '4N2s2ex4',
    titre: 'Comparer (dénominateur multiple)',
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    // q.a et q.b : les fractions ; q.moins : un signe « − » est écrit devant chacune (question 6).
    tirer: function (numero, alea) {
      const R = alea.entier, meme = [1, 2, 5, 6, 9].indexOf(numero) >= 0, A = Math.abs;
      const t = MEP.fractions.jusqua(function () { const e = R(1, 99), f = R(2, 99); return [e, f, numero === 7 ? e : R(1, 99), meme ? f : R(numero === 7 ? 1 : 2, 99)]; }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3];
        if (e === f || g === h) return false;
        if (meme) return e !== g && 5 * A(e - g) < f;
        return f !== h && (numero === 7 || (f % h === 0 || h % f === 0) && 10 * A(e * h - g * f) < f * h);
      });
      const haut = numero === 5 || numero === 8 ? -1 : 1, bas = numero > 8 ? -1 : 1;
      return { a: [haut * t[0], bas * t[1]], b: [haut * t[2], bas * t[3]], moins: numero === 6 };
    },
    // Les fractions avec leur signe au numérateur.
    valeurs: function (q) { return [q.a, q.b].map(function (f) { return q.moins ? [-f[0], f[1]] : f; }); },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { const v = exo.valeurs(q); return MEP.fractions4N2.signe(v[0], v[1]); },
    deux: function (q, milieu) { const R = MEP.fractions4N2, m = q.moins ? '− ' : ''; return MEP.fractions.ensemble([m, R.fr(q.a), milieu + m, R.fr(q.b)]); },
    explication: function (q) {
      const R = MEP.fractions4N2, F = MEP.fractions, s = exo.solution(q), v = exo.valeurs(q), fin = [', donc ', exo.deux(q, ' ' + s + ' '), '.'];
      if (q.a[0] === q.b[0] && q.a[1] > 0 && q.a[0] > 0) return ['Les numérateurs sont égaux et les fractions sont positives : la plus grande est celle qui a le plus petit dénominateur. ' + R.n(q.a[1]) + ' ' + (s === '<' ? '>' : '<') + ' ' + R.n(q.b[1])].concat(fin);
      const D = R.ppcm([Math.abs(q.a[1]), Math.abs(q.b[1])]), x = v.map(function (f) { return R.avec(f, D); });
      const lignes = v.map(function (f, i) { const l = [F.ensemble([q.moins ? '− ' : '', R.fr(i ? q.b : q.a)])]; if (q.moins || f[1] !== D) l.push(R.fr(x[i])); return l.length > 1 ? R.chaine('', l) : null; }).filter(Boolean);
      return (lignes.length ? ['On écrit les fractions avec le même dénominateur positif : ', lignes[0]].concat(lignes[1] ? [' et ', lignes[1]] : [], '. On compare les numérateurs : ') : ['Les dénominateurs sont égaux et positifs, on compare les numérateurs : ']).concat(R.n(x[0][0]) + ' ' + s + ' ' + R.n(x[1][0])).concat(fin);
    },
    consigne: function (q) { return [MEP.fractions.p('Choisis le bon symbole pour comparer les deux fractions :'), MEP.html('p', { 'class': 'bilan' }, exo.deux(q, ' … '))]; },
    saisie: { type: 'choix', colonnes: 3, choix: [['<', '<'], ['>', '>'], ['=', '=']] },
    aide: function (zone) { MEP.fractions4N2.aideComparer(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
