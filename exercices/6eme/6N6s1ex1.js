/*
 * 6N6s1ex1.js — « Lire un tableau »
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
  const CORPS = [['135,6', '140,5', '145,8', '152,5', '159,9'], ['29', '32', '35,7', '40', '43,6'], ['134,7', '140,7', '147,7', '154,8', '158,7'], ['29,2', '33', '37', '42,7', '46']];
  const MESURES = ['Garçons : taille (cm)', 'Garçons : masse (kg)', 'Filles : taille (cm)', 'Filles : masse (kg)'];
  const AGES = [10, 11, 12, 13, 14].map(function (a) { return a + ' ans'; });
  const NOTES = { Antony: ['19', '18', '16,5', '15', '16'], Bernard: ['14', '13', '14,5', '12', '11'], Claude: ['12,5', '8', '9,5', '10,5', '7,5'], Dounia: ['8,5', '10', '6,5', '9', '13,5'], Emmanuelle: ['15,5', '17', '18,5', '17,5', '11,5'] };
  const EFFECTIFS = [[41, 38, 47, 51], [46, 43, 35, 27], [42, 35, 42, 47], [31, 36, 31, 30]];
  const COULEURS = ['bleus', 'verts', 'rouges', 'jaunes'], ELEVES = ['Paul', 'Hervé', 'Alain'];
  const PAIRES = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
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
    { intro: function () { return 'Ce tableau présente les tailles et les masses moyennes selon l’âge.'; },
      lignes: function () { return [[''].concat(AGES)].concat(MESURES.map(function (m, i) { return [m].concat(CORPS[i]); })); },
      questions: function () {
        return produit(MESURES, AGES, function (m, a, i, j) { return ['Quelle est la ' + (i % 2 ? 'masse' : 'taille') + ' moyenne ' + (i < 2 ? 'd’un garçon' : 'd’une fille') + ' de ' + a + ' ?', i % 2 ? ' kg' : ' cm', CORPS[i][j], croisee(m, a)]; });
      } },
    { donnees: function (alea) { return [[alea.entier(120, 159), alea.entier(10, 29)], [alea.entier(60, 79), alea.entier(30, 49)]]; },
      intro: function (q) { return 'Ce tableau présente la répartition de ' + T(somme(q.d[0].concat(q.d[1]))) + ' personnes, suivant qu’elles possèdent ou non un téléphone portable et un ordinateur.'; },
      lignes: function (q) { return [['', 'Téléphone portable : oui', 'Téléphone portable : non'], ['Ordinateur : oui'].concat(q.d[0]), ['Ordinateur : non'].concat(q.d[1])]; },
      questions: function (q) {
        const c = function (i, j) { return croisee('Ordinateur : ' + (i ? 'non' : 'oui'), 'Téléphone portable : ' + (j ? 'non' : 'oui')); };
        return [['Combien de personnes possèdent un ordinateur et un téléphone portable ?', ' personnes', q.d[0][0], c(0, 0)], ['Combien de personnes possèdent un ordinateur, mais pas de téléphone portable ?', ' personnes', q.d[0][1], c(0, 1)],
          ['Combien de personnes ne possèdent pas d’ordinateur, mais possèdent un téléphone portable ?', ' personnes', q.d[1][0], c(1, 0)], ['Combien de personnes ne possèdent ni ordinateur, ni téléphone portable ?', ' personnes', q.d[1][1], c(1, 1)]];
      } },
    { intro: function () { return 'Ce tableau présente les notes sur 20 de cinq élèves à cinq contrôles.'; },
      lignes: function () { return [['', '1', '2', '3', '4', '5'].map(function (n) { return n && 'Contrôle ' + n; })].concat(Object.keys(NOTES).map(function (e) { return [e].concat(NOTES[e]); })); },
      questions: function () { return produit(Object.keys(NOTES), [1, 2, 3, 4, 5], function (e, n) { return ['Quelle note a obtenue ' + e + ' au contrôle n° ' + n + ' ?', ' sur 20', NOTES[e][n - 1], croisee(e, 'Contrôle ' + n)]; }); } },
    { donnees: function (alea) { const l = []; for (let i = 5; i <= 20; i++) l.push(i); const v = alea.parmi(8, l); return [v.slice(0, 4), v.slice(4)]; },
      intro: function (q) { return 'Ce tableau présente la répartition de ' + T(somme(q.d[0].concat(q.d[1]))) + ' objets suivant leur couleur et la forme de leurs bords.'; },
      lignes: function (q) { return [['', 'Bleus', 'Verts', 'Rouges', 'Jaunes'], ['Bords droits'].concat(q.d[0]), ['Bords arrondis'].concat(q.d[1])]; },
      questions: function (q) {
        const poser = function (quoi, l) { return ['Quel est le nombre d’objets ' + quoi + ' ?', ' objets', somme(l), ajouter(l)]; }, deux = function (p) { return COULEURS[p[0]] + ' ou ' + COULEURS[p[1]]; };
        return COULEURS.map(function (c, j) { return poser(c, colonne(q.d, j)); }).concat(['droits', 'arrondis'].map(function (b, i) { return poser('à bords ' + b, q.d[i]); }),
          produit(PAIRES, ['droits', 'arrondis'], function (p, b, k, i) { return poser(deux(p) + ' à bords ' + b, [q.d[i][p[0]], q.d[i][p[1]]]); }),
          PAIRES.map(function (p) { return poser(deux(p), colonne(q.d, p[0]).concat(colonne(q.d, p[1]))); }));
      } },
    { donnees: function (alea) { const l = []; for (let i = 5; i <= 20; i++) l.push(i); const v = alea.parmi(9, l); return [v.slice(0, 3), v.slice(3, 6), v.slice(6)]; },
      intro: function () { return 'Ce tableau indique les durées, en minutes, que trois élèves ont passées sur trois exercices.'; },
      lignes: function (q) { return [['', 'Exercice 1', 'Exercice 2', 'Exercice 3']].concat(ELEVES.map(function (e, i) { return [e].concat(q.d[i]); })); },
      questions: function (q) {
        const poser = function (t, l) { return [t, ' min', somme(l), ajouter(l)]; };
        return ELEVES.map(function (e, i) { return poser('En tout, combien de temps ' + e + ' a-t-il passé sur ces trois exercices ?', q.d[i]); })
          .concat([1, 2, 3].map(function (n) { return poser('En tout, combien de temps les trois élèves ont-ils passé sur l’exercice ' + n + ' ?', colonne(q.d, n - 1)); }),
            ELEVES.map(function (e, i) { return poser('Combien de temps a-t-il fallu à ' + e + ' pour les deux premiers exercices ?', q.d[i].slice(0, 2)); }),
            ELEVES.map(function (e, i) { return poser('Combien de temps a-t-il fallu à ' + e + ' pour les deux derniers exercices ?', q.d[i].slice(1)); }));
      } },
    { intro: function () { return 'Ce tableau présente les effectifs des élèves externes et demi-pensionnaires d’un collège.'; },
      lignes: function () { return [['', 'Sixième', 'Cinquième', 'Quatrième', 'Troisième']].concat(EFFECTIFS.map(function (l, i) { return [REGIMES[i]].concat(l); })); },
      questions: function () {
        return produit([['garçons', 0, 1], ['filles', 2, 3], ['élèves externes', 0, 2], ['élèves demi-pensionnaires', 1, 3]], NIVEAUX, function (g, n, i, j) {
          const l = [EFFECTIFS[g[1]][j], EFFECTIFS[g[2]][j]];
          return ['Quel est l’effectif des ' + g[0] + ' en ' + n + ' ?', ' élèves', somme(l), ajouter(l)];
        });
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
    { donnees: function (alea) {
        const tirage = function (a, b) { return [1, 2, 3, 4].map(function () { return alea.entier(a, b); }); }, x = tirage(2, 10), y = tirage(15, 34), z = tirage(5, 14);
        return [[x[3] * z[0], x[3] * y[0], x[3] * x[0]], [y[3] * x[1], y[3] * y[1], z[3] * z[1]], [x[3] * x[2], z[3] * y[2], y[3] * z[2]]];
      },
      intro: function (q) { return 'Ce tableau présente la répartition de ' + T(somme([].concat.apply([], q.d))) + ' personnes suivant leur taille et leur masse.'; },
      lignes: function (q) { return [['Masse \\ Taille'].concat(TAILLES)].concat(MASSES.map(function (m, i) { return [m].concat(q.d[i].map(T)); })); },
      questions: function (q) {
        const poser = function (t, l) { return ['Combien de personnes ' + t + ' ?', ' personnes', somme(l), ajouter(l)]; };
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

  const PROBLEMES = [
    ...TABLES.map(probleme)
  ];

  const exo = {
    id: '6N6s1ex1',
    titre: 'Lire un tableau',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.problemes6N5.verifier(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.problemes6N5.exemples(exo, q); },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    figure: function (q, zone, champ) { return MEP.problemes6N5.figure(exo, q, zone, champ); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Chaque nombre du tableau est à la croisée d’une ligne et d’une colonne. Leurs titres disent ce qu’il représente.'),
        MEP.tableauDonnees([['', 'Chats', 'Chiens'], ['Petits', '7', '4'], ['Grands', '2', '9']]),
        liste(['Combien y a-t-il de grands chiens ? On lit la ligne « Grands » et la colonne « Chiens » : il y en a 9.', 'Combien y a-t-il de chiens ? On additionne les nombres de la colonne « Chiens » : 4 + 9 = 13.']),
        p('Lis bien la question : il faut parfois une seule case, parfois plusieurs.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
