/*
 * 6N5s2ex4.js — « Mesurer pour calculer des échelles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  // Le segment mesure c dixièmes de centimètre et représente n unités u.
  const CAS = [{ c: 10, n: [10, 20, 50], u: 'cm' }, { c: 10, n: [10, 20, 50], u: 'm' }, { c: 20, n: [100, 500], u: 'm' }, { c: 50, n: [10, 100], u: 'km' }, { c: 25, n: [50, 500], u: 'km' }];
  const CM = { cm: 1, m: 100, km: 100000 };

  const exo = {
    id: '6N5s2ex4',
    titre: 'Mesurer pour calculer des échelles',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'champs', 'instruments', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/6N5mesurer'],
    styles: ['instruments'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Attention aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', unite: 'Faux ! Les deux distances doivent être dans la même unité.' },
    tirer: function (numero, alea) {
      const c = CAS[numero - 1], x = alea.entier(120, 400), y = alea.entier(110, 220);
      return { c: c.c, n: alea.un(c.n), u: c.u, a: [x, y], b: [x + 3 * c.c, y] };
    },
    echelle: function (q) { return q.n * CM[q.u] * 10 / q.c; },
    verifier: function (q, r) {
      const code = MEP.mesurer6N5.verifier(q, r, exo.echelle(q));
      return code === 'faux' && MEP.nb(r.texte).fois(q.c).egale(10 * q.n) ? 'unite' : code; // conversion oubliée
    },
    solution: function (q) { return MEP.saisi(exo.echelle(q)); },
    etapes: function (q) { return MEP.mesurer6N5.etapes(q); },
    explication: function (q) {
      const cm = q.n * CM[q.u], l = MEP.decimal(q.c, 1).texte();
      return MEP.problemes6N5.blocs(['Le segment mesure ' + l + ' cm. Il représente ' + q.n + ' ' + q.u + (q.u === 'cm' ? '' : ', soit ' + T(cm) + ' cm') + '.', [(q.c === 10 ? '' : T(cm) + ' ÷ ' + l + ' = ' + T(exo.echelle(q)) + '. ') + 'L’échelle est ', MEP.fractions.fr(1, exo.echelle(q)), '.']]);
    },
    consigne: function (q, champ) {
      const p = MEP.problemes6N5.p;
      return [p('Le segment dessiné représente ' + q.n + ' ' + q.u + ' dans la réalité. Mesure-le avec la règle, puis calcule l’échelle.'), p(['Échelle : ', MEP.fraction('1', champ('reponse'))])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10, etiquette: 'Dénominateur de l’échelle' },
    figure: function (q, zone) {
      const s = MEP.mesurer6N5.segment, bout = function (p, nom) { return s([p[0], p[1] - 8], [p[0], p[1] + 8], nom, [0, -24]); };
      return MEP.mesurer6N5.figure(exo, q, zone, [s(q.a, q.b), bout(q.a, '0'), bout(q.b, q.c < 15 ? '' : q.n + ' ' + q.u)].concat(q.c < 15 ? s(q.b, q.b, q.n + ' ' + q.u, [28, -24]) : []));
    },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('L’échelle est une fraction de numérateur 1. Pour trouver son dénominateur, on divise la distance réelle par la distance mesurée, écrites dans la même unité.'), p('Exemple : un segment mesure 3 cm et représente 60 m.'),
        liste(['On convertit : 60 m = 6 000 cm.', '6 000 ÷ 3 = 2 000.', ['L’échelle est ', MEP.fractions.fr(1, 2000), '.']]), p('Pour mesurer, place le zéro de la règle sur une extrémité du segment, et le bord gradué le long du segment.'), p('Rappel : 1 m = 100 cm et 1 km = 100 000 cm.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
