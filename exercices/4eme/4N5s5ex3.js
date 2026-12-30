/*
 * 4N5s5ex3.js — « Ordre et produit par un relatif (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Questions 2 à 4 : trois essais numériques. Question 5 : conjecture. Questions 6 à 9 : preuve. Question 10 : règle.
  const NOMS = { positif: 'positif', negatif: 'négatif', meme: 'dans le même ordre.', inverse: 'dans l’ordre inverse.' };
  const contraire = function (s) { return { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[s]; };

  const exo = {
    id: '4N5s5ex3',
    titre: 'Ordre et produit par un relatif (découverte)',
    essais: 2,
    modules: ['champs', 'choix', 'exercices/communs/4N5ecriture'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Un des nombres est mal écrit !' },
    messages: { faux: 'Faux !', produit: 'Faux ! Vérifie tes produits.', ordre: 'Tes produits sont justes. Vérifie leur comparaison !' },
    preparer: function (alea) {
      const n = function (max) { return alea.entier(2, max); }, s = alea.signe(), essais = [[n(16), 0, -n(16)], [s * n(17), -s * n(17), -n(17)], [-n(16), 0, -n(17)]];
      do essais[0][1] = n(16); while (essais[0][1] === essais[0][0]);
      do essais[2][1] = -n(17); while (essais[2][1] === essais[2][0]);
      return { signe: alea.un(['<', '>']), essais: essais.map(function (e) { // signe strict ou large
        return { a: e[0], b: e[1], c: e[2], signe: alea.un(e[0] < e[1] ? ['<', '≤'] : ['>', '≥']) };
      }) };
    },
    tirer: function (numero, alea, partie) {
      const q = { genre: numero, ordre: alea.melange([0, 1]) };
      if (numero > 1 && numero < 5) return Object.assign(q, partie.serie.essais[numero - 2]);
      if (numero === 5) q.essais = partie.serie.essais;
      if (numero > 5 && numero < 10) q.signe = partie.serie.signe;
      return q;
    },
    solution: function (q) {
      const E = MEP.eq, m = q.signe === '<' ? 'negatif' : 'positif', autre = q.signe === '<' ? 'positif' : 'negatif';
      if (q.genre === 1) return { r1: 'positif' };
      if (q.genre < 5) return { p1: E.s(q.a * q.c), p2: E.s(q.b * q.c), r1: contraire(q.signe) };
      if (q.genre === 5) return { r1: 'inverse' };
      if (q.genre === 6) return { r1: m };
      if (q.genre < 9) return { r1: m, r2: autre };
      if (q.genre === 9) return { r1: q.signe, r2: contraire(q.signe) };
      return { r1: 'meme', r2: 'inverse' };
    },
    verifier: function (q, r) {
      const s = exo.solution(q), noms = Object.keys(s), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return noms.length === 1 || vides === noms.length ? 'vide' : 'incomplet';
      if (s.p1) {
        const p = [r.p1, r.p2].map(MEP.eq.entier);
        if (p.indexOf(null) >= 0) return 'ecriture';
        if (p[0] !== q.a * q.c || p[1] !== q.b * q.c) return 'produit';
        return r.r1 === s.r1 ? 'juste' : 'ordre';
      }
      return noms.every(function (n) { return r[n] === s[n]; }) ? 'juste' : 'faux';
    },
    constat: function (e) { const E = MEP.eq; return '$' + E.s(e.a) + ' ' + e.signe + ' ' + E.s(e.b) + '$, et $' + E.s(e.a) + ' × ' + E.p(e.c) + ' ' + contraire(e.signe) + ' ' + E.s(e.b) + ' × ' + E.p(e.c) + '$.'; },
    explication: function (q) {
      const E = MEP.eq, s = q.signe;
      if (q.genre === 1) return E.m('Exemple : $2 < 3$ et $2 × 10 < 3 × 10$. Tu vas maintenant essayer avec des nombres négatifs.');
      if (q.genre < 5) return E.m('$' + E.s(q.a * q.c) + ' ' + contraire(s) + ' ' + E.s(q.b * q.c) + '$ : l’ordre a changé.');
      if (q.genre === 5) return 'Dans les trois essais, le signe de l’inégalité est inversé.';
      if (q.genre === 6) return E.m(s === '<' ? 'Un nombre moins un nombre plus grand : la différence est négative.' : 'Un nombre moins un nombre plus petit : la différence est positive.');
      if (q.genre === 7) return 'Le produit de deux nombres de même signe est positif, le produit de deux nombres de signes contraires est négatif.';
      if (q.genre === 8) return E.m('$c(a − b) = ca − cb$ : les deux nombres ont le même signe.');
      if (q.genre === 9) return E.m('Si $ca − cb$ est négatif, alors $ca < cb$. S’il est positif, alors $ca > cb$.');
      return 'Multiplier par un nombre strictement négatif inverse l’ordre. Multiplier par un nombre strictement positif ne le change pas.';
    },
    consigne: function (q, champ) {
      const E = MEP.eq, s = q.signe, p = function (t) { return E.para(t, champ); };
      if (q.genre === 1) return [p('Lorsqu’on multiplie les deux membres d’une inégalité par un même nombre {r1}, alors les résultats restent dans le même ordre, c’est-à-dire que l’inégalité est conservée.')];
      if (q.genre < 5) {
        const a = '$' + E.s(q.a) + ' × ' + E.p(q.c), b = '$' + E.s(q.b) + ' × ' + E.p(q.c);
        return [p('Multiplie les deux membres de l’inégalité $' + E.s(q.a) + ' ' + s + ' ' + E.s(q.b) + '$ par $' + E.s(q.c) + '$ :'), p(a + ' =$ {p1}'), p(b + ' =$ {p2}'), p('Compare alors les résultats :'), p(a + '$ {r1} ' + b + '$')];
      }
      if (q.genre === 5) return [p('On obtient les résultats suivants :'), E.liste(q.essais.map(exo.constat)), p('Complète la conjecture : lorsqu’on multiplie les deux membres d’une inégalité par un même nombre négatif, alors il semble que…')];
      if (q.genre === 10) return [p('$a$, $b$ et $c$ sont des nombres relatifs. $a$ et $b$ sont rangés dans un certain ordre.'), p('Si $c$ est strictement positif, alors $ac$ et $bc$ sont rangés {r1}'), p('Si $c$ est strictement négatif, alors $ac$ et $bc$ sont rangés {r2}')];
      const m = s === '<' ? 'négatif' : 'positif', autre = s === '<' ? 'positif' : 'négatif', l = [p('$a$ et $b$ sont des nombres relatifs.'), p('Dire que $a ' + s + ' b$ revient à dire que $a − b$ est ' + (q.genre === 6 ? '{r1}' : m + '.'))];
      if (q.genre === 6) return l;
      [['positif', 'r1', m], ['négatif', 'r2', autre]].forEach(function (cas) {
        let t = 'Si $c$ est strictement ' + cas[0] + ' et $a ' + s + ' b$, alors $c(a − b)$ est ';
        if (q.genre === 7) t += '{' + cas[1] + '}';
        else t += cas[2] + '. On en déduit que $ca − cb$ est ' + (q.genre === 8 ? '{' + cas[1] + '}' : cas[2] + '. On a donc $ca$ {' + cas[1] + '} $cb$');
        l.push(p(t));
      });
      return l;
    },
    saisie: function (q) {
      const trier = function (l) { return q.ordre.map(function (i) { return l[i]; }); };
      if (q.genre === 5) {
        return { type: 'choix', groupes: { r1: { etiquette: 'Conjecture', choix: trier([['meme', 'les résultats restent dans le même ordre : l’inégalité est conservée.'], ['inverse', 'les résultats sont dans l’ordre inverse : l’inégalité change de sens.']]) } } };
      }
      const noms = function (l) { return trier(l).map(function (n) { return [n, NOMS[n] || n]; }); };
      const choix = q.genre === 10 ? noms(['meme', 'inverse']) : q.genre === 9 ? noms(['<', '>']) : q.genre > 1 && q.genre < 5 ? noms(q.signe === '<' || q.signe === '>' ? ['<', '>'] : ['≤', '≥']) : noms(['positif', 'negatif']);
      const champs = {};
      if (q.genre > 1 && q.genre < 5) { champs.p1 = { etiquette: 'Premier produit' }; champs.p2 = { etiquette: 'Deuxième produit' }; }
      champs.r1 = { choix: choix, etiquette: 'Première réponse', invite: '…' };
      if (q.genre > 6) champs.r2 = { choix: choix, etiquette: 'Deuxième réponse', invite: '…' };
      return { type: 'champs', touches: MEP.eq.TOUCHES, max: 5, champs: champs };
    },
    exemples: function (q) {
      const s = exo.solution(q);
      return !s.p1 ? [] : [[Object.assign({}, s, { p1: '4−' }), 'ecriture'], [Object.assign({}, s, { p2: '1' }), 'produit'], [Object.assign({}, s, { r1: q.signe }), 'ordre'], [Object.assign({}, s, { r1: '' }), 'incomplet']];
    },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(E.para('Pour les calculs :'), E.liste([
        'Le produit de deux nombres de même signe est positif. Le produit de deux nombres de signes contraires est négatif.',
        'De deux nombres négatifs, le plus petit est celui qui est le plus loin de zéro : $−50 < −20$.'
      ]), E.para('Pour la preuve :'), E.liste([
        'Compare $a$ et $b$ avec le signe de leur différence. Par exemple, $7 − 9$ et $9 − 7$ n’ont pas le même signe.',
        'Développe : $c(a − b) = ca − cb$.',
        'Pour chaque cas, cherche le signe de chaque facteur, puis le signe du produit.'
      ]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
