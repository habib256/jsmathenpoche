/*
 * 3N2s5ex1.js — « Découverte »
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
    id: '3N2s5ex1',
    titre: 'Découverte',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N2s1calculs'],
    remarques: { vide: 'Il faut répondre !' },
    messages: { faux: 'Faux !' },

    tirer: function (numero, alea) {
      const q = { numero: numero };
      if (numero === 1) { q.a = alea.entier(3, 9); q.b = alea.entier(2, 9); q.lignes = [q.a + '×0', '0×(−' + q.b + ')', '0×0', '0×π', '0×x']; }
      return q;
    },
    // Une question = un seul temps : les questions à deux propositions n'ont qu'un essai.
    temps: function (q) {
      const p = MEP.identites3N2.p, ligne = function (l) { return MEP.html('p', {}, l); }, champs = function (noms) { return noms.reduce(function (o, n, i) { o[n] = { max: 3, etiquette: 'Résultat ' + (i + 1) }; return o; }, {}); };
      const choix = function (textes, liste, bonne, explication) {
        const autre = liste.filter(function (c) { return c[0] !== bonne; })[0][0];
        return {
          essais: 1, consigne: function (q, champ) { return textes.map(p).concat(champ('reponse')); }, saisie: { type: 'choix', choix: liste, colonnes: 2 },
          remarques: { vide: 'Il faut choisir une réponse !' }, messages: { faux: 'Faux !' }, toujoursExpliquer: true,
          verifier: function (q, r) { return !r ? 'vide' : r === bonne ? 'juste' : 'faux'; }, solution: bonne, exemples: [[autre, 'faux']], explication: function () { return explication.map(p); }
        };
      };
      if (q.numero === 1) {
        const noms = ['c1', 'c2', 'c3', 'c4', 'c5'], fautes = function (q, r) { return noms.filter(function (n) { return !/^0+$/.test((r[n] || '').trim()); }); };
        const cas = function (n) { return noms.reduce(function (o, c, i) { o[c] = i < n ? '1' : '0'; return o; }, {}); };
        return [{
          essais: 2, consigne: function (q, champ) { return [p('Complète. $x$ désigne un nombre quelconque.'), MEP.lignesFormules(q.lignes.map(function (l, i) { return [l, '{c' + (i + 1) + '}']; }), champ)]; },
          saisie: { type: 'champs', touches: '1234567890−'.split(''), champs: champs(noms) },
          remarques: { vide: 'Il faut compléter les cinq zones de saisie !', incomplet: 'Il faut compléter les cinq zones de saisie !' },
          messages: { faux: function (q, r) { const n = fautes(q, r).length; return n === 1 ? 'Il y a une erreur !' : 'Il y a ' + ['deux', 'trois', 'quatre', 'cinq'][n - 2] + ' erreurs !'; } },
          verifier: function (q, r) { const l = noms.filter(function (n) { return !!(r[n] || '').trim(); }).length; return !l ? 'vide' : l < 5 ? 'incomplet' : fautes(q, r).length ? 'faux' : 'juste'; },
          fautes: fautes, solution: cas(0), exemples: [[cas(1), 'faux'], [cas(3), 'faux'], [cas(5), 'faux'], [Object.assign(cas(0), { c5: '' }), 'incomplet']],
          explication: function () { return p('Multiplier un nombre par $0$ donne toujours $0$.'); }
        }];
      }
      if (q.numero === 2) return [choix(['Voici une propriété : « Si un facteur d’un produit est égal à $0$, alors ce produit est égal à $0$. »', 'Cette propriété est :'], [['vraie', 'vraie'], ['fausse', 'fausse']], 'vraie', ['Cette propriété est vraie. En effet, pour tout nombre $x$, $0×x=0$ et $x×0=0$.'])];
      if (q.numero === 3) return [choix(['Étudions la propriété réciproque : « Si un produit est nul, alors un au moins des facteurs de ce produit est nul. »', 'On suppose que $a×b=0$.', 'Si $a$ est égal à $0$, la propriété est-elle vérifiée ?'], [['oui', 'oui'], ['non', 'non']], 'oui', ['Oui : si $a=0$, un des facteurs du produit $a×b$ est bien égal à $0$.', 'Il reste à étudier le cas où $a$ n’est pas égal à $0$.'])];
      if (q.numero === 4) {
        const valeur = function (v) { const x = MEP.polynome(v); return !x ? '' : x.egale('b') ? 'b' : x.egale('0') ? '0' : ''; };
        return [{
          essais: 2, consigne: function (q, champ) { return [p('On suppose toujours que $a×b=0$.'), p('Si $a$ n’est pas égal à $0$, on peut diviser les deux membres de l’égalité par $a$. On obtient :'), ligne(MEP.formule('(a×b)/a = 0/a')), ligne(['c’est-à-dire ', champ('g'), MEP.formule(' = '), champ('d')])]; },
          saisie: { type: 'expressions', lettres: ['a', 'b'], sans: ['(', ')', '²'], avec: ['/'], champs: { g: { max: 6, etiquette: 'Premier membre' }, d: { max: 6, etiquette: 'Deuxième membre' } } },
          remarques: { vide: 'Il faut compléter les deux zones de saisie !', incomplet: 'Il faut compléter les deux zones de saisie !', ecriture: 'Écriture incorrecte !', simplifier: 'C’est juste, mais simplifie chaque membre !' }, messages: { faux: 'Faux ! Simplifie chacune des deux fractions.' },
          verifier: function (q, r) {
            const l = [(r.g || '').trim(), (r.d || '').trim()];
            if (!l[0] || !l[1]) return l[0] || l[1] ? 'incomplet' : 'vide';
            if (l.some(function (v) { return MEP.lireFormule(v).code; })) return 'ecriture';
            const v = l.map(function (x) { return valeur(x) || (x.replace(/\s/g, '') === '0/a' ? '0' : /^(a×b|b×a|ab|ba)\/a$/.test(x.replace(/\s/g, '')) ? 'b' : ''); }).sort().join('');
            return v !== '0b' ? 'faux' : l.every(function (x) { return /^(0|b|1b|1×b)$/.test(x); }) ? 'juste' : 'simplifier';
          },
          solution: { g: 'b', d: '0' }, autresJustes: [{ g: '0', d: 'b' }, { g: '1b', d: '0' }], exemples: [[{ g: 'a', d: '0' }, 'faux'], [{ g: 'b', d: '' }, 'incomplet'], [{ g: 'b+', d: '0' }, 'ecriture'], [{ g: 'b', d: '0/a' }, 'simplifier'], [{ g: 'b', d: 'a' }, 'faux']],
          explication: function () { return [p('$(a×b)/a=b$ et $0/a=0$, donc $b=0$.')]; }
        }];
      }
      return [choix(['On suppose toujours que $a×b=0$. On vient de montrer que, si $a$ n’est pas égal à $0$, alors $b=0$.', 'Si $a$ n’est pas égal à $0$, la propriété « Si un produit est nul, alors un au moins des facteurs de ce produit est nul » est-elle vérifiée ?'], [['oui', 'oui'], ['non', 'non']], 'oui', ['Oui : le facteur $b$ est égal à $0$.', 'On vient de démontrer que si un produit est nul, alors un au moins des facteurs de ce produit est nul.'])];
    },
    aide: function (zone) {
      const p = MEP.identites3N2.p;
      zone.append(p('Le produit d’un nombre par $0$ est égal à $0$ : par exemple, $125×0=0$.'), p('La réciproque d’une propriété « Si … alors … » s’obtient en échangeant les deux parties. Elle n’est pas toujours vraie : il faut la démontrer.'), p('Pour démontrer, on peut étudier tous les cas l’un après l’autre : un nombre est égal à $0$, ou il ne l’est pas.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
