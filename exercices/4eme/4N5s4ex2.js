/*
 * 4N5s4ex2.js — « Fractions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Questions 1 à 5 : un même problème, étape par étape (partie.serie). Questions 6 à 10 : un problème par question. Les prix sont calculés en dixièmes d'euro (x10).
  const exo = {
    id: '4N5s4ex2',
    titre: 'Fractions',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'nombres-reels', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide', 'exercices/communs/4N5resolution'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut compléter la zone de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', resolue: 'Écris l’équation qui traduit le problème, sans la résoudre !', operation: 'Écris aussi l’opération devant le nombre !', inacheve: 'Tu n’as pas achevé la résolution avant de conclure : écris les étapes jusqu’à la valeur de l’inconnue !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) {
      const G = MEP.guide4N5, p = G.pgcd, e = function (min, max) { return alea.entier(min, max); };
      return G.jusqua(function () {
        const a = e(2, 9), b = a + 1 + e(0, Math.max(0, 7 - a)), c = e(2, 9), d = e(2, 9), r = e(20, 119), n = c * (b - a), g = p(n, b * d);
        const q = { a: a, b: b, c: c, d: d, r: r, u: n / g, v: b * d / g, x: b * d * r / ((d - c) * (b - a)) };
        q.P = q.v * b / p(q.v, b); q.k = r * q.P / q.x;
        return q;
      }, function (q) { return q.c < q.d && q.x % q.b === 0 && q.x > 400 && q.x < 900 && q.b !== q.d && q.k !== 1 && q.a !== q.c && q.b !== q.c && q.a !== q.d && q.a !== q.u && q.c !== q.u && 10 * q.a < 6 * q.b && p(q.a, q.b) === 1 && p(q.c, q.d) === 1; });
    },
    tirer: function (numero, alea, partie) {
      const G = MEP.guide4N5, J = G.jusqua, p = G.pgcd, e = function (min, max) { return alea.entier(min, max); }, u = function () { return e(2, 10); };
      const D = function (x10) { return x10 % 10 ? Math.floor(x10 / 10) + ',' + x10 % 10 : String(x10 / 10); }, N = function (n, quoi) { return { but: String(n), nombre: true, etiquette: quoi }; }, f = function (n, d) { return n + '/' + d; };
      if (numero < 6) {
        const s = partie && partie.serie || exo.preparer(alea), a = s.a, b = s.b, c = s.c, d = s.d, r = s.r, P = s.P, k = s.k, A = a * P / b, B = s.u * P / s.v, X = function (n, m) { return (n > 1 ? '(' + n + 'x)' : 'x') + '/' + m; };
        const eq = 'x−' + X(a, b) + '−' + X(s.u, s.v) + '=' + r, fin = (k > 1 ? k : '') + 'x=' + r * P;
        const debut = ['Michel mange les $' + f(a, b) + '$ d’une pizza et Denis les $' + f(c, d) + '$ de ce qu’il reste. Il reste alors ' + r + ' g de pizza. On cherche la masse de cette pizza : on la note $x$, en grammes.'];
        if (numero === 1) return { lettres: [], t: [{ lignes: debut.concat('Écris en fonction de $x$ la masse de pizza mangée par Michel et par Denis (en grammes).', 'Michel : $({n1}x)/({d1})$', 'Denis : $({n2}x)/({d2})$'), champs: { n1: { but: String(a), fraction: true }, d1: { but: String(b), fraction: true }, n2: { but: String(s.u), fraction: true }, d2: { but: String(s.v), fraction: true } }, fractions: [{ n: ['n1'], d: ['d1'], but: [a, b] }, { n: ['n2'], d: ['d2'], but: [s.u, s.v] }],
          cor: ['Michel mange les $' + f(a, b) + '$ de la pizza, soit $' + X(a, b) + '$. Il reste donc $' + X(b - a, b) + '$.', 'Denis mange les $' + f(c, d) + '$ de ce reste : $' + f(c, d) + '×' + X(b - a, b) + '=' + X(s.u, s.v) + '$.'] }] };
        if (numero === 2) return { lettres: ['x'], t: [{ lignes: debut.concat('Michel en mange $' + X(a, b) + '$ et Denis $' + X(s.u, s.v) + '$.', 'Traduis le problème par une équation : {g} $=$ {d}'), touches: ['×', '('], avec: ['/'], equation: eq, champs: { g: { but: eq.split('=')[0], libre: true, max: 24, etiquette: 'Membre de gauche' }, d: { but: String(r), libre: true, max: 24, etiquette: 'Membre de droite' } },
          justes: [{ g: 'x', d: X(a, b) + '+' + X(s.u, s.v) + '+' + r }], exemples: [[{ g: 'x', d: String(s.x) }, 'resolue']], cor: ['Quand on enlève à la pizza les parts de Michel et de Denis, il reste ' + r + ' g : $' + eq + '$.'] }] };
        if (numero === 3) return { lettres: ['x'], t: [{ lignes: debut.concat('Le problème se traduit par l’équation $' + eq + '$.', 'Réduis d’abord chaque membre au même dénominateur, puis simplifie.', '$({n0})/' + P + '−({n1})/' + P + '−({n2})/' + P + '=({n3})/' + P + '$', 'Donc : {g} $=$ {d}'), echange: ['g', 'd'],
          champs: { n0: { but: P + 'x', max: 8 }, n1: { but: A + 'x', max: 8 }, n2: { but: B + 'x', max: 8 }, n3: { but: String(r * P), max: 8 }, g: { but: (k > 1 ? k : '') + 'x', max: 10 }, d: { but: String(r * P), max: 10 } }, messages: { non_reduite: 'Faux ! Tu n’as pas réduit complètement !' },
          cor: ['Au même dénominateur : $(' + P + 'x)/' + P + '−(' + A + 'x)/' + P + '−(' + B + 'x)/' + P + '=' + r * P + '/' + P + '$.', 'On multiplie par ' + P + ' : $' + P + 'x−' + A + 'x−' + B + 'x=' + r * P + '$, soit $' + fin + '$.'] }] };
        if (numero === 4) return { lettres: [], t: [{ resoudre: { e: fin, s: String(s.x) }, lignes: debut.concat('Le problème conduit à l’équation $' + fin + '$.') }] };
        return { lettres: [], t: [{ lignes: debut.concat('La résolution de l’équation donne $x=' + s.x + '$. Conclus.', 'La masse de la pizza est de {n} g.'), champs: { n: N(s.x, 'Masse de la pizza en grammes') }, simple: true,
          cor: ['La masse de la pizza est de ' + s.x + ' g.', 'On vérifie : Michel mange ' + s.x * a / b + ' g, il reste ' + s.x * (b - a) / b + ' g ; Denis en mange ' + (s.x * (b - a) / b - r) + ' g, il reste ' + r + ' g.'] }] };
      }
      let q, l, cor, but;
      if (numero === 6) {
        q = J(function () { const t = { a: u(), b: u(), c: e(10, 109) }; t.x10 = 10 * t.c * t.b / (t.b - t.a); return t; }, function (t) { return t.b > t.a && p(t.a, t.b) === 1 && t.x10 < 10000 && t.x10 % 1 === 0; });
        const a = q.a, b = q.b, k = b - a, x = D(q.x10); but = x;
        l = ['Je dépense les $' + f(a, b) + '$ de mes économies. Il me reste ' + q.c + ' €.', 'Quel était le montant de mes économies ?', 'Montant de mes économies : {n} €'];
        cor = ['On appelle $x$ le montant de mes économies : j’en dépense $(' + a + 'x)/' + b + '$, il m’en reste $' + (k > 1 ? '(' + k + 'x)' : 'x') + '/' + b + '$.', 'On résout $' + (k > 1 ? '(' + k + 'x)' : 'x') + '/' + b + '=' + q.c + '$ : $x=' + q.c + '×' + (k > 1 ? b + '/' + k : b) + '=' + x + '$. J’avais ' + x + ' €.'];
      } else if (numero === 7) {
        q = J(function () { const t = { a: u(), b: u(), c: e(3, 10), d: e(2, 30) }; t.x = t.b * t.c * t.d / ((t.b - t.a) * (t.c - 1)); return t; }, function (t) { return t.a < t.b && p(t.a, t.b) === 1 && t.x % 1 === 0 && t.x % t.b === 0 && t.x * (t.b - t.a) / t.b % t.c === 0; });
        const a = q.a, b = q.b, c = q.c, r1 = q.x * (b - a) / b, k = b - a, g = p(k * (c - 1), b * c), n = k * (c - 1) / g, m = b * c / g, nx = (n > 1 ? '(' + n + 'x)' : 'x') + '/' + m, kx = (k > 1 ? '(' + k + 'x)' : 'x') + '/' + b; but = q.x;
        l = ['Lundi, j’ai perdu les $' + f(a, b) + '$ de mes billes et, mardi, le ' + ['tiers', 'quart', 'cinquième', 'sixième', 'septième', 'huitième', 'neuvième', 'dixième'][c - 3] + ' de ce qu’il me restait. Je n’ai plus que ' + q.d + ' billes.', 'Combien en avais-je avant lundi ?', 'Avant lundi, j’avais {n} billes.'];
        cor = ['On appelle $x$ le nombre de billes avant lundi : lundi soir, il m’en reste $' + kx + '$.', 'Mardi, je perds $1/' + c + '$ de ce reste, donc j’en garde $' + f(c - 1, c) + '$ : $' + f(c - 1, c) + '×' + kx + '=' + q.d + '$, soit $' + nx + '=' + q.d + '$.', 'Donc $x=' + q.d + '×' + (n > 1 ? m + '/' + n : m) + '=' + q.x + '$ : j’avais ' + q.x + ' billes. Il m’en restait ' + r1 + ' lundi soir.'];
      } else if (numero === 8 || numero === 9) {
        const pc = numero === 9;
        q = J(function () { const t = pc ? { a: e(2, 50), b: 100, c: e(2, 49), d: 100, e: e(2, 430) } : { a: u(), b: u(), c: e(2, 9), d: u(), e: e(2, 430) }; t.x10 = 10 * t.b * t.d * t.e / ((t.b - t.a) * (t.d - t.c)); return t; },
          function (t) { return t.a < t.b && t.c < t.d && t.x10 % 1 === 0 && t.x10 > 6000 && t.x10 < 20000 && t.a * t.x10 % (10 * t.b) === 0 && (pc || 2 * t.a < t.b && 2 * t.c < t.d && p(t.a, t.b) === 1 && p(t.c, t.d) === 1); });
        const x = D(q.x10), objet = pc ? 'du téléviseur' : 'de l’ordinateur', part = function (n, m) { return pc ? n + ' %' : 'les $' + f(n, m) + '$'; }, k = (q.b - q.a) * (q.d - q.c), g = p(k, q.b * q.d); but = x;
        l = ['Pour l’achat d’un ' + (pc ? 'téléviseur' : 'ordinateur') + ', un commerçant accepte que je paie en trois fois : ' + part(q.a, q.b) + ' du prix le jour même, ' + part(q.c, q.d) + ' de ce qu’il reste le mois suivant, et enfin les ' + q.e + ' € restants dans deux mois.', 'Quel est le prix ' + objet + ' ?', 'Prix ' + objet + ' : {n} €'];
        cor = ['On appelle $x$ le prix ' + objet + '. Après le premier paiement, il reste à payer $(' + (q.b - q.a) + 'x)/' + q.b + '$.', 'Après le deuxième, il reste $' + f(q.d - q.c, q.d) + '$ de cette somme : $' + f(q.d - q.c, q.d) + '×(' + (q.b - q.a) + 'x)/' + q.b + '=' + q.e + '$.', 'On obtient $' + (k / g > 1 ? '(' + k / g + 'x)' : 'x') + '/' + q.b * q.d / g + '=' + q.e + '$, donc $x=' + q.e + '×' + (k / g > 1 ? q.b * q.d / g + '/' + k / g : q.b * q.d / g) + '=' + x + '$. Le prix est de ' + x + ' €.'];
      } else {
        q = J(function () { const t = { a: u(), b: u(), c: e(2, 9), d: u(), e: 10 * e(2, 50) }; t.x = t.b * t.d * t.e / (t.b * t.c - t.a * t.d); return t; }, function (t) { return t.a < t.b && t.c < t.d && t.x > 500 && t.x % 10 === 0 && t.a * t.x % t.b === 0 && p(t.a, t.b) === 1 && p(t.c, t.d) === 1; });
        const P = q.b * q.d / p(q.b, q.d), A = q.a * P / q.b, C = q.c * P / q.d, k = C - A; but = q.x;
        l = ['Il reste ' + q.e + ' litres d’eau dans un bassin. Si on ajoute les $' + f(q.a, q.b) + '$ de sa capacité totale, il sera rempli aux $' + f(q.c, q.d) + '$.', 'Quelle est la capacité totale du bassin ?', 'Capacité du bassin : {n} litres'];
        cor = ['On appelle $x$ la capacité du bassin : $' + q.e + '+(' + q.a + 'x)/' + q.b + '=(' + q.c + 'x)/' + q.d + '$.', 'On multiplie les deux membres par ' + P + ' : $' + q.e * P + '+' + A + 'x=' + C + 'x$, donc $' + (k > 1 ? k : '') + 'x=' + q.e * P + '$ et $x=' + q.x + '$.', 'La capacité totale du bassin est de ' + q.x + ' litres.'];
      }
      return { lettres: [], t: [{ lignes: l, champs: { n: N(but, 'Réponse') }, cor: cor, simple: true }] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Pour résoudre un problème avec une équation :'), I.liste(['on choisit l’inconnue et on lui donne une lettre ;', 'on écrit les autres quantités du problème avec cette lettre ;', 'on traduit le problème par une équation ;', 'on résout l’équation ;', 'on conclut par une phrase, puis on vérifie avec l’énoncé.'], true));
      zone.append(I.para('Exemple : « Je dépense les $2/5$ de mes économies, puis la moitié de ce qu’il me reste. Il me reste 60 €. » On note $x$ le montant de mes économies.'), I.liste(['Après la première dépense, il me reste $x−(2x)/5=(3x)/5$.', 'Je dépense ensuite la moitié de ce reste : $1/2×(3x)/5=(3x)/10$.', 'L’équation est $x−(2x)/5−(3x)/10=60$. On réduit au même dénominateur : $(10x)/10−(4x)/10−(3x)/10=600/10$, donc $3x=600$ et $x=200$.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
