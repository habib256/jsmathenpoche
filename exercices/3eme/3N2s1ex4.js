/*
 * 3N2s1ex4.js — « Développer, réduire »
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
    id: '3N2s1ex4',
    titre: 'Développer, réduire',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(['incomplet', 'un', 'zero']); },
    get messages() { return MEP.identites3N2.messages(['ligne1', 'final', 'non_reduite', 'non_developpee', 'simplifier', 'suppression', 'signe', 'dev1', 'dev2', 'effectue']); },

    tirer: function (numero, alea) {
      const I = MEP.identites3N2, M = MEP.lignesLitterales, S = M.S, P = M.P, e = function (a, b) { return alea.entier(a, b); }, J = I.jusqua, x = 'x', nom = 'ABCDE'[numero - 1];
      const b = function (a) { return J(function () { return [e(2, 9), e(2, 9)]; }, function (t) { return t[0] * t[1] < 40 && a(t); }); }, d = function () { return J(function () { return [e(2, 5), e(1, 4)]; }, function (t) { return t[0] !== t[1]; }); };
      let U, V, K, W, s, a, B, D; // U × V et K × W, dans l'ordre de l'énoncé, avec le signe s entre les deux
      if (numero === 1) { do { a = e(2, 5); B = [e(2, 9), e(2, 9)]; } while (B[0] * B[1] >= 40 || B[0] === B[1] || a === B[0]); D = d(); U = [[a, x], [B[0], '']]; V = [[1, x], [B[1], '']]; K = [[e(2, 7), '']]; W = [[D[0], x], [-D[1], '']]; s = 1; }
      else if (numero === 2 || numero === 3) {
        a = e(2, 5); B = b(function (t) { return a !== t[1]; }); D = d(); K = [[e(2, 7), '']]; W = [[D[0], x], [-D[1], '']]; s = -1;
        U = [[1, x], [numero === 2 ? -B[0] : B[0], '']]; V = [[a, x], [numero === 2 ? B[1] : -B[1], '']];
        if (numero === 3) { const t = [U, V]; U = K; V = W; K = t[0]; W = t[1]; }
      } else if (numero === 4) {
        a = e(2, 5); B = b(function (t) { return a !== t[1]; }); D = J(function () { return [e(2, 7), e(2, 5), e(1, 4)]; }, function (t) { return t[0] * t[2] < 40 && t[0] !== t[1]; });
        U = [[D[0], x], [D[1], '']]; V = [[1, x], [-D[2], '']]; K = [[1, x], [B[0], '']]; W = [[a, x], [-B[1], '']]; s = 1;
      } else { a = e(2, 5); B = b(function (t) { return a !== t[0]; }); U = [[1, x], [e(2, 7), '']]; V = [[1, x], [-e(2, 7), '']]; K = [[a, x], [-B[0], '']]; W = [[1, x], [B[1], '']]; s = -1; }
      const facteur = function (F) { return F.length === 1 ? M.mono(F[0]) : P(F); }, signe = s < 0 ? '−' : '+', d1 = M.dev(U, V), d2 = M.dev(K, W), suite = s < 0 ? M.oppose(d2) : d2, tout = S(d1.concat(suite)), res = M.reduit(tout);
      const depart = facteur(U) + P(V) + signe + facteur(K) + P(W), q = { nom: nom, lettres: [x], phrase: 'Développe, puis réduis l’expression $' + nom + '$.' };
      if (numero < 3) {
        const p = S(d1.concat([suite[0], [-suite[1][0], '']])); // −c × (−d) compté négatif
        return Object.assign(q, { lignes: [[nom, depart], ['', '{l1}', 'Développe mentalement les produits sans réduire.'], ['', '{r}', 'Réduis le plus possible.']], champs: { l1: 'Produits développés', r: 'Expression réduite' },
          controles: [{ n: 'l1', genre: 'dev', attendue: tout, faux: 'ligne1', sansFois: true, groupes: true, direct: 'effectue', pieges: s < 0 ? [['signe', p]] : [] }, { n: 'r', genre: 'reduite', attendue: res, faux: 'final', pieges: s < 0 ? [['signe', p]] : [] }],
          solution: { l1: tout, r: res }, justes: [{ l1: M.reduit(S(d1)) + S(suite).replace(/^(?!−)/, '+') }, { l1: '(' + S(d1) + ')' + signe + '(' + S(d2) + ')' }], textes: { signe: s < 0 ? 'Attention au signe du produit −' + K[0][0] + '×(' + M.mono(W[1]) + ') !' : '', effectue: 'La première ligne est déjà réduite : développe d’abord les produits sans réduire !' },
          dire: 'On développe les deux produits, puis on regroupe les termes semblables :', correction: [[nom, depart], ['', tout], ['', res]] });
      }
      const p = S(d1.concat([suite[0]], d2.slice(1)));
      return Object.assign(q, { lignes: [[nom, depart], ['', '({d1})' + signe + '({d2})', 'Développe mentalement les produits sans réduire.'], ['', '{l2}', 'Supprime les parenthèses.'], ['', '{r}', 'Réduis le plus possible.']],
        champs: { d1: 'Premier produit développé', d2: 'Deuxième produit développé', l2: 'Expression sans parenthèses', r: 'Expression réduite' },
        controles: [{ n: 'd1', genre: 'dev', attendue: S(d1), faux: 'dev1', sansFois: true }, { n: 'd2', genre: 'dev', attendue: S(d2), faux: 'dev2', sansFois: true }, { n: 'l2', genre: 'dev', attendue: tout, faux: 'suppression', sansFois: true, direct: 'effectue' }, { n: 'r', genre: 'reduite', attendue: res, faux: 'final' }],
        solution: { d1: S(d1), d2: S(d2), l2: tout, r: res }, justes: [{ d1: M.reduit(S(d1)), d2: M.reduit(S(d2)) }], essais: s < 0 ? [[{ l2: p }, 'suppression']] : [],
        textes: { suppression: 'L’étape de suppression des parenthèses est à corriger !', dev1: 'Le développement du premier produit est à corriger !', dev2: 'Le développement du deuxième produit est à corriger !' },
        dire: s < 0 ? 'On développe les deux produits. Devant la deuxième parenthèse, il y a un signe − : on change le signe de chacun de ses termes.' : 'On développe les deux produits. Devant la deuxième parenthèse, il y a un signe + : on garde le signe de chacun de ses termes.',
        correction: [[nom, depart], ['', '(' + S(d1) + ')' + signe + '(' + S(d2) + ')'], ['', tout], ['', res]] });
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['On développe d’abord chaque produit, sans réduire. On garde des parenthèses autour du deuxième développement s’il est précédé du signe −.', [['M', '(n+10)(2n−1)−(n+6)(n−8)'], ['', '(2n²−n+20n−10)−(n²−8n+6n−48)', 'on développe'], ['', '2n²−n+20n−10−n²+8n−6n+48', 'sans parenthèses'], ['', 'n²+21n+38', 'on réduit']],
        'Après un signe −, chaque terme de la parenthèse change de signe quand on la supprime. Après un signe +, rien ne change.', 'On peut aussi multiplier directement par un nombre négatif : $−6(2n−7)=−12n+42$.']);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
