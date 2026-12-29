/*
 * tests/demos/demo46.js — noms de triangle et de sommet, égalité de carrés de longueurs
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
    id: 'demo46',
    titre: 'Écrire l’égalité de Pythagore',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut tout compléter !', ecriture: 'Ta réponse est mal écrite !', relation: 'Il faut écrire une égalité !', lettres: 'Utilise les points de la figure !', double: 'Un point est nommé deux fois !' },
    messages: { triangle: 'Le nom du triangle est faux !', carre: 'Tu as oublié un carré !', hypotenuse: 'L’hypoténuse est mal placée !', signe: 'Il y a une erreur de signe !', equivalente: 'C’est vrai, mais écris d’abord le carré de l’hypoténuse !' },
    tirer: function (numero, alea) { const l = alea.lettres(3); return { p: numero % 2 ? l : [l[0], l[1], l[1] + '’'] }; },
    verifier: function (q, r) {
      if (!r.triangle || !r.egalite) return 'vide';
      const t = MEP.comparerNoms(r.triangle, q.p.join(''), 'triangle', { lettres: q.p }).code, e = MEP.comparerLongueurs(r.egalite, exo.solution(q).egalite, { lettres: q.p }).code;
      if (t in exo.remarques) return t;
      if (e in exo.remarques) return e;
      return t !== 'juste' ? 'triangle' : e;
    },
    solution: function (q) { const a = q.p[0], b = q.p[1], c = q.p[2]; return { triangle: a + b + c, egalite: b + c + '²=' + a + b + '²+' + a + c + '²' }; },
    explication: function (q) { return ['L’hypoténuse est le côté opposé à l’angle droit : [' + q.p[1] + q.p[2] + ']. ', MEP.formule(exo.solution(q).egalite), '.']; },
    consigne: function (q, champ) {
      return ['Un triangle rectangle en ' + q.p[0] + ' a pour autres sommets ' + q.p[1] + ' et ' + q.p[2] + '.', MEP.html('p', {}, ['Nom du triangle : ', champ('triangle')]), MEP.html('p', {}, ['Égalité de Pythagore : ', champ('egalite')])];
    },
    saisie: function (q) {
      return { type: 'expressions', chiffres: false, lettres: q.p[2].length > 1 ? [q.p[0], q.p[1], '’'] : q.p, avec: ['='], sans: ['×', '(', ')'], champs: { triangle: { max: 4, etiquette: 'Nom du triangle' }, egalite: { max: 14, etiquette: 'Égalité' } } };
    },
    modules: ['expressions'],
    exemples: function (q) {
      const s = exo.solution(q), a = q.p[0], b = q.p[1], c = q.p[2], avec = function (t, e) { return { triangle: t, egalite: e }; };
      return [[avec(a + b, s.egalite), 'triangle'], [avec(a + a + b, s.egalite), 'double'], [avec(s.triangle, s.egalite.replace(/²/g, '')), 'carre'], [avec(s.triangle, a + b + '²=' + b + c + '²+' + a + c + '²'), 'hypotenuse'], [avec(s.triangle, s.egalite.replace('+', '−')), 'signe'],
        [avec(s.triangle, a + b + '²=' + b + c + '²−' + a + c + '²'), 'equivalente'], [avec(s.triangle, a + b + '²'), 'relation'], [avec(s.triangle, a + b + '='), 'ecriture'], [avec(s.triangle, a + b + '²=' + a + c + '²'), 'faux']];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : si RST est rectangle en R, alors ', MEP.formule('ST²=RS²+RT²'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
