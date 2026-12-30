/*
 * 4N4s5ex7.js — « Traduire une phrase par une équation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMBRES = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];
  const PARTS = ['', '', 'à la moitié', 'au tiers', 'au quart', 'au cinquième', 'au sixième', 'au septième', 'au huitième', 'au neuvième', 'au dixième'];
  // u, v : les deux lettres. Phrases : n(k) est la quantité écrite ; grand : lettre de la plus grande valeur ; inverse : la phrase qu'aurait traduite l'élève en échangeant les deux.
  const s = function (k) { return k > 1 ? 's' : ''; };
  const ans = function (k) { return NOMBRES[k] + ' an' + s(k); };
  const rep = function (k, bonne) { return (k === 1 ? 'une' : NOMBRES[k]) + (bonne ? ' bonne' + s(k) : '') + ' réponse' + s(k); };
  const kg = function (k) { return NOMBRES[k] + ' kg'; };
  const fois = function (k) { return NOMBRES[k] + ' fois'; };
  const JEUX = [
    { u: 'm', v: 't', notes: [['m', 'mon âge'], ['t', 'ton âge']], quoi: 'les deux âges', phrases: [
      ['m', function (k) { return 'J’ai ' + ans(k) + ' de plus que toi.'; }, function (k) { return 'Tu as ' + ans(k) + ' de plus que moi.'; }],
      ['m', function (k) { return 'Tu as ' + ans(k) + ' de moins que moi.'; }, function (k) { return 'J’ai ' + ans(k) + ' de moins que toi.'; }],
      ['t', function (k) { return 'Nous avons ' + ans(k) + ' d’écart, tu es l’aîné.'; }, function (k) { return 'Nous avons ' + ans(k) + ' d’écart, je suis l’aîné.'; }],
      ['m', function (k) { return 'Tu es plus jeune que moi de ' + ans(k) + '.'; }, function (k) { return 'Je suis plus jeune que toi de ' + ans(k) + '.'; }],
      ['t', function (k) { return 'Je suis né ' + ans(k) + ' après toi.'; }, function (k) { return 'Tu es né ' + ans(k) + ' après moi.'; }]] },
    { u: 'c', v: 'd', notes: [['c', 'le nombre de bonnes réponses de Colin'], ['d', 'le nombre de bonnes réponses de Domitille']], quoi: 'les deux résultats', phrases: [
      ['d', function (k) { return 'Colin a donné ' + rep(k, true) + ' de moins que Domitille.'; }, function (k) { return 'Domitille a donné ' + rep(k, true) + ' de moins que Colin.'; }],
      ['c', function (k) { return 'Domitille a donné ' + rep(k, true) + ' de moins que Colin.'; }, function (k) { return 'Colin a donné ' + rep(k, true) + ' de moins que Domitille.'; }],
      ['d', function (k) { return 'Domitille a gagné, avec ' + rep(k, true) + ' d’avance sur Colin.'; }, function (k) { return 'Colin a gagné, avec ' + rep(k, true) + ' d’avance sur Domitille.'; }],
      ['c', function (k) { return 'Colin a donné ' + rep(k, true) + ' de plus que Domitille.'; }, function (k) { return 'Domitille a donné ' + rep(k, true) + ' de plus que Colin.'; }],
      ['c', function (k) { return 'Colin a tout juste, Domitille s’est trompée ' + fois(k) + '.'; }, function (k) { return 'Domitille a tout juste, Colin s’est trompé ' + fois(k) + '.'; }]] },
    { u: 'e', v: 'f', notes: [['e', 'la masse du cartable d’Épicure, en kg'], ['f', 'la masse du cartable de Flibuste, en kg']], quoi: 'les deux masses', phrases: [
      ['f', function (k) { return 'Le cartable d’Épicure pèse ' + kg(k) + ' de moins que celui de Flibuste.'; }, function (k) { return 'Le cartable de Flibuste pèse ' + kg(k) + ' de moins que celui d’Épicure.'; }],
      ['e', function (k) { return 'Le cartable d’Épicure pèse ' + kg(k) + ' de plus que celui de Flibuste.'; }, function (k) { return 'Le cartable de Flibuste pèse ' + kg(k) + ' de plus que celui d’Épicure.'; }],
      ['e', function (k) { return 'Le cartable de Flibuste est moins lourd de ' + kg(k) + ' que celui d’Épicure.'; }, function (k) { return 'Le cartable d’Épicure est moins lourd de ' + kg(k) + ' que celui de Flibuste.'; }],
      ['f', function (k) { return 'Il y a ' + kg(k) + ' de différence entre les deux cartables, celui d’Épicure est le plus léger.'; }, function (k) { return 'Il y a ' + kg(k) + ' de différence entre les deux cartables, celui de Flibuste est le plus léger.'; }],
      ['e', function (k) { return 'Le cartable de Flibuste pèse ' + kg(k) + ' de moins que celui d’Épicure.'; }, function (k) { return 'Le cartable d’Épicure pèse ' + kg(k) + ' de moins que celui de Flibuste.'; }]] },
    { u: 'g', v: 'h', fois: true, notes: [['g', 'la fortune de Galiléo, en euros'], ['h', 'la fortune de Humboldt, en euros']], quoi: 'les deux sommes d’argent', phrases: [
      ['g', function (k) { return 'Galiléo est ' + fois(k) + ' plus riche que Humboldt.'; }, function (k) { return 'Humboldt est ' + fois(k) + ' plus riche que Galiléo.'; }],
      ['h', function (k) { return 'Humboldt est ' + fois(k) + ' plus riche que Galiléo.'; }, function (k) { return 'Galiléo est ' + fois(k) + ' plus riche que Humboldt.'; }],
      ['g', function (k) { return 'Humboldt est ' + fois(k) + ' moins riche que Galiléo.'; }, function (k) { return 'Galiléo est ' + fois(k) + ' moins riche que Humboldt.'; }],
      ['h', function (k) { return 'Galiléo est ' + fois(k) + ' moins riche que Humboldt.'; }, function (k) { return 'Humboldt est ' + fois(k) + ' moins riche que Galiléo.'; }],
      ['h', function (k) { return 'Galiléo arrive ' + PARTS[k] + ' de la fortune de Humboldt.'; }, function (k) { return 'Humboldt arrive ' + PARTS[k] + ' de la fortune de Galiléo.'; }]] }
  ];
  const exo = {
    id: '4N4s5ex7',
    titre: 'Traduire une phrase par une équation',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules'],
    // Une seule situation pour toute la partie, cinq nombres.
    preparer: function (alea) {
      const jeu = alea.entier(0, 3), mini = jeu === 3 ? 2 : 1;
      const k = MEP.litteral.jusqua(function () { return [0, 1, 2, 3, 4].map(function () { return alea.entier(mini, mini + 8); }); },
        function (a) { return a[0] !== a[1] && a[0] !== a[2] && a[2] !== a[1] && a[2] !== a[3] && a[3] !== a[4]; });
      return { jeu: jeu, k: k };
    },
    tirer: function (numero, alea, partie) { return { numero: numero, jeu: partie.serie.jeu, k: partie.serie.k[numero - 1] }; },
    phrase: function (q) { return JEUX[q.jeu].phrases[q.numero - 1]; },
    // Égalité attendue ; echange : les deux lettres inversées.
    egalite: function (q, echange) {
      const j = JEUX[q.jeu], p = exo.phrase(q)[0], grand = echange ? (p === j.u ? j.v : j.u) : p, petit = grand === j.u ? j.v : j.u;
      return grand + '=' + (j.fois ? q.k + petit : petit + '+' + q.k);
    },
    // Écritures permises : l'égalité, et pour un multiple le quotient des deux lettres.
    permises: function (q, echange) {
      const e = exo.egalite(q, echange), l = [e];
      if (JEUX[q.jeu].fois) { const g = e[0], p = e[e.length - 1]; l.push(g + '/' + p + '=' + q.k, p + '/' + g + '=1/' + q.k); }
      return l;
    },
    remarques: { vide: 'Il faut compléter la case !', ecriture: 'Ton équation est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', relation: 'Une équation s’écrit avec un signe = !' },
    messages: {
      faux: 'Faux !',
      inversion: function (q) { return 'Tu as traduit la phrase : « ' + exo.phrase(q)[2](q.k) + ' » Tu as inversé ' + JEUX[q.jeu].quoi + ' !'; }
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      const juger = function (echange) { return exo.permises(q, echange).map(function (e) { return MEP.comparerEgalites(r, e, { mode: 'equivalente' }).code; }); };
      const codes = juger(false);
      if (codes.indexOf('juste') >= 0) return 'juste';
      if (['vide', 'ecriture', 'parenthese', 'signes', 'relation'].indexOf(codes[0]) >= 0) return codes[0];
      return juger(true).indexOf('juste') >= 0 ? 'inversion' : 'faux';
    },
    solution: function (q) { return exo.egalite(q); },
    autresJustes: function (q) {
      const e = exo.egalite(q), g = e[0], j = JEUX[q.jeu], p = g === j.u ? j.v : j.u;
      return j.fois ? [q.k + p + '=' + g, g + '÷' + q.k + '=' + p, g + '÷' + p + '=' + q.k, g + '=' + p + '×' + q.k] : [g + '−' + p + '=' + q.k, p + '=' + g + '−' + q.k, q.k + '+' + p + '=' + g, '−' + q.k + '=' + p + '−' + g];
    },
    explication: function (q) {
      const F = MEP.resultat4N4s5.F, j = JEUX[q.jeu], e = exo.egalite(q), g = e[0], p = g === j.u ? j.v : j.u;
      return ['Le plus grand des deux nombres est ', F(g), '. ', j.fois ? 'Il est égal à ' + q.k + ' fois ' : 'Il dépasse ', F(p), j.fois ? '' : ' de ' + q.k, ' : ', F(e), '. On peut aussi écrire ', F(exo.autresJustes(q)[1]), '.'];
    },
    consigne: function (q, champ) {
      const R = MEP.resultat4N4s5, j = JEUX[q.jeu];
      return [R.p('On note :'), R.liste(j.notes.map(function (n, i) { return [R.F(n[0]), ' : ' + n[1] + (i ? '.' : ' ;')]; })), R.p('Traduis la phrase suivante par une équation :'), R.p(MEP.html('strong', {}, exo.phrase(q)[1](q.k))), R.p(champ('reponse'))];
    },
    saisie: function (q) { const j = JEUX[q.jeu]; return { type: 'expressions', lettres: [j.u, j.v], avec: ['=', '÷'], sans: ['²'], max: 12, champs: { reponse: { etiquette: 'Équation' } } }; },
    exemples: function (q) {
      const j = JEUX[q.jeu], e = exo.egalite(q);
      return [[exo.egalite(q, true), 'inversion'], [j.u + '+' + j.v, 'relation'], [e + '+', 'ecriture'], [j.fois ? j.u + '=' + j.v + '+' + q.k : j.u + '+' + j.v + '=' + q.k, 'faux']].concat(exo.autresJustes(q).map(function (r) { return [r, 'juste']; }));
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.p('Cherche d’abord lequel des deux nombres est le plus grand. Écris ensuite ce qu’il faut faire au plus petit pour obtenir le plus grand.'),
        R.p(['Exemples : ', F('b'), ' est le nombre de livres de Basile, ', F('p'), ' est le nombre de livres de Paul.']),
        R.liste([
          ['« Basile a douze livres de plus que Paul. » Basile en a plus : ', F('b=p+12'), '. On peut aussi écrire ', F('b−p=12'), ' ou ', F('p=b−12'), '.'],
          ['« Paul a onze fois plus de livres que Basile. » Paul en a plus : ', F('p=11b'), '. On peut aussi écrire ', F('p÷11=b'), '.'],
          ['« Ils ont quinze livres d’écart, Basile en a moins. » Paul en a plus : ', F('p=b+15'), '.']
        ]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
