/*
 * 4N4s1ex6.js — « Test d’égalités »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Première expression : (ax ± b)(cx ± d) ; seconde : ex² ± fx + g. s : 1 ou -1.
  const premiere = function (q, v) { return (q.a * v + q.s * q.b) * (q.c * v + q.s * q.d) || 0; };
  const seconde = function (q, v) { return q.e * v * v + q.s * q.f * v + q.g; };
  const S = function (q) { return q.s < 0 ? ' - ' : ' + '; };

  const exo = {
    id: '4N4s1ex6',
    titre: 'Test d’égalités',
    essais: 2,
    modules: ['nombres', 'champs', 'choix', 'exercices/communs/4N4litteral'],
    // Questions impaires : calculer. Questions paires : conclure, avec les mêmes expressions.
    tirer: function (numero, alea, partie) {
      if (numero % 2 === 0) return Object.assign({}, partie.precedentes[partie.precedentes.length - 1], { numero: numero });
      const L = MEP.litteral, x = L.lettre(alea), n = function () { return alea.entier(2, 9); };
      const rang = alea.un('ABCDEFGHIJKLMPQRSTUVWXY'.split('').filter(function (l) { return [l, String.fromCharCode(l.charCodeAt(0) + 1)].indexOf(x.toUpperCase()) < 0; }));
      const t = L.jusqua(function () {
        const t = { s: numero < 6 ? 1 : -1, a: n(), b: n(), c: n(), d: n(), e: n(), f: n(), g: n(), v: (alea.entier(0, 2) * alea.signe()) || 0 };
        if (numero === 5) { t.e = t.a * t.c; t.f = t.a * t.d + t.b * t.c; t.g = t.b * t.d; }
        return t;
      }, function (t) {
        const ecart = Math.abs(premiere(t, t.v) - seconde(t, t.v));
        return numero === 5 ? t.f < 50 : numero === 3 || numero === 9 ? ecart > 0 && ecart < 3 : ecart === 0;
      });
      return Object.assign({ numero: numero, x: x, n1: rang, n2: String.fromCharCode(rang.charCodeAt(0) + 1) }, t);
    },
    attendus: function (q) { return { r1: premiere(q, q.v), r2: seconde(q, q.v) }; },
    remarques: { vide: function (q) { return q.numero % 2 ? 'Il faut compléter les cases !' : 'Il faut choisir une réponse !'; }, incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Un nombre est mal écrit ! Écris un nombre entier, avec le signe − devant s’il est négatif.' },
    messages: { faux: 'Faux !', toujours: 'Faux ! Tu ne connais le résultat que pour une seule valeur !' },
    verifier: function (q, r) {
      if (q.numero % 2) return MEP.litteral.entiers(r, exo.attendus(q)).code;
      return !r ? 'vide' : r === exo.solution(q) ? 'juste' : r === 'toujours' && exo.solution(q) === 'parfois' ? 'toujours' : 'faux';
    },
    fautes: function (q, r) { return q.numero % 2 ? MEP.litteral.entiers(r, exo.attendus(q)).fautes : ['reponse']; },
    solution: function (q) {
      const a = exo.attendus(q);
      return q.numero % 2 ? { r1: MEP.litteral.saisir(a.r1), r2: MEP.litteral.saisir(a.r2) } : a.r1 === a.r2 ? 'parfois' : 'differents';
    },
    explication: function (q) {
      const L = MEP.litteral, P = L.par, v = q.v, s = S(q), a = exo.attendus(q), titre = function (t) { return MEP.html('span', { style: 'display:block;margin-top:8px' }, t); };
      if (q.numero % 2) return [titre('Premier calcul :')].concat(L.lignes([
        q.n1 + ' = (' + q.a + ' × ' + P(v) + s + q.b + ')(' + q.c + ' × ' + P(v) + s + q.d + ')',
        q.n1 + ' = ' + (q.a * v + q.s * q.b) + ' × ' + P(q.c * v + q.s * q.d), q.n1 + ' = ' + a.r1]), titre('Second calcul :'), L.lignes([
        q.n2 + ' = ' + q.e + ' × ' + P(v) + '²' + s + q.f + ' × ' + P(v) + ' + ' + q.g,
        q.n2 + ' = ' + q.e * v * v + s + P(q.f * v || 0) + ' + ' + q.g, q.n2 + ' = ' + a.r2]));
      return a.r1 === a.r2
        ? [q.n1 + ' et ' + q.n2 + ' sont égaux pour ', L.E(q.x + ' = ' + v), '. Ce seul résultat ne dit rien pour les autres valeurs de ', L.E(q.x), '.']
        : ['Pour ', L.E(q.x + ' = ' + v), ', ' + q.n1 + ' et ' + q.n2 + ' ne sont pas égaux. Un seul exemple comme celui-ci suffit pour dire qu’ils ne sont pas toujours égaux.'];
    },
    consigne: function (q, champ) {
      const L = MEP.litteral, E = L.E, a = exo.attendus(q);
      const donne = L.p(['On donne ', E(q.n1 + ' = (' + q.a + q.x + S(q) + q.b + ')(' + q.c + q.x + S(q) + q.d + ')'), ' et ', E(q.n2 + ' = ' + q.e + q.x + '²' + S(q) + q.f + q.x + ' + ' + q.g), '.']);
      if (q.numero % 2) return [donne, L.p(['Pour ', E(q.x + ' = ' + q.v), ', calcule :']), L.p([q.n1 + ' = ', champ('r1')]), L.p([q.n2 + ' = ', champ('r2')])];
      return [donne, L.p(['Pour ', E(q.x + ' = ' + q.v), ', on a trouvé : ', E(q.n1 + ' = ' + a.r1), ' et ', E(q.n2 + ' = ' + a.r2), '.']), L.p('D’après ce seul résultat, que peut-on affirmer ?')];
    },
    saisie: function (q) {
      if (q.numero % 2) return { type: 'champs', touches: '1234567890−'.split(''), max: 6, champs: { r1: { etiquette: 'Valeur de ' + q.n1 }, r2: { etiquette: 'Valeur de ' + q.n2 } } };
      const E = MEP.litteral.E, noms = q.n1 + ' et ' + q.n2;
      return { type: 'choix', choix: [
        ['toujours', MEP.html('span', {}, [noms + ' sont égaux pour toutes les valeurs de ', E(q.x), '.'])],
        ['parfois', MEP.html('span', {}, [noms + ' sont parfois égaux : ils le sont pour ', E(q.x + ' = ' + q.v), ', mais on ne sait pas pour les autres valeurs.'])],
        ['differents', MEP.html('span', {}, noms + ' sont différents : ils ne sont pas toujours égaux.')]
      ] };
    },
    exemples: function (q) {
      if (q.numero % 2 === 0) return exo.solution(q) === 'parfois' ? [['toujours', 'toujours']] : [['toujours', 'faux']];
      const s = exo.solution(q);
      return [[{ r1: s.r1, r2: '' }, 'incomplet'], [{ r1: '3−', r2: s.r2 }, 'ecriture'], [{ r1: MEP.litteral.saisir(exo.attendus(q).r1 + 1), r2: s.r2 }, 'faux']];
    },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('On remplace la lettre par la valeur donnée dans les deux expressions. Un nombre négatif se met entre parenthèses.'),
        L.p(['Exemple : ', E('E = (5 - 2k)(3k + 4)'), ' et ', E('F = 3k² + 4k + 8'), '.']),
        L.p(['Pour ', E('k = -1'), ' :']), L.p(L.lignes(['E = (5 - 2 × (-1))(3 × (-1) + 4) = 7 × 1 = 7', 'F = 3 × (-1)² + 4 × (-1) + 8 = 3 - 4 + 8 = 7'])),
        L.p('Les deux nombres sont égaux pour cette valeur. Cela ne prouve pas qu’ils sont égaux pour toutes les valeurs.'),
        L.p(['Pour ', E('k = -2'), ' : ', E('E = 9 × (-2) = -18'), ' et ', E('F = 12 - 8 + 8 = 12'), '. Les résultats ne sont pas les mêmes : on est sûr que E et F ne sont pas toujours égaux.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
