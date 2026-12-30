/*
 * 4N5s2ex5.js — « Développements, simplification »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // partie.serie : a(bx−c)−(1−dx) = e−f(x−g) (questions 1 à 4), a(bx−c)−(d−ex) = d−f(−gx+h) avec e = fg et ac = fh (5 à 8), a(bx−c) = a(dx−c) (9 et 10).
  const exo = {
    id: '4N5s2ex5',
    titre: 'Développements, simplification',
    essais: 2,
    modules: ['champs', 'choix', 'zones', 'nombres', 'expressions', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter les deux zones de saisie !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !',
      partiel: 'C’est correct mais tu n’as pas effectué toutes les simplifications possibles !' },
    messages: { faux: 'Faux !', effectue: 'Faux ! Il ne t’est pas demandé de réduire lors de cette étape !', non_reduite: 'Faux ! Il t’est demandé de réduire lors de cette étape !', un_cote: 'Faux ! Le même terme doit être supprimé dans les deux membres !' },
    preparer: function (alea) {
      const J = MEP.guide4N5.jusqua, e = function () { return alea.entier(2, 9); }, l = alea.melange(['a', 'b', 'c', 'x', 'y', 'z']);
      const u = J(function () { const q = { a: e(), b: e(), c: e(), d: e(), e: e(), f: e(), g: e() }; q.k = q.a * q.b + q.d + q.f; q.m = q.e + q.f * q.g + q.a * q.c + 1; return q; }, function (q) { return q.m % q.k === 0 && q.m !== q.k; });
      const v = J(function () { const q = { a: e(), b: e(), c: e(), d: alea.entier(8, 15), f: e(), g: e(), h: e() }; q.e = q.f * q.g; return q; }, function (q) { const ab = q.a * q.b; return ab !== q.e && q.a * q.c === q.f * q.h && q.a * q.c !== q.d && 2 * q.d % ab === 0 && 2 * q.d !== ab; });
      const w = J(function () { return { a: e(), b: e(), c: e(), d: e() }; }, function (q) { return Math.abs(q.b - q.d) > 1; });
      u.x = l[0]; v.x = l[1]; w.x = l[2];
      return [u, v, w];
    },
    tirer: function (numero, alea, partie) {
      const s = partie && partie.serie || exo.preparer(alea), G = MEP.guide4N5, q = s[numero < 5 ? 0 : numero < 9 ? 1 : 2], x = q.x, a = q.a, b = q.b, c = q.c, d = q.d, e = q.e, f = q.f, g = q.g, h = q.h;
      const C = function (but, forme) { return { but: String(but), max: 18, forme: forme || 'reduite' }; }, deux = ['g', 'd'], egal = '{g} $=$ {d}', ab = a * b;
      const eq = '$' + (numero < 5 ? a + '(' + b + x + '−' + c + ')−(1−' + d + x + ')=' + e + '−' + f + '(' + x + '−' + g + ')' : numero < 9 ? a + '(' + b + x + '−' + c + ')−(' + d + '−' + e + x + ')=' + d + '−' + f + '(−' + g + x + '+' + h + ')' : a + '(' + b + x + '−' + c + ')=' + a + '(' + d + x + '−' + c + ')') + '$';
      const sans = numero < 5 ? [ab + x + '−' + a * c + '−1+' + d + x, e + '−' + f + x + '+' + f * g] : [ab + x + '−' + a * c + '−' + d + '+' + e + x, d + '+' + f * g + x + '−' + f * h];
      const lesDeux = '$' + sans[0] + '=' + sans[1] + '$', red = [(ab + d) + x + '−' + (a * c + 1), (e + f * g) + '−' + f + x], t1 = { messages: { non_reduite: 'Faux ! Développe complètement chaque membre, sans parenthèses ni signes × !' } };
      let t;
      if (numero === 1 || numero === 5) t = Object.assign({ plus: true, echange: deux, lignes: ['Soit l’équation ' + eq + '.', 'Supprime les parenthèses dans les deux membres de cette équation, sans réduire :', egal],
        champs: { g: C(sans[0], 'termes'), d: C(sans[1], 'termes') }, cor: ['On développe chaque produit, puis on supprime les parenthèses précédées du signe −, en changeant les signes.', 'On obtient : ' + lesDeux + '.'] }, t1);
      else if (numero === 2) t = { echange: deux, lignes: ['L’équation ' + eq + ' s’écrit ' + lesDeux + '.', 'Réduis les deux membres de cette équation :', egal], champs: { g: C(red[0]), d: C(red[1]) }, cor: ['On regroupe les termes en $' + x + '$ et les nombres : $' + red[0] + '=' + red[1] + '$.'] };
      else if (numero === 3) t = { echange: deux, lignes: ['L’équation ' + eq + ' s’écrit $' + red[0] + '=' + red[1] + '$.', 'On ajoute $' + f + x + '$ et ' + (a * c + 1) + ' aux deux membres. Réduis l’équation obtenue :', egal], champs: { g: C(q.k + x), d: C(q.m) },
        cor: ['À gauche : $' + red[0] + '+' + f + x + '+' + (a * c + 1) + '=' + q.k + x + '$.', 'À droite : $' + red[1] + '+' + f + x + '+' + (a * c + 1) + '=' + q.m + '$.', 'On obtient : $' + q.k + x + '=' + q.m + '$.'] };
      else if (numero === 4) t = { lignes: ['L’équation ' + eq + ' s’écrit $' + q.k + x + '=' + q.m + '$.', 'En divisant chaque membre par ' + q.k + ', on obtient $' + x + '=' + q.m + '/' + q.k + '$.', 'Conclusion : la solution de l’équation est {s}.'], champs: { s: Object.assign(C(q.m / q.k), { max: 5 }) }, messages: { non_reduite: 'Faux ! Termine le calcul !' }, cor: ['On calcule $' + q.m + '/' + q.k + '=' + q.m / q.k + '$ : la solution est ' + q.m / q.k + '.'] };
      else if (numero === 6) t = { lignes: ['L’équation ' + eq + ' s’écrit ' + lesDeux + '.', 'Si une équation comporte un même terme dans chaque membre, on peut simplifier par ce terme : on enlève la même quantité des deux côtés. C’est le cas ici !', 'Touche, dans les deux membres, tous les termes par lesquels on peut simplifier :', '{zones}'],
        zones: { texte: sans[0] + '=' + sans[1], nombre: 7, but: '1 3 5 6', partiel: ['1 6', '3 5'], opposes: ['2', '4'], exemples: [[{ zones: '1 6' }, 'partiel'], [{ zones: '3 5' }, 'partiel'], [{ zones: '2 4' }, 'opposes'], [{ zones: '1 2 3 4 5 6' }, 'opposes'], [{ zones: '1 3' }, 'faux'], [{ zones: '0 5' }, 'faux']] },
        messages: { opposes: 'Holà ! Tu ne peux pas ajouter ' + d + ' à gauche et enlever ' + d + ' à droite !' }, cor: ['Le terme $−' + a * c + '$ est dans les deux membres, et le terme $+' + e + x + '$ aussi : on les supprime.', 'Il reste $' + ab + x + '−' + d + '=' + d + '$. Attention : $−' + d + '$ et $' + d + '$ ne sont pas le même terme.'] };
      else if (numero === 7) t = { echange: deux, lignes: ['L’équation ' + eq + ' s’écrit $' + ab + x + '−' + d + '=' + d + '$ après simplification.', 'On ajoute ' + d + ' aux deux membres. Réduis l’équation obtenue :', egal], champs: { g: C(ab + x), d: C(2 * d) }, cor: ['On ajoute ' + d + ' : $' + ab + x + '−' + d + '+' + d + '=' + d + '+' + d + '$, soit $' + ab + x + '=' + 2 * d + '$.'] };
      else if (numero === 8) t = { lignes: ['L’équation ' + eq + ' s’écrit $' + ab + x + '=' + 2 * d + '$.', 'En divisant chaque membre par ' + ab + ', on obtient $' + x + '=' + 2 * d + '/' + ab + '$.', 'Conclusion : la solution de l’équation est {s}.'], champs: { s: Object.assign(C(2 * d / ab), { max: 5 }) }, messages: { non_reduite: 'Faux ! Termine le calcul !' }, cor: ['On calcule $' + 2 * d + '/' + ab + '=' + 2 * d / ab + '$ : la solution est ' + 2 * d / ab + '.'] };
      else if (numero === 9) return { lettres: [x], t: [{ echange: deux, lignes: ['Soit l’équation ' + eq + '.', 'Les deux membres sont des produits qui ont le même facteur ' + a + '. On peut simplifier l’équation en divisant chaque membre par ce facteur, différent de 0.', 'Écris l’équation obtenue :', egal], champs: { g: C(b + x + '−' + c), d: C(d + x + '−' + c) },
        cor: ['On divise les deux membres par ' + a + ' : $' + b + x + '−' + c + '=' + d + x + '−' + c + '$.'] },
        { lignes: ['L’équation ' + eq + ' s’écrit $' + b + x + '−' + c + '=' + d + x + '−' + c + '$.', 'Touche, dans les deux membres, le terme par lequel on peut simplifier :', '{zones}'],
          zones: { texte: b + x + '−' + c + '=' + d + x + '−' + c, nombre: 4, but: '1 3', partiel: [], opposes: ['0', '2'], exemples: [[{ zones: '0 2' }, 'opposes'], [{ zones: '1' }, 'un_cote'], [{ zones: '3' }, 'un_cote'], [{ zones: '0 3' }, 'faux'], [{ zones: '0 1 2 3' }, 'opposes']], seul: ['1', '3'] },
          messages: { opposes: 'Holà ! Tu ne peux pas enlever ' + b + x + ' à gauche et enlever ' + d + x + ' à droite !' }, cor: ['Le terme $−' + c + '$ est dans les deux membres : on le supprime. Il reste $' + b + x + '=' + d + x + '$.'] }] };
      else t = { lignes: ['L’équation ' + eq + ' s’écrit $' + b + x + '=' + d + x + '$.', 'Trouve la solution de cette équation. $' + x + '=$ {s}'], champs: { s: Object.assign(C('0'), { max: 5 }) }, messages: { non_reduite: 'Faux ! Termine le calcul !' },
        cor: ['On enlève $' + (b > d ? d : b) + x + '$ aux deux membres : $' + (b > d ? (b - d) + x + '=0' : '0=' + (d - b) + x) + '$.', 'Donc $' + x + '=0$ : la solution est 0.'] };
      if (numero === 1) t.exemples = [[{ g: ab + x + '−' + (a * c + 1) + '+' + d + x, d: sans[1] }, 'effectue'], [{ g: red[0], d: red[1] }, 'effectue']];
      return { lettres: [x], t: [t] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Avant de résoudre une équation, on développe et on simplifie ses deux membres. Exemple avec l’équation $10(t−3)−(20−t)=t−60$ :'), I.liste([
        'On supprime les parenthèses : $10t−30−20+t=t−60$. Un signe − devant une parenthèse change tous les signes qu’elle contient.', 'Le terme $+t$ est dans les deux membres : on l’enlève des deux côtés, $10t−30−20=−60$.', 'On réduit : $10t−50=−60$.', 'On ajoute 50 aux deux membres : $10t=−10$.', 'On divise par 10 : $t=−1$.'], true),
      I.para('Deux termes ne se simplifient que s’ils ont le même signe : $−20$ et $+20$ sont différents.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
