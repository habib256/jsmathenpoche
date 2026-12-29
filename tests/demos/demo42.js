/*
 * tests/demos/demo42.js — termes attendus dans un ordre libre, puis forme réduite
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
    id: 'demo42',
    titre: 'Développer puis réduire',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut compléter les deux lignes !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !' },
    messages: {
      ligne_fausse: 'La première ligne est fausse !', non_developpee: 'Il reste des parenthèses à développer !', non_reduite: 'Écris chaque terme simplement, sans signe × !', effectue: 'À la première ligne, il ne faut pas encore réduire !',
      double: 'Tu as oublié le double produit !', fin_non_reduite: 'La dernière ligne n’est pas réduite !', fin_fausse: 'La dernière ligne est fausse !'
    },
    tirer: function (numero, alea) {
      const a = alea.entier(2, 6), b = alea.entier(2, 9);
      return { depart: '(' + a + 'x+' + b + ')²', termes: a * a + 'x²+' + a * b + 'x+' + a * b + 'x+' + b * b, oubli: a * a + 'x²+' + b * b };
    },
    verifier: function (q, r) {
      if (!r.ligne || !r.fin) return 'vide';
      const c = MEP.comparerExpressions(r.ligne, q.termes, { forme: 'termes', pieges: { double: q.oubli } }).code, f = MEP.comparerExpressions(r.fin, q.termes, { forme: 'reduite', pieges: { double: q.oubli } }).code;
      if (f in exo.remarques) return f;
      if (c !== 'juste') return c === 'faux' || c === 'autre_calcul' ? 'ligne_fausse' : c;
      return f === 'juste' || f === 'double' ? f : f === 'faux' ? 'fin_fausse' : 'fin_non_reduite';
    },
    solution: function (q) { return { ligne: q.termes, fin: MEP.developper(q.termes) }; },
    explication: function (q) { return ['On multiplie chaque terme par chaque terme, puis on réduit : ', MEP.formule(MEP.developper(q.termes)), '.']; },
    consigne: function (q, champ) { return ['Développe sans réduire, puis réduis.', MEP.html('p', {}, ['A = ', MEP.formule(q.depart)]), MEP.html('p', {}, ['A = ', champ('ligne')]), MEP.html('p', {}, ['A = ', champ('fin')])]; },
    saisie: { type: 'expressions', lettres: ['x'], max: 20, champs: { ligne: { etiquette: 'Forme développée' }, fin: { etiquette: 'Forme réduite' } } },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (l, f) { return { ligne: l, fin: f }; };
      return [[avec(s.fin, s.fin), 'effectue'], [avec(q.depart, s.fin), 'non_developpee'], [avec(q.oubli, s.fin), 'double'], [avec(s.ligne, q.oubli), 'double'], [avec(s.ligne, s.ligne), 'fin_non_reduite'], [avec(s.ligne.replace('x+', '×x+'), s.fin), 'non_reduite'], [avec('x', s.fin), 'ligne_fausse'], [avec(s.ligne, 'x'), 'fin_fausse'], [avec(s.ligne, 'x+'), 'ecriture']];
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.formule('(y+1)²=(y+1)(y+1)=y²+y+y+1=y²+2y+1'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
