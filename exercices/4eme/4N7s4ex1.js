/*
 * 4N7s4ex1.js — « Effet sur la moyenne »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Fabriqués au premier usage : les modules communs ne sont pas encore chargés à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats, V = MEP.series4N7, T = S.T;
    const serie = function (alea, partie) { return partie.serie; }, somme = function (q) { return S.somme(q.n); }, moyenne = function (q) { return S.arrondi(somme(q), 4, 1); };
    const notes = function (q, fin) { return ['Notes : ', MEP.html('strong', {}, q.n.concat(fin || []).join(' ; '))]; }, SOMME = function (q) { return q.n.join(' + ') + ' = ' + somme(q); };
    return [
      V.nombre({ tirer: serie, valeur: moyenne, texte: function (q) { return ['Voici les quatre premières notes sur 20 de Sébastien obtenues aux devoirs surveillés de maths ce trimestre.', notes(q), 'Sa moyenne est égale à {reponse}.']; }, dire: function (q) { return ['Somme des notes : ' + SOMME(q) + '.', 'Moyenne : ' + somme(q) + ' ÷ 4 = ' + T(moyenne(q)) + '.']; } }),
      V.nombre({ tirer: serie, valeur: function (q) { return q.a; }, texte: function (q) { return ['Voici les quatre premières notes de Sébastien, et sa prochaine note, à trouver.', notes(q, '?'), 'Quelle doit être la note au prochain devoir pour que la moyenne soit égale à ' + (somme(q) + q.a) / 5 + ' ?', 'Réponse : {reponse}']; },
        dire: function (q) { const t = somme(q) + q.a; return ['Pour avoir ' + t / 5 + ' de moyenne avec cinq notes, il faut un total de 5 × ' + t / 5 + ' = ' + t + ' points.', 'Sébastien a déjà ' + SOMME(q) + ' points.', 'Il doit donc obtenir ' + t + ' − ' + somme(q) + ' = ' + q.a + '.']; } }),
      V.nombre({ tirer: serie, valeur: function (q) { return S.arrondi(somme(q) + q.b, 5, 1); }, texte: function (q) { return ['Après quatre devoirs, la moyenne de Sébastien est de ' + T(moyenne(q)) + '.', 'Quelle sera sa nouvelle moyenne si, au prochain devoir, il obtient ' + q.b + ' ?', 'Réponse : {reponse}']; },
        dire: function (q) { const s = somme(q); return ['Total des points des quatre premiers devoirs : 4 × ' + T(moyenne(q)) + ' = ' + s + '.', 'Nouveau total : ' + s + ' + ' + q.b + ' = ' + (s + q.b) + ' points.', 'On divise par 5 devoirs : ' + (s + q.b) + ' ÷ 5 = ' + T(S.arrondi(s + q.b, 5, 1)) + '.']; } }),
      { encadrement: true, tirer: serie, texte: function (q) { return ['Le prochain devoir est le dernier du trimestre. La note N sera comprise entre 0 et 20, et il n’y a pas de coefficient.', notes(q, 'N'), 'À coup sûr, on peut dire que la moyenne de ce trimestre sera comprise entre {a} et {b}.', 'Donne d’abord la plus petite moyenne possible, puis la plus grande.']; },
        reponses: function (q) { return { a: [S.arrondi(somme(q), 5, 1), 'Plus petite moyenne'], b: [S.arrondi(somme(q) + 20, 5, 1), 'Plus grande moyenne'] }; },
        dire: function (q) { const s = somme(q); return ['Total des quatre premières notes : ' + SOMME(q) + '.', 'Si N = 0, la moyenne est ' + s + ' ÷ 5 = ' + T(S.arrondi(s, 5, 1)) + '.', 'Si N = 20, la moyenne est (' + s + ' + 20) ÷ 5 = ' + (s + 20) + ' ÷ 5 = ' + T(S.arrondi(s + 20, 5, 1)) + '.']; } },
      V.nombre({ tirer: serie, valeur: function (q) { return q.c; }, texte: function (q) { return ['Les quatre premiers devoirs du trimestre sont de coefficient 1 et le dernier devoir, le bilan trimestriel, sera en fait de coefficient 2.', notes(q, '?'), 'Pour avoir ' + T(S.arrondi(somme(q) + 2 * q.c, 6, 1)) + ' de moyenne, combien doit-il obtenir au bilan ?', 'Réponse : {reponse}']; },
        dire: function (q) { const s = somme(q), t = s + 2 * q.c, m = T(S.arrondi(t, 6, 1)); return ['Somme des coefficients : 1 + 1 + 1 + 1 + 2 = 6. Pour avoir ' + m + ' de moyenne, il faut un total de 6 × ' + m + ' = ' + t + ' points.', 'Sébastien a déjà ' + s + ' points. Le bilan doit lui en rapporter ' + t + ' − ' + s + ' = ' + 2 * q.c + '.', 'La note du bilan compte deux fois : ' + 2 * q.c + ' ÷ 2 = ' + q.c + '.']; } })
    ];
  };

  const exo = {
    id: '4N7s4ex1',
    titre: 'Effet sur la moyenne',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut aussi répondre à la dernière question !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', trop: 'La moyenne ne peut pas être supérieure à 20 !', precis: 'Il faut être plus précis : l’encadrement est trop large !', e1: 'Une erreur !', e2: 'Deux erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // n : quatre notes, de moyenne inférieure à 13 et exacte au dixième ; a : note pour que la moyenne de cinq notes soit un entier, plus grand qu'avant ;
    // b : autre cinquième note ; c : note de coefficient 2 pour une moyenne entière ou en « ,5 », plus grande qu'avant. a et c : les plus petites possibles à partir de 8.
    preparer: function (alea) {
      const S = MEP.stats, n = MEP.fractions.jusqua(function () { return [0, 0, 0, 0].map(function () { return alea.entier(6, 16); }); }, function (l) { return S.somme(l) % 2 === 0 && S.somme(l) < 52; }), s = S.somme(n);
      let a = 8, c = 8;
      while ((s + a) % 5 || 4 * (s + a) <= 5 * s) a++;
      while ((s + 2 * c) % 3 || 4 * (s + 2 * c) <= 6 * s) c++;
      return { n: n, a: a, b: MEP.fractions.jusqua(function () { return alea.entier(10, 19); }, function (v) { return v !== a; }), c: c };
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Moyenne = somme des notes ÷ nombre de notes. Donc : somme des notes = moyenne × nombre de notes.'), p('Exemple : après deux sauts de 3 m et 4 m, Zoé veut une moyenne de 4 m sur trois sauts.'), V.liste(['Il faut un total de 3 × 4 = 12 m.', 'Elle a déjà 3 + 4 = 7 m.', 'Son troisième saut doit mesurer 12 − 7 = 5 m.']),
        p('Si on connaît seulement la moyenne : la moyenne de deux sauts est 3,5 m, donc leur total est 2 × 3,5 = 7 m.'), p('Pour encadrer une moyenne, calcule-la avec la plus petite valeur possible, puis avec la plus grande.'), p('Une valeur de coefficient 2 compte deux fois : dans la somme, et dans le nombre de valeurs.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  // Question 4, comme dans l'original : les deux moyennes dans l'autre ordre sont acceptées ; messages propres à un encadrement trop large ou au-delà de 20.
  const encadre = function (q) { return !!MEP.stats.de(exo, q).encadrement; };
  exo.verifier = function (q, r) {
    const code = MEP.stats.verifier(exo, q, r);
    if (!encadre(q) || !/^e\d$/.test(code)) return code;
    if (MEP.stats.verifier(exo, q, { a: r.b, b: r.a }) === 'juste') return 'juste';
    const lu = MEP.grandeurs.lisser({ a: r.a, b: r.b }), a = MEP.nb(lu.a), b = MEP.nb(lu.b), s = exo.solution(q);
    if (a.compare(20) > 0 || b.compare(20) > 0) return 'trop';
    return a.compare(MEP.nb(s.a)) <= 0 && b.compare(MEP.nb(s.b)) >= 0 ? 'precis' : code;
  };
  exo.exemples = function (q) {
    const l = MEP.stats.exemples(exo, q);
    if (!encadre(q)) return l;
    const s = exo.solution(q), plus = MEP.saisi(MEP.nb(s.a).plus(1));
    return l.filter(function (x) { return !/^e\d$/.test(x[1]); }).concat([[{ a: s.b, b: s.a }, 'juste'], [{ a: '0', b: '20' }, 'precis'], [{ a: s.a, b: '21' }, 'trop'], [{ a: plus, b: s.b }, 'e1'], [{ a: plus, b: '19' }, 'e2']]);
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
