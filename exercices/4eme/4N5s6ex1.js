/*
 * 4N5s6ex1.js — « Avec des carrés »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les termes en x² des deux membres sont égaux : l'équation se ramène au premier degré. Les cases « facultatif » ne sont pas évaluées.
  const exo = {
    id: '4N5s6ex1',
    titre: 'Avec des carrés',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'nombres-reels', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide', 'exercices/communs/4N5resolution', 'exercices/communs/4N5figures'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter la zone de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', resolue: 'Écris l’équation qui traduit le problème, sans la résoudre !', operation: 'Écris aussi l’opération devant le nombre !', inacheve: 'Tu n’as pas achevé la résolution avant de conclure : écris les étapes jusqu’à la valeur de l’inconnue !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const G = MEP.guide4N5, J = G.jusqua, S = MEP.resolution4N5.somme, e = function (min, max) { return alea.entier(min, max); }, x = MEP.ineg.lettre(alea), h = function () { return e(2, 9); };
      const deux = function (k, m, c) { return S([[k, x + '²'], [m, x], [c]]); }, un = function (m, c) { return S([[m, x], [c]]); };
      let q, E, g, d, n, k, cor, t;
      if (numero < 4) {
        let G2, D2;
        if (numero === 1) { q = J(function () { return { a: h(), b: h(), c: h(), d: h(), e: h(), f: h() }; }, function (u) { return u.a * u.d + u.b * u.c !== u.e; });
          E = '(' + un(q.a, q.b) + ')(' + un(q.c, q.d) + ')=' + q.a * q.c + x + '²+' + q.e + '(' + x + '−' + q.f + ')'; G2 = [q.a * q.c, q.a * q.d + q.b * q.c, q.b * q.d]; D2 = [q.a * q.c, q.e, -q.e * q.f]; }
        else if (numero === 2) { q = J(function () { return { a: h(), b: h(), c: h(), d: h(), e: h() }; }, function (u) { const m = u.b * u.c - u.a * u.d; return m !== u.e && Math.abs(m) > 1; });
          E = '(' + un(q.a, q.b) + ')(' + un(q.c, -q.d) + ')=' + x + '(' + un(q.a * q.c, q.e) + ')'; G2 = [q.a * q.c, q.b * q.c - q.a * q.d, -q.b * q.d]; D2 = [q.a * q.c, q.e, 0]; }
        else { q = J(function () { return { a: h(), b: h(), c: h(), d: h(), e: h(), f: h() }; }, function (u) { return u.a * u.c === u.d * u.f && u.a - u.b * u.c + u.d - u.e * u.f !== 0; });
          E = '(' + un(q.a, -q.b) + ')(' + un(q.c, 1) + ')=(' + un(q.d, q.e) + ')(' + un(q.f, -1) + ')'; G2 = [q.a * q.c, q.a - q.b * q.c, -q.b]; D2 = [q.d * q.f, q.e * q.f - q.d, -q.e]; }
        g = deux(G2[0], G2[1], G2[2]); d = deux(D2[0], D2[1], D2[2]); k = G2[1] - D2[1]; n = D2[2] - G2[2];
        cor = ['On développe et on réduit les deux membres : $' + g + '=' + d + '$.', 'On enlève $' + G2[0] + x + '²$ aux deux membres : $' + un(G2[1], G2[2]) + '=' + un(D2[1], D2[2]) + '$.'];
        t = { lignes: ['Développe et réduis les deux membres de l’équation $' + E + '$.', 'Tu peux écrire ici tes résultats (facultatif, non évalué) :', '{g} $=$ {d}', 'Résous ensuite cette équation, en pensant à simplifier. Écris ici la solution : $' + x + '=$ {s}'] };
      } else if (numero === 4) {
        q = J(function () { return { a: h(), b: e(1, 9), c: h(), d: e(1, 9), e: h(), f: e(1, 9) }; }, function (u) { u.m = u.d * u.e - u.c * u.f; u.k = u.m - 2 * u.a * u.b; u.n = u.b * u.b + u.d * u.f; return u.a * u.a === u.c * u.e && u.k > 0 && u.e * u.n > (u.f + 1) * u.k; });
        const c = un(q.a, q.b), L = un(q.c, q.d), l = un(q.e, -q.f), A = q.a * q.a;
        g = deux(A, 2 * q.a * q.b, q.b * q.b); d = deux(A, q.m, -q.d * q.f); k = q.k; n = q.n;
        cor = ['Aire du carré : $(' + c + ')(' + c + ')=' + g + '$.', 'Aire du rectangle : $(' + L + ')(' + l + ')=' + d + '$.', 'On enlève $' + A + x + '²$ aux deux membres : $' + un(2 * q.a * q.b, q.b * q.b) + '=' + un(q.m, -q.d * q.f) + '$.'];
        t = { figure: { dessin: ['carreRectangle', { c: c, L: L, l: l }] }, lignes: ['Pour quelle valeur de $' + x + '$ le rectangle et le carré ont-ils la même aire ?', 'La lettre $' + x + '$ désigne un nombre supérieur à $' + MEP.resolution4N5.quotient(q.f, q.e) + '$.', 'Tu peux écrire ici les deux aires, développées et réduites (facultatif, non évalué).', 'Aire du carré : {g}', 'Aire du rectangle : {d}', 'Conclusion : $' + x + '=$ {s}'] };
      } else {
        q = J(function () { return { a: h(), b: e(1, 99) }; }, function (u) { return u.b > u.a * u.a; });
        g = x + '²'; d = deux(1, 2 * q.a, q.a * q.a); k = 2 * q.a; n = q.b - q.a * q.a;
        cor = ['Aire du premier carré : $' + x + '²$. Aire du second : $(' + x + '+' + q.a + ')(' + x + '+' + q.a + ')=' + d + '$.', 'D’où $' + x + '²+' + q.b + '=' + d + '$. On enlève $' + x + '²$ aux deux membres : $' + q.b + '=' + un(k, q.a * q.a) + '$.'];
        t = { figure: { dessin: ['deuxCarres', { x: x, a: q.a, b: q.b }] }, lignes: ['Si on augmente le côté d’un carré de ' + q.a + ' cm, son aire augmente de ' + q.b + ' cm². Quel est le côté de ce carré ? On le note $' + x + '$, en centimètres.', 'Tu peux écrire ici les deux aires, développées et réduites (facultatif, non évalué).', 'Aire du premier carré : {g}', 'Aire du second carré : {d}', 'Conclusion : $' + x + '=$ {s}'] };
      }
      const s = MEP.resolution4N5.quotient(n, k);
      cor.push('On regroupe : $' + un(k, 0) + '=' + G.n(n) + '$' + (k === 1 ? '.' : ', donc $' + x + '=' + s + '$.'));
      return { lettres: [x], t: [Object.assign(t, { touches: ['²', '(', '×'], simple: true, touchesNombre: ',−/', cor: cor, champs: { g: { but: g, facultatif: true, max: 18, etiquette: 'Facultatif, première expression' }, d: { but: d, facultatif: true, max: 18, etiquette: 'Facultatif, seconde expression' }, s: { but: s, nombre: true, etiquette: 'Valeur de ' + x } } })] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('On développe avec la double distributivité : $(a+b)(c+d)=ac+ad+bc+bd$. Pour un carré : $(t+3)²=(t+3)(t+3)$.'), I.para('Exemple : $(2t+1)(t+10)=2t²+40$.'), I.liste(['On développe et on réduit : $2t²+20t+t+10=2t²+40$, soit $2t²+21t+10=2t²+40$.', 'Le terme $2t²$ est dans les deux membres : on l’enlève. Il reste $21t+10=40$.', 'On résout : $21t=30$, donc $t=30/21=10/7$.'], true));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
