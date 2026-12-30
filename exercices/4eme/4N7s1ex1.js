/*
 * 4N7s1ex1.js — « Vocabulaire »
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
    const jusqua = MEP.fractions.jusqua, somme = S.somme;
    // o : { titre, legende, noms, dit, qui, total: question a, grand: question b, tirer(alea), cumuls: [[question c, rangs]], autre: réponse fausse de la question a }
    const pb = function (o) {
      const extreme = function (n) { return n.indexOf(Math[o.grand ? 'max' : 'min'].apply(null, n)); };
      const cumul = function (q) { return somme(o.cumuls[q.c][1].map(function (i) { return q.n[i]; })); };
      // Réponses proposées : la bonne en premier, puis deux fausses.
      const propositions = function (q) {
        const n = q.n, t = somme(n), e = extreme(n), v = cumul(q), max = Math.max.apply(null, n), fin = n.length - 1;
        const loin = o.grand ? (e === fin ? 0 : fin) : (e === 0 ? fin : 0);
        return { a: [t + o.qui, max + o.qui, o.autre || Math.min.apply(null, n) + o.qui], b: [o.noms[e], n[e] + o.qui, o.noms[loin]], c: [v + o.qui, (t - v) + o.qui, n[o.cumuls[q.c][2]] + o.qui] };
      };
      return { colonnes: 3,
        tirer: function (alea) {
          return jusqua(function () { return { n: o.tirer(alea), c: alea.entier(0, o.cumuls.length - 1), o: { a: alea.melange([0, 1, 2]), b: alea.melange([0, 1, 2]), c: alea.melange([0, 1, 2]) } }; }, function (q) {
            const l = propositions(q);
            return S.distincts(q.n) && ['a', 'b', 'c'].every(function (g) { return l[g].every(function (x, i) { return l[g].indexOf(x) === i; }); });
          });
        },
        texte: function (q, champ) { return [o.dit, V.tab([[o.legende].concat(o.noms), ['Effectif'].concat(q.n.map(T))])].concat(V.questions(this.choix(q), champ)); },
        choix: function (q) {
          const l = propositions(q), r = {}, titres = { a: 'a) ' + o.total, b: 'b) Quelle classe a le plus ' + (o.grand ? 'grand' : 'petit') + ' effectif ?', c: 'c) ' + o.cumuls[q.c][0] };
          ['a', 'b', 'c'].forEach(function (g) { r[g] = { etiquette: titres[g], choix: q.o[g].map(function (i) { return [g + i, l[g][i]]; }), bonne: g + 0 }; });
          return r;
        },
        dire: function (q) {
          const n = q.n, e = extreme(n), rangs = o.cumuls[q.c][1];
          return ['a) On additionne tous les effectifs : ' + n.join(' + ') + ' = ' + somme(n) + '.', 'b) Le plus ' + (o.grand ? 'grand' : 'petit') + ' effectif est ' + n[e] + '. C’est celui de la classe « ' + o.noms[e] + ' ».',
            'c) On additionne les effectifs des classes qui conviennent : ' + rangs.map(function (i) { return n[i]; }).join(' + ') + ' = ' + cumul(q) + '.'];
        }
      };
    };
    // Effectifs : parts tirées entre deux bornes, sur « base » parts ; la classe de rang « reste » prend ce qui manque.
    const parts = function (total, base, bornes, reste) {
      return function (alea) {
        const t = total(alea), n = bornes.map(function (b) { return b ? Math.round(alea.entier(b[0], b[1]) * t / (10 * base)) : 0; });
        n[reste] = t - somme(n);
        return n;
      };
    };
    const collegiens = function (alea) { return 50 * alea.entier(6, 12); }, employes = function (alea) { return 25 * alea.entier(5, 20); };
    const EMPLOYES = 'Quel est le nombre total d’employés dans l’entreprise ?', TOUS = 'Quel est l’effectif total du collège ?';
    return [
      pb({ grand: true, dit: 'Le tableau donne les tailles, regroupées en classes, des élèves d’un collège.', legende: 'Taille T (en cm)', noms: ['T < 150', '150 ≤ T < 160', '160 ≤ T < 170', '170 ≤ T'], qui: ' élèves', total: TOUS, autre: '170 cm',
        tirer: parts(collegiens, 50, [[20, 70], [100, 200], null, [50, 100]], 2), cumuls: [['Combien d’élèves mesurent au moins 150 cm ?', [1, 2, 3], 1], ['Combien d’élèves mesurent au moins 160 cm ?', [2, 3], 2]] }),
      pb({ dit: 'Le tableau donne le temps quotidien passé devant la télévision par les élèves d’un collège.', legende: 'Durée T (en min)', noms: ['T < 30', '30 ≤ T < 60', '60 ≤ T < 90', '90 ≤ T'], qui: ' élèves', total: TOUS,
        tirer: parts(collegiens, 50, [[80, 150], [50, 100], [100, 200], null], 3), cumuls: [['Combien d’élèves regardent la télévision moins d’une heure par jour ?', [0, 1], 1], ['Combien d’élèves regardent la télévision moins d’une heure et demie par jour ?', [0, 1, 2], 2]] }),
      pb({ grand: true, dit: 'Le tableau donne les salaires mensuels des employés d’une entreprise.', legende: 'Salaire S (en €)', noms: ['S < 1 000', '1 000 ≤ S < 1 500', '1 500 ≤ S < 2 000', '2 000 ≤ S < 2 500', '2 500 ≤ S'], qui: ' employés', total: EMPLOYES, autre: '2 500 €',
        tirer: parts(employes, 25, [[30, 60], [40, 70], [20, 40], null, [10, 20]], 3), cumuls: [['Combien d’employés ont un salaire d’au moins 1 500 € ?', [2, 3, 4], 1], ['Combien d’employés ont un salaire d’au moins 2 000 € ?', [3, 4], 2]] }),
      pb({ dit: 'Le tableau donne les âges des employés d’une entreprise.', legende: 'Âge', noms: ['Moins de 21 ans', 'De 21 à 30 ans', 'De 31 à 40 ans', 'De 41 à 50 ans', 'Plus de 50 ans'], qui: ' employés', total: EMPLOYES, autre: '50 ans',
        tirer: parts(employes, 25, [[30, 60], [40, 70], [20, 40], null, [10, 20]], 3), cumuls: [['Combien d’employés ont 40 ans ou moins ?', [0, 1, 2], 2]] }),
      pb({ grand: true, dit: 'Le tableau donne la répartition des élèves d’un collège selon le nombre d’enfants de leur famille.', legende: 'Famille', noms: ['Enfant unique', '2 enfants', '3 enfants', '4 enfants', '5 enfants et plus'], qui: ' élèves', total: 'Quel est le nombre total d’élèves dans ce collège ?', autre: '5 enfants',
        tirer: parts(function (alea) { return 20 * alea.entier(10, 25); }, 20, [[10, 30], [40, 90], null, [3, 10], [1, 4]], 2), cumuls: [['Combien d’élèves vivent dans une famille d’au moins 3 enfants ?', [2, 3, 4], 2]] })
    ];
  };

  const exo = {
    id: '4N7s1ex1',
    titre: 'Vocabulaire',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    remarques: { vide: 'Il faut répondre à chaque question !', choixVide: 'Il faut répondre à chaque question !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Exemple : voici les masses des 50 melons d’un étal.'), V.tab([['Masse m (en g)', 'm < 800', '800 ≤ m < 1 000', '1 000 ≤ m'], ['Effectif', '8', '27', '15']]),
        V.liste(['Une classe est un groupe de valeurs, ici « 800 ≤ m < 1 000 ».', 'L’effectif d’une classe est le nombre de melons de cette classe. Exemple : l’effectif de la classe « 800 ≤ m < 1 000 » est 27.', 'L’effectif total est la somme de tous les effectifs : 8 + 27 + 15 = 50.',
          '« Au moins 800 g » veut dire 800 g ou plus. Deux classes conviennent : 27 + 15 = 42 melons.', '« Moins de 1 000 g » : deux classes conviennent, 8 + 27 = 35 melons.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  // Trois choix : le message dit combien sont faux.
  const compter = function (q, r) { const a = MEP.stats.examiner(exo, q, r); return a.code === 'faux' ? 'e' + a.fautes.length : a.code; };
  const cas = exo.exemples;
  exo.verifier = compter;
  exo.exemples = function (q) {
    const faux = function (g, i) { return g + (i % 2 + 1); };
    return cas(q).map(function (c) { return [c[0], compter(q, c[0])]; }).concat([[{ a: faux('a', 0), b: faux('b', 1), c: 'c0' }, 'e2'], [{ a: faux('a', 1), b: faux('b', 0), c: faux('c', 0) }, 'e3']]);
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
