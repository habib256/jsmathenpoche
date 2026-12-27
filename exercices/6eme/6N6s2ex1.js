/*
 * 6N6s2ex1.js — « Construire un diagramme à barres »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const TRANSPORTS = ['À pied', 'À vélo', 'En bus', 'En voiture'], CLASSES = ['6e1', '6e2', '6e3', '6e4', '6e5'], COMPTE = ['Un seul', 'Deux', 'Trois', 'Quatre'];
  const suite = function (a, b, pas) { const l = []; for (let v = a; v <= b; v += pas) l.push(v); return l; };
  const cent = function (alea) { const v = alea.parmi(4, suite(10, 20, 2)); return v.concat(100 - v[0] - v[1] - v[2] - v[3]); };
  // noms : barres ; valeurs : parmi quoi elles sont tirées ; pas : ce que vaut un carreau
  const DIAGRAMMES = [
    { titre: 'Moyens de transport', nombre: 'Nombre d’élèves', noms: TRANSPORTS, valeurs: suite(2, 15, 1), max: 15, pas: 1, graduation: 5 },
    { titre: 'Loisirs préférés', nombre: 'Nombre d’élèves', noms: ['Sport', 'Lecture', 'Musique', 'Cinéma'], valeurs: suite(2, 15, 1), max: 15, pas: 1, graduation: 5 },
    { titre: 'Sports pratiqués', nombre: 'Nombre d’élèves', noms: ['Football', 'Tennis', 'Handball', 'Basket'], valeurs: suite(2, 15, 1), max: 15, pas: 1, graduation: 5 },
    { titre: 'Émissions préférées', nombre: 'Nombre d’élèves', noms: ['Films', 'Séries', 'Sport', 'Jeux'], valeurs: suite(2, 15, 1), max: 15, pas: 1, graduation: 5 },
    { titre: 'Semestre', nombre: 'Volume d’eau consommé (m³)', noms: ['1er sem. 2025', '2e sem. 2025', '1er sem. 2026', '2e sem. 2026'], fixe: true, valeurs: suite(20, 58, 2), max: 60, pas: 2, graduation: 10 },
    { titre: 'Lieu de vacances', nombre: 'Nombre d’élèves', noms: ['Mer', 'Montagne', 'Campagne'], valeurs: suite(2, 30, 1), max: 30, pas: 1, graduation: 5 },
    { titre: 'Notes d’un contrôle commun', nombre: 'Nombre d’élèves', noms: ['Moins de 8', 'De 8 à 10', 'De 10 à 12', 'De 12 à 15', '15 et plus'], fixe: true, valeurs: suite(10, 42, 2), max: 50, pas: 2, graduation: 10 },
    { titre: 'Classe', nombre: 'Nombre d’élèves licenciés à l’A.S.', noms: CLASSES, fixe: true, valeurs: suite(3, 14, 1), max: 15, pas: 1, graduation: 5 },
    { titre: 'Loisirs préférés', nombre: 'Pourcentage des élèves interrogés', noms: ['Sport', 'Lecture', 'Musique', 'Cinéma', 'Jeux vidéo'], tirer: cent, max: 50, pas: 2, graduation: 10, unite: ' %' },
    { titre: 'Lectures préférées', nombre: 'Pourcentage des élèves interrogés', noms: ['Romans', 'BD', 'Mangas', 'Revues', 'Contes'], tirer: cent, max: 50, pas: 2, graduation: 10, unite: ' %' }
  ];

  const exo = {
    id: '6N6s2ex1',
    titre: 'Construire un diagramme à barres',
    essais: 2,
    modules: ['graphiques', 'tableaux'],
    remarques: { vide: 'Règle la hauteur de chaque barre !', incomplet: 'Il reste des barres à régler !' },
    messages: { b0: 'Tout est faux !', b1: 'Une seule barre est juste !', b2: 'Deux barres sont justes !', b3: 'Trois barres sont justes !', b4: 'Quatre barres sont justes !' },
    // q.v[i] : valeur de noms[i] ; q.ordre : ordre des colonnes du tableau
    tirer: function (numero, alea) {
      const d = DIAGRAMMES[numero - 1], rangs = d.noms.map(function (n, i) { return i; });
      return { g: numero - 1, v: d.tirer ? d.tirer(alea) : alea.parmi(d.noms.length, d.valeurs), ordre: d.fixe ? rangs : alea.melange(rangs) };
    },
    verifier: function (q, r) {
      const noms = q.v.map(function (v, i) { return 'b' + i; }), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const bons = noms.filter(function (n, i) { return r[n] === String(q.v[i]); }).length;
      return bons === noms.length ? 'juste' : 'b' + bons;
    },
    solution: function (q) { const s = {}; q.v.forEach(function (v, i) { s['b' + i] = String(v); }); return s; },
    fautes: function (q, r) { return q.v.map(function (v, i) { return r['b' + i] === String(v) ? '' : 'b' + i; }).filter(Boolean); },
    explication: function (q) {
      const d = DIAGRAMMES[q.g];
      return 'La hauteur de chaque barre est donnée par le tableau. Ici, un carreau représente ' + d.pas + (d.unite || '') + ' : par exemple, « ' + d.noms[0] + ' » monte jusqu’à ' + q.v[0] + (d.unite || '') + '.';
    },
    consigne: function (q) {
      const d = DIAGRAMMES[q.g];
      return [MEP.html('p', {}, 'Construis le diagramme à barres correspondant au tableau de données.'),
        MEP.tableauDonnees([[d.titre].concat(q.ordre.map(function (i) { return d.noms[i]; })), [d.nombre].concat(q.ordre.map(function (i) { return q.v[i] + (d.unite || ''); }))], { debout: true })]
        .concat(q.g === 6 ? MEP.html('p', {}, '« De 8 à 10 » veut dire : 8 est compris, mais pas 10.') : []);
    },
    saisie: function (q) {
      const d = DIAGRAMMES[q.g];
      return { type: 'barres', diagramme: { barres: d.noms.map(function (n, i) { return ['b' + i, n]; }), max: d.max, pas: d.pas, graduation: d.graduation, titreY: d.nombre, titreX: d.titre } };
    },
    figure: function (q, zone, champ) { zone.append(champ('graphique')); },
    aide: function (zone) {
      const p = function (t) { return MEP.html('p', {}, t); };
      zone.append(MEP.tableauDonnees([['Animal', 'Chat', 'Chien', 'Lapin'], ['Nombre', '4', '7', '2']], { entetes: 'colonne' }));
      MEP.dessinerBarres(zone, { barres: [['a', 'Lapin', 2], ['b', 'Chat', 4], ['c', 'Chien', 7]], max: 10, graduation: 5, titreY: 'Nombre' });
      zone.append(p('Chaque barre monte jusqu’au nombre donné par le tableau. Attention : les barres ne sont pas toujours dans le même ordre que dans le tableau.'), p('Regarde les nombres écrits sur l’axe vertical pour savoir ce que représente un carreau.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
