/*
 * 5N6s2ex3.js — « Graphique »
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
  const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const COURTS = ['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'], ANNEES = ['1999', '2000', '2001', '2002', '2003', '2004'];
  const au = function (m) { return 'au mois ' + (/^[ao]/.test(m) ? 'd’' : 'de ') + m; };
  const suite = function (a, b, pas) { return MEP.stats.suite(a, b, pas); };
  // min, pas, lignes : axe vertical ; fort : un nombre écrit toutes les « fort » lignes ; valeurs(alea) : une par colonne
  // point(i), hauteur(v) : ce que désigne la question ; lire(i), trouver(v) : questions de lecture ; ecrit : la colonne se tape au clavier
  const GRAPHIQUES = [
    { dit: 'Ce graphique présente les notes obtenues par un élève à sept contrôles.', noms: ['1', '2', '3', '4', '5', '6', '7'], titreX: 'Contrôle n°', titreY: 'Note', min: 0, pas: 1, lignes: 20, fort: 5, unite: '', ecrit: true,
      valeurs: function (alea) { return alea.parmi(7, suite(6, 18)); }, point: function (n) { return 'au contrôle n° ' + n; }, hauteur: function (v) { return 'à la note ' + v; },
      lire: function (n) { return 'Quelle note cet élève a-t-il obtenue au contrôle n° ' + n + ' ?'; }, trouver: function (v) { return 'À quel contrôle cet élève a-t-il obtenu ' + v + ' ?'; }, avant: 'Contrôle n° ' },
    { dit: 'On a relevé le nombre moyen de visiteurs à l’entrée d’un aquarium en fonction du jour de la semaine.', noms: JOURS, titreX: 'Jour', titreY: 'Nombre de visiteurs', min: 0, pas: 25, lignes: 20, fort: 4, unite: ' visiteurs',
      valeurs: function (alea) { const l = alea.parmi(7, suite(150, 475, 25)); l[alea.entier(0, 6)] = 0; return l; }, point: function (j) { return 'au ' + j; }, hauteur: function (v) { return 'à l’effectif ' + v; },
      lire: function (j) { return 'Quel est le nombre moyen de visiteurs le ' + j + ' ?'; }, trouver: function (v) { return 'Quel jour de la semaine le nombre moyen de visiteurs est-il égal à ' + v + ' ?'; } },
    { dit: 'Le graphique donne la hauteur moyenne de pluie relevée chaque mois dans une ville.', noms: MOIS, courts: COURTS, titreX: 'Mois', titreY: 'Hauteur de pluie (mm)', min: 0, pas: 25, lignes: 20, fort: 4, unite: ' mm',
      valeurs: function (alea) { const l = alea.parmi(9, suite(150, 475, 25)), ete = alea.parmi(3, suite(0, 100, 25)); return l.slice(0, 6).concat(ete, l.slice(6)); }, point: au, hauteur: function (v) { return 'à une hauteur de pluie de ' + v + ' mm'; },
      lire: function (m) { return 'Quelle est la hauteur de pluie ' + au(m) + ' ?'; }, trouver: function (v) { return 'Quel mois de l’année la hauteur de pluie est-elle égale à ' + v + ' mm ?'; } },
    { dit: 'On a demandé chaque mois aux abonnés d’un fournisseur d’accès à Internet s’ils étaient satisfaits du service. Le graphique donne le pourcentage d’abonnés satisfaits.', noms: MOIS, courts: COURTS, titreX: 'Mois', titreY: 'Abonnés satisfaits (%)', min: 0, pas: 5, lignes: 20, fort: 4, unite: ' %',
      valeurs: function (alea) { return alea.parmi(12, suite(25, 95, 5)); }, point: au, hauteur: function (v) { return 'au pourcentage ' + v + ' %'; },
      lire: function (m) { return 'Quel est le pourcentage d’abonnés satisfaits ' + au(m) + ' ?'; }, trouver: function (v) { return 'Quel mois de l’année le pourcentage d’abonnés satisfaits est-il égal à ' + v + ' % ?'; } },
    { dit: 'Le graphique donne, pour plusieurs années, le pourcentage de personnes qui faisaient confiance aux journaux télévisés. L’axe vertical commence à 30 %.', noms: ANNEES, titreX: 'Année', titreY: 'Personnes confiantes (%)', min: 30, pas: 2, lignes: 21, fort: 5, unite: ' %', ecrit: true,
      valeurs: function (alea) { return MEP.fractions.jusqua(function () { return alea.parmi(4, suite(52, 70, 2)).concat(2 * alea.entier(20, 25), 2 * alea.entier(18, 23)); }, function (l) { return l[4] > l[5]; }); }, point: function (a) { return 'à l’année ' + a; }, hauteur: function (v) { return 'au pourcentage ' + v + ' %'; },
      lire: function (a) { return 'Quel était le pourcentage de personnes confiantes en ' + a + ' ?'; }, trouver: function (v) { return 'En quelle année le pourcentage de personnes confiantes était-il égal à ' + v + ' % ?'; }, avant: '' }
  ];
  const LETTRES = 'ABCDEFGHIJKL'.split('');

  const dessiner = function (zone, g, q, lettres) {
    const n = g.noms.length, colonnes = {}, lignes = {}, haut = function (i) { return (q.v[i] - g.min) / g.pas; };
    g.noms.forEach(function (x, i) { colonnes[i + 1] = g.courts ? g.courts[i] : x; });
    for (let k = 0; k <= g.lignes; k += g.fort) lignes[k] = String(g.min + k * g.pas);
    const d = MEP.dessinerQuadrillage(zone, { colonnes: n + 1, lignes: g.lignes, pasX: n > 7 ? 50 : 80, pasY: 18, titre: 'Graphique : ' + g.titreY + ' selon : ' + g.titreX, repere: { x: colonnes, y: lignes, titreX: g.titreX, titreY: g.titreY },
      fond: MEP.formes(q.v.map(function (v, i) { return ['point', [i + 1, haut(i)]].concat(lettres ? q.lettres[i] : []); })) });
    return { corriger: function () { // du point aux deux axes
      const p = d.place(q.c + 1, haut(q.c)), x = d.place(q.c + 1, 0), y = d.place(0, haut(q.c));
      MEP.svg('path', { d: 'M' + x.join(' ') + 'L' + p.join(' ') + 'L' + y.join(' '), style: 'fill:none;stroke:#1d6b32;stroke-width:4;stroke-dasharray:9 6' }, d.svg);
    } };
  };
  // Cinq questions où l'on désigne un point par sa lettre, puis cinq où on lit une valeur ou un nom.
  const question = function (g, designer) {
    const nom = function (q) { return g.noms[q.c]; }, taper = function (q) { return !designer && (q.s === 0 || g.ecrit); };
    const pb = {
      tirer: function (alea) { return { v: g.valeurs(alea), c: alea.entier(0, g.noms.length - 1), s: alea.entier(0, 1), lettres: alea.melange(LETTRES.slice(0, g.noms.length)) }; },
      texte: function (q) {
        if (designer) return [g.dit, 'Quel point correspond ' + (q.s ? g.hauteur(q.v[q.c]) : g.point(nom(q))) + ' ?'];
        return [g.dit, q.s ? g.trouver(q.v[q.c]) : g.lire(nom(q))].concat(taper(q) ? 'Réponse : ' + (q.s ? g.avant : '') + '{reponse}' + (q.s ? '' : g.unite) : []);
      },
      reponses: function (q) { return taper(q) ? { reponse: q.s ? [Number(nom(q)), 'Ta réponse', 'annee'] : [q.v[q.c]] } : {}; },
      choix: function (q) {
        if (taper(q)) return {};
        return { reponse: designer ? { choix: q.lettres.slice().sort().map(function (l) { return [l, l]; }), bonne: q.lettres[q.c] } : { choix: g.noms.map(function (n) { return [n, n]; }), bonne: nom(q) } };
      },
      colonnes: g.noms.length > 7 ? 4 : designer ? 4 : 3,
      dire: function (q) {
        const de = '« ' + nom(q) + ' »', v = q.v[q.c] + (g.unite === ' visiteurs' ? '' : g.unite);
        const l = q.s ? 'On part de ' + v + ' sur l’axe vertical et on avance jusqu’au point. On descend ensuite vers l’axe horizontal : on lit ' + de + '.' : 'On part de ' + de + ' sur l’axe horizontal et on monte jusqu’au point. On lit ensuite sur l’axe vertical : ' + v + '.';
        return [l].concat(designer ? 'C’est le point ' + q.lettres[q.c] + '.' : []);
      },
      figure: function (q, zone) { return dessiner(zone, g, q, designer); }
    };
    return pb;
  };

  const PROBLEMES = GRAPHIQUES.map(function (g) { return question(g, true); }).concat(GRAPHIQUES.map(function (g) { return question(g, false); }));

  const exo = {
    id: '5N6s2ex3',
    titre: 'Graphique',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'quadrillage', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Exemple : ce graphique donne la température à midi pendant quatre jours.'));
      MEP.dessinerQuadrillage(zone, { colonnes: 5, lignes: 6, pasX: 80, pasY: 30, titre: 'Exemple de graphique', repere: { x: { 1: 'lundi', 2: 'mardi', 3: 'mercredi', 4: 'jeudi' }, y: { 0: '0', 2: '10', 4: '20', 6: '30' }, titreX: 'Jour', titreY: 'Température (°C)' },
        fond: function (parent, place) {
          MEP.svg('path', { d: 'M' + place(3, 0).join(' ') + 'V' + place(3, 5)[1] + 'H' + place(0, 5)[0], style: 'fill:none;stroke:#1d6b32;stroke-width:4;stroke-dasharray:9 6' }, parent);
          MEP.formes([['point', [1, 3]], ['point', [2, 4]], ['point', [3, 5]], ['point', [4, 2]]])(parent, place);
        } });
      zone.append(liste(['Pour lire la température du mercredi : on part de « mercredi » sur l’axe horizontal, on monte jusqu’au point, puis on va tout droit jusqu’à l’axe vertical. Ici, un carreau vaut 5 °C : on lit 25 °C.', 'Pour trouver le jour où il fait 25 °C : on suit le même chemin dans l’autre sens.', 'Cherche d’abord ce que vaut un carreau sur l’axe vertical.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
