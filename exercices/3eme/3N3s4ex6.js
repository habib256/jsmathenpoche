/*
 * 3N3s4ex6.js — « Suppression du radical au dénominateur »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const R = function () { return MEP.radicaux3N3s4; };
  const exo = {
    id: '3N3s4ex6',
    titre: 'Suppression du radical au dénominateur',
    questions: 5,
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'incomplet', 'ecriture', 'zeros', 'egal']); },
    get messages() { return R().textes(R().MESSAGES, ['faux']); },
    preparer: function (alea) {
      const L = function (t) { return R().ligne.apply(null, arguments); }, un = function () { return alea.un([2, 3, 5, 6, 7]); }, pgcd = function (a, b) { return R().pgcd(a, b); };
      const c1 = un(), c2 = R().jusqua(un, function (n) { return n !== c1; }), a = R().jusqua(function () { return alea.entier(2, 9); }, function (n) { return pgcd(n, c2) === 1; });
      const couple = function (autre) { return R().jusqua(function () { return [un(), un()]; }, function (t) { return pgcd(t[0], t[1]) === 1 && t[1] !== autre; }); };
      const d = couple(0), e = couple(d[1]), k = alea.entier(2, 7);
      const q = function (ecrit, lignes, c, essais) {
        lignes[0].unshift(ecrit); lignes[1].unshift('');
        return R().trous({ phrase: ['Quand un quotient a un radical au dénominateur, on préfère en trouver une écriture dont le dénominateur est un nombre entier. On utilise cette propriété : le quotient de deux nombres ne change pas si on multiplie ces deux nombres par un même nombre différent de 0.', 'Complète :'],
          val: ecrit, lignes: lignes, egal: 'Tes égalités sont vraies, mais il y a plus simple : multiplie seulement par le radical du dénominateur, et simplifie !', dire: 'On multiplie le numérateur et le dénominateur par $√(' + c + ')$, car $√(' + c + ')×√(' + c + ')=' + c + '$ :', essais: essais });
      };
      const r = function (n) { return '√(' + n + ')'; }, t = String;
      return [
        q('1/' + r(c1), [[L('(1×' + r(c1) + ')/(' + r(c1) + '×' + r(c1) + ')')], [L('√({})/{}', [c1, c1])]], c1, [[{ c1: t(4 * c1), c2: t(2 * c1) }, 'egal']]),
        // À cette question, l'original accepte aussi un multiple : √2 × √8 = 4
        Object.assign(q('1/' + r(c2), [[L('(1×√({}))/(' + r(c2) + '×√({}))', [c2, c2])], [L('√({})/{}', [c2, c2])]], c2, []), { multiple: true, justes: [{ c1: t(4 * c2), c2: t(4 * c2), c3: t(4 * c2), c4: t(2 * c2) }] }),
        q(a + '/' + r(c2), [[L('(' + a + '×√({}))/(' + r(c2) + '×√({}))', [c2, c2])], [L('({}√({}))/{}', [a, c2, c2])]], c2, [[{ c3: t(2 * a), c5: t(2 * c2) }, 'egal']]),
        q(r(d[0]) + '/' + r(d[1]), [[L('(' + r(d[0]) + '×√({}))/(' + r(d[1]) + '×√({}))', [d[1], d[1]])], [L('√({})/{}', [d[0] * d[1], d[1]])]], d[1], [[{ c1: t(4 * d[1]), c2: t(4 * d[1]) }, 'egal']]),
        q(r(e[0]) + '/(' + k + r(e[1]) + ')', [[L('(' + r(e[0]) + '×√({}))/(' + k + r(e[1]) + '×√({}))', [e[1], e[1]])], [L('√({})/{}', [e[0] * e[1], e[1] * k])]], e[1], [[{ c3: t(4 * e[0] * e[1]), c4: t(2 * k * e[1]) }, 'egal']])
      ];
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, r) {
      const code = R().verifier(q, r);
      return code === 'egal' && q.multiple && r.c1 === r.c2 && r.c1 === r.c3 ? 'juste' : code;
    },
    aide: function (zone) {
      R().aide(zone, ['On sait que $√(11)×√(11)=11$. Pour obtenir un dénominateur entier, on multiplie donc le numérateur et le dénominateur par le radical du dénominateur.',
        [['4/√(11)', '(4×√(11))/(√(11)×√(11))'], ['', '(4√(11))/11']], [['√(3)/(5√(11))', '(√(3)×√(11))/(5√(11)×√(11))'], ['', '√(33)/(5×11)'], ['', '√(33)/55']]]);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
