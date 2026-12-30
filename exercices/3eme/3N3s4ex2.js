/*
 * 3N3s4ex2.js — « Simplifications (assistées) »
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
    id: '3N3s4ex2',
    titre: 'Simplifications (assistées)',
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'incomplet', 'ecriture', 'zeros', 'egal']); },
    get messages() { return R().textes(R().MESSAGES, ['faux', 'petit', 'sans_carre']); },
    // Deux questions liées : chercher le plus grand carré, puis terminer la simplification.
    preparer: function (alea) {
      return R().triplets(alea, 5).reduce(function (l, t, i) {
        const n = t.a * t.a * t.b, c = i > 2 ? t.c : 0, k = c || '', a2 = t.a * t.a;
        return l.concat(R().trous({ impaire: true, carre: true, phrase: 'Fais apparaître un produit de deux facteurs, l’un étant un carré parfait, le plus grand possible :', val: '√(' + n + ')', n: n,
          lignes: [['√(' + n + ')', R().ligne('√({}×{})', [a2, t.b], [t.b, a2])]], justes: [{ c1: t.a + '²' }], dire: 'Le plus grand carré parfait qui divise ' + n + ' est $' + a2 + '=' + t.a + '²$ :',
          essais: [[{ c1: '1', c2: String(n) }, 'petit']].concat(t.a % 2 || t.a === 2 ? [] : [[{ c1: '4', c2: String(n / 4) }, 'petit']], !R().simple(t.a * t.b) ? [] : [[{ c1: String(t.a), c2: String(t.a * t.b) }, 'sans_carre']]) }),
        R().trous({ phrase: 'Complète :', val: k + '√(' + n + ')', lignes: R().decomposer(t, c, n, k + '√(' + a2 + '×' + t.b + ')'), dire: 'On utilise le carré parfait trouvé à la question précédente :',
          egal: 'Tes égalités sont vraies, mais utilise le plus grand carré parfait : tout doit être simplifié !', essais: t.a % 2 ? [] : [[{ c2: String(t.a / 2), c3: String(4 * t.b) }, 'egal']] }));
      }, []);
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, r) {
      const code = R().verifier(q, r);
      if (code !== 'egal' || !q.impaire) return code;
      return [r.c1, r.c2].some(function (v) { return /²/.test(v) || R().extraire(Number(v))[1] === 1; }) ? 'petit' : 'sans_carre';
    },
    aide: function (zone) {
      R().aide(zone, ['On cherche, parmi les carrés parfaits, le plus grand qui divise le nombre sous le radical.', R().CARRES, 'Exemple : $242=121×2$, et 121 est le carré de 11.',
        [['√(242)', '√(121×2)'], ['', '√(11²×2)'], ['', '√(11²)×√(2)'], ['', '11√(2)']], 'Si un nombre multiplie déjà le radical, on multiplie à la fin : $3√(242)=3×11√(2)=33√(2)$.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
