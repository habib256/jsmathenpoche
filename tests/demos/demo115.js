/*
 * tests/demos/demo115.js — deux facteurs à barrer, notés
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
    id: 'demo115',
    titre: 'Deux nombres à simplifier',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut toucher deux nombres !', un_seul: 'Il faut toucher DEUX nombres !', trop: 'Tu as touché TROP de nombres !', meme_niveau: 'Il faut un nombre au numérateur et un nombre au dénominateur !' },
    messages: { faux: 'Ces deux nombres ne sont pas dans la même table de multiplication !' },
    tirer: function (numero, alea) {
      const k = alea.entier(3, 9), c = alea.un([[4, 5, 7, 11], [8, 7, 5, 13], [5, 4, 11, 7]]), haut = [String(k * c[0]), String(c[1])], bas = [String(c[2]), String(k * c[3])], tourne = alea.entier(0, 1) === 1;
      if (tourne) { haut.reverse(); bas.reverse(); }
      return { p: numero < 4 ? haut[0] + '/' + bas[0] + '×' + haut[1] + '/' + bas[1] : '(' + haut.join('×') + ')/(' + bas.join('×') + ')' };
    },
    consigne: function (q, champ) { return ['Touche deux nombres qui permettent de simplifier ce produit.', MEP.html('p', {}, [champ('zones')])]; },
    saisie: { type: 'zones:barrer', produit: function (q) { return q.p; } },
    verifier: function (q, r) { const a = MEP.analyserBarres(r, q.p); return a.code || (a.commun !== 1 ? 'juste' : 'faux'); },
    justes: function (q) { const l = []; ['n0', 'n1'].forEach(function (n) { ['d0', 'd1'].forEach(function (d) { if (MEP.analyserBarres(n + ' ' + d, q.p).commun !== 1) l.push(n + ' ' + d); }); }); return l; },
    // Ordre d'écriture : celui des nombres dans le produit.
    ranger: function (q, t) { return MEP.facteursABarrer(q.p).map(function (f) { return f.id; }).filter(function (id) { return t.split(' ').indexOf(id) >= 0; }).join(' '); },
    solution: function (q) { return { zones: exo.ranger(q, exo.justes(q)[0]) }; },
    autresJustes: function (q) { return exo.justes(q).slice(1).map(function (t) { return { zones: exo.ranger(q, t) }; }); },
    explication: function (q) {
      const s = exo.justes(q)[0], a = MEP.analyserBarres(s, q.p), restes = {};
      restes[a.haut.id] = String(Number(a.haut.texte) / a.commun); restes[a.bas.id] = String(Number(a.bas.texte) / a.commun);
      return [a.haut.texte + ' et ' + a.bas.texte + ' se divisent par ' + a.commun + ' : ', MEP.produitBarre(q.p, [s.split(' ')], { restes: restes })];
    },
    exemples: function (q) { const l = ['n0 d0', 'n0 d1', 'n1 d0', 'n1 d1'].filter(function (t) { return exo.justes(q).indexOf(t) < 0; }); return [[{ zones: 'n0' }, 'un_seul'], [{ zones: 'n0 n1' }, 'meme_niveau'], [{ zones: 'n0 n1 d0' }, 'trop'], [{ zones: l[0] }, 'faux']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.produitBarre('(3×7×10)/(7×4×9)', [['n0', 'd2'], ['n1', 'd0'], ['n2', 'd1']], { restes: { n0: '1', d2: '3', n2: '5', d1: '2' } })])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
