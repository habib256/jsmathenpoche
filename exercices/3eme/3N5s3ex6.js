/*
 * 3N5s3ex6.js — « Problèmes »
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
    id: '3N5s3ex6',
    titre: 'Problèmes',
    questions: 5,
    essais: 2,
    outils: ['calculatrice'],
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations', 'figures', 'exercices/communs/3N5s3figures'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !', calculer: 'Effectue le calcul : un seul nombre est attendu dans la case !' }, // écrits ici : 3N5s3ex7 copie l'exercice avant le chargement du module
    messages: { faux: 'Faux !', sens: 'Faux ! Regarde bien le sens de l’inégalité !' },
    figure: function (q, zone) { if (q.fig) MEP.figures3N5(zone, q.fig); else zone.hidden = true; },
    // Cinq problèmes, chacun une fois : périmètres, snack, aires, matchs, imprimeurs.
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]); },
    tirer: function (numero, alea, partie) {
      const i = I(), t = partie.serie[numero - 1], x = alea.un(['a', 'b', 'c', 'x', 'y', 'z']), p = function (c) { return c % 100 ? MEP.decimal(c, 2).texte(2) + ' €' : MEP.decimal(c, 2).texte() + ' €'; }, n = function (c) { return i.d(c, 2); };
      let v, q, e, fin; // v : valeur limite ; e : l'inéquation
      const strict = t === 1 || t === 3;
      if (t === 1) {
        const l = 60 + 15 * alea.entier(0, 4), d = i.d(l, 1); v = i.d(2 * l / 3, 1); e = '4' + x + ' > ' + x + '+2×' + d; // l, en dixièmes, est un multiple de 15
        q = { fig: { genre: 'carre', l: [x, d] }, bas: ['Pour quelles valeurs de $' + x + '$ le périmètre du carré est-il plus grand que celui du triangle isocèle ?'], corr: [] };
        fin = 'Le périmètre du carré est plus grand que celui du triangle pour $' + x + '$ strictement supérieur à $' + v + '$.';
      } else if (t === 2) {
        const m = 850 + 50 * alea.entier(0, 3), a = 350 + 50 * alea.entier(0, 3), b = 80 + 10 * alea.entier(0, 4); v = n((m - a - b) / 2); e = n(a) + '+' + n(b) + '+2' + x + ' ≥ ' + n(m); // m − a − b est pair
        q = { bas: ['Un snack n’accepte le paiement par carte bancaire que pour un montant au moins égal à ' + p(m) + '. Un client achète un sandwich à ' + p(a) + ' et une boisson à ' + p(b) + '. Il n’a pas d’argent liquide. Pour pouvoir régler avec sa carte, il décide de prendre deux desserts identiques.', 'Comment doit-il choisir le prix de ces desserts ? On note $' + x + '$ le prix d’un dessert, en euros.'], corr: [] };
        fin = 'Chaque dessert doit coûter au moins ' + p((m - a - b) / 2) + '.';
      } else if (t === 3) {
        const P = alea.parmi(6, 'ABCDEFGH'.split('')), f = 36 + 2 * alea.entier(0, 11), nom = function (r) { return r.map(function (k) { return P[k - 1]; }).join(''); }, d = function (k) { return i.d(k, 1); };
        v = d((f - 10) / 2); e = '((' + d(f) + '+' + d(f + 20) + ')/2)×' + x + ' > ((' + x + '+' + x + '+2)/2)×' + d(f - 10);
        q = { fig: { genre: 'trapezes', points: P, l: [d(f - 10), x, d(f), d(f + 20), x + '+2'] }, bas: ['Pour quelles valeurs de $' + x + '$ l’aire du trapèze ' + nom([1, 2, 5, 6]) + ' est-elle supérieure à celle du trapèze ' + nom([1, 2, 3, 4]) + ' ?'],
          corr: [{ l: [[null, d(f + 10) + x + ' > ' + d(f - 10) + '×(' + x + '+1)'], [null, '2' + x + ' > ' + d(f - 10)]] }] };
        fin = 'L’aire de ' + nom([1, 2, 5, 6]) + ' est supérieure à celle de ' + nom([1, 2, 3, 4]) + ' pour $' + x + '$ strictement supérieur à $' + v + '$.';
      } else if (t === 4) {
        const a = 650 + 50 * alea.entier(0, 3), d = 400 + 50 * alea.entier(0, 2), k = alea.entier(9, 12); v = String(k); e = n(d * k) + '+' + n(a) + x + ' ≤ ' + n(a + d) + x;
        q = { bas: ['Pour assister aux matchs de football de l’équipe de France, j’ai deux possibilités :', '– je paie un abonnement de ' + p(d * k) + ', puis ' + p(a) + ' par match ;', '– je paie ' + p(a + d) + ' par match, sans abonnement.', 'Pour quels nombres de matchs la formule avec abonnement n’est-elle pas plus chère que l’autre ? On note $' + x + '$ le nombre de matchs vus.'], corr: [] };
        fin = 'Il faut assister à au moins ' + k + ' matchs.';
      } else {
        const f = 720 + 10 * alea.entier(0, 6), a = 350 + 5 * alea.entier(0, 7), k = 450 + 10 * alea.entier(0, 14), g = f - k / 2; v = String(k); e = f + '+' + n(a) + x + ' ≤ ' + g + '+' + n(a + 50) + x;
        q = { bas: ['Une société veut imprimer des livres. Elle contacte deux imprimeurs :', '– le premier loue la machine ' + f + ' € et les frais de fabrication s’élèvent à ' + p(a) + ' par livre ;', '– le deuxième loue la machine ' + g + ' € et les frais de fabrication s’élèvent à ' + p(a + 50) + ' par livre.', 'Pour quels nombres de livres le premier imprimeur n’est-il pas plus cher que le deuxième ? On note $' + x + '$ le nombre de livres fabriqués.'], corr: [] };
        fin = 'Il est préférable de s’adresser au premier imprimeur à partir de ' + k + ' livres.';
      }
      const m = strict ? ['strictement inférieur à', 'strictement supérieur à'] : ['inférieur ou égal à', 'supérieur ou égal à'];
      q.bas.push('Pour $' + x + '$ {s} {v}');
      q.champs = [{ n: 's', g: 'c', v: 'sup', o: alea.melange([['inf', m[0]], ['sup', m[1]]]), e: 'Comparaison', f: 'sens' }, { n: 'v', g: 'n', v: v, e: 'Nombre', max: 5, centimes: t === 2 }]; // prix : 1,10 est accepté
      q.corr = ['On résout l’inéquation :', { l: [[null, e]] }].concat(q.corr, 'On trouve $' + x + (strict ? ' > ' : ' ≥ ') + v + '$. ' + fin);
      return q;
    },
    aide: function (zone) {
      I().aide(zone, ['Exprime les deux grandeurs à comparer en fonction de l’inconnue, écris l’inéquation, puis résous-la.', 'Exemple : un club propose une carte à 15 € puis 2 € par séance, ou bien 5 € par séance sans carte. Pour combien de séances $s$ la carte n’est-elle pas plus chère ?', { pas: '15+2s ≤ 5s' }, 'La carte n’est pas plus chère à partir de 5 séances.',
        'Attention : quand on multiplie ou divise par un nombre négatif, le sens de l’inégalité change. Aire d’un trapèze : (grande base + petite base) × hauteur ÷ 2.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
