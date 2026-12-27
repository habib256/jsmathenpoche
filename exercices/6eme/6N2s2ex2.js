/*
 * 6N2s2ex2.js — « Effectuer des soustractions posées »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Bornes des deux termes ; vrai : le premier chiffre du premier terme est plus grand que celui du second.
  const TIRAGES = [[100, 999, 10, 99], [100, 999, 100, 999, true], [1000, 9999, 100, 999], [1000, 9999, 1000, 9999, true], [10000, 99999, 1000, 9999]];

  const exo = {
    id: '6N2s2ex2',
    titre: 'Effectuer des soustractions posées',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1];
      let a, b;
      do { a = alea.entier(t[0], t[1]); b = alea.entier(t[2], t[3]); } while (t[4] && Math.floor(a / t[0]) <= Math.floor(b / t[2]));
      return { genre: 'difference', a: a, b: b, op: MEP.soustractionPosee(String(a), String(b), { retenues: true }) };
    },
    remarques: { vide: 'Effectue la soustraction !', incomplet: 'Réponse incomplète !', ecriture: 'Écris un seul chiffre par case !' },
    messages: {
      retenues: 'Tu as oublié de prendre en compte les retenues dans le deuxième terme !',
      envers: 'Il faut soustraire les chiffres du deuxième terme à ceux du premier, et pas le contraire !',
      faux: function (q, reponse) { return MEP.posees.compter(q, reponse); }
    },
    verifier: function (q, reponse) { return MEP.posees.analyser(q, reponse).code; },
    fautes: function (q, reponse) { return MEP.posees.analyser(q, reponse).fautes; },
    solution: function (q) { return q.op.solution; },
    saisie: function (q) { return q.op.saisie; },
    figure: function (q, zone, champ) { zone.append(q.op.dessin(champ)); },
    exemples: function (q) { return MEP.posees.exemples(q); },
    explication: function (q) {
      const t = MEP.posees.texte;
      return t(q.a) + ' − ' + t(q.b) + ' = ' + q.op.resultat.texte() + ', car ' + q.op.resultat.texte() + ' + ' + t(q.b) + ' = ' + t(q.a) + '.';
    },
    consigne: function () { return MEP.posees.p('Effectue cette soustraction. Les cases en pointillés servent aux retenues : tu n’es pas obligé de les remplir.'); },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('On soustrait colonne par colonne, en commençant par les unités, à droite. On calcule toujours « chiffre du haut − chiffre du bas ».'),
        P.fixe(MEP.soustractionPosee('642', '523', { retenues: true })),
        P.liste(['Unités : 2 est plus petit que 3. J’ajoute 10 en haut : 12 − 3 = 9. J’écris 9 et je retiens 1 en bas, dans la colonne des dizaines.',
          'Dizaines : en bas, 2 et la retenue 1 font 3. 4 − 3 = 1.', 'Centaines : 6 − 5 = 1.']),
        P.p('Pour vérifier : 119 + 523 = 642.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
