/*
 * 6N2s2ex3.js — « Effectuer des multiplications posées »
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
    id: '6N2s2ex3',
    titre: 'Effectuer des multiplications posées',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      const a = numero === 2 || numero === 4 ? alea.entier(1000, 9999) : alea.entier(100, 999), c = function () { return alea.entier(1, 9); };
      // Un chiffre, deux chiffres, puis trois chiffres dont celui des dizaines est 0.
      const b = numero < 3 ? alea.entier(2, 9) : numero < 5 ? 10 * c() + c() : 100 * c() + c();
      return { genre: 'produit', a: a, b: b, op: MEP.multiplicationPosee(String(a), String(b), { retenues: true }) };
    },
    remarques: { vide: 'Effectue la multiplication !', incomplet: 'Réponse incomplète !', ecriture: 'Écris un seul chiffre par case !' },
    messages: {
      retenues: function (q, reponse) { return MEP.posees.compter(q, reponse) + ' Attention aux retenues !'; },
      faux: function (q, reponse) { return MEP.posees.compter(q, reponse); }
    },
    verifier: function (q, reponse) { return MEP.posees.analyser(q, reponse).code; },
    fautes: function (q, reponse) { return MEP.posees.analyser(q, reponse).fautes; },
    solution: function (q) { return q.op.solution; },
    saisie: function (q) { return q.op.saisie; },
    figure: function (q, zone, champ) { zone.append(q.op.dessin(champ)); },
    exemples: function (q) { return MEP.posees.exemples(q); },
    explication: function (q) {
      const t = MEP.posees.texte, r = String(q.b).split('').reverse().map(function (c, i) { return Number(c) * Math.pow(10, i); }).filter(function (n) { return n; });
      return t(q.a) + ' × ' + t(q.b) + ' = ' + (r.length > 1 ? r.map(function (n) { return t(q.a * n); }).join(' + ') + ' = ' : '') + q.op.resultat.texte() + '.';
    },
    consigne: function (q) {
      const P = MEP.posees, l = [P.p('Effectue cette multiplication. À droite, les cases en pointillés servent aux retenues : tu n’es pas obligé de les remplir.')];
      if (q.b > 9) l.push(P.p('Tu peux laisser vides les cases inutiles. Pour l’addition finale, garde les retenues en tête.'));
      return l;
    },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('On multiplie par chaque chiffre du nombre du bas, en commençant par les unités, puis on additionne.'),
        P.fixe(MEP.multiplicationPosee('58', '76', { retenues: true })),
        P.liste(['Par 6 : 6 × 8 = 48. J’écris 8 et je retiens 4. 6 × 5 = 30, et 30 + 4 = 34. J’écris 34.',
          'Par 7 : c’est 7 dizaines. J’écris d’abord 0 à droite (ou je décale d’une case). 7 × 8 = 56. J’écris 6 et je retiens 5. 7 × 5 = 35, et 35 + 5 = 40. J’écris 40.',
          'J’additionne : 348 + 4 060 = 4 408.']),
        P.p('Si le chiffre des dizaines du bas est 0, on passe aux centaines : on décale alors de deux cases.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
