/*
 * demo5.js — opérations posées complètes, virgule à placer, nombres à aligner
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const REMARQUES = { vide: 'Effectue l’opération !', incomplet: 'Réponse incomplète !', ecriture: 'Un seul chiffre par case !', virgules: 'Il faut une seule virgule !' };
  const exo = {
    id: 'demo5',
    titre: 'Démonstration : opérations complètes',
    questions: 10,
    essais: 2,
    large: true,
    modules: ['operations-posees'],
    remarques: REMARQUES,
    messages: { retenues: 'Attention aux retenues !', envers: 'Tu as fait une soustraction à l’envers !', virgule: 'La virgule est mal placée !', virgule_absente: 'Tu as oublié la virgule !', aligne: 'Les virgules doivent être l’une sous l’autre !' },
    tirer: function (numero, alea) {
      const n = function (a, b) { return alea.entier(a, b); }, d = MEP.decimal;
      return [
        function () { return { op: MEP.soustractionPosee(String(n(500, 999)), String(n(12, 499)), { retenues: true }) }; },
        function () { return { op: MEP.soustractionPosee(d(n(2001, 9999), 2), d(n(11, 199), 1), { retenues: true, virgule: 'saisie' }) }; },
        function () { return { op: MEP.additionPosee([String(n(1000, 5000)), String(n(1000, 4999))], { retenues: true, trous: { 1: 'tout' } }) }; },
        function () { return { op: MEP.additionPosee([d(n(1001, 9999), 2), d(n(11, 99), 1), String(n(2, 30))], { virgule: 'saisie', retenues: true }) }; },
        function () { return { op: MEP.multiplicationPosee(d(n(102, 989), 1), d(n(12, 98), 1), { retenues: true, virgule: 'saisie' }) }; },
        function () { return { op: MEP.divisionPosee(String(n(100, 9999)), String(n(3, 9)), { assistee: true }) }; },
        function () { return { op: MEP.divisionPosee(d(n(11, 999), 1), String(alea.un([2, 4, 5, 8])), { decimales: 3, virgule: 'saisie' }) }; },
        function () { return { op: MEP.divisionPosee(String(n(1000, 9999)), String(n(12, 31))) }; },
        function () { return { nombres: { a: d(n(101, 999), n(1, 2)).texte(0, false), b: d(n(101, 9999), n(1, 3)).texte(0, false) } }; },
        function () { const a = d(n(101, 999), n(1, 2)), b = d(n(11, 99), 1); return { a: a.texte(), b: b.texte(), chiffres: String(a.entier * b.entier).padStart(a.decimales + b.decimales + 1, '0'), apres: a.decimales + b.decimales }; }
      ][numero - 1]();
    },
    verifier: function (q, r) {
      if (q.op) return MEP.analyserOperation(q.op, r).code;
      if (q.nombres) {
        if (!r.haut || !r.bas) return r.haut || r.bas ? 'incomplet' : 'vide';
        return r.haut.split(':')[1] === r.bas.split(':')[1] ? 'juste' : 'aligne';
      }
      return !r ? 'vide' : r === String(q.apres) ? 'juste' : 'virgule';
    },
    fautes: function (q, r) { return q.op ? MEP.analyserOperation(q.op, r).fautes : q.nombres ? ['haut', 'bas'] : ['reponse']; },
    solution: function (q) { return q.op ? q.op.solution : q.nombres ? { haut: 'a:3', bas: 'b:3' } : String(q.apres); },
    explication: function (q) {
      return q.op ? 'Résultat : ' + q.op.resultat.texte() + (q.op.reste && q.op.reste.signe() ? ', reste ' + q.op.reste.texte() : '') + '.' : q.nombres ? 'Les chiffres des unités sont l’un sous l’autre.' : 'Il faut ' + q.apres + ' chiffres après la virgule.';
    },
    consigne: function (q, champ) {
      const p = function (t) { return MEP.html('p', {}, t); };
      return q.op ? p('Effectue l’opération.') : q.nombres ? [p('Pose l’addition ' + q.nombres.a + ' + ' + q.nombres.b + '.'), champ('alignement')]
        : [p('Place la virgule dans le produit ' + q.a + ' × ' + q.b + '.'), champ('reponse')];
    },
    saisie: function (q) { return q.op ? q.op.saisie : q.nombres ? { type: 'alignement', nombres: q.nombres, colonnes: 9 } : { type: 'virgule', chiffres: q.chiffres }; },
    exemples: function (q) {
      if (!q.op) return [];
      const s = q.op.solution, l = [], v = Object.keys(s).filter(function (n) { return s[n].indexOf(',') >= 0; })[0], o = q.op.pieges.envers;
      const avec = function (c) { return Object.assign({}, s, c); };
      if (v) { l.push([avec({ [v]: s[v][0] }), 'virgule_absente']); }
      if (o && Object.keys(o).some(function (n) { return o[n] !== s[n].replace(',', '') && (o[n] !== '0' || s[n]) && o[n] !== q.op.pieges.retenues[n]; })) l.push([avec(Object.keys(o).reduce(function (r, n) { r[n] = o[n] + (s[n].indexOf(',') >= 0 ? ',' : ''); return r; }, {})), 'envers']);
      return l;
    },
    // Dans la zone de la figure, une longue opération reste à côté du pavé quand la tablette est couchée.
    figure: function (q, zone, champ) { if (q.op) zone.append(q.op.dessin(champ)); else zone.hidden = true; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Commence par la colonne de droite. Pour écrire la virgule, touche « , » juste après le chiffre des unités.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
