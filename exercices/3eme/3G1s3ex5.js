/*
 * 3G1s3ex5.js — « Parallélisme ou pas »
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
    id: '3G1s3ex5',
    titre: 'Parallélisme ou pas',
    questions: 5,
    modules: ['choix', 'nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: function (q) { return q.egal ? 'Faux ! Les rapports sont égaux.' : 'Faux ! Les rapports ne sont pas égaux.'; } },
    preparer: function (alea) { return MEP.thales3G1s3.serie(alea); },
    tirer: function (numero, alea, partie) {
      const K = MEP.thales3G1s3, s = partie.serie, q = K.tirer(alea, { conf: s.conf[numero - 1], egal: s.egal[numero - 1], fraction: numero > 3 });
      q.cas = alea.entier(0, 3);
      // Figure volontairement fausse : toujours des droites parallèles, sans rapport avec les longueurs.
      const g = K.tirer(alea, { conf: q.conf, egal: true, fraction: false });
      q.P = g.P;
      return q;
    },
    donnees: function (q) { return [['AJ', 'AC', 'AI', 'IB'], ['AJ', 'AC', 'IB', 'AB'], ['AJ', 'JC', 'AI', 'AB'], ['JC', 'AC', 'AI', 'AB']][q.cas]; },
    solution: function (q) { return q.egal ? 'oui' : 'non'; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    consigne: function (q) {
      const K = MEP.thales3G1s3, n = function (r) { return K.nom(q, r); };
      return [K.p(K.donnees(q, exo.donnees(q))), K.p(q.conf === 'papillon' ? 'Les droites (' + n('IB') + ') et (' + n('JC') + ') se coupent en ' + n('A') + '.' : n('I') + ' est un point de [' + n('AB') + '] et ' + n('J') + ' est un point de [' + n('AC') + '].'),
        K.p('Les droites (' + n('IJ') + ') et (' + n('BC') + ') sont-elles parallèles ?')];
    },
    saisie: { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']], colonnes: 2 },
    figure: function (q, zone) { MEP.thales3G1s3.figure(q, zone, 'La figure est volontairement fausse.'); },
    explication: function (q) {
      const K = MEP.thales3G1s3, n = function (r) { return K.nom(q, r); }, v = function (r) { return K.nombre(q.L[r]); }, pap = q.conf === 'papillon';
      // [cherché, connu, connu, signe]
      const c = (pap ? [['AB', 'IB', 'AI', ' − '], ['AI', 'IB', 'AB', ' − '], ['AC', 'JC', 'AJ', ' − '], ['AJ', 'JC', 'AC', ' − ']] : [['AB', 'AI', 'IB', ' + '], ['AI', 'AB', 'IB', ' − '], ['AC', 'AJ', 'JC', ' + '], ['AJ', 'AC', 'JC', ' − ']])[q.cas];
      const fr = function (a, b) { return K.frac(q, a, b); }, l = [];
      l.push(K.p('Les points ' + K.points(q, 'B') + ' et ' + K.points(q, 'C') + ' sont alignés dans le même ordre. De plus, ' + n(c[0]) + ' = ' + n(c[1]) + c[3] + n(c[2]) + ' = ' + v(c[1]) + c[3] + v(c[2]) + ' = ' + K.mesure(q, c[0]) + '.'));
      const val = function (a, b, k) { return K.serre([fr(a, b), ' = ', MEP.fraction(v(a), v(b))].concat(q.fraction ? [] : [' = ' + MEP.decimal(k[0], 1).texte()])); };
      l.push(K.p([val('AI', 'AB', q.k), ' et ', val('AJ', 'AC', q.k2), '.']));
      return l.concat(K.explication(q));
    },
    aide: function (zone) {
      const K = MEP.thales3G1s3;
      K.aide(zone, true);
      zone.append(K.p('Les rapports se calculent toujours à partir du point commun R. S’il manque une longueur, calcule-la d’abord : ici, RS = RU + US.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
