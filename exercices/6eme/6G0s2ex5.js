/*
 * 6G0s2ex5.js — « Les caractères spéciaux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const SUITES = ['[÷(),×]', '×÷(),[]', '[(×÷,)]', '([,÷×])'];

  const exo = {
    id: '6G0s2ex5',
    titre: 'Les caractères spéciaux',
    questions: 5,
    essais: 2,
    modules: ['exercices/communs/6G0logiciel'],
    remarques: { vide: function (q) { return 'Il faut écrire ' + q.texte + ' dans la zone de saisie !'; } },
    messages: {
      faux: function (q) { return 'Tu n’as pas écrit ' + q.texte + ' !'; },
      minuscules: 'Les lettres doivent être en majuscules !',
      lettre: 'Le signe × n’est pas la lettre x !',
      point: 'Écris une virgule, pas un point !'
    },
    tirer: function (numero, alea) {
      if (numero < 3) { const i = alea.entier(0, 6), n = 'ABCDEFGH'.substr(i, 2); return { genre: 'lettres', texte: numero === 1 ? '(' + n + ')' : '[' + n + ']' }; }
      if (numero === 5) return { genre: 'signes', texte: alea.un(SUITES) };
      return { genre: 'calcul', texte: alea.entier(1, 19) + ',' + alea.entier(1, 9) + ' ' + (numero === 3 ? '÷' : '×') + ' ' + alea.entier(2, 9) };
    },
    verifier: function (q, r) {
      const t = (r || '').replace(/\s/g, ''), but = q.texte.replace(/\s/g, '');
      return !t ? 'vide' : t === but ? 'juste' : t.toUpperCase() === but ? 'minuscules' : t.replace(/x/gi, '×') === but ? 'lettre' : t.replace(/\./g, ',') === but ? 'point' : 'faux';
    },
    solution: function (q) { return q.texte.replace(/ /g, ''); },
    explication: function (q) { return 'Il fallait écrire ' + q.texte + '.'; },
    exemples: function (q) {
      const s = exo.solution(q);
      return [[s.slice(1), 'faux']].concat(q.genre === 'lettres' ? [[s.toLowerCase(), 'minuscules']] : [[s.replace(',', '.'), 'point']], s.indexOf('×') >= 0 ? [[s.replace('×', 'x'), 'lettre']] : []);
    },
    consigne: function (q, champ) {
      return MEP.logiciel.paragraphes(['Écris exactement dans la zone de saisie :', MEP.html('strong', {}, q.texte), champ('reponse')]);
    },
    saisie: {
      type: 'champs', max: 10, accepte: /[0-9A-Za-z()\[\],.×÷]/,
      touches: function (q) { return (q.genre === 'lettres' ? 'ABCDEFGH()[]' : q.genre === 'calcul' ? '1234567890,×÷' : '()[],×÷').split(''); }
    },
    aide: function (zone) {
      MEP.logiciel.puces(zone, ['Les parenthèses ( ) sont arrondies. Les crochets [ ] sont droits. Chacun a un signe pour ouvrir et un signe pour fermer.', 'Le signe × veut dire « multiplié par » et le signe ÷ veut dire « divisé par ».',
        'La virgule sépare la partie entière et la partie décimale d’un nombre.', 'Avec un clavier, la touche * écrit × et la touche / écrit ÷. Pour une lettre majuscule, garde la touche Maj enfoncée.', 'Les espaces ne comptent pas.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
