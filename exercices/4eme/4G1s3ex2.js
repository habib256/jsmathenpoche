/*
 * 4G1s3ex2.js — « Écrire la relation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const ORDRES = ['ABC', 'CAB', 'BCA', 'ABC', 'CAB']; // sommets ; l'angle droit est au troisième
  const ERREURS = ['Aucune erreur !', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !'];

  const exo = {
    id: '4G1s3ex2',
    titre: 'Écrire la relation',
    essais: 2,
    modules: ['figures', 'champs', 'expressions', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer', 'exercices/communs/4G1egalites'],
    // Chaque figure sert à deux questions : nommer, puis écrire l'égalité (guidée aux questions 2 et 4, entière ensuite).
    preparer: function (alea) {
      return ORDRES.map(function () { return MEP.g41.surCercle([(alea.entier(0, 1) ? 1 : -1) * alea.entier(45, 135)], alea.entier(-35, 35)); });
    },
    tirer: function (numero, alea, partie) {
      const i = Math.floor((numero - 1) / 2);
      return { cas: ORDRES[i], points: partie.serie[i], genre: numero % 2 ? 'noms' : numero < 5 ? 'trois' : 'egalite' };
    },
    remarques: { vide: 'Il faut compléter la phrase !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ta réponse est mal écrite !', relation: 'Il faut écrire une égalité !', double: 'Un point est nommé deux fois !' },
    messages: { erreurs: function (q, r) { return ERREURS[exo.fautes(q, r).length]; }, faux: 'Faux !', carre: 'Il manque un carré !', hypotenuse: 'L’hypoténuse est mal placée !' },
    noms: function (q) { return { noms: ['sommet', 'hyp'], trois: ['hyp', 'c1', 'c2'], egalite: ['egalite'] }[q.genre]; },
    solution: function (q) {
      const c = q.cas, s = { sommet: c[2], hyp: c[0] + c[1], c1: c[0] + c[2], c2: c[2] + c[1], egalite: MEP.g41.egalite(c) }, r = {};
      exo.noms(q).forEach(function (n) { r[n] = s[n]; });
      return r;
    },
    fautes: function (q, r) {
      const s = exo.solution(q), m = MEP.g3.memesLettres;
      if (q.genre === 'egalite') return ['egalite'];
      const l = q.genre === 'noms' ? (r.sommet === s.sommet ? [] : ['sommet']) : [[s.c1, s.c2], [s.c2, s.c1]].map(function (o) { return ['c1', 'c2'].filter(function (n, i) { return !m(r[n], o[i]); }); }).sort(function (a, b) { return a.length - b.length; })[0];
      return (m(r.hyp, s.hyp) ? [] : ['hyp']).concat(l);
    },
    verifier: function (q, r) {
      const noms = exo.noms(q), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      if (q.genre === 'egalite') return MEP.g41.jugerEgalite(r.egalite, q.cas, ['A', 'B', 'C']);
      return exo.fautes(q, r).length ? 'erreurs' : 'juste';
    },
    autresJustes: function (q) {
      const s = exo.solution(q), t = MEP.g3.retourne;
      if (q.genre === 'noms') return [{ sommet: s.sommet, hyp: t(s.hyp) }];
      if (q.genre === 'trois') return [{ hyp: t(s.hyp), c1: s.c2, c2: s.c1 }, { hyp: s.hyp, c1: t(s.c1), c2: t(s.c2) }];
      return [];
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
      if (q.genre === 'noms') return [[avec({ sommet: q.cas[0] }), 'erreurs'], [avec({ hyp: q.cas[0] + q.cas[2] }), 'erreurs'], [avec({ hyp: '' }), 'incomplet']];
      if (q.genre === 'trois') return [[avec({ hyp: s.c1, c1: s.hyp }), 'erreurs'], [avec({ c2: s.c1 }), 'erreurs'], [avec({ c1: '' }), 'incomplet']];
      return MEP.g41.ecartEgalite(q.cas).map(function (e) { return [{ egalite: e[0] }, e[1]]; });
    },
    explication: function (q) {
      const c = q.cas;
      return 'L’angle droit est en ' + c[2] + '. Le côté opposé, [' + c[0] + c[1] + '], est l’hypoténuse' + (q.genre === 'noms' ? '.' : ' : son carré est égal à la somme des carrés des deux autres côtés.');
    },
    consigne: function (q, champ) {
      const c = q.cas, l = MEP.g41.ligne;
      if (q.genre === 'noms') return [l('Le triangle ABC est rectangle en {sommet} donc son hypoténuse est le côté [ {hyp} ].', champ)];
      return [l('Le triangle ABC est rectangle en ' + c[2] + ' donc son hypoténuse est le côté [' + c[0] + c[1] + '].', champ),
        l('Donc le théorème de Pythagore permet d’écrire : ' + (q.genre === 'trois' ? '{hyp}² = {c1}² + {c2}².' : '{egalite}'), champ)];
    },
    saisie: function (q) {
      const e = { sommet: { max: 1, etiquette: 'Sommet de l’angle droit' }, hyp: { max: 2, etiquette: 'Hypoténuse' }, c1: { max: 2, etiquette: 'Premier côté' }, c2: { max: 2, etiquette: 'Second côté' }, egalite: { max: 11, etiquette: 'Égalité' } }, champs = {};
      exo.noms(q).forEach(function (n) { champs[n] = e[n]; });
      return { type: 'champs', touches: ['A', 'B', 'C'].concat(q.genre === 'egalite' ? ['²', '+', '='] : []), majuscules: true, curseur: q.genre === 'egalite', champs: champs };
    },
    figure: function (q, zone) { MEP.g41.dessinerNumeros(MEP.g3.feuille(zone, [0, 0, 720, 400], 'Triangle ABC, avec un angle droit codé'), q.cas.split(''), { points: { 1: q.points[0], 2: q.points[1], 3: q.points[2] }, polygones: ['123'], droits: ['132'] }); },
    aide: function (zone) {
      MEP.g3.dessiner(MEP.g3.feuille(zone, [0, 0, 460, 180], 'Triangle KLM rectangle en L', 'schema'), { points: { K: [110, 30], L: [110, 145], M: [330, 145] }, polygones: ['KLM'], droits: ['KLM'] });
      MEP.g41.paragraphes(zone, ['KLM est rectangle en L : son hypoténuse est le côté opposé à l’angle droit, [KM].',
        'Théorème de Pythagore : dans un triangle rectangle, le carré de la longueur de l’hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.', 'Ici : KM² = KL² + LM².']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
