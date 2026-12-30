/*
 * 3N7s1ex1.js — « Vers la notion de fonction »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  // Chute d'une pierre puis remontée du son (9,81 m/s² ; 340 m/s), pour le dessin seulement
  const duree = function (p) { return Math.sqrt(2 * p / 9.81) + p / 340; };
  const profondeur = function (t) { const b = Math.sqrt(2 / 9.81), u = 170 * (Math.sqrt(b * b + 4 * t / 340) - b); return u * u; };
  const PUITS = ['On lâche une pierre dans un puits de profondeur $p$, en mètres. On note $t$ la durée, en secondes, qui sépare le lâcher de la pierre et l’audition du bruit de sa chute.', 'la durée $t$ qui sépare le lâcher de la pierre et l’audition du bruit', 'la profondeur $p$ du puits'];
  // texte, axes, courbe, y et x en mots, lettres [x, y]
  const CAS = {
    soude: { texte: 'On neutralise du vinaigre, qui est un acide, avec de la soude, qui est une base. On mesure le pH $P$ de la solution au fur et à mesure que l’on verse la soude.', x: { min: 0, max: 15, pas: 1, ecrire: [0, 1, 5, 10, 15], nom: 'Volume V de soude (en mL)' }, y: { min: 0, max: 14, pas: 1, ecrire: 2, nom: 'pH P de la solution' },
      f: [[0, 3], [3, 4.2], [6, 5], [8, 6.2], [10, 9], [12, 11.6], [15, 12.6]], l: ['V', 'P'], dit: ['le volume $V$ de soude versé', 'le pH $P$ de la solution'], court: ['du volume $V$', 'le pH $P$'] },
    objets: { texte: 'Une entreprise fabrique et vend $x$ objets par jour, de 0 à 50. On s’intéresse à son bénéfice $B$, en euros.', x: { min: 0, max: 50, pas: 5, ecrire: 10, nom: 'Nombre x d’objets' }, y: { min: -100, max: 300, pas: 50, ecrire: 100, nom: 'Bénéfice B (en euros)' },
      f: function (x) { return 286.8 - .3 * (x - 34) * (x - 34); }, l: ['x', 'B'], dit: ['le nombre $x$ d’objets', 'le bénéfice $B$ en euros'], court: ['du nombre $x$ d’objets', 'le bénéfice $B$'] },
    bacteries: { texte: 'On étudie l’évolution d’une population $P$ de bactéries, en millions, au cours du temps $T$, en heures.', x: { min: 0, max: 8, pas: 1, nom: 'Temps T (en heures)' }, y: { min: 0, max: 110, pas: 10, ecrire: 20, nom: 'Population P (en millions)' },
      f: [[0, 5], [1.5, 15], [3.2, 46], [5, 82], [6.5, 95], [8, 100]], l: ['T', 'P'], dit: ['le temps $T$', 'la population $P$ de bactéries'], court: ['du temps $T$', 'la population $P$'] },
    puits: { texte: PUITS[0], x: { min: 0, max: 30, pas: 5, nom: 'Profondeur p (en m)' }, y: { min: 0, max: 3, pas: .5, nom: 'Durée t (en s)' }, f: duree, l: ['p', 't'], dit: [PUITS[2], PUITS[1]], court: ['de la profondeur $p$', 'la durée $t$'] },
    son: { texte: PUITS[0], x: { min: 0, max: 2.5, pas: .5, nom: 'Durée t (en s)' }, y: { min: 0, max: 30, pas: 5, nom: 'Profondeur p (en m)' }, f: profondeur, l: ['t', 'p'], dit: [PUITS[1], PUITS[2]], court: ['de la durée $t$', 'la profondeur $p$'] },
    sang: { texte: 'On injecte un médicament à un malade à l’instant $t = 0$. On mesure ensuite la quantité $q$ de substance présente dans un litre de sang.', x: { min: 0, max: 10, pas: 1, nom: 'Temps t (en h)' }, y: { min: 0, max: 30, pas: 5, ecrire: 10, nom: 'Quantité q (en mL)' },
      f: function (t) { return 63 * t / (t * t + 2); }, l: ['t', 'q'], dit: ['l’instant $t$', 'la quantité $q$ de substance par litre de sang'], court: ['du temps $t$', 'la quantité $q$'] }
  };
  const phrase = function (a, b) { return a + ' en fonction ' + ('de ' + b).replace('de le ', 'du ') + '.'; };

  const exo = {
    id: '3N7s1ex1',
    titre: 'Vers la notion de fonction',
    questions: 5,
    essais: 1,
    toujoursExpliquer: true, // comme l'original : le commentaire suit aussi une réponse juste
    modules: ['repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    remarques: { vide: 'Il faut cocher une case !' },
    messages: { faux: 'Non !' },
    preparer: function (alea) { return alea.melange(['soude', 'objets', 'bacteries', alea.un(['puits', 'son']), 'sang']); },
    tirer: function (numero, alea, partie) { return { cas: partie.serie[numero - 1], ordre: alea.melange(['yx', 'xy']) }; },
    verifier: function (q, r) { return !r ? 'vide' : r === 'yx' ? 'juste' : 'faux'; },
    solution: function () { return 'yx'; },
    explication: function (q) { const l = CAS[q.cas].l, d = CAS[q.cas].court; return F().blocs(['On lit la grandeur $' + l[0] + '$ sur l’axe des abscisses et la grandeur $' + l[1] + '$ sur l’axe des ordonnées : à chaque valeur de $' + l[0] + '$ correspond une seule valeur de $' + l[1] + '$.', 'On note $' + l[1] + ' = f(' + l[0] + ')$ ou $f : ' + l[0] + ' ↦ ' + l[1] + '$ pour signifier que ' + d[1] + ' est fonction ' + d[0] + '.']); },
    consigne: function (q) { return F().blocs([CAS[q.cas].texte, 'Ce graphique représente :']); },
    saisie: function (q) { const d = CAS[q.cas].dit; return { type: 'choix', choix: q.ordre.map(function (o) { return [o, F().riche(o === 'yx' ? phrase(d[1], d[0]) : phrase(d[0], d[1]))]; }) }; },
    figure: function (q, zone) { const c = CAS[q.cas]; MEP.dessinerRepere(zone, { x: c.x, y: c.y, norme: false, titre: c.y.nom + ' selon : ' + c.x.nom, objets: [['courbe', c.f, '', { de: c.x.min, a: c.x.max, style: 1 }]] }); },
    aide: function (zone) {
      const G = F();
      zone.append(G.p('Exemple : ce graphique représente la température $T$ de l’eau d’une casserole en fonction de la durée $d$ de chauffage.'));
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      zone.append(d);
      MEP.dessinerRepere(d, { x: { min: 0, max: 8, pas: 1, ecrire: 2, nom: 'Durée d (en min)' }, y: { min: 0, max: 100, pas: 20, nom: 'Température T (en °C)' }, norme: false, objets: [['courbe', [[0, 20], [3, 55], [6, 82], [8, 92]], '', { style: 1 }]] });
      zone.append(G.p('On choisit une durée $d$ sur l’axe des abscisses, puis on lit la température $T$ correspondante sur l’axe des ordonnées.'), G.p('La grandeur lue sur l’axe des ordonnées est exprimée « en fonction de » la grandeur lue sur l’axe des abscisses.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
