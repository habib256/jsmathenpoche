/*
 * 4N2s7ex1.js — « Fraction solution »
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
    id: '4N2s7ex1',
    titre: 'Fraction solution',
    questions: 5,
    essais: 1,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Choisis « Vrai » ou « Faux » !' },
    messages: { faux: 'Non !' },
    saisie: { type: 'choix', colonnes: 2, choix: [['vrai', 'Vrai'], ['faux', 'Faux']] },

    // Deux équations vraies et une fausse dans les trois premières questions, une de chaque dans les deux dernières.
    preparer: function (alea) { return alea.melange([true, true, false]).concat(alea.melange([true, false])); },
    // Équation (a/b)x ± c/d = e/f, ou (a/b)x ± c/d = (e/f)x ± g/h ; m/n : la fraction proposée.
    membres: function (v, s) {
      const E = MEP.etapes4N2, x = [v.m, v.n], cote = function (k, t) { return E.somme(E.produit(k, x), s, t); };
      return [cote([v.a, v.b], [v.c, v.d]), v.h ? cote([v.e, v.f], [v.g, v.h]) : [v.e, v.f]];
    },
    tirer: function (numero, alea, partie) {
      const D = MEP.divisions4N2, E = MEP.etapes4N2, vrai = partie.serie[numero - 1], r = function () { return alea.entier(2, 11); }, k = numero > 3;
      let v, s, bon;
      do {
        s = alea.un(['+', '−']);
        v = { a: r(), b: r(), c: r(), d: r(), e: r(), f: r() };
        if (k) { v.g = r(); v.h = r(); }
        const S = s === '+' ? 1 : -1, a = v.a, b = v.b, c = v.c, d = v.d, e = v.e, f = v.f, g = v.g, h = v.h;
        bon = a !== b && (!k || e !== f);
        if (vrai) {
          const m = k ? S * (d * g - c * h) * b * f : b * e * d - S * c * f * b, n = k ? d * h * (a * f - e * b) : a * d * f;
          bon = bon && m > 0 && n > 0;
          if (bon) { const x = D.reduire([m, n]); v.m = x[0]; v.n = x[1]; bon = x[1] !== 1 && x[0] < (k ? 12 : 10) && x[1] < 12; }
        } else {
          const x = D.reduire([r(), r()]);
          v.m = x[0]; v.n = x[1];
          if (bon && x[1] !== 1) { const l = exo.membres(v, s).map(E.valeur), e2 = D.reduire([l[0][0] * l[1][1] - l[1][0] * l[0][1], l[0][1] * l[1][1]]); bon = e2[0] !== 0 && 5 * Math.abs(e2[0]) < e2[1]; } else bon = false;
        }
      } while (!bon);
      ['ab', 'cd', 'ef', 'gh'].forEach(function (p) { if (!v[p[0]]) return; const x = D.reduire([v[p[0]], v[p[1]]]); v[p[0]] = x[0]; v[p[1]] = x[1]; });
      return { numero: numero, vrai: vrai, l: alea.un(['a', 'b', 'c', 'x', 'y', 'z']), s: s, v: v };
    },
    equation: function (q) {
      const t = function (n, d) { return MEP.divisions4N2.simple([n, d]); }, v = q.v;
      return t(v.a, v.b) + q.l + q.s + t(v.c, v.d) + '=' + t(v.e, v.f) + (v.h ? q.l + q.s + t(v.g, v.h) : '');
    },
    consigne: function (q) { const D = MEP.divisions4N2; return [MEP.html('p', {}, ['La fraction ', D.ensemble(q.v.m + '/' + q.v.n), ' est solution de l’équation :']), D.bloc(exo.equation(q))]; },
    verifier: function (q, r) { return !r ? 'vide' : r === (q.vrai ? 'vrai' : 'faux') ? 'juste' : 'faux'; },
    solution: function (q) { return q.vrai ? 'vrai' : 'faux'; },
    exemples: function (q) { return [[q.vrai ? 'faux' : 'vrai', 'faux']]; },
    explication: function (q) {
      const D = MEP.divisions4N2, E = MEP.etapes4N2, m = exo.membres(q.v, q.s), x = function () { return D.ensemble(q.v.m + '/' + q.v.n); };
      const suite = function (nom, t) { const l = E.suite(t).filter(function (e, i, a) { return !i || i === a.length - 1 || i === 1; }); return D.p([nom + ' : ', D.ensemble(l.join('='))]); };
      return [D.p(['On remplace ' + q.l + ' par ', x(), ' dans chaque membre.']), suite('Membre de gauche', m[0]), q.v.h ? suite('Membre de droite', m[1]) : D.p(['Membre de droite : ', D.ensemble(D.simple(m[1]))]),
        D.p(q.vrai ? ['Les deux membres sont égaux : ', x(), ' est solution de l’équation.'] : ['Les deux membres ne sont pas égaux : ', x(), ' n’est pas solution de l’équation.'])];
    },
    aide: function (zone) {
      const D = MEP.divisions4N2, e = D.ensemble, p = D.p;
      zone.append(p('Un nombre est solution d’une équation si, quand on remplace la lettre par ce nombre, les deux membres sont égaux.'),
        p(['Par exemple, ', e('3/13'), ' est-il solution de l’équation ', e('2t+1/13=7/13'), ' ? On remplace t par ', e('3/13'), ' dans le membre de gauche :']),
        p([e('2×3/13+1/13=6/13+1/13=7/13'), '. Les deux membres sont égaux, donc ', e('3/13'), ' est solution de cette équation.']),
        p('Si la lettre est dans les deux membres, calcule chaque membre séparément, puis compare les deux résultats.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
