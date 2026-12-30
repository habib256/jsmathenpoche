/*
 * 4G1s3ex6.js — « Calculer à partir de la relation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const TRIPLETS = [[5, 4, 3], [10, 8, 6], [17, 15, 8], [20, 16, 12], [13, 12, 5], [26, 24, 10], [29, 21, 20], [34, 30, 16], [40, 32, 24], [37, 35, 12]];
  const NOMS = ['l1', 'l2', 'c1', 'c2', 'total', 'radicande', 'longueur'];

  const exo = {
    id: '4G1s3ex6',
    titre: 'Calculer à partir de la relation',
    essais: 2,
    large: true,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G1calculer'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    remarques: { vide: 'Il faut compléter le calcul !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !' },
    messages: { faux: function (q, r) { const n = exo.fausses(q, r).length; return ['Aucune', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept'][n] + (n > 1 ? ' erreurs !' : ' erreur !'); } },
    preparer: function (alea) { return alea.melange(TRIPLETS.map(function (t, i) { return i; })); },
    // Tour à tour : on cherche l'hypoténuse, le premier côté de l'angle droit, le second.
    tirer: function (numero, alea, partie) {
      const t = TRIPLETS[partie.serie[numero - 1]], l = MEP.g3.lettres(alea, 3, 3), cas = (numero - 1) % 3, ac = cas === 0 ? t[1] : t[2], cb = cas === 0 ? t[2] : t[1];
      const a = Math.atan2(cb, ac) * 180 / Math.PI, place = alea.entier(0, 2); // la figure respecte les longueurs
      const pts = [MEP.g41.placerTriangle(a, 90 - a), MEP.g41.placerTriangle(90 - a, 90), MEP.g41.placerTriangle(90, a)][place];
      // rang des points dans le dessin (gauche, droite, haut) pour l[0], l[1], l[2]
      const rang = [[0, 1, 2], [2, 0, 1], [1, 2, 0]][place];
      return { l: l, cas: cas, d: cas === 0 ? [t[1], t[2]] : [t[0], cas === 1 ? t[1] : t[2]], x: cas === 0 ? t[0] : cas === 1 ? t[2] : t[1], points: rang.map(function (i) { return pts[i]; }) };
    },
    cotes: function (q) { // les deux côtés connus, puis le côté cherché
      const l = q.l, hyp = l[0] + l[1], ac = l[0] + l[2], cb = l[2] + l[1];
      return [[ac, cb, hyp], [hyp, cb, ac], [hyp, ac, cb]][q.cas];
    },
    solution: function (q) {
      const a = q.d[0], b = q.d[1], t = String(q.cas ? a * a - b * b : a * a + b * b);
      return { l1: String(a), l2: String(b), c1: String(a * a), c2: String(b * b), total: t, radicande: t, longueur: String(q.x) };
    },
    fausses: function (q, r) {
      const s = exo.solution(q), v = function (x) { return MEP.lireNombre(x).valeur; }, faux = function (n, m) { return !v(r[n]).egale(v(s[m || n])); };
      let l = NOMS.filter(function (n) { return faux(n); });
      if (q.cas === 0) [['l1', 'l2'], ['c1', 'c2']].forEach(function (p) { // dans une somme, l'ordre est libre
        const autre = p.filter(function (n, i) { return faux(n, p[1 - i]); });
        if (autre.length < l.filter(function (n) { return p.indexOf(n) >= 0; }).length) l = l.filter(function (n) { return p.indexOf(n) < 0; }).concat(autre);
      });
      return l;
    },
    verifier: function (q, r) {
      const vides = NOMS.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === NOMS.length ? 'vide' : 'incomplet';
      if (NOMS.some(function (n) { return !MEP.lireNombre(r[n]).valeur; })) return 'ecriture';
      return exo.fausses(q, r).length ? 'faux' : 'juste';
    },
    autresJustes: function (q) {
      if (q.cas) return [];
      const s = exo.solution(q), e = { l1: s.l2, l2: s.l1 }, f = { c1: s.c2, c2: s.c1 };
      return [Object.assign({}, s, e), Object.assign({}, s, f), Object.assign({}, s, e, f)];
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
      return [[avec({ l1: s.l2, l2: s.l1 }), q.cas ? 'faux' : 'juste'], [avec({ longueur: '' }), 'incomplet'], [avec({ total: ',' }), 'ecriture'], [avec({ l1: s.l2 }), 'faux']];
    },
    explication: function (q) {
      const c = exo.cotes(q), s = exo.solution(q);
      return c[2] + '² = ' + s.l1 + '² ' + (q.cas ? '−' : '+') + ' ' + s.l2 + '² = ' + s.total + ', donc ' + c[2] + ' = √' + s.total + ' = ' + s.longueur + ' cm.' + (q.cas ? ' On cherche un côté de l’angle droit : on soustrait.' : ' On cherche l’hypoténuse : on additionne.');
    },
    consigne: function (q, champ) {
      const c = exo.cotes(q), l = q.l, signe = q.cas ? '−' : '+';
      const egalite = l[0] + l[1] + '² = ' + l[0] + l[2] + '² + ' + l[2] + l[1] + '²';
      return [MEP.g41.enTete(['Le triangle ' + l.join('') + ' est rectangle en ' + l[2] + ' ; ' + c[0] + ' = ' + q.d[0] + ' cm et ' + c[1] + ' = ' + q.d[1] + ' cm.',
        'D’après le théorème de Pythagore : ' + egalite + (q.cas ? ', donc ' + c[2] + '² = ' + c[0] + '² − ' + c[1] + '²' : '') + '.',
        'En remplaçant par les longueurs données, on obtient :'], function (z) { exo.dessin(q, z); }),
        MEP.g41.ligne(c[2] + '² = {l1}² ' + signe + ' {l2}²', champ), MEP.g41.ligne(c[2] + '² = {c1} ' + signe + ' {c2}', champ), MEP.g41.ligne(c[2] + '² = {total}', champ),
        MEP.g41.ligne('La calculatrice affiche : ' + c[2] + ' = √ {radicande} = {longueur}', champ)];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 5, champs: { l1: { etiquette: 'Première longueur' }, l2: { etiquette: 'Seconde longueur' }, c1: { etiquette: 'Premier carré' }, c2: { etiquette: 'Second carré' }, total: { etiquette: 'Résultat' }, radicande: { etiquette: 'Nombre sous la racine carrée' }, longueur: { etiquette: 'Longueur cherchée' } } },
    dessin: function (q, zone) {
      const l = q.l;
      MEP.g3.dessiner(MEP.g3.feuille(zone, [0, 0, 720, 400], 'Triangle ' + l.join('') + ' rectangle en ' + l[2], 'schema'), { points: MEP.g41.nommer(l, q.points), polygones: [l.join('')], droits: [MEP.g41.angle(l, 2)] });
    },
    aide: function (zone) {
      ['Remplace chaque longueur par sa valeur, puis calcule les carrés : le carré de 9 est 9 × 9 = 81.', 'Attention à l’ordre dans une soustraction : le carré de l’hypoténuse est le plus grand.',
        'Tu obtiens le carré de la longueur cherchée. La touche √ de la calculatrice donne la longueur : si le carré est 81, la longueur est √81 = 9.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
