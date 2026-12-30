/*
 * 4N5s2ex2.js — « Forme ax + b = c »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Trois équations servies par partie.serie : 2x + a = b (questions 1 à 3), ax − b = c (4 à 6), a − bx = −c (7 à 9). La question 10 est la méthode générale.
  const exo = {
    id: '4N5s2ex2',
    titre: 'Forme ax + b = c',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', operation: 'Écris aussi l’opération devant le nombre !' },
    messages: { faux: 'Faux !', non_reduite: 'Faux ! Termine le calcul !' },
    preparer: function (alea) {
      const J = MEP.guide4N5.jusqua, e = function (min, max) { return alea.entier(min, max); };
      const u = J(function () { const a = e(3, 22), x = e(5, 24); return { a: a, x: x, b: 2 * x + a }; }, function (q) { return q.a !== q.x && q.b < 25; });
      const v = J(function () { return { a: e(3, 12), b: e(5, 24), c: e(5, 24) }; }, function (q) { q.x = (q.b + q.c) / q.a; return q.x % 1 === 0 && q.x > 4 && q.x !== q.a && q.b !== q.c; });
      const w = J(function () { return { a: e(3, 22), b: e(5, 12), c: e(5, 24) }; }, function (q) { q.x = (q.a + q.c) / q.b; return q.x % 1 === 0 && q.x > 4 && q.x !== q.b && q.a !== q.c; });
      return [u, v, w];
    },
    tirer: function (numero, alea, partie) {
      const s = partie && partie.serie || exo.preparer(alea), i = numero < 4 ? 0 : numero < 7 ? 1 : 2, d = s[i], a = d.a, b = d.b, c = d.c, x = d.x, C = function (but, max) { return { but: String(but), max: max || 4 }; }, S = function (but) { return { but: but, signe: true, max: 5 }; };
      let t;
      if (numero === 1) t = { lignes: ['Voici un programme de calcul : « Je choisis un nombre, je calcule son double, puis j’ajoute ' + a + '. » J’obtiens ' + b + '.', 'Ce programme correspond à l’équation $2x+' + a + '=' + b + '$. Remonte le schéma pour trouver le nombre choisi.', 'Le double du nombre est : $2x=$ {m}.', 'Le nombre choisi est : $x=$ {s}.'],
        champs: { m: C(b - a), s: C(x) }, figure: { debout: true, schema: ['x', '× 2', '2x', '+ ' + a, String(b)] }, cor: ['On remonte : $2x=' + b + '−' + a + '=' + 2 * x + '$.', 'Puis $x=' + 2 * x + '÷2=' + x + '$.'] };
      else if (numero === 2) t = { essais: 1, lignes: ['On peut représenter l’équation $2x+' + a + '=' + b + '$ par une balance en équilibre : chaque boule pèse $x$ grammes.', 'On enlève ' + a + ' g sur le plateau de gauche : la balance penche à droite. Que faut-il faire pour rétablir l’équilibre ?', '{o}'],
        champs: { o: { but: 'b', choix: alea.melange([['a', 'Ajouter ' + a + ' g à droite'], ['b', 'Enlever ' + a + ' g à droite'], ['c', 'Enlever 2 boules à gauche']]) } },
        figure: { balance: ['2x', String(b)], etat: 'droite', fin: ['2x', String(b - a)] }, cor: ['On enlève aussi ' + a + ' g à droite.', 'Ainsi : $2x+' + a + '−' + a + '=' + b + '−' + a + '$, soit $2x=' + 2 * x + '$.'] };
      else if (numero === 3) t = { essais: 1, lignes: ['La balance représente maintenant l’équation $2x=' + 2 * x + '$.', 'On enlève la moitié de la masse du plateau de gauche : il ne reste qu’une boule et la balance penche à droite. Que faut-il faire pour rétablir l’équilibre ?', '{o}'],
        champs: { o: { but: 'b', choix: alea.melange([['a', 'Multiplier la masse de droite par deux'], ['b', 'Partager la masse de droite en deux et n’en garder qu’une moitié'], ['c', 'Enlever la boule de gauche']]) } },
        figure: { balance: ['x', String(2 * x)], etat: 'droite', fin: ['x', String(x)] }, cor: ['On divise aussi la masse de droite par 2.', 'Ainsi : $(2x)/2=' + 2 * x + '/2$, soit $x=' + x + '$.'] };
      else if (numero === 4) t = { lignes: ['Voici un programme de calcul : « Je choisis un nombre, je le multiplie par ' + a + ', puis je retranche ' + b + '. » J’obtiens ' + c + '.', 'Ce programme correspond à l’équation $' + a + 'x−' + b + '=' + c + '$. Remonte le schéma pour trouver le nombre choisi.', '$' + a + 'x=$ {m} et $x=$ {s}.'],
        champs: { m: C(b + c), s: C(x) }, figure: { debout: true, schema: ['x', '× ' + a, a + 'x', '− ' + b, String(c)] }, cor: ['On remonte : $' + a + 'x=' + c + '+' + b + '=' + (b + c) + '$.', 'Puis $x=' + (b + c) + '÷' + a + '=' + x + '$.'] };
      else if (numero === 5) t = { plus: true, echange: ['g', 'd'], lignes: ['Résolvons autrement l’équation $' + a + 'x−' + b + '=' + c + '$.', 'On ajoute ' + b + ' aux deux membres de l’égalité.', 'On obtient $' + a + 'x−' + b + '+' + b + '=' + c + '+' + b + '$.', 'Soit, après réduction : {g} $=$ {d}'],
        champs: { g: C(a + 'x', 7), d: C(b + c, 7) }, cor: ['On obtient $' + a + 'x=' + (b + c) + '$.'] };
      else if (numero === 6) t = { echange: ['g', 'd'], lignes: ['L’équation $' + a + 'x−' + b + '=' + c + '$ est devenue $' + a + 'x=' + (b + c) + '$.', 'On divise par ' + a + ' les deux membres de l’égalité.', 'On obtient $(' + a + 'x)/' + a + '=' + (b + c) + '/' + a + '$.', 'Finalement : {g} $=$ {d}'],
        champs: { g: C('x', 7), d: C(x, 7) }, cor: ['On obtient $x=' + x + '$.'] };
      else if (numero === 7) t = { lignes: ['Voici un programme de calcul : « Je choisis un nombre, je le multiplie par −' + b + ', puis j’ajoute ' + a + '. » J’obtiens −' + c + '.', 'Ce programme correspond à l’équation $' + a + '−' + b + 'x=−' + c + '$. Remonte le schéma pour trouver le nombre choisi.', '$−' + b + 'x=$ {m} et $x=$ {s}.'],
        champs: { m: C('−' + (a + c)), s: C(x) }, figure: { debout: true, schema: ['x', '× (−' + b + ')', '−' + b + 'x', '+ ' + a, '−' + c] }, cor: ['On remonte : $−' + b + 'x=−' + c + '−' + a + '=−' + (a + c) + '$.', 'Puis $x=(−' + (a + c) + ')/(−' + b + ')=' + x + '$.'] };
      else if (numero === 8) t = { plus: true, echange: ['g', 'd'], lignes: ['Résolvons autrement l’équation $' + a + '−' + b + 'x=−' + c + '$.', 'On soustrait ' + a + ' aux deux membres de l’égalité.', 'On obtient $' + a + '−' + b + 'x−' + a + '=−' + c + '−' + a + '$.', 'Soit, après réduction : {g} $=$ {d}'],
        champs: { g: C('−' + b + 'x', 7), d: C('−' + (a + c), 7) }, cor: ['On obtient $−' + b + 'x=−' + (a + c) + '$.'] };
      else if (numero === 9) t = { echange: ['g', 'd'], lignes: ['L’équation $' + a + '−' + b + 'x=−' + c + '$ est devenue $−' + b + 'x=−' + (a + c) + '$.', 'On divise par −' + b + ' les deux membres de l’égalité.', 'On obtient $(−' + b + 'x)/(−' + b + ')=(−' + (a + c) + ')/(−' + b + ')$.', 'Finalement : {g} $=$ {d}'],
        champs: { g: C('x', 7), d: C(x, 7) }, cor: ['On obtient $x=' + x + '$.'] };
      else t = { plus: true, lignes: ['Dans cette question, $a$, $b$ et $c$ sont des nombres connus et $a$ n’est pas égal à 0. On cherche $x$ tel que $ax+b=c$.', 'On commence par soustraire {p} aux deux membres.', 'On obtient $ax=$ {m}.', 'Il reste ensuite à diviser par {k} les deux membres.'],
        champs: { p: C('b'), m: C('c−b', 7), k: C('a') }, cor: ['On soustrait $b$ aux deux membres : $ax=c−b$.', 'On divise ensuite les deux membres par $a$ : $x=(c−b)/a$.'] };
      return { lettres: numero === 10 ? ['a', 'b', 'c'] : [1, 2, 3, 4, 7].indexOf(numero) >= 0 ? [] : ['x'], t: [t] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Pour isoler l’inconnue, on fait la même opération sur les deux membres de l’égalité.'), I.para('Exemple : $5x+30=100$.'), I.liste(['On soustrait 30 aux deux membres : $5x+30−30=100−30$, soit $5x=70$.', 'On divise les deux membres par 5 : $(5x)/5=70/5$, soit $x=14$.'], true), I.para('On vérifie : $5×14+30=70+30=100$.'),
        I.para('Avec un schéma, on part du résultat et on remonte : l’inverse de « ajouter 30 » est « soustraire 30 », l’inverse de « multiplier par 5 » est « diviser par 5 ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
