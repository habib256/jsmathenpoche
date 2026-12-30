/*
 * 4N5s4ex1.js — « Exemples de base »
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
    id: '4N5s4ex1',
    titre: 'Exemples de base',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'nombres-reels', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide', 'exercices/communs/4N5resolution'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter la zone de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', resolue: 'Écris l’équation qui traduit le problème, sans la résoudre !', operation: 'Écris aussi l’opération devant le nombre !', inacheve: 'Tu n’as pas achevé la résolution avant de conclure : écris les étapes jusqu’à la valeur de l’inconnue !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) {
      const q = MEP.guide4N5.jusqua(function () { const x = alea.entier(10, 30); return { x: x, a: alea.entier(2, x - 9), b: alea.entier(2, 7) }; }, function (t) { return t.b * t.x < 100 && t.a < t.x; });
      q.total = 2 * q.x - q.a + q.b * q.x;
      return q;
    },
    tirer: function (numero, alea, partie) {
      const G = MEP.guide4N5, J = G.jusqua, e = function (min, max) { return alea.entier(min, max); }, N = function (n, quoi) { return { but: String(n).replace('.', ',').replace('-', '−'), nombre: true, etiquette: quoi || 'Réponse' }; }, d = function (n) { return String(n / 10).replace('.', ','); };
      if (numero < 5) {
        const s = partie && partie.serie || exo.preparer(alea), a = s.a, b = s.b, x = s.x, T = s.total, k = b + 2;
        const debut = ['Matthieu a ' + a + ' billes de plus que Pierre, mais ' + b + ' fois moins de billes que Brian. Ils ont à eux trois ' + T + ' billes. Combien chacun a-t-il de billes ?'], suite = 'On note $x$ le nombre de billes de Matthieu.';
        if (numero === 1) return { lettres: ['x'], t: [{ lignes: debut.concat(suite + ' Écris en fonction de $x$ le nombre de billes de Pierre et celui de Brian.', 'Nombre de billes de Pierre : {p}', 'Nombre de billes de Brian : {b}'), touches: ['×', '('], champs: { p: { but: 'x−' + a, libre: true, max: 10, etiquette: 'Billes de Pierre' }, b: { but: b + 'x', libre: true, max: 10, etiquette: 'Billes de Brian' } },
          cor: ['Matthieu a ' + a + ' billes de plus que Pierre, donc Pierre en a ' + a + ' de moins que Matthieu : $x−' + a + '$.', 'Matthieu en a ' + b + ' fois moins que Brian, donc Brian en a ' + b + ' fois plus que Matthieu : $' + b + 'x$.'] }] };
        if (numero === 2) return { lettres: ['x'], t: [{ lignes: debut.concat(suite + ' Pierre a donc $x−' + a + '$ billes et Brian $' + b + 'x$ billes.', 'Traduis le problème par une équation : {g} $=$ {d}'), touches: ['×', '('], equation: k + 'x−' + a + '=' + T, champs: { g: { but: 'x+x−' + a + '+' + b + 'x', libre: true, max: 20, etiquette: 'Membre de gauche' }, d: { but: String(T), libre: true, max: 20, etiquette: 'Membre de droite' } },
          justes: [{ g: k + 'x−' + a, d: String(T) }, { g: String(T), d: 'x+(x−' + a + ')+' + b + 'x' }], exemples: [[{ g: 'x', d: String(x) }, 'resolue']], cor: ['Ils ont ' + T + ' billes à eux trois : $x+x−' + a + '+' + b + 'x=' + T + '$, soit $' + k + 'x−' + a + '=' + T + '$.'] }] };
        if (numero === 3) return { lettres: [], t: [{ resoudre: { e: k + 'x−' + a + '=' + T, s: String(x) }, lignes: debut.concat(suite + ' Le problème se traduit par l’équation $' + k + 'x−' + a + '=' + T + '$.') }] };
        return { lettres: [], t: [{ lignes: debut.concat(suite + ' La résolution de l’équation donne $x=' + x + '$. Conclus.', 'Matthieu a {m} billes.', 'Pierre a {p} billes.', 'Brian a {b} billes.'), champs: { m: N(x, 'Billes de Matthieu'), p: N(x - a, 'Billes de Pierre'), b: N(b * x, 'Billes de Brian') },
          cor: ['Matthieu a ' + x + ' billes.', 'Pierre a $' + x + '−' + a + '=' + (x - a) + '$ billes et Brian a $' + b + '×' + x + '=' + b * x + '$ billes.', 'On vérifie : $' + x + '+' + (x - a) + '+' + b * x + '=' + T + '$.'] }] };
      }
      let q, l, c, cor;
      if (numero === 5) { q = e(33, 99); l = ['Détermine trois entiers consécutifs dont la somme est ' + (3 * q + 3) + ', du plus petit au plus grand.', 'Premier nombre : {a}', 'Deuxième nombre : {b}', 'Troisième nombre : {c}']; c = { a: N(q, 'Premier nombre'), b: N(q + 1, 'Deuxième nombre'), c: N(q + 2, 'Troisième nombre') };
        cor = ['On appelle $x$ le plus petit nombre : les deux autres sont $x+1$ et $x+2$.', 'On obtient l’équation $x+x+1+x+2=' + (3 * q + 3) + '$, soit $3x+3=' + (3 * q + 3) + '$, donc $3x=' + 3 * q + '$ et $x=' + q + '$.', 'Les trois nombres sont ' + q + ', ' + (q + 1) + ' et ' + (q + 2) + '.']; }
      else if (numero === 6) { q = J(function () { const t = { a: 15 + 5 * e(0, 6), b: e(10, 19), c: 15 + 5 * e(0, 6), d: e(10, 19) }; t.x = 10 * (t.c - t.a) / (t.b - t.d); return t; }, function (t) { return t.a !== t.c && t.b !== t.d && t.x > 100 && t.x % 1 === 0; });
        const p = q.b > q.d, D = Math.abs(q.b - q.d), C = Math.abs(q.c - q.a);
        l = ['La société Loue-la propose un forfait de ' + q.a + ' € plus ' + d(q.b) + ' € par kilomètre pour louer une voiture. La société Loue-moi propose, elle, un forfait de ' + q.c + ' € auquel il faut ajouter ' + d(q.d) + ' € par kilomètre.', 'Détermine le nombre de kilomètres pour lequel les deux sociétés proposent le même tarif.', 'Nombre de kilomètres : {n}']; c = { n: N(q.x, 'Nombre de kilomètres') };
        cor = ['On appelle $x$ le nombre de kilomètres : on veut $' + q.a + '+' + d(q.b) + 'x=' + q.c + '+' + d(q.d) + 'x$.', 'On regroupe les termes en $x$ et les nombres : $' + d(D) + 'x=' + C + '$, donc $x=' + C + '÷' + d(D) + '=' + q.x + '$.', 'Les deux tarifs sont égaux pour ' + q.x + ' km.']; }
      else if (numero === 7) { q = J(function () { const t = { a: 100 + 50 * e(0, 19), b: 100 + 50 * e(0, 19), c: e(4, 14) }; t.total = 10 * (t.a + t.b) + e(0, 499); t.x = (t.total + t.b * t.c) / (t.a + t.b); return t; }, function (t) { return t.x - t.c > 4 && t.x % 1 === 0; });
        l = ['Un spectacle a accueilli ' + q.a + ' adultes et ' + q.b + ' enfants ; le total de la recette est de ' + q.total + ' €. La place enfant coûte ' + q.c + ' € de moins que celle d’un adulte.', 'Quel est le prix de la place d’un adulte ?', 'Prix de la place adulte : {n} €']; c = { n: N(q.x, 'Prix en euros') };
        cor = ['On appelle $x$ le prix d’une place adulte : une place enfant coûte $x−' + q.c + '$.', 'On obtient l’équation $' + q.a + 'x+' + q.b + '(x−' + q.c + ')=' + q.total + '$, soit $' + (q.a + q.b) + 'x−' + q.b * q.c + '=' + q.total + '$.', 'Donc $' + (q.a + q.b) + 'x=' + (q.total + q.b * q.c) + '$ et $x=' + q.x + '$ : la place adulte coûte ' + q.x + ' €.']; }
      else if (numero === 8) { q = J(function () { const t = { a: e(2, 11), b: e(2, 11), total: e(35, 51) }; t.x = (t.total - t.b + 2 * t.a) / 3; return t; }, function (t) { return t.x > 14 && t.x % 1 === 0; });
        const m = G.op(q.b - 2 * q.a), v = q.b === q.a ? '$x$' : '$x' + G.op(q.b - q.a) + '$';
        l = ['J’ai ' + q.a + ' ans de plus que Caroline, qui a ' + q.b + ' ans de moins que Valérie. Nous totalisons ensemble ' + q.total + ' ans.', 'Quel est mon âge ?', 'Mon âge : {n} ans']; c = { n: N(q.x, 'Mon âge') };
        cor = ['On appelle $x$ mon âge : Caroline a $x−' + q.a + '$ ans et Valérie $x−' + q.a + '+' + q.b + '$ ans, soit ' + v + '.', 'On obtient l’équation $x+x−' + q.a + '+x−' + q.a + '+' + q.b + '=' + q.total + '$, soit $3x' + (q.b === 2 * q.a ? '' : m) + '=' + q.total + '$.', 'Donc $3x=' + 3 * q.x + '$ et $x=' + q.x + '$ : j’ai ' + q.x + ' ans.']; }
      else if (numero === 9) { q = J(function () { const t = { a: e(2, 11), b: e(2, 11), x: e(1, 10) * alea.signe() }; t.r = 7 * t.x + t.b - 3 * t.a; return t; }, function (t) { return t.r < 0; });
        const m = q.b - 3 * q.a;
        l = ['On considère le programme de calcul suivant : « choisir un nombre, calculer son double, puis lui enlever ' + q.a + ' ; tripler le résultat ; ajouter le nombre de départ ; ajouter ' + q.b + '. »', 'Quel nombre de départ donne ' + G.n(q.r) + ' comme résultat ?', 'Nombre choisi au départ : {n}']; c = { n: N(q.x, 'Nombre de départ') };
        cor = ['On appelle $x$ le nombre choisi. On obtient d’abord $2x−' + q.a + '$, puis $3(2x−' + q.a + ')=6x−' + 3 * q.a + '$, et enfin $6x−' + 3 * q.a + '+x+' + q.b + '$, soit $7x' + (m ? G.op(m) : '') + '$.', 'On résout $7x' + (m ? G.op(m) : '') + '=' + G.n(q.r) + '$ : $7x=' + G.n(7 * q.x) + '$, donc $x=' + G.n(q.x) + '$.']; }
      else { q = { a: e(300, 499), x: e(5, 24) }; q.b = q.a - 2 * q.x;
        l = ['Une boîte à chaussures pleine pèse ' + q.a + ' g. Les chaussures pèsent ' + q.b + ' g de plus que la boîte vide.', 'Combien pèse la boîte vide ?', 'Masse de la boîte vide : {n} g']; c = { n: N(q.x, 'Masse en grammes') };
        cor = ['On appelle $x$ la masse de la boîte vide : les chaussures pèsent $x+' + q.b + '$.', 'On obtient l’équation $x+x+' + q.b + '=' + q.a + '$, soit $2x+' + q.b + '=' + q.a + '$.', 'Donc $2x=' + 2 * q.x + '$ et $x=' + q.x + '$ : la boîte vide pèse ' + q.x + ' g.']; }
      return { lettres: [], t: [{ lignes: l, champs: c, cor: cor, simple: true, touchesNombre: ',−' }] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Pour résoudre un problème avec une équation :'), I.liste(['on choisit l’inconnue et on lui donne une lettre ;', 'on écrit les autres quantités du problème avec cette lettre ;', 'on traduit le problème par une équation ;', 'on résout l’équation ;', 'on conclut par une phrase, puis on vérifie avec l’énoncé.'], true));
      zone.append(I.para('Exemple : « Léa a 20 cartes de plus que Tom. Ils ont ensemble 150 cartes. » On note $x$ le nombre de cartes de Tom : Léa en a $x+20$. L’équation est $x+x+20=150$, soit $2x+20=150$, donc $x=65$. Tom a 65 cartes et Léa 85.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
