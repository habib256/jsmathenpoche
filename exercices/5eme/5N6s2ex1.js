/*
 * 5N6s2ex1.js — « Tableau (lire) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.stats.T(n); };
  const NIVEAUX = ['sixième', 'cinquième', 'quatrième', 'troisième'];
  const somme = function (l) { return MEP.nb(l.reduce(function (s, v) { return s + v; }, 0)); };
  const ajouter = function (l) { return 'On additionne : ' + l.map(T).join(' + ') + ' = ' + T(somme(l)) + '.'; };
  const croisee = function (l, c) { return 'On lit le nombre écrit à la croisée de la ligne « ' + l + ' » et de la colonne « ' + c + ' ».'; };
  const colonne = function (d, j) { return d.map(function (l) { return l[j]; }); };
  const produit = function (a, b, f) { const l = []; a.forEach(function (x, i) { b.forEach(function (y, j) { l.push(f(x, y, i, j)); }); }); return l; };

  const VILLES = ['Bordeaux', 'Lille', 'Lyon', 'Marseille', 'Paris', 'Toulouse'];
  const ROUTES = [[786, 549, 657, 559, 250], [668, 979, 224, 905], [316, 473, 467], [769, 400], [681]];
  const route = function (i, j) { return i === j ? '–' : String(ROUTES[Math.min(i, j)][Math.abs(i - j) - 1]); };
  const COLLEGE = [[41, 38, 47, 51, 177], [46, 43, 35, 27, 151], [42, 35, 42, 47, 166], [31, 36, 31, 30, 128], [160, 152, 155, 155, 622]];
  const REGIMES = ['Garçons externes', 'Garçons demi-pensionnaires', 'Filles externes', 'Filles demi-pensionnaires', 'Total'];
  const TRAJETS = ['Moins de 15 min', 'De 15 min à moins de 30 min', 'De 30 min à moins de 45 min', 'De 45 min à moins de 1 h', '1 h ou plus'];
  const TAILLES = ['Moins de 1,50 m', 'De 1,50 m à moins de 1,80 m', '1,80 m ou plus'], MASSES = ['Moins de 50 kg', 'De 50 kg à moins de 80 kg', '80 kg ou plus'];
  const minus = function (t) { return t.charAt(0).toLowerCase() + t.slice(1); };

  // Un tableau : { donnees(alea) -> lignes de nombres ; intro(q) ; lignes(q) -> cellules ; questions(q) -> [[question, unité, réponse, correction], …] }
  const TABLES = [
    { intro: function () { return 'Ce tableau présente les distances par la route, en kilomètres, entre de grandes villes françaises.'; },
      lignes: function () { return [[''].concat(VILLES)].concat(VILLES.map(function (v, i) { return [v].concat(VILLES.map(function (w, j) { return route(i, j); })); })); },
      questions: function () {
        return produit(VILLES, VILLES, function (v, w, i, j) { return i === j ? null : ['Quelle est la distance entre ' + v + ' et ' + w + ' ?', ' km', route(i, j), croisee(v, w)]; }).filter(Boolean);
      } },
    { intro: function () { return 'Ce tableau présente les effectifs des élèves externes et demi-pensionnaires d’un collège.'; },
      lignes: function () { return [['', 'Sixième', 'Cinquième', 'Quatrième', 'Troisième', 'Total']].concat(REGIMES.map(function (r, i) { return [r].concat(COLLEGE[i]); })); },
      questions: function () {
        return produit(REGIMES, NIVEAUX.concat(''), function (r, n, i, j) {
          const qui = i < 4 ? 'des ' + minus(r) : n ? 'des élèves' : 'total';
          return ['Quel est l’effectif ' + qui + (n ? ' de ' + n : '') + (n || i < 4 ? ' dans ce collège' : ' de ce collège') + ' ?', ' élèves', COLLEGE[i][j], croisee(r, n ? n.charAt(0).toUpperCase() + n.slice(1) : 'Total')];
        });
      } },
    { donnees: function (alea) { return [[alea.entier(40, 160), alea.entier(10, 30)], [alea.entier(60, 80), alea.entier(30, 50)]]; },
      intro: function (q) { return 'Ce tableau présente la répartition de ' + T(somme(q.d[0].concat(q.d[1]))) + ' personnes, suivant qu’elles possèdent ou non un téléphone portable et un ordinateur.'; },
      lignes: function (q) { return [['', 'Téléphone portable : oui', 'Téléphone portable : non'], ['Ordinateur : oui'].concat(q.d[0]), ['Ordinateur : non'].concat(q.d[1])]; },
      questions: function (q) {
        const c = function (i, j) { return croisee('Ordinateur : ' + (i ? 'non' : 'oui'), 'Téléphone portable : ' + (j ? 'non' : 'oui')); };
        return [['Combien de personnes possèdent un ordinateur et un téléphone portable ?', ' personnes', q.d[0][0], c(0, 0)], ['Combien de personnes possèdent un ordinateur, mais pas de téléphone portable ?', ' personnes', q.d[0][1], c(0, 1)],
          ['Combien de personnes ne possèdent pas d’ordinateur, mais possèdent un téléphone portable ?', ' personnes', q.d[1][0], c(1, 0)], ['Combien de personnes ne possèdent ni ordinateur, ni téléphone portable ?', ' personnes', q.d[1][1], c(1, 1)]];
      } },
    { donnees: function (alea) {
        return [[11, 17], [40, 49], [20, 25], [18, 23], [3, 9]].map(function (b) { const l = []; for (let v = b[0]; v <= b[1]; v++) l.push(v); return alea.parmi(4, l); });
      },
      intro: function (q) { return 'Ce tableau présente la répartition de ' + T(somme([].concat.apply([], q.d))) + ' élèves suivant leur niveau et la durée de leur trajet pour venir au collège.'; },
      lignes: function (q) { return [['Durée du trajet', 'Sixième', 'Cinquième', 'Quatrième', 'Troisième']].concat(TRAJETS.map(function (t, i) { return [t].concat(q.d[i]); })); },
      questions: function (q) {
        const poser = function (t, l) { return [t, ' élèves', somme(l), ajouter(l)]; }, qui = ['dure moins de 15 min', 'dure 15 min ou plus, mais moins de 30 min', 'dure 30 min ou plus, mais moins de 45 min', 'dure 45 min ou plus, mais moins de 1 h', 'dure 1 h ou plus'];
        return NIVEAUX.map(function (n, j) { return poser('Combien d’élèves de ' + n + ' a-t-on interrogés ?', colonne(q.d, j)); })
          .concat(qui.map(function (t, i) { return poser('En tout, combien d’élèves ont un trajet qui ' + t + ' ?', q.d[i]); }),
            produit([['moins d’une demi-heure', 0, 2], ['une demi-heure ou plus', 2, 5], ['moins de 45 min', 0, 3], ['45 min ou plus', 3, 5]], NIVEAUX, function (g, n, i, j) { return poser('Combien d’élèves de ' + n + ' ont un trajet qui dure ' + g[0] + ' ?', colonne(q.d, j).slice(g[1], g[2])); }));
      } },
    { donnees: function (alea) { // pourcentages arrondis à l'unité ; la dernière case complète à 100
        return MEP.fractions.jusqua(function () {
          const tirage = function (a, b) { return [1, 2, 3, 4].map(function () { return alea.entier(a, b); }); }, x = tirage(2, 10), y = tirage(15, 34), z = tirage(5, 14);
          const l = [x[3] * z[0], x[3] * y[0], x[3] * x[0], y[3] * x[1], y[3] * y[1], z[3] * z[1], x[3] * x[2], z[3] * y[2], y[3] * z[2]], t = MEP.stats.somme(l);
          const p = l.slice(0, 8).map(function (v) { return Math.floor((200 * v + t) / (2 * t)); }), d = p.concat(100 - MEP.stats.somme(p));
          return [d.slice(0, 3), d.slice(3, 6), d.slice(6)];
        }, function (d) { return [].concat.apply([], d).every(function (v) { return v > 0; }); });
      },
      intro: function () { return 'Ce tableau présente la répartition, en pourcentages, des personnes d’une usine suivant leur taille et leur masse.'; },
      lignes: function (q) { return [['Masse \\ Taille'].concat(TAILLES)].concat(MASSES.map(function (m, i) { return [m].concat(q.d[i].map(T)); })); },
      questions: function (q) {
        const poser = function (t, l) { return ['Quel est le pourcentage des personnes qui ' + t + ' ?', ' %', somme(l), ajouter(l)]; };
        const mesure = ['mesurent moins de 1,50 m', 'mesurent 1,50 m ou plus, mais moins de 1,80 m', 'mesurent 1,80 m ou plus'], pese = ['pèsent moins de 50 kg', 'pèsent 50 kg ou plus, mais moins de 80 kg', 'pèsent 80 kg ou plus'];
        return mesure.map(function (t, j) { return poser(t, colonne(q.d, j)); }).concat(pese.map(function (t, i) { return poser(t, q.d[i]); }),
          mesure.map(function (t, j) { return poser('pèsent moins de 80 kg et ' + t, colonne(q.d, j).slice(0, 2)); }), mesure.map(function (t, j) { return poser('pèsent 50 kg ou plus et ' + t, colonne(q.d, j).slice(1)); }),
          pese.map(function (t, i) { return poser('mesurent 1,50 m ou plus et ' + t, q.d[i].slice(1)); }), pese.map(function (t, i) { return poser('mesurent moins de 1,80 m et ' + t, q.d[i].slice(0, 2)); }));
      } }
  ];
  const probleme = function (t) {
    const demande = function (q) { return t.questions(q)[q.n]; };
    return {
      tirer: function (alea) { const q = { d: t.donnees ? t.donnees(alea) : null }; q.n = alea.entier(0, t.questions(q).length - 1); return q; },
      texte: function (q) { const d = demande(q); return [t.intro(q), d[0], 'Réponse : {reponse}' + d[1]]; },
      reponses: function (q) { return { reponse: [demande(q)[2]] }; },
      dire: function (q) { const d = demande(q); return [d[3], 'Réponse : ' + T(d[2]) + d[1] + '.']; },
      figure: function (q, zone) { zone.append(MEP.tableauDonnees(t.lignes(q))); return null; }
    };
  };

  const PROBLEMES = TABLES.map(probleme);

  const exo = {
    id: '5N6s2ex1',
    titre: 'Tableau (lire)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Chaque nombre du tableau est à la croisée d’une ligne et d’une colonne. Leurs titres disent ce qu’il représente.'),
        MEP.tableauDonnees([['', 'Chats', 'Chiens'], ['Petits', '7', '4'], ['Grands', '2', '9']]),
        liste(['Combien y a-t-il de grands chiens ? On lit la ligne « Grands » et la colonne « Chiens » : il y en a 9.', 'Combien y a-t-il de chiens ? On additionne les nombres de la colonne « Chiens » : 4 + 9 = 13.']),
        p('Lis bien la question : il faut parfois une seule case, parfois plusieurs.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
