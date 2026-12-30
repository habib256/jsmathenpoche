/*
 * 4N5s4ex3.js — « Âges »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Questions 1 à 4 : un même problème, étape par étape (partie.serie). Questions 5 à 10 : un problème par question.
  const exo = {
    id: '4N5s4ex3',
    titre: 'Âges',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'nombres-reels', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide', 'exercices/communs/4N5resolution'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter la zone de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', resolue: 'Écris l’équation qui traduit le problème, sans la résoudre !', operation: 'Écris aussi l’opération devant le nombre !', inacheve: 'Tu n’as pas achevé la résolution avant de conclure : écris les étapes jusqu’à la valeur de l’inconnue !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) {
      return MEP.guide4N5.jusqua(function () { const a = alea.entier(20, 39), b = alea.entier(2, 16); return { a: a, b: b, x: 2 * a - b }; }, function (q) { return q.x < 60; });
    },
    tirer: function (numero, alea, partie) {
      const J = MEP.guide4N5.jusqua, e = function (min, max) { return alea.entier(min, max); }, N = function (n, quoi) { return { but: String(n), nombre: true, etiquette: quoi }; };
      if (numero < 5) {
        const s = partie && partie.serie || exo.preparer(alea), a = s.a, b = s.b, x = s.x, c = 2 * (a - b), eq = 'x+' + b + '=2x−' + c;
        const debut = ['J’ai ' + a + ' ans de plus que mon fils. Dans ' + b + ' ans, j’aurai le double de son âge. Quel est mon âge et celui de mon fils ?'], suite = 'On note $x$ mon âge.';
        if (numero === 1) return { lettres: ['x'], t: [{ lignes: debut.concat(suite + ' Écris en fonction de $x$ l’âge de mon fils.', 'L’âge de mon fils : {f}'), touches: ['×', '('], champs: { f: { but: 'x−' + a, libre: true, max: 10, etiquette: 'Âge de mon fils' } }, cor: ['J’ai ' + a + ' ans de plus que mon fils, donc mon fils a ' + a + ' ans de moins que moi : son âge est $x−' + a + '$.'] }] };
        if (numero === 2) return { lettres: ['x'], t: [{ lignes: debut.concat(suite + ' Mon fils a donc $x−' + a + '$ ans.', 'Traduis le problème par une équation : {g} $=$ {d}'), touches: ['×', '('], equation: eq, champs: { g: { but: 'x+' + b, libre: true, max: 20, etiquette: 'Membre de gauche' }, d: { but: '2(x−' + a + '+' + b + ')', libre: true, max: 20, etiquette: 'Membre de droite' } },
          justes: [{ g: '2x−' + c, d: 'x+' + b }], exemples: [[{ g: 'x', d: String(x) }, 'resolue']], cor: ['Dans ' + b + ' ans, j’aurai $x+' + b + '$ ans et mon fils $x−' + a + '+' + b + '$ ans, soit $x−' + (a - b) + '$.', 'Mon âge sera le double du sien : $x+' + b + '=2(x−' + (a - b) + ')$, soit $' + eq + '$.'] }] };
        if (numero === 3) return { lettres: [], t: [{ resoudre: { e: eq, s: String(x) }, lignes: debut.concat(suite + ' Le problème se traduit par l’équation $x+' + b + '=2(x−' + (a - b) + ')$, soit $' + eq + '$.') }] };
        return { lettres: [], t: [{ lignes: debut.concat(suite + ' La résolution de l’équation donne $x=' + x + '$. Conclus.', 'J’ai {m} ans.', 'Mon fils a {f} ans.'), champs: { m: N(x, 'Mon âge'), f: N(x - a, 'Âge de mon fils') }, cor: ['J’ai ' + x + ' ans et mon fils a $' + x + '−' + a + '=' + (x - a) + '$ ans.', 'On vérifie : dans ' + b + ' ans, j’aurai ' + (x + b) + ' ans et mon fils ' + (x - a + b) + ' ans. C’est bien le double.'] }] };
      }
      let q, x, l, c, cor;
      if (numero === 5) { q = J(function () { return { a: e(20, 39), b: e(2, 16) }; }, function (t) { t.x = (t.a - 3 * t.b) / 2; return t.x > 3 && t.x % 1 === 0; }); x = q.x;
        l = ['Une mère a ' + q.a + ' ans et sa fille ' + q.b + ' ans.', 'Dans combien d’années la mère aura-t-elle le triple de l’âge de sa fille ?', 'Nombre d’années : {n}']; c = { n: N(x, 'Nombre d’années') };
        cor = ['On appelle $x$ le nombre d’années : la mère aura $' + q.a + '+x$ ans et sa fille $' + q.b + '+x$ ans.', 'On obtient l’équation $' + q.a + '+x=3(' + q.b + '+x)$, soit $' + q.a + '+x=' + 3 * q.b + '+3x$, donc $2x=' + 2 * x + '$ et $x=' + x + '$.', 'Dans ' + x + ' ans, la mère aura ' + (q.a + x) + ' ans et sa fille ' + (q.b + x) + ' ans.']; }
      else if (numero === 6) { q = J(function () { const t = { a: e(40, 69) }; t.b = e(20, t.a - 1); t.c = t.b > 20 ? e(2, t.b - 19) : 2; t.x = t.a - t.b - t.c; return t; }, function (t) { return t.x > 3 && t.a - t.b > 20 && t.b - t.c > 20 && t.x + t.a < 90; }); x = q.x;
        l = ['J’ai ' + q.a + ' ans, mon fils ' + q.b + ' ans et son fils ' + q.c + ' ans.', 'Dans combien d’années la somme de leurs âges sera-t-elle égale au mien ?', 'Nombre d’années : {n}']; c = { n: N(x, 'Nombre d’années') };
        cor = ['On appelle $x$ le nombre d’années : on veut $' + q.a + '+x=' + q.b + '+x+' + q.c + '+x$, soit $' + q.a + '+x=' + (q.b + q.c) + '+2x$.', 'Donc $x=' + q.a + '−' + (q.b + q.c) + '=' + x + '$.', 'Dans ' + x + ' ans, j’aurai ' + (q.a + x) + ' ans, mon fils ' + (q.b + x) + ' ans et son fils ' + (q.c + x) + ' ans.']; }
      else if (numero === 7) { q = J(function () { const t = { a: e(2, 16), b: e(3, 22), c: e(0, 79) }; t.x = (t.c - 2 * t.b - t.a) / 2; return t; }, function (t) { return t.a > t.x && t.x > 12 && t.x % 1 === 0; }); x = q.x;
        l = ['J’ai ' + q.a + ' ans de plus que ma cousine. Dans ' + q.b + ' ans, la somme de nos âges sera de ' + q.c + ' ans.', 'Quel est l’âge de ma cousine ?', 'L’âge de ma cousine : {n} ans']; c = { n: N(x, 'Âge de ma cousine') };
        cor = ['On appelle $x$ l’âge de ma cousine : mon âge est $x+' + q.a + '$. Dans ' + q.b + ' ans, elle aura $x+' + q.b + '$ ans et moi $x+' + (q.a + q.b) + '$ ans.', 'On obtient l’équation $x+' + q.b + '+x+' + (q.a + q.b) + '=' + q.c + '$, soit $2x+' + (q.a + 2 * q.b) + '=' + q.c + '$.', 'Donc $2x=' + 2 * x + '$ et $x=' + x + '$ : ma cousine a ' + x + ' ans.']; }
      else if (numero === 8) { q = J(function () { const t = { a: e(2, 16), b: e(3, 22), c: e(1, 79) }; t.x = (t.c + 2 * t.b + t.a) / 2; return t; }, function (t) { return t.x > t.a + t.b && t.x % 1 === 0; }); x = q.x;
        l = ['J’ai ' + q.a + ' ans de moins que ma tante. Il y a ' + q.b + ' ans, la somme de nos âges était de ' + q.c + ' ans.', 'Quel est l’âge de ma tante ?', 'L’âge de ma tante : {n} ans']; c = { n: N(x, 'Âge de ma tante') };
        cor = ['On appelle $x$ l’âge de ma tante : mon âge est $x−' + q.a + '$. Il y a ' + q.b + ' ans, elle avait $x−' + q.b + '$ ans et moi $x−' + (q.a + q.b) + '$ ans.', 'On obtient l’équation $x−' + q.b + '+x−' + (q.a + q.b) + '=' + q.c + '$, soit $2x−' + (q.a + 2 * q.b) + '=' + q.c + '$.', 'Donc $2x=' + 2 * x + '$ et $x=' + x + '$ : ma tante a ' + x + ' ans.']; }
      else if (numero === 9) { x = e(11, 16); q = 3 * x + 2;
        l = ['J’ai cette année le double de l’âge de mon frère. L’année prochaine, nous aurons à nous deux ' + q + ' ans.', 'Quel est mon âge et celui de mon frère ?', 'Mon âge : {m} ans', 'L’âge de mon frère : {f} ans']; c = { m: N(2 * x, 'Mon âge'), f: N(x, 'Âge de mon frère') };
        cor = ['On appelle $x$ l’âge de mon frère : mon âge est $2x$. L’année prochaine, il aura $x+1$ ans et moi $2x+1$ ans.', 'On obtient l’équation $x+1+2x+1=' + q + '$, soit $3x+2=' + q + '$, donc $3x=' + 3 * x + '$ et $x=' + x + '$.', 'Mon frère a ' + x + ' ans et j’ai ' + 2 * x + ' ans.']; }
      else { q = e(3, 22); x = q + 1;
        l = ['J’avais l’an dernier le double de l’âge de mon frère. La différence de nos âges est égale à ' + q + ' ans.', 'Quel est mon âge et celui de mon frère ?', 'Mon âge : {m} ans', 'L’âge de mon frère : {f} ans']; c = { m: N(2 * x - 1, 'Mon âge'), f: N(x, 'Âge de mon frère') };
        cor = ['On appelle $x$ l’âge de mon frère : mon âge est $x+' + q + '$. L’an dernier, il avait $x−1$ ans et moi $x+' + (q - 1) + '$ ans.', 'On obtient l’équation $x+' + (q - 1) + '=2(x−1)$, soit $x+' + (q - 1) + '=2x−2$, donc $x=' + x + '$.', 'Mon frère a ' + x + ' ans et j’ai $' + x + '+' + q + '=' + (2 * x - 1) + '$ ans.']; }
      return { lettres: [], t: [{ lignes: l, champs: c, cor: cor, simple: true }] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Pour résoudre un problème avec une équation :'), I.liste(['on choisit l’inconnue et on lui donne une lettre ;', 'on écrit les autres quantités du problème avec cette lettre ;', 'on traduit le problème par une équation ;', 'on résout l’équation ;', 'on conclut par une phrase, puis on vérifie avec l’énoncé.'], true));
      zone.append(I.para('Attention : dans 5 ans, tout le monde aura 5 ans de plus !'), I.para('Exemple : « Lou a 24 ans de moins que sa mère. Dans 4 ans, sa mère aura le triple de son âge. » On note $x$ l’âge de Lou : sa mère a $x+24$ ans. Dans 4 ans, Lou aura $x+4$ ans et sa mère $x+28$ ans.'), I.para('L’équation est $x+28=3(x+4)$, soit $x+28=3x+12$, donc $2x=16$ et $x=8$. Lou a 8 ans et sa mère 32 ans.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
