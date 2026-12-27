/*
 * 6N2s2ex1.js — « Effectuer des additions posées »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Nombre de chiffres de chaque terme, question par question.
  const TAILLES = [[3, 2], [3, 3], [4, 3], [4, 4, 3], [5, 4, 3]];
  const COMBIEN = ['', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !', 'Cinq erreurs !', 'Six erreurs !'];
  const compter = function (q, reponse) { return COMBIEN[MEP.fautesOperation(q.op, reponse).length]; };

  const exo = {
    id: '6N2s2ex1',
    titre: 'Effectuer des additions posées',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'operation'],
    remarques: { vide: 'Effectue l’addition !', incomplet: 'Réponse incomplète !' },
    messages: {
      retenue: function (q, reponse) { return compter(q, reponse) + ' Attention aux retenues !'; },
      faux: compter
    },
    tirer: function (numero, alea) {
      const termes = alea.melange(TAILLES[numero - 1].map(function (n) { return String(alea.entier(Math.pow(10, n - 1), Math.pow(10, n) - 1)); }));
      return { termes: termes, op: MEP.addition(termes, { retenues: true }) };
    },
    verifier: function (q, reponse) {
      const vides = MEP.vides(q.op, reponse).length, fautes = MEP.fautesOperation(q.op, reponse);
      if (vides) return vides === q.op.ordre.length ? 'vide' : 'incomplet';
      if (!fautes.length) return 'juste';
      // Un chiffre faux qui serait juste sans la retenue de sa colonne : la retenue est oubliée.
      return fautes.some(function (nom) {
        const r = Number(q.op.solution[nom.replace('chiffre', 'retenue')] || 0);
        return r && (Number(reponse[nom]) + r) % 10 === Number(q.op.solution[nom]);
      }) ? 'retenue' : 'faux';
    },
    fautes: function (q, reponse) { return MEP.fautesOperation(q.op, reponse); },
    solution: function (q) { return q.op.solution; },
    explication: function (q) { return q.termes.map(function (t) { return MEP.nb(t).texte(); }).join(' + ') + ' = ' + q.op.resultat.texte() + '.'; },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Effectue cette addition. Les cases en pointillés servent aux retenues : tu n’es pas obligé de les remplir.'), q.op.dessin(champ)];
    },
    saisie: function (q) { return { type: 'champs', touches: '1234567890'.split(''), champs: q.op.champs, ordre: q.op.ordre, avance: true }; },
    exemples: function (q) {
      const s = q.op.solution, un = Object.assign({}, s, { chiffre0: String((Number(s.chiffre0) + 1) % 10) }), manque = Object.assign({}, s, { chiffre1: '' }), sansRetenues = Object.assign({}, s);
      Object.keys(s).forEach(function (n) { if (/^retenue/.test(n)) sansRetenues[n] = ''; });
      const e = [[un, 'faux'], [manque, 'incomplet'], [sansRetenues, 'juste']];
      if (s.retenue1) e.push([Object.assign({}, s, { chiffre1: String((Number(s.chiffre1) + 10 - Number(s.retenue1)) % 10) }), 'retenue']);
      return e;
    },
    aide: function (zone) {
      const h = MEP.html, fixe = function (l) { return { cellules: l }; };
      zone.append(h('p', {}, 'On additionne colonne par colonne, en commençant par les unités, à droite.'),
        MEP.grille([fixe(['', '1', '1', '']), fixe(['', '2', '7', '8']), fixe(['+', '', '5', '6']), { cellules: ['', '3', '3', '4'], classe: 'trait' }]),
        h('ul', {}, ['Unités : 8 + 6 = 14. J’écris 4 et je retiens 1.', 'Dizaines : 1 + 7 + 5 = 13. J’écris 3 et je retiens 1.', 'Centaines : 1 + 2 = 3.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
