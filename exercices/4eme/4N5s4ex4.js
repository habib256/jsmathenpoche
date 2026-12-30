/*
 * 4N5s4ex4.js — « Géométrie »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Toutes les figures existent : inégalité triangulaire, et longueurs des côtés compatibles avec la hauteur (questions 6 et 7).
  const exo = {
    id: '4N5s4ex4',
    titre: 'Géométrie',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'nombres-reels', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide', 'exercices/communs/4N5resolution', 'exercices/communs/4N5figures'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter la zone de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', resolue: 'Écris l’équation qui traduit le problème, sans la résoudre !', operation: 'Écris aussi l’opération devant le nombre !', inacheve: 'Tu n’as pas achevé la résolution avant de conclure : écris les étapes jusqu’à la valeur de l’inconnue !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const G = MEP.guide4N5, J = G.jusqua, R = MEP.resolution4N5, e = function (min, max) { return alea.entier(min, max); }, x = MEP.ineg.lettre(alea), un = function () { return e(1, 10); }, deux = function () { return e(2, 9); };
      const S = R.somme, plus = function (k, c) { return S([[k, x], [c]]); };
      let q, l, enonce, cor, n, d = 1, titre;
      if (numero === 1) {
        q = J(function () { return { a: un(), b: un(), c: e(10, 60) }; }, function (t) { t.x = (t.c - t.a + t.b) / 3; return t.x > t.a + t.b; });
        n = q.c - q.a + q.b; d = 3; l = [plus(1, q.a), x, plus(1, -q.b)]; titre = 'un triangle de côtés ' + l.join(' ; ');
        enonce = 'Trouve la valeur de $' + x + '$ sachant que le périmètre du triangle est égal à ' + q.c + '.';
        cor = ['Le périmètre du triangle est égal à : $' + x + '+' + x + '+' + q.a + '+' + x + '−' + q.b + '=' + q.c + '$.', 'Donc $' + plus(3, q.a - q.b) + '=' + q.c + '$, d’où $3' + x + '=' + n + '$.'];
      } else if (numero === 2) {
        q = J(function () { return { a: un(), b: un(), c: e(10, 60) }; }, function (t) { return t.a > t.b && t.c > 2 * (t.a + t.b); });
        n = q.c - 2 * (q.a + q.b); d = 2; l = [x, String(q.b), String(q.a)]; titre = 'un rectangle de longueur ' + q.a + ' + ' + x + ' et de largeur ' + q.b;
        enonce = 'Trouve la valeur de $' + x + '$ sachant que le périmètre du grand rectangle est égal à ' + q.c + '.';
        cor = ['Le périmètre du rectangle est égal à : $2(' + x + '+' + q.a + '+' + q.b + ')=' + q.c + '$.', 'Donc $2' + x + '+' + 2 * (q.a + q.b) + '=' + q.c + '$, d’où $2' + x + '=' + n + '$.'];
      } else if (numero === 3) {
        q = { a: un() }; n = 2 * q.a; l = [String(q.a), x]; titre = 'un rectangle posé sur un triangle équilatéral';
        enonce = 'Trouve la valeur de $' + x + '$ pour que le périmètre du rectangle soit égal à celui du triangle équilatéral.';
        cor = ['Le périmètre du rectangle est $2(' + x + '+' + q.a + ')=2' + x + '+' + n + '$. Celui du triangle est $3' + x + '$.', 'D’où $2' + x + '+' + n + '=3' + x + '$.'];
      } else if (numero === 4) {
        q = J(function () { return { a: un(), b: un() }; }, function (t) { return 2 * t.b > 3 * t.a; });
        n = 2 * q.b - 3 * q.a; l = [plus(1, q.b), plus(1, q.a)]; titre = 'un carré et un triangle isocèle qui ont un côté commun';
        enonce = 'Trouve la valeur de $' + x + '$ pour que le périmètre du carré soit égal à celui du triangle isocèle.';
        cor = ['Le périmètre du carré est $4(' + l[1] + ')=4' + x + '+' + 4 * q.a + '$.', 'Celui du triangle est $' + l[1] + '+2(' + l[0] + ')=3' + x + '+' + (2 * q.b + q.a) + '$.', 'D’où $4' + x + '+' + 4 * q.a + '=3' + x + '+' + (2 * q.b + q.a) + '$.'];
      } else if (numero === 5) {
        q = J(function () { return { a: deux(), b: deux(), c: deux(), d: deux(), e: un() }; }, function (t) { t.n = 2 * t.e - t.b + 1; t.k = t.a + t.c - 2 * t.d; return t.k !== 0 && t.n / t.k > 0 && t.a + t.c !== t.d && t.c * t.n / t.k > 1; });
        n = Math.abs(q.n); d = Math.abs(q.k); l = [plus(q.d, q.e), plus(q.a, q.b), plus(q.c, -1)]; titre = 'un carré de côté ' + l[0] + ' et un rectangle de côtés ' + l[1] + ' et ' + l[2];
        const g = 2 * q.a + 2 * q.c, h = 2 * q.b - 2;
        enonce = 'Trouve la valeur de $' + x + '$ pour que le périmètre du rectangle soit égal à celui du carré.';
        cor = ['Le périmètre du carré est $4(' + l[0] + ')=' + plus(4 * q.d, 4 * q.e) + '$.', 'Celui du rectangle est $2(' + l[1] + '+' + l[2] + ')=' + plus(g, h) + '$.', 'D’où $' + plus(4 * q.d, 4 * q.e) + '=' + plus(g, h) + '$, donc $' + (2 * d) + x + '=' + 2 * n + '$.'];
      } else if (numero === 6) { // base, deux autres côtés, aire
        q = alea.un([[5, 3, 4, 6], [10, 6, 8, 24], [13, 5, 12, 30], [15, 13, 14, 84], [17, 8, 15, 60], [17, 9, 10, 36], [20, 7, 15, 42], [21, 10, 17, 84], [15, 9, 12, 54], [25, 15, 20, 150], [21, 13, 20, 126], [28, 17, 25, 210], [8, 5, 5, 12], [6, 5, 5, 12], [16, 10, 10, 48], [24, 13, 13, 60], [14, 13, 15, 84], [12, 10, 10, 48]]);
        n = 2 * q[3]; d = q[0]; l = [String(q[0]), x, String(q[1]), String(q[2])]; titre = 'un triangle de côtés ' + q.slice(0, 3).join(', ') + ' et sa hauteur ' + x;
        enonce = 'Trouve la valeur de $' + x + '$ sachant que l’aire du triangle est égale à ' + q[3] + '.';
        cor = ['L’aire d’un triangle est égale au produit d’un côté par la hauteur relative à ce côté, divisé par 2.', 'D’où l’équation $(' + q[0] + x + ')/2=' + q[3] + '$, donc $' + q[0] + x + '=' + n + '$.'];
      } else if (numero === 7) { // o1, o2 : ce qui dépasse de chaque côté ; b, o1, c1 et b, o2, c2 : triangles rectangles
        const T = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [12, 5, 13], [12, 9, 15], [12, 16, 20], [15, 8, 17], [15, 20, 25]];
        q = J(function () { const u = alea.un(T), v = alea.un(T), t = { b: u[0], o: u[1], f: v[1], g: u[2], h: v[2], c: e(1, 10), a: e(2, 11), ok: u[0] === v[0] }; t.B = t.c + t.o + t.f; return t; }, function (t) { return t.ok && (t.B + t.c) * t.b % 2 === 0 && t.a !== t.c && t.c !== t.b; });
        const A = (q.B + q.c) * q.b / 2, m = q.c - q.a; n = q.B + q.a; l = [plus(1, -q.a), String(q.b), String(q.c), String(q.g), String(q.h)]; titre = 'un trapèze de bases ' + l[0] + ' et ' + q.c + ' et de hauteur ' + q.b;
        enonce = 'Trouve la valeur de $' + x + '$ sachant que l’aire du trapèze est égale à ' + A + '.';
        cor = ['L’aire d’un trapèze est égale au produit de la somme de ses côtés parallèles par la hauteur, divisé par 2.', 'D’où l’équation $(' + q.b + '(' + x + '−' + q.a + '+' + q.c + '))/2=' + A + '$, donc $' + plus(1, m) + '=' + (q.B + q.c) + '$.'];
      } else if (numero === 8) {
        q = J(function () { return { a: e(2, 11), b: deux(), c: e(1, 18) }; }, function (t) { return t.c > 2 * t.a; });
        n = q.c - 2 * q.a; l = [plus(1, q.a), String(q.b), plus(1, q.c)]; titre = 'un rectangle et un triangle qui ont un côté commun de longueur ' + q.b;
        enonce = 'Trouve la valeur de $' + x + '$ sachant que l’aire du rectangle et l’aire du triangle sont égales.';
        cor = ['L’aire du rectangle est $' + q.b + '(' + l[0] + ')$. Celle du triangle est $(' + q.b + '(' + l[2] + '))/2$.', 'On multiplie les deux membres par 2 et on les divise par ' + q.b + ' : $2(' + l[0] + ')=' + l[2] + '$, soit $2' + x + '+' + 2 * q.a + '=' + l[2] + '$.'];
      } else if (numero === 9) {
        q = J(function () { return { a: e(2, 11), b: e(3, 12), c: e(3, 12) }; }, function (t) { return t.a < t.b && t.c > t.a; });
        n = 2 * q.a * q.b; d = 3 * q.a + q.c; l = [String(q.b), String(q.a), x, String(q.c)]; titre = 'un rectangle et un trapèze rectangle côte à côte, de longueur totale ' + q.b;
        enonce = 'Trouve la valeur de $' + x + '$ pour que l’aire du rectangle (à gauche) soit égale à celle du trapèze (à droite).';
        cor = ['Le rectangle a pour côtés ' + q.a + ' et $' + q.b + '−' + x + '$. Le trapèze a pour bases ' + q.a + ' et ' + q.c + ' et pour hauteur $' + x + '$.', 'D’où $((' + q.a + '+' + q.c + ')' + x + ')/2=' + q.a + '(' + q.b + '−' + x + ')$. On multiplie par 2 : $' + (q.a + q.c) + x + '=' + n + '−' + 2 * q.a + x + '$, donc $' + d + x + '=' + n + '$.'];
      } else {
        q = J(function () { return { a: deux(), b: e(3, 9) }; }, function (t) { return t.a < t.b; });
        const a = q.a, b = q.b; n = 1; l = ['1', String(b), String(a), x]; titre = 'un quadrilatère dont les sommets sont sur les côtés d’un rectangle';
        enonce = 'Un quadrilatère est dessiné dans un rectangle. Trouve la valeur de $' + x + '$ sachant que l’aire du quadrilatère est égale à l’aire totale des quatre triangles qui l’entourent.';
        cor = ['L’aire des quatre triangles est donc la moitié de celle du rectangle : $(' + (a + 1) + '×' + (b + 1) + ')/2$.', 'Elle vaut aussi $' + a + '/2+' + b + '/2+(' + a + '(' + (b + 1) + '−' + x + '))/2+' + x + '/2$.', 'On multiplie par 2 : $' + a + '+' + b + '+' + a * (b + 1) + '−' + a + x + '+' + x + '=' + (a + 1) * (b + 1) + '$, donc $' + plus(a - 1, 0) + '=' + (a - 1) + '$.'];
      }
      const s = R.quotient(n, d);
      cor.push('Finalement, $' + x + '=' + s + '$.');
      return { lettres: [], t: [{ lignes: [enonce, '$' + x + '=$ {n}', 'Tu peux répondre par une fraction simplifiée. La figure n’est pas à l’échelle.', numero < 6 ? 'Toutes les longueurs sont exprimées dans la même unité.' : 'Les longueurs sont exprimées dans une même unité, et les aires dans l’unité d’aire correspondante.'],
        champs: { n: { but: s, nombre: true, etiquette: 'Valeur de ' + x } }, simple: true, touchesNombre: ',/', figure: { dessin: ['probleme', { n: numero, l: l, titre: titre }] }, cor: cor }] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('On traduit l’énoncé par une équation, avec les formules :'), I.liste(['périmètre d’un rectangle : $2(L+l)$ ; d’un carré : $4c$ ;', 'aire d’un rectangle : $L×l$ ;', 'aire d’un triangle : $(b×h)/2$, où $h$ est la hauteur relative au côté $b$ ;', 'aire d’un trapèze : $((B+b)×h)/2$, où $B$ et $b$ sont les côtés parallèles et $h$ la hauteur.']),
        I.para('Les petits traits identiques repèrent des côtés de même longueur. Un nombre écrit sur la figure n’est pas toujours utile !'), I.para('Exemple : un rectangle de côtés $t+30$ et 20 a pour périmètre 180. L’équation est $2(t+30+20)=180$, soit $2t+100=180$, donc $2t=80$ et $t=40$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
