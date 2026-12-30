/*
 * 3N1s2ex8.js — « Problèmes »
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
    id: '3N1s2ex8',
    titre: 'Problèmes',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut répondre aux deux questions !', zeros: 'Supprime les zéros inutiles !', ecriture: 'Un nombre est mal écrit !' },
    messages: { faux: 'Faux !', metres: 'Faux ! Donne la longueur en centimètres.', premiere: 'Faux ! La réponse à la première question ne convient pas.', seconde: 'Faux ! La réponse à la seconde question ne convient pas.' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]); },
    // n = p × u et m = p × v, avec u et v premiers entre eux : le PGCD est p.
    tirer: function (numero, alea, partie) {
      const A = MEP.arithmetique3N1, g = partie.serie[numero - 1], e = alea.entier;
      let p, u, v;
      do {
        p = [[15, 50], [150, 299], [30, 49], [50, 69], [20, 59]][g]; p = e(p[0], p[1]);
        if (g === 0) { v = e(7, 9); u = e(v + 1, v + 3); }
        else if (g === 1) { u = e(7, 11); v = e(u + 1, u + 4); }
        else { u = g === 2 ? e(40, 59) : g === 3 ? e(2, 8) : e(6, 12); v = g === 2 ? e(40, 59) : g === 3 ? e(2, 8) : e(6, 12); }
      } while (A.pgcd(u, v) !== 1 || g === 2 && (u <= v || A.euclide(u, v).length > 3) || u === v);
      const q = { genre: g, p: p, u: u, v: v, n: p * u, m: p * v };
      if (g === 1) { do { q.k = e(50, 99); q.w = e(50, 99); } while (q.k === q.w); }
      return q;
    },
    // Longueurs en mètres, prix en euros : centièmes exacts.
    centiemes: function (x) { return MEP.decimal(x, 2).texte(); },
    prix: function (x) { return Math.floor(x / 100) + ',' + ('0' + x % 100).slice(-2) + ' €'; },
    second: function (q) { return q.genre === 0 || q.genre === 2 ? q.u * q.v : q.genre === 1 ? q.u * q.k + q.v * q.w : q.u + q.v; },
    PB: [
      { un: 'Quelle est la mesure du côté d’une planche carrée ainsi obtenue ? {a} cm', deux: 'Combien de planches carrées va-t-on obtenir ? {b}' },
      { un: 'Quel nombre maximal de bouquets peut-il composer ? {a}', deux: 'À combien lui revient un de ces bouquets ? {b} €' },
      { un: 'Quelle doit être la mesure du côté d’une dalle ? {a} cm', deux: 'Combien de dalles sont nécessaires pour recouvrir le terrain ? {b}' },
      { un: 'Quel nombre maximal de tartelettes peut-il préparer ? {a}', deux: 'Quel est le nombre total de fruits par tartelette ? {b}' },
      { un: 'Quel nombre maximal de lots peut-il réaliser ? {a}', deux: 'Quel est le nombre total de timbres par lot ? {b}' }],
    texte: function (q) {
      const n = q.n, m = q.m, L = exo.centiemes;
      return ['Dans une planche de bois de ' + L(n) + ' m sur ' + L(m) + ' m, on souhaite découper des planches carrées, toutes identiques, sans faire de chute. La longueur du côté est un nombre entier de centimètres, le plus grand possible.',
        'Un grossiste en fleurs a reçu un lot de ' + n + ' roses et ' + m + ' tulipes. Il veut réaliser des bouquets tous identiques, composés de roses et de tulipes, en utilisant toutes les fleurs. Une rose lui revient à ' + exo.prix(q.k || 0) + ', une tulipe à ' + exo.prix(q.w || 0) + '.',
        'On veut recouvrir exactement, sans découpe, un terrain rectangulaire avec des dalles de béton carrées, toutes identiques. Le côté d’une dalle est un nombre entier de centimètres, le plus grand possible. Le terrain mesure ' + L(n) + ' m sur ' + L(m) + ' m.',
        'Un pâtissier dispose de ' + n + ' framboises et de ' + m + ' fraises. Il veut répartir tous ces fruits dans des tartelettes identiques et obtenir le plus grand nombre possible de tartelettes.',
        'Un philatéliste possède ' + n + ' timbres français et ' + m + ' timbres étrangers. Il souhaite vendre toute sa collection en réalisant le plus grand nombre possible de lots identiques : ils contiennent tous le même nombre de timbres français et le même nombre de timbres étrangers.'][q.genre];
    },
    consigne: function (q, champ) { const t = exo.PB[q.genre]; return MEP.arithmetique3N1.ps([exo.texte(q), '1. ' + t.un, '2. ' + t.deux], champ); },
    saisie: { type: 'champs', touches: '1234567890,'.split(''), champs: { a: { max: 5, etiquette: 'Réponse à la première question' }, b: { max: 6, etiquette: 'Réponse à la seconde question' } } },
    verdict: function (q, r) {
      if (!r.a && !r.b) return { code: 'vide', fautes: [] };
      if (!r.a || !r.b) return { code: 'incomplet', fautes: [] };
      const x = [MEP.lireNombre(r.a), MEP.lireNombre(r.b)], codes = x.map(function (y) { return y.code; }).filter(function (c) { return c; });
      if (/^0\d/.test(r.a) || /^0\d/.test(r.b)) return { code: 'zeros', fautes: [] };
      if (x.some(function (y) { return !y.valeur; })) return { code: codes[0] === 'zeros' ? 'zeros' : 'ecriture', fautes: [] };
      const a = x[0].valeur.egale(MEP.nb(q.p)), b = x[1].valeur.egale(MEP.decimal(exo.second(q), q.genre === 1 ? 2 : 0));
      if (a && b) return { code: 'juste', fautes: [] };
      if (!a && (q.genre === 0 || q.genre === 2) && x[0].valeur.egale(MEP.decimal(q.p, 2))) return { code: 'metres', fautes: b ? ['a'] : ['a', 'b'] };
      return { code: a ? 'seconde' : b ? 'premiere' : 'faux', fautes: (a ? [] : ['a']).concat(b ? [] : ['b']) };
    },
    verifier: function (q, r) { return exo.verdict(q, r).code; },
    fautes: function (q, r) { return exo.verdict(q, r).fautes; },
    solution: function (q) { return { a: String(q.p), b: MEP.saisi(MEP.decimal(exo.second(q), q.genre === 1 ? 2 : 0)).replace(/\s/g, '') }; },
    exemples: function (q) {
      const s = exo.solution(q), l = [[{ a: String(q.p + 1), b: s.b }, 'premiere'], [{ a: s.a, b: '1' }, 'seconde'], [{ a: '1', b: '1' }, 'faux'], [{ a: '0' + s.a, b: s.b }, 'zeros'], [{ a: s.a, b: ',5,' }, 'ecriture'], [{ a: s.a, b: '' }, 'incomplet']];
      return q.genre === 0 || q.genre === 2 ? l.concat([[{ a: exo.centiemes(q.p), b: s.b }, 'metres']]) : l;
    },
    explication: function (q) {
      const A = MEP.arithmetique3N1, n = q.n, m = q.m, p = q.p, u = q.u, v = q.v, L = exo.centiemes, s = exo.second(q), d = function (x) { return ' : ' + x + ' ÷ ' + p + ' = ' + x / p + '.'; };
      const t = [
        ['Dans la longueur' + d(n), 'Dans la largeur' + d(m), 'Nombre de planches : ' + u + ' × ' + v + ' = ' + s + '.'],
        ['Roses dans un bouquet' + d(n), 'Tulipes dans un bouquet' + d(m), 'Prix de revient : ' + u + ' × ' + exo.prix(q.k || 0) + ' + ' + v + ' × ' + exo.prix(q.w || 0) + ' = ' + exo.prix(s) + '.'],
        ['Dalles dans la longueur' + d(n), 'Dalles dans la largeur' + d(m), 'Nombre de dalles : ' + u + ' × ' + v + ' = ' + s + '.'],
        ['Framboises dans une tartelette' + d(n), 'Fraises dans une tartelette' + d(m), 'Fruits dans une tartelette : ' + u + ' + ' + v + ' = ' + s + '.'],
        ['Timbres français par lot' + d(n), 'Timbres étrangers par lot' + d(m), 'Timbres par lot : ' + u + ' + ' + v + ' = ' + s + '.']][q.genre];
      const quoi = ['La mesure du côté divise la longueur et la largeur de la planche, en centimètres : ' + L(n) + ' m = ' + n + ' cm et ' + L(m) + ' m = ' + m + ' cm.', 'Le nombre de bouquets divise le nombre de roses et le nombre de tulipes.',
        'La mesure du côté divise la longueur et la largeur du terrain, en centimètres : ' + L(n) + ' m = ' + n + ' cm et ' + L(m) + ' m = ' + m + ' cm.', 'Le nombre de tartelettes divise le nombre de framboises et le nombre de fraises.', 'Le nombre de lots divise le nombre de timbres de chaque sorte.'][q.genre];
      return A.ps([quoi + ' On cherche le plus grand diviseur commun : PGCD(' + n + ' ; ' + m + ') = ' + p + (q.genre === 0 || q.genre === 2 ? ' ; le côté mesure ' + p + ' cm.' : '.'),
        'Calcul du PGCD : ' + A.euclide(n, m).map(A.egalite).join(' ; ') + '.']).concat(A.ul(t));
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Exemple : avec 65 pommes et 26 poires, on veut remplir des paniers identiques en utilisant tous les fruits. Le nombre de paniers doit diviser 65 et 26. Le plus grand nombre possible de paniers est donc PGCD(65 ; 26) = 13.'),
        A.p('Dans chaque panier, il y a 65 ÷ 13 = 5 pommes et 26 ÷ 13 = 2 poires, soit 7 fruits.'),
        A.p('Pour découper ou recouvrir un rectangle avec des carrés, le côté du carré doit diviser la longueur et la largeur. Convertis d’abord les longueurs en centimètres pour travailler avec des nombres entiers.'));
      A.aideEuclide(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
