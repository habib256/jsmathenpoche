/*
 * 4N6s1ex4.js — « Problèmes (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  const E = function (n) { return MEP.problemes6N5.euros(n); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  const jusqua = function (tirage, condition) { return MEP.fractions.jusqua(tirage, condition); };
  // Un problème : enonce(q), deux questions, et trois colonnes [grandeur 1, grandeur 2] : l'énoncé, puis les deux réponses.
  // trous : ligne cherchée (0 ou 1) dans la deuxième et dans la troisième colonne ; unites : une par ligne.
  const probleme = function (o) {
    const u = o.unites, dit = function (v, i) { return u[i] === '€' ? MEP.problemes6N5.prix(v) : T(v); };
    return {
      tirer: o.tirer, brouillon: function () { return o.grandeurs; },
      texte: function (q) { const t = o.enonce(q); return [t[0], ['– ' + t[1] + ' {un} ' + u[o.trous[0]]], ['– ' + t[2] + ' {deux} ' + u[o.trous[1]]]]; },
      reponses: function (q) {
        const c = o.colonnes(q), sorte = function (i) { return u[o.trous[i]] === '€' ? 'prix' : ''; };
        return { un: [c[1][o.trous[0]], 'Première réponse', sorte(0)], deux: [c[2][o.trous[1]], 'Deuxième réponse', sorte(1)] };
      },
      dire: function (q) {
        const c = o.colonnes(q), l = [MEP.n6.tableau(o.grandeurs, c.map(function (x) { return [dit(x[0], 0), dit(x[1], 1)]; }))];
        return l.concat([1, 2].map(function (j) {
          const i = o.trous[j - 1], k = 1 - i;
          return o.grandeurs[i] + ' : ' + dit(c[j][k], k) + ' × ' + dit(c[0][i], i) + ' ÷ ' + dit(c[0][k], k) + ' = ' + dit(c[j][i], i) + '.';
        }));
      }
    };
  };

  const PROBLEMES = [
    // a tours en t minutes ; puis t × m minutes, et a × n tours
    probleme({ grandeurs: ['Nombre de tours', 'Durée (min)'], unites: ['tours', 'min'], trous: [0, 1],
      tirer: function (alea) { return jusqua(function () { const a = alea.entier(5, 12); return { a: a, t: Math.floor((2 * a * alea.entier(20, 40) + 60) / 120), m: alea.entier(2, 4), n: alea.entier(2, 5) }; }, function (t) { return 100 * t.a % t.t !== 0 && t.m !== t.n; }); },
      enonce: function (q) { return ['Sur une piste, un cycliste tourne à vitesse constante. Il met ' + q.t + ' minutes pour faire ' + q.a + ' tours.', 'Combien de tours fait-il en ' + q.t * q.m + ' minutes ?', 'Combien de temps lui faut-il pour faire ' + q.a * q.n + ' tours ?']; },
      colonnes: function (q) { return [[q.a, q.t], [q.a * q.m, q.t * q.m], [q.a * q.n, q.t * q.n]]; } }),
    // p : prix du kilogramme, en dixièmes d'euro ; b et c : masses en dixièmes de kilogramme
    probleme({ grandeurs: ['Masse (kg)', 'Prix (€)'], unites: ['kg', '€'], trous: [1, 0],
      tirer: function (alea) { return jusqua(function () { return { a: alea.entier(2, 3), p: alea.entier(11, 19), b: alea.entier(5, 15), c: alea.entier(7, 20) }; }, function (t) { return t.b !== t.c && t.b !== 10 && t.c % t.a !== 0 && 100 * t.a % t.b !== 0 && 10 * t.c % t.b !== 0; }); },
      enonce: function (q) { return ['Dans un supermarché, Nicolas pèse ' + q.a + ' kg de bananes. La balance indique le prix à payer : ' + E(d(q.a * q.p, 1)) + '.', 'Combien ' + (q.b < 20 ? 'coûte ' : 'coûtent ') + T(d(q.b, 1)) + ' kg de ces bananes ?', 'Marie a payé ' + E(d(q.c * q.p, 2)) + '. Quelle masse de bananes a-t-elle achetée ?']; },
      colonnes: function (q) { return [[q.a, d(q.a * q.p, 1)], [d(q.b, 1), d(q.b * q.p, 2)], [d(q.c, 1), d(q.c * q.p, 2)]]; } }),
    // a × b km en a × c minutes ; b × e km en c × e minutes ; b × f km en c × f minutes
    probleme({ grandeurs: ['Distance (km)', 'Durée (min)'], unites: ['km', 'min'], trous: [0, 1],
      tirer: function (alea) { return jusqua(function () { return { a: alea.un([2, 3]), b: alea.un([5, 7, 11, 13]), c: alea.un([11, 13, 17]), e: alea.un([2, 3, 5, 7, 11]), f: alea.un([2, 3, 5, 7, 11, 13, 17]) }; }, function (t) { return t.b !== t.c && 5 * t.c > 7 * t.b && 2 * t.c < 5 * t.b && t.e !== t.a && t.e !== t.f && t.f !== t.a; }); },
      enonce: function (q) { return ['Un bateau à moteur avance à vitesse constante. Il parcourt ' + q.a * q.b + ' km en ' + q.a * q.c + ' min.', 'Quelle distance parcourt-il en ' + q.c * q.e + ' min ?', 'Combien de temps lui faut-il pour parcourir ' + q.b * q.f + ' km ?']; },
      colonnes: function (q) { return [[q.a * q.b, q.a * q.c], [q.b * q.e, q.c * q.e], [q.b * q.f, q.c * q.f]]; } }),
    // 5 × b cm pèsent 5 × c dixièmes de kilogramme
    probleme({ grandeurs: ['Longueur (cm)', 'Masse (kg)'], unites: ['cm', 'kg'], trous: [1, 0],
      tirer: function (alea) { return jusqua(function () { return { b: alea.un([5, 7, 11, 13]), c: alea.un([3, 5, 7]), e: alea.un([2, 3, 7, 11, 13, 17]) }; }, function (t) { return t.b !== t.c; }); },
      enonce: function (q) { return ['Un artisan découpe des morceaux dans une même barre de fer. Un morceau de ' + 5 * q.b + ' cm a une masse de ' + T(d(5 * q.c, 1)) + ' kg.', 'Quelle est la masse d’un morceau de ' + q.b * q.e + ' cm ?', 'Quelle est la longueur d’un morceau de ' + T(d(5 * q.c + q.c * q.e, 1)) + ' kg ?']; },
      colonnes: function (q) { return [[5 * q.b, d(5 * q.c, 1)], [q.b * q.e, d(q.c * q.e, 1)], [5 * q.b + q.b * q.e, d(5 * q.c + q.c * q.e, 1)]]; } }),
    // longueur a × b m, largeur b × e m, hauteur a × b ÷ h m ; longueur de la maquette a × c cm
    probleme({ grandeurs: ['Dimension réelle (m)', 'Dimension de la maquette (cm)'], unites: ['m', 'cm'], trous: [1, 1],
      tirer: function (alea) { return jusqua(function () { const a = alea.un([5, 7]); return { a: a, b: alea.un([2, 3, 5, 7]), c: alea.un([11, 13, 17, 19]), e: a === 5 ? 2 : 3, h: alea.entier(4, 5) }; }, function (t) { return t.a * t.b > 10 && t.a * t.b < 40; }); },
      enonce: function (q) { return ['Un bateau a pour longueur ' + q.a * q.b + ' m, pour largeur ' + q.b * q.e + ' m et pour hauteur ' + T(MEP.nb(q.a * q.b).divise(q.h)) + ' m. On fabrique une maquette de ce bateau. Elle a une longueur de ' + q.a * q.c + ' cm.', 'Quelle est la largeur de la maquette ?', 'Quelle est la hauteur de la maquette ?']; },
      colonnes: function (q) { return [[q.a * q.b, q.a * q.c], [q.b * q.e, q.c * q.e], [MEP.nb(q.a * q.b).divise(q.h), MEP.nb(q.a * q.c).divise(q.h)]]; } })
  ];

  const exo = {
    id: '4N6s1ex4',
    titre: 'Problèmes (bis)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète ! Il faut répondre à chaque question.', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('Exemple : 12 m de tissu coûtent 27 €. Combien coûtent 20 m de ce tissu ? Quelle longueur peut-on acheter avec 36 € ?'), p('On range les nombres dans un tableau. Dans une même colonne, on écrit une longueur et le prix qui lui correspond.'),
        MEP.n6.tableau(['Longueur (m)', 'Prix (€)'], [['12', '27'], ['20', '?'], ['?', '36']]),
        p('Dans un tableau de proportionnalité, les produits en croix sont égaux.'), liste(['Prix de 20 m : 12 × ? = 20 × 27, donc ? = 20 × 27 ÷ 12 = 45. Les 20 m coûtent 45 €.', 'Longueur pour 36 € : ? × 27 = 12 × 36, donc ? = 12 × 36 ÷ 27 = 16. On peut acheter 16 m.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
