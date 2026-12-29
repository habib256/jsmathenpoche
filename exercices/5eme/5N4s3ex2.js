/*
 * 5N4s3ex2.js — « Distributivité et géométrie »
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
    id: '5N4s3ex2',
    titre: 'Distributivité et géométrie',
    questions: 5,
    essais: 2,
    modules: ['figures', 'expressions', 'exercices/communs/5N4litteral', 'exercices/communs/5N4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !', memes: 'Il faut deux expressions différentes : un produit et une somme (ou une différence) !' },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre ou la parenthèse.', non_reduite: 'Les deux écritures doivent être simplifiées !' },
    tirer: function (numero, alea) {
      const a = alea.entier(2, 9), k = alea.entier(2, 9), moins = numero > 3, s = moins ? '−' : '+', produit = k + '(' + a + s + 'x)', somme = k * a + s + k + 'x';
      return {
        a: a, k: k, moins: moins, produit: produit, somme: somme, lettres: ['x'], sans: ['×', '²'],
        enonce: 'Exprime de deux façons différentes l’aire du rectangle ABCD en fonction de la longueur _x_' + (moins ? ' (_x_ est inférieur à ' + a + ')' : '') + '.',
        lignes: ['"Aire"(ABCD) = {r1}', '"Aire"(ABCD) = {r2}'], champs: { r1: { v: produit, titre: 'Première expression' }, r2: { v: somme, titre: 'Deuxième expression' } },
        note: 'On attend un produit et une ' + (moins ? 'différence' : 'somme') + ', avec des écritures simplifiées. La figure n’est pas en vraie grandeur.',
        correction: ['En entier, AD × AB :', '$"Aire"(ABCD) = ' + produit, 'Avec les deux rectangles, aire(AMND) ' + s + ' aire(MBCN) :', '$"Aire"(ABCD) = ' + k + '×' + a + s + k + 'x = ' + somme, 'On en déduit le développement :', '$' + produit + ' = ' + somme]
      };
    },
    // Le produit et la somme peuvent être donnés dans les deux ordres.
    juger: function (q, r) {
      const L = MEP.litteral5N4, noms = ['r1', 'r2'], vides = noms.filter(function (n) { return !r[n]; });
      if (vides.length) return { code: vides.length === 2 ? 'vide' : 'incomplet', fautes: [] };
      const p = noms.map(function (n) { return L.champ(r[n], { v: q.produit, genre: 'produit' }); }), s = noms.map(function (n) { return L.champ(r[n], { v: q.somme }); });
      const illisible = noms.filter(function (n, i) { return ['ecriture', 'parenthese', 'signes'].indexOf(p[i]) >= 0; });
      if (illisible.length) return { code: p[noms.indexOf(illisible[0])], fautes: illisible };
      const fautes = noms.filter(function (n, i) { return p[i] !== 'juste' && s[i] !== 'juste'; });
      if (fautes.length) { const i = noms.indexOf(fautes[0]); return { code: p[i] === 'envers' ? 'envers' : p[i] === 'faux' ? 'faux' : 'non_reduite', fautes: fautes }; }
      return { code: (p[0] === 'juste') === (p[1] === 'juste') ? 'memes' : 'juste', fautes: [] };
    },
    verifier: function (q, r) { return exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    solution: function (q) { return { r1: q.produit, r2: q.somme }; },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    autresJustes: function (q) { return [{ r1: q.somme, r2: q.produit }]; },
    exemples: function (q) {
      const s = q.moins ? '−' : '+';
      return [[{ r1: q.produit, r2: q.produit }, 'memes'], [{ r1: q.somme, r2: q.somme }, 'memes'], [{ r1: q.produit, r2: q.k * q.a + s + 'x' }, 'faux'], [{ r1: q.k + '+' + q.a + s + 'x', r2: q.somme }, 'faux'], [{ r1: '(' + q.a + s + 'x)' + q.k, r2: q.somme }, 'envers'], [{ r1: q.produit, r2: q.somme + '+x−x' }, 'non_reduite'],
        [{ r1: q.produit, r2: '' }, 'incomplet'], [{ r1: q.produit.slice(0, -1), r2: q.somme }, 'parenthese'], [{ r1: q.produit, r2: q.somme + '+' }, 'ecriture']];
    },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 420 ' + (q.moins ? 225 : 190), role: 'img', 'aria-label': q.moins ? 'Rectangle AMND de largeur ' + q.k + ' et de longueur ' + q.a + '. À droite, on lui enlève le rectangle MBCN de longueur x ; il reste le rectangle ABCD.' : 'Rectangle ABCD de largeur ' + q.k + ', partagé en deux rectangles : AMND de longueur ' + q.a + ' et MBCN de longueur x.' }, zone);
      MEP.aires5N4(svg, q.moins ? 80 : 45, { moins: q.moins, coupe: true, a: String(q.a), b: 'x', k: String(q.k) });
    },
    aide: function (zone) {
      const L = MEP.litteral5N4, svg = MEP.svg('svg', { viewBox: '0 0 420 170', 'class': 'schema', role: 'img', 'aria-label': 'Rectangle EFGH de hauteur 10, partagé en deux rectangles EPRH et PFGR de longueurs 11 et t' }, zone);
      const t = function (x, y, s, i) { MEP.svg('text', { 'class': 'lettre', x: x, y: y, dy: '.35em', style: i ? 'font-style:italic' : '' }, svg, s); };
      MEP.svg('path', { 'class': 'forme', d: 'M90 40H330V130H90Z' }, svg); MEP.svg('path', { 'class': 'trait', d: 'M230 40V130' }, svg);
      t(76, 28, 'E'); t(344, 28, 'F'); t(344, 144, 'G'); t(76, 144, 'H'); t(230, 26, 'P'); t(230, 148, 'R'); t(160, 26, '11'); t(280, 26, 't', 1); t(66, 85, '10');
      L.aide(zone, ['L’aire d’un rectangle est le produit de sa longueur par sa largeur. On peut exprimer l’aire de EFGH de deux façons.', 'En entier : EF = 11 + _t_, donc l’aire est 10 × (11 + _t_), que l’on écrit 10(11 + _t_). C’est un produit.', 'Par morceaux : aire(EPRH) + aire(PFGR) = 10 × 11 + 10 × _t_ = 110 + 10_t_. C’est une somme.', 'Si le rectangle est ce qui reste après en avoir enlevé un autre, on soustrait les longueurs, ou les aires.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
