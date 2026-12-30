/*
 * 3N9s1ex2.js — « Effectifs cumulés »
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
    const D = MEP.donnees3N9, T = D.T;
    const CUMUL = 'Effectif cumulé croissant';
    const cases = function (l, noms) { const r = {}; l.forEach(function (v, i) { r['c' + i] = { v: v, genre: 'entier', etiquette: String(noms[i]) }; }); return r; };
    // o : { noms, tirage, texte(total), legende, unite, titreX: diagramme au lieu de la ligne des effectifs }
    const cumuler = function (o) {
      return {
        tirer: function (alea) { return { n: D.effectifs(alea, Object.assign({}, o.tirage, { classes: o.noms.length, total: function () { return alea.entier(o.tirage.de, o.tirage.a); } })) }; },
        texte: function (q, champ) { return [].concat(o.texte(D.somme(q.n)), 'Complète les effectifs cumulés croissants.', (o.titreX ? D.moities : D.debout)([[o.legende].concat(o.noms)].concat(o.titreX ? [] : [['Effectif'].concat(q.n)], [[CUMUL].concat(q.n.map(function (v, i) { return champ('c' + i); }))]))); },
        rep: function (q) { return cases(D.cumuls(q.n), o.noms); },
        dire: function (q) { const c = D.cumuls(q.n); return ['On ajoute les effectifs un par un : ' + c.map(function (v, i) { return i ? c[i - 1] + ' + ' + q.n[i] + ' = ' + v : String(v); }).join(' ; ') + '.', 'Le dernier effectif cumulé est l’effectif total : ' + c[c.length - 1] + '.']; },
        figure: o.titreX ? function (q, zone) { return D.graphe(zone, { genre: 'batons', valeurs: o.noms, n: q.n, titreX: o.titreX }); } : undefined
      };
    };
    return [
      cumuler({ noms: D.classes(D.suite(150, 180, 5)), tirage: { de: 20, a: 35, haut: [8, 8, 7, 8, 8], max: 8 }, legende: 'Taille (cm)', texte: function (t) { return ['Voici le tableau des effectifs obtenu lors d’une enquête statistique concernant la taille, en centimètres, des élèves d’une classe de ' + t + ' élèves.']; } }),
      cumuler({ noms: D.classes(D.suite(70, 140, 10)), tirage: { de: 50, a: 99, haut: [18, 18, 17, 18, 18, 18], max: 9 }, legende: 'Vitesse (km/h)', texte: function () { return ['Voici le tableau des effectifs obtenu lors d’une enquête statistique concernant la vitesse relevée lors d’un contrôle routier.']; } }),
      cumuler({ noms: D.suite(0, 10), tirage: { de: 20, a: 36, haut: [8, 8, 7, 8, 8, 8, 8, 7, 8, 8], max: 8 }, legende: 'Note sur 10', titreX: 'Note', texte: function (t) { return ['Voici le diagramme en bâtons des effectifs des notes d’un contrôle noté sur 10 pour une classe de ' + t + ' élèves.']; } }),
      cumuler({ noms: D.suite(0, 7), tirage: { de: 45, a: 89, haut: [8, 8, 7, 8, 8, 8, 8], max: 8 }, legende: 'Buts', titreX: 'Nombre de buts', texte: function () { return ['Voici le diagramme en bâtons des effectifs obtenu lors d’une enquête statistique concernant le nombre de buts marqués lors des rencontres d’un tournoi de football.']; } }),
      { tirer: function (alea) { return { n: D.effectifs(alea, { classes: 6, haut: 8, min: 1, max: 8, total: function () { return alea.entier(30, 39); }, si: function (n) { return n.slice(1).some(Boolean); } }) }; },
        texte: function (q, champ) { return ['Voici le polygone des effectifs cumulés croissants obtenu lors d’une enquête statistique concernant le lancer d’un dé à six faces.', 'Retrouve les effectifs et complète le tableau.', D.debout([['Numéro de la face'].concat(D.suite(1, 6)), ['Effectif'].concat(q.n.map(function (v, i) { return champ('c' + i); }))])]; },
        rep: function (q) { return cases(q.n, D.suite(1, 6)); },
        pieges: function (q) { const r = {}; D.cumuls(q.n).forEach(function (v, i) { r['c' + i] = String(v); }); return [[r, 'cumules']]; },
        dire: function (q) { const c = D.cumuls(q.n); return ['Le premier effectif est le premier effectif cumulé : ' + c[0] + '.', 'Pour les autres, on soustrait deux effectifs cumulés qui se suivent : ' + c.slice(1).map(function (v, i) { return v + ' − ' + c[i] + ' = ' + q.n[i + 1]; }).join(' ; ') + '.']; },
        figure: function (q, zone) { return D.graphe(zone, { genre: 'points', valeurs: D.suite(1, 6), n: D.cumuls(q.n), ecrits: true, titreX: 'Numéro de la face', titreY: 'Effectif cumulé croissant' }); } }
    ];
  };

  const exo = {
    id: '3N9s1ex2',
    titre: 'Effectifs cumulés',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il reste des cases vides !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux !', cumules: 'Tu dois retrouver les effectifs, pas les effectifs cumulés !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Exemple : voici les notes sur 20 obtenues par un groupe de 22 élèves.'), D.tableau([['Note', '[0 ; 5[', '[5 ; 10[', '[10 ; 15[', '[15 ; 20]'], ['Effectif', '2', '6', '11', '3'], ['Effectif cumulé croissant', '2', '8', '19', '22']]),
        liste(['2 élèves ont eu moins de 5.', '2 + 6 = 8 : 8 élèves ont eu moins de 10.', '8 + 11 = 19 : 19 élèves ont eu moins de 15.', '19 + 3 = 22 : on retrouve l’effectif total.']),
        p('Pour retrouver les effectifs à partir des effectifs cumulés, on fait le contraire : on soustrait. Entre 10 et 15, il y a 19 − 8 = 11 élèves.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
