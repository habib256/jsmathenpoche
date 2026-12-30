/*
 * 3N3s8ex3.js — « Découverte de x² = a »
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
    id: '3N3s8ex3',
    titre: 'Découverte de x² = a',
    questions: 10,
    essais: 1,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux', 'exercices/communs/3N3s7equations'],
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'signe', 'valeur_exacte']); },
    preparer: function (alea) {
      const R = MEP.radicaux3N3s7;
      return { a: alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9]), b: R.jusqua(function () { return alea.entier(2, 9); }, R.libre), c: R.jusqua(function () { return alea.entier(2, 9); }, R.libre) };
    },
    // Les questions paires reprennent la question précédente sous forme d'équation.
    tirer: function (numero, alea, partie) {
      const s = partie.serie, rang = Math.ceil(numero / 2);
      return { numero: numero, equation: numero % 2 === 0, N: [s.a[0] * s.a[0], 0, -s.a[1] * s.a[1], s.b, 0][rang - 1], ordre: alea.melange([0, 1, 2]) };
    },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, E = MEP.equations3N3s7;
      if (q.numero < 9) {
        const o = E.carre(q.N), N = R.n(q.N);
        o.ordre = q.ordre;
        o.enonce = [q.equation ? 'On cherche les solutions de l’équation $x² = ' + N + '$.' : 'On cherche les nombres dont le carré vaut ' + N + '. On note $x$ un tel nombre.'];
        if (!q.equation) o.mots = { question: 'Choisis la bonne proposition.', choix: ['Il n’y a aucun nombre dont le carré vaut ' + N + '.', 'Il y a un seul nombre dont le carré vaut ' + N + '.', 'Il y a deux nombres dont le carré vaut ' + N + '.'], fin: q.N ? 'Donne la valeur exacte de ces deux nombres.' : 'Donne ce nombre.' };
        else o.mots = { question: 'Choisis la bonne proposition.', choix: ['L’équation n’a aucune solution.', 'L’équation a une seule solution.', 'L’équation a deux solutions.'], fin: q.N ? 'Donne la valeur exacte des deux solutions.' : 'Donne cette solution.' };
        return E.resoudre(o);
      }
      const signes = ['a', '0', '<', '=', '>'], valeurs = ['a', '0', '√', '−'], quoi = q.equation ? ['l’équation n’a aucune solution', 'l’équation a une seule solution', 'l’équation a deux solutions'] : ['il n’y a aucun nombre dont le carré vaut $a$', 'il y a un seul nombre dont le carré vaut $a$', 'il y a deux nombres dont le carré vaut $a$'];
      const c = function (l) { return { un: l, touches: signes, max: 3, minuscules: true, etiquette: 'Condition' }; }, v = function (l) { return { un: l, touches: valeurs, max: 3, formule: true, etiquette: 'Valeur' }; };
      const juste = { n: 'a<0', z: 'a=0', s: '0', p: 'a>0', x: '√a', y: '−√a' };
      const avec = function (o) { return Object.assign({}, juste, o); };
      const lignes = q.ordre.map(function (k) { return ['Si {n}, alors ' + quoi[0] + '.', 'Si {z}, alors ' + quoi[1] + ' : {s}', 'Si {p}, alors ' + quoi[2] + ' : {x} et {y}'][k]; });
      return [R.champs({ essais: 1, lignes: [q.equation ? '$a$ désigne un nombre. On cherche les solutions de l’équation $x² = a$.' : '$a$ désigne un nombre. On cherche les nombres dont le carré vaut $a$.', 'Complète avec une condition sur $a$ (comparaison avec 0), puis avec les valeurs exactes.'].concat(lignes),
        x: { n: c(['a<0', '0>a']), z: c(['a=0', '0=a']), s: v(['0', 'a', '√a', '√0', '−a', '−√a']), p: c(['a>0', '0<a']), x: v(['√a']), y: v(['−√a']) },
        controle: function (r) { return r.x === '−√a' && r.y === '√a' && r.n && ['n', 'z', 's', 'p'].every(function (k) { return ({ n: ['a<0', '0>a'], z: ['a=0', '0=a'], s: ['0', 'a', '√a', '√0', '−a', '−√a'], p: ['a>0', '0<a'] })[k].indexOf(r[k]) >= 0; }) ? 'ok' : ''; },
        fautes: function (r) {
          const bon = { n: ['a<0', '0>a'], z: ['a=0', '0=a'], s: ['0', 'a', '√a', '√0', '−a', '−√a'], p: ['a>0', '0<a'], x: ['√a'], y: ['−√a'] };
          if (r.x === '−√a' || r.y === '√a') { bon.x = ['−√a']; bon.y = ['√a']; }
          return Object.keys(bon).filter(function (k) { return bon[k].indexOf(r[k]) < 0; });
        },
        solution: juste, autres: [avec({ x: '−√a', y: '√a' }), avec({ n: '0>a', z: '0=a', p: '0<a', s: 'a' })], faux: [[avec({ n: 'a>0', p: 'a<0' }), 'faux'], [avec({ y: '√a' }), 'faux'], [avec({ y: 'a' }), 'faux']],
        explication: ['Un carré n’est jamais négatif, et 0 est le seul nombre dont le carré vaut 0.', 'Si $a$ est positif et différent de 0, deux nombres opposés ont pour carré $a$ : $√a$ et $−√a$.'], toujours: true })];
    },
    aide: function (zone) {
      MEP.radicaux3N3s7.aide(zone, ['Le carré d’un nombre est toujours positif ou nul, que ce nombre soit positif ou négatif.', 'Deux nombres opposés ont le même carré : $11² = 121$ et $(−11)² = 121$.', 'Si $b$ est un nombre positif, $√b$ est le nombre positif dont le carré est $b$ : $(√(13))² = 13$.', 'Pour chaque proposition, demande-toi quels nombres, positifs, négatifs ou nuls, conviennent.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
