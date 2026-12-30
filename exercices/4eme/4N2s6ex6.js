/*
 * 4N2s6ex6.js — « Calculs astucieux »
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
    id: '4N2s6ex6',
    titre: 'Calculs astucieux',
    questions: 5,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    saisie: { type: 'deroulement:forme', formes: [{ id: 'decimal', titre: 'Nombre entier ou décimal' }, 'fraction', 'signe-fraction'] },
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Correct, mais simplifie ce résultat !', entier: 'Correct, mais simplifie : ce résultat est un nombre entier !', moins_un: 'Correct, mais simplifie les signes !', denominateur: 'Correct, mais écris la fraction avec un dénominateur positif !' },

    calcul: function (n, v, s) {
      const E = MEP.etapes4N2, t = s === '+' ? '−' : '+', a = v[0], b = v[1], c = v[2], d = v[3], e = v[4], f = v[5], g = v[6], k = v[7], S = E.somme;
      const op = function (o, x, y) { return { o: o, g: x, d: y }; }, inv = function (x) { return E.barre([1, 1], x); };
      if (n === 1) return E.barre([2, 3, 4, 5, 6].reduce(function (x, i) { return E.produit(x, S([1, 1], '−', [i, a])); }, S([1, 1], '−', [1, a])), S([1, 1], '−', [1, a]));
      if (n === 2) { const x = S([a, 1], s, [1, b], t, op(s === '+' ? '÷' : '×', [c, 1], [d, e])); return E.barre(E.produit(x, [k * f, g]), E.produit([f, g], x)); }
      if (n === 3) return S([1, 1], '+', E.barre([a, 1], S([a - 1, 1], '+', E.barre([a, 1], S([a - 1, 1], '+', E.barre([a, 1], S([c, 1], '−', [b, 1])))))));
      if (n === 4) { const x = S([a, 1], s, [1, b]); return S(E.produit(x, inv(x)), '−', E.barre(S([c, d], '−', [d, c]), S([d, c], '−', [c, d]))); }
      return E.produit(E.produit(S([1, 1], s, inv(S([1, 1], s, [1, a]))), S([1, 1], t, inv(S([1, 1], t, [1, a])))), S([1, 1], '−', E.produit(E.produit([b, c], [d, e]), [c, f])));
    },
    tirer: function (numero, alea) {
      const D = MEP.divisions4N2, n = numero, r = function (x) { return alea.entier(2, x); }, un = function (x, y) { return D.pgcd(x, y) === 1; };
      let v, s, x;
      do {
        s = alea.un(['+', '−']);
        if (n === 1) v = [r(6)];
        else if (n === 2) do v = [r(29), r(29), r(29), r(29), r(29), r(9), r(9), r(9)]; while (!un(v[3], v[4]) || !un(v[5], v[6]));
        else if (n === 3) { const a = alea.entier(3, 10), b = alea.entier(2, 29 - a); v = [a, b, a + b]; }
        else if (n === 4) do v = [r(13), r(13), r(13), r(13)]; while (!un(v[2], v[3]));
        else do { v = [r(29), r(29), r(29), r(29), r(29), r(9)]; v[4] = v[1] * v[3] / v[5]; } while (v[4] % 1 || v[4] < 2 || v[4] > 29 || !un(v[1], v[2]) || !un(v[2], v[5]) || v[1] === v[4] || v[1] === v[5]);
        x = exo.calcul(n, v, s);
      } while (!MEP.etapes4N2.valeur(x));
      return { nom: D.lettre(alea), numero: n, v: v, x: x };
    },
    messages: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', signe: 'Attention au signe du résultat !', inverse: 'Tu as écrit l’inverse du résultat !', faux: 'Faux !' },
    exemples: function (q) { const v = MEP.etapes4N2.valeur(q.x)[0]; return MEP.divisions4N2.exemplesResultat([v, 1]).concat(v ? [['1/' + v, 'inverse']] : []); },
    consigne: function (q, champ) {
      return [MEP.divisions4N2.p('Calcule astucieusement l’expression ' + q.nom + ', qui semble pourtant bien complexe :'), MEP.lignesFormules([[q.nom, MEP.etapes4N2.ecrire(q.x)]]), MEP.html('p', {}, [q.nom + ' = ', champ('reponse')])];
    },
    explication: function (q) {
      const D = MEP.divisions4N2, E = MEP.etapes4N2, e = D.ensemble, p = D.p, v = q.v, x = q.x, n = q.numero;
      if (n === 1) return [p(['Au numérateur, un des facteurs est ', e('1−' + v[0] + '/' + v[0] + '=1−1=0'), '. Un produit dont un facteur est égal à 0 est égal à 0, donc ' + q.nom + ' = 0.'])];
      if (n === 2) { const f = v[5], g = v[6], k = v[7]; return [p(['Le facteur ', e(E.ecrire(x.g.g)), ' est au numérateur et au dénominateur : on simplifie. Il reste :']), MEP.lignesFormules([[q.nom, '(' + k * f + '/' + g + ')/(' + f + '/' + g + ')'], ['', k * f + '/' + g + '×' + g + '/' + f], ['', k * f + '/' + f], ['', String(k)]])]; }
      if (n === 3) return [p(['On part du bas : ', e(v[2] + '−' + v[1] + '=' + v[0]), ', et ', e(v[0] + '/' + v[0] + '=1'), '. Ensuite, ' + (v[0] - 1) + ' + 1 = ' + v[0] + ', et on trouve encore ', e(v[0] + '/' + v[0] + '=1'), '.']), p('Finalement, la fraction empilée est égale à 1, donc ' + q.nom + ' = 1 + 1 = 2.')];
      if (n === 4) return [p('Dans cette soustraction, le premier terme est égal à 1 : c’est le produit d’un nombre par son inverse. Le deuxième terme est égal à −1 : c’est le quotient d’un nombre par son opposé.'), p('Finalement, ' + q.nom + ' = 1 − (−1) = 2.')];
      return [p(['Dans la dernière parenthèse, le produit est égal à 1 : ', e(E.ecrire(x.d.t[1]) + '=(' + v[1] + '×' + v[3] + ')/(' + v[4] + '×' + v[5] + ')=' + v[1] * v[3] + '/' + v[4] * v[5] + '=1'), '. Cette parenthèse est donc égale à 1 − 1 = 0.']), p('Un produit dont un facteur est égal à 0 est égal à 0, donc ' + q.nom + ' = 0.')];
    },
    aide: function (zone) {
      const D = MEP.divisions4N2, h = MEP.html, l = function (t) { return h('li', {}, t); }, e = D.ensemble;
      zone.append(D.p('Ne te lance pas dans de longs calculs. Observe d’abord l’expression :'),
        h('ul', {}, [
          l(['Un des facteurs d’un produit est-il égal à 0 ? Par exemple, ', e('31×(1−17/17)=31×0=0'), '.']),
          l(['Retrouve-t-on le même facteur au numérateur et au dénominateur ? Par exemple, ', e('(31×17)/(31×13)=17/13'), '.']),
          l(['Y a-t-il le produit d’un nombre par son inverse ? Il est égal à 1.']),
          l(['Y a-t-il le quotient d’un nombre par son opposé ? Il est égal à −1.']),
          l(['Dans une expression à étages, commence par le calcul le plus bas.'])]));
    },
    verifier: function (q, r) { return MEP.etapes4N2.verifier(q, r); },
    solution: function (q) { return MEP.etapes4N2.solution(q); },
    autresJustes: function (q) { return MEP.etapes4N2.autresJustes(q); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
