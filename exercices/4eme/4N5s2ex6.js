/*
 * 4N5s2ex6.js — « Fractions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Une seule équation pour tout l'exercice (partie.serie) : x/a + b/c = −(d/e)x + f. Les fractions égales à la fraction attendue sont acceptées.
  const exo = {
    id: '4N5s2ex6',
    titre: 'Fractions',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', ecriture: 'Il faut écrire un nombre entier dans chaque case !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', zero: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Correct, mais ta fraction n’est pas simplifiée !' },
    messages: { faux: 'Faux !', non_reduite: 'Faux ! Il faut réduire ta réponse !' },
    preparer: function (alea) {
      const G = MEP.guide4N5, e = function () { return alea.entier(2, 9); }, p = G.pgcd, ppcm = function (u, v) { return u * v / p(u, v); };
      const q = G.jusqua(function () {
        const s = { a: e(), b: e(), c: e(), d: e(), e: e(), f: e() };
        s.pm = ppcm(s.a, s.e); s.ppm = ppcm(s.pm, s.c); s.k = s.pm / s.a + s.d * s.pm / s.e; s.m = s.f * s.c - s.b;
        const n = s.m * s.pm, d = s.c * s.k, g = p(n, d);
        s.rn = n / g; s.rd = d / g;
        return s;
      }, function (s) { return s.ppm !== s.a && s.ppm < 100 && s.a !== s.e && s.rn > 0 && s.rn < 100 && s.rd > 1 && s.rd < 100 && p(s.b, s.c) === 1 && p(s.d, s.e) === 1; });
      q.x = MEP.ineg.lettre(alea);
      return q;
    },
    tirer: function (numero, alea, partie) {
      const s = partie && partie.serie || exo.preparer(alea), x = s.x, a = s.a, b = s.b, c = s.c, d = s.d, e = s.e, f = s.f, k = s.k, pm = s.pm, m = s.m, P = s.ppm, K = k * P / pm, A = P / a, B = b * P / c, D = d * P / e, F = f * P;
      const E = function (but) { return { but: String(but), fraction: true, max: 5 }; }, R = function (n, dd, but, simple) { return { n: n, d: dd, but: but, simple: simple }; };
      const xa = x + '/' + a, dx = '(' + d + x + ')/' + e, bc = b + '/' + c, kx = '(' + k + x + ')/' + pm, eq = '$' + xa + '+' + bc + '=−' + dx + '+' + f + '$';
      const E1 = '$' + xa + '+' + dx + '+' + bc + '=' + f + '$', E2 = '$' + kx + '+' + bc + '=' + f + '$', E3 = '$' + kx + '=' + f + '−' + bc + '$', E4 = '$' + kx + '=' + m + '/' + c + '$', res = s.rn + '/' + s.rd;
      const sur = '$(' + A + x + ')/' + P + '+' + B + '/' + P + '=−(' + D + x + ')/' + P + '+' + F + '/' + P + '$', seule = '$' + A + x + '+' + B + '=−' + D + x + '+' + F + '$';
      let t;
      if (numero === 1) t = { lignes: ['Pour résoudre l’équation ' + eq + ', on peut ajouter $' + dx + '$ aux deux membres de l’équation, afin de supprimer le terme en $' + x + '$ dans le membre de droite.', 'Complète :', '$' + xa + '+({n1}' + x + ')/({d1})+' + bc + '=−' + dx + '+({n2}' + x + ')/({d2})+' + f + '$'],
        champs: { n1: E(d), d1: E(e), n2: E(d), d2: E(e) }, fractions: [R(['n1'], ['d1'], [d, e]), R(['n2'], ['d2'], [d, e])], cor: ['On ajoute $' + dx + '$ à chaque membre : $' + xa + '+' + dx + '+' + bc + '=−' + dx + '+' + dx + '+' + f + '$.'] };
      else if (numero === 2) t = { lignes: ['L’équation ' + eq + ' est donc ramenée à ' + E1 + '.', 'Réduis au même dénominateur les fractions $' + xa + '$ et $' + dx + '$, puis ajoute-les, afin de simplifier l’écriture de l’équation :', '$({n}' + x + ')/' + pm + '+' + bc + '=' + f + '$'],
        champs: { n: E(k) }, fractions: [R(['n'], [], [k, 1])], cor: ['On écrit : $' + xa + '+' + dx + '=(' + pm / a + x + ')/' + pm + '+(' + d * pm / e + x + ')/' + pm + '=' + kx + '$.', 'On obtient ' + E2 + '.'] };
      else if (numero === 3) t = { lignes: ['L’équation ' + eq + ' a conduit à ' + E1 + ', puis à ' + E2 + '.', 'On enlève maintenant $({n1})/({d1})$ aux deux membres de l’équation, afin d’isoler le terme en $' + x + '$ dans le membre de gauche :', '$' + kx + '+' + bc + '−({n2})/({d2})=' + f + '−({n3})/({d3})$'],
        champs: { n1: E(b), d1: E(c), n2: E(b), d2: E(c), n3: E(b), d3: E(c) }, fractions: [1, 2, 3].map(function (i) { return R(['n' + i], ['d' + i], [b, c]); }), cor: ['On enlève $' + bc + '$ à chaque membre : $' + kx + '+' + bc + '−' + bc + '=' + f + '−' + bc + '$.'] };
      else if (numero === 4) t = { lignes: ['L’équation ' + eq + ' a conduit à ' + E2 + ', puis à ' + E3 + '.', 'Réduis au même dénominateur ' + f + ' et $' + bc + '$, afin de simplifier l’écriture de l’équation :', '$' + kx + '=({n})/' + c + '$'],
        champs: { n: E(m) }, fractions: [R(['n'], [], [m, 1])], cor: ['On écrit : $' + f + '−' + bc + '=' + f * c + '/' + c + '−' + bc + '=' + m + '/' + c + '$.', 'On obtient ' + E4 + '.'] };
      else if (numero === 5) t = { lignes: ['L’équation ' + eq + ' a conduit à ' + E3 + ', et finalement à ' + E4 + '.', 'Pour trouver $' + x + '$, on divise le membre de droite par le nombre qui multiplie $' + x + '$. Complète :', '$' + x + '=' + m + '/' + c + '÷({n})/({d})$'],
        champs: { n: E(k), d: E(pm) }, fractions: [R(['n'], ['d'], [k, pm])], cor: ['On a $' + kx + '=' + k + '/' + pm + '×' + x + '$ : on divise les deux membres par $' + k + '/' + pm + '$.', 'Ainsi : $' + x + '=' + m + '/' + c + '÷' + k + '/' + pm + '$.'] };
      else if (numero === 6) t = { lignes: ['L’équation ' + eq + ' a conduit à ' + E4 + ', puis à $' + x + '=' + m + '/' + c + '÷' + k + '/' + pm + '$.', 'D’où : $' + x + '=({n1})/({d1})×({n2})/({d2})$', 'Soit, sous la forme d’une fraction simplifiée : $' + x + '=({n3})/({d3})$'],
        champs: { n1: E(m), d1: E(c), n2: E(pm), d2: E(k), n3: E(s.rn), d3: E(s.rd) }, fractions: [R(['n1', 'n2'], ['d1', 'd2'], [s.rn, s.rd]), R(['n3'], ['d3'], [s.rn, s.rd], true)],
        cor: ['Diviser par une fraction, c’est multiplier par son inverse : $' + x + '=' + m + '/' + c + '×' + pm + '/' + k + '$.', 'Soit, après simplification, $' + x + '=' + res + '$.'], exemples: [[{ n1: String(m), d1: String(c), n2: String(pm), d2: String(k), n3: String(2 * s.rn), d3: String(2 * s.rd) }, 'non_simplifie']] };
      else if (numero === 7) t = { lignes: ['Voici une autre méthode pour résoudre l’équation ' + eq + '.', 'Réduis tous les termes de l’équation au même dénominateur ' + P + '. Complète :', '$({n1}' + x + ')/' + P + '+({n2})/' + P + '=−({n3}' + x + ')/' + P + '+({n4})/' + P + '$'],
        champs: { n1: E(A), n2: E(B), n3: E(D), n4: E(F) }, fractions: [R(['n1'], [], [A, 1]), R(['n2'], [], [B, 1]), R(['n3'], [], [D, 1]), R(['n4'], [], [F, 1])], cor: ['On obtient ' + sur + '.', 'Par exemple : $' + bc + '=(' + b + '×' + P / c + ')/(' + c + '×' + P / c + ')=' + B + '/' + P + '$.'] };
      else if (numero === 8) t = { echange: ['g', 'd'], lignes: ['L’équation ' + eq + ' s’écrit ' + sur + '.', 'Écris une équation qui a la même solution, mais qui ne contient plus de dénominateur :', '{g} $=$ {d}'],
        champs: { g: { but: A + x + '+' + B, max: 9 }, d: { but: '−' + D + x + '+' + F, max: 9 } }, cor: ['On multiplie les deux membres par ' + P + ' : ' + seule + '.'] };
      else if (numero === 9) t = { lignes: ['L’équation ' + eq + ' s’écrit ' + seule + '.', 'On ajoute $' + D + x + '$ aux deux membres : $ {n1}' + x + '+' + B + '=' + F + '$', 'On enlève {n2} aux deux membres : $' + K + x + '=$ {n3}'.replace('$' + K + x + '=$', 'on obtient alors une équation dont le membre de droite est, une fois réduit,')],
        champs: { n1: E(K), n2: E(B), n3: E(F - B) }, fractions: [R(['n1'], [], [K, 1]), R(['n2'], [], [B, 1]), R(['n3'], [], [F - B, 1])], cor: ['On ajoute $' + D + x + '$ : $' + A + x + '+' + D + x + '+' + B + '=' + F + '$, soit $' + K + x + '+' + B + '=' + F + '$.', 'On enlève ' + B + ' : $' + K + x + '=' + F + '−' + B + '$, soit $' + K + x + '=' + (F - B) + '$.'] };
      else t = { lignes: ['L’équation ' + eq + ' s’écrit $' + K + x + '=' + (F - B) + '$.', 'Donne la solution sous la forme d’une fraction simplifiée : $' + x + '=({n})/({d})$'], champs: { n: E(s.rn), d: E(s.rd) }, fractions: [R(['n'], ['d'], [s.rn, s.rd], true)],
        cor: ['On divise les deux membres par ' + K + ' : $' + x + '=' + (F - B) + '/' + K + '$' + (s.rd === K ? '.' : ', soit $' + x + '=' + res + '$ après simplification.')], exemples: [[{ n: String(2 * s.rn), d: String(2 * s.rd) }, 'non_simplifie'], [{ n: '1', d: '0' }, 'zero']] };
      return { lettres: numero === 8 ? [x] : [], t: [t] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Exemple : $x/20+1/12=−x/15+2$.'), I.para('Première méthode : on regroupe les termes en $x$, puis on calcule avec les fractions.'), I.liste(['On ajoute $x/15$ : $x/20+x/15+1/12=2$, soit $(7x)/60+1/12=2$.', 'On enlève $1/12$ : $(7x)/60=23/12$.', 'On divise par $7/60$ : $x=23/12×60/7=115/7$.']),
        I.para('Seconde méthode : on réduit tous les termes au même dénominateur, puis on le supprime en multipliant les deux membres par ce nombre.'), I.liste(['Avec le dénominateur 60 : $(3x)/60+5/60=−(4x)/60+120/60$.', 'On multiplie par 60 : $3x+5=−4x+120$.', 'On résout : $7x=115$, donc $x=115/7$.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
