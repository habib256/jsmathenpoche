/*
 * 3N5s3ex5.js — « Mise en inéquation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; };
  const exo = {
    id: '3N5s3ex5',
    titre: 'Mise en inéquation',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations', 'figures', 'exercices/communs/3N5s3figures'],
    get remarques() { return I().remarques([]); },
    get messages() { return I().messages(['faux']); },
    figure: function (q, zone) { if (q.fig) MEP.figures3N5(zone, q.fig); else zone.hidden = true; },
    // Cinq problèmes, chacun une fois : périmètres, agences de voyage, montres, aires, salaire.
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]); },
    tirer: function (numero, alea, partie) {
      const i = I(), t = partie.serie[numero - 1], x = alea.un(['a', 'b', 'c', 'x', 'y', 'z']), p = function (c) { return c % 100 ? MEP.decimal(c, 2).texte(2) + ' €' : MEP.decimal(c, 2).texte() + ' €'; };
      const CHOISIS = 'Parmi les trois inéquations proposées, choisis celle qui correspond au problème.', n = function (c) { return i.d(c, 2); };
      let l, s, q; // l : trois couples de membres, le premier est le bon
      if (t === 1) {
        const a = alea.entier(30, 50), d = i.d(a, 1), deux = i.d(2 * a, 1);
        s = '>'; l = [[deux + '+2' + x, '3' + x], [d + x, '3' + x], [x + '+' + deux, '3' + x]];
        q = { fig: { genre: 'rectangle', l: [d, x] }, bas: ['Pour quelles valeurs de $' + x + '$ le périmètre du rectangle est-il plus grand que celui du triangle équilatéral ?', CHOISIS], corr: ['Périmètre du rectangle : $2×' + d + '+2×' + x + ' = ' + l[0][0] + '$. Périmètre du triangle équilatéral : $3' + x + '$.'] };
      } else if (t === 2) {
        const f = 150 + 10 * alea.entier(0, 4), g = f + 30 + 10 * alea.entier(0, 2), k = 5 * alea.entier(5, 8), m = k - 10;
        s = '≥'; l = [[f + '+' + n(k) + x, g + '+' + n(m) + x], [f + x + '+' + n(k), g + x + '+' + n(m)], ['(' + f + '+' + n(k) + ')' + x, '(' + g + '+' + n(m) + ')' + x]];
        q = { bas: ['Pour préparer un voyage de fin d’année, une classe s’adresse à deux agences :', '– la première propose un forfait de ' + f + ' € plus ' + p(k) + ' par kilomètre ;', '– la seconde propose un forfait de ' + g + ' € plus ' + p(m) + ' par kilomètre.', 'Pour quelles distances la seconde agence n’est-elle pas plus chère que la première ?', 'On note $' + x + '$ le nombre de kilomètres parcourus. ' + CHOISIS],
          corr: ['Prix de la première agence, en euros : $' + l[0][0] + '$. Prix de la seconde : $' + l[0][1] + '$. Le premier doit être supérieur ou égal au second.'] };
      } else if (t === 3) {
        const loc = 120 + 10 * alea.entier(0, 4), a = 500 + 50 * alea.entier(0, 3), v = a + 450, b = 90 + 10 * alea.entier(0, 1);
        s = '≥'; l = [['4,5' + x + '−' + loc, String(b)], [n(v) + x, b + '+' + loc], ['(' + n(v) + '−' + n(a) + ')' + x, String(b)]];
        q = { bas: ['Un commerçant vend des montres sur une foire. La location de l’emplacement coûte ' + loc + ' € par jour. Il achète chaque montre ' + p(a) + ' et la revend ' + p(v) + '.', 'Combien de montres doit-il vendre en un jour pour réaliser un bénéfice d’au moins ' + b + ' € ?', 'On note $' + x + '$ le nombre de montres vendues. ' + CHOISIS],
          corr: ['Chaque montre vendue rapporte $' + n(v) + '−' + n(a) + ' = 4,5$ €. Il faut encore retirer la location : le bénéfice, en euros, est $' + l[0][0] + '$.'] };
      } else if (t === 4) {
        const P = alea.parmi(6, 'ABCDEFGH'.split('')), h = alea.entier(3, 5), c = h + alea.entier(1, 2), d = c + alea.entier(3, 4), aire = i.d(5 * (c + d) * h, 1), nom = function (r) { return r.map(function (k) { return P[k - 1]; }).join(''); };
        s = '>'; l = [[h + x, aire + '−' + h + x], [h + x, aire], ['2' + x + '+' + 2 * h, String(h + c + d)]];
        q = { fig: { genre: 'trapeze', points: P, l: [String(c), x, String(h), String(d)] }, bas: ['Pour quelles valeurs de $' + x + '$ l’aire du rectangle ' + nom([1, 2, 5, 6]) + ' est-elle supérieure à celle du trapèze ' + nom([2, 3, 4, 5]) + ' ?', CHOISIS],
          corr: ['Aire du rectangle : $' + h + x + '$.', 'Le rectangle et le trapèze forment ensemble un grand trapèze d’aire $((' + c + '+' + d + ')×' + h + ')/2 = ' + aire + '$. Aire du trapèze ' + nom([2, 3, 4, 5]) + ' : $' + aire + '−' + h + x + '$.'] };
      } else {
        const f = 750 + 50 * alea.entier(0, 3), u = 65 + 5 * alea.entier(0, 4), v = 1400 + 100 * alea.entier(0, 3);
        s = '>'; l = [[f + '+' + u + x, String(v)], [f + x + '+' + u, String(v)], [u + x, v + '+' + f]];
        q = { bas: ['Un artisan est payé par un marchand de jouets de la façon suivante : il reçoit un salaire fixe de ' + f + ' € par mois, plus ' + u + ' € par jouet fabriqué.', 'Combien de jouets doit-il fabriquer par mois s’il veut un salaire mensuel supérieur à ' + v + ' € ?', 'On note $' + x + '$ le nombre de jouets fabriqués. ' + CHOISIS],
          corr: ['Le salaire fixe ne dépend pas du nombre de jouets : le salaire mensuel, en euros, est $' + l[0][0] + '$.'] };
      }
      const envers = alea.entier(0, 1), textes = l.map(function (m) { return '$' + (envers ? m[1] + ' ' + i.contraire(s) + ' ' + m[0] : m[0] + ' ' + s + ' ' + m[1]) + '$'; });
      return Object.assign(q, { choix: alea.melange([0, 1, 2]).map(function (k) { return [String(k), textes[k]]; }), bon: '0', corr: q.corr.concat('L’inéquation est donc ' + textes[0] + '.') });
    },
    aide: function (zone) {
      I().aide(zone, ['Exprime les deux grandeurs à comparer en fonction de l’inconnue, puis traduis la question par un signe : « plus grand que », « au moins »…', 'Exemple : un taxi coûte 3 € plus 2 € par kilomètre. Pour quelles distances le prix dépasse-t-il 20 € ?', 'On note $d$ le nombre de kilomètres : le prix, en euros, est $3+2d$. L’inéquation est $3+2d > 20$, ou $20 < 3+2d$.',
        'Pour les figures : périmètre d’un rectangle, $2×(L+l)$ ; aire d’un trapèze, (grande base + petite base) × hauteur ÷ 2.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
