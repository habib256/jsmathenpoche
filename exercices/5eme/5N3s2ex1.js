/*
 * 5N3s2ex1.js — « Exemple sur une frise chronologique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // [trois dates, rang de la bonne, événement]
  const EVENEMENTS = [
    [[-1850, -1050, 1850], 0, 'Rédaction du texte sur les fractions recopié plus tard sur le papyrus Rhind, en Égypte.'],
    [[-1785, -207, 750], 0, 'Hammourabi, roi de Babylone.'],
    [[-1595, -909, 753], 0, 'Prise de Babylone par les Hittites.'],
    [[-1550, 950, 1450], 0, 'Papyrus Ebers, qui décrit des maladies et leurs remèdes, en Égypte.'],
    [[-1980, -1380, 150], 1, 'Construction du temple de Louxor, en Égypte.'],
    [[-1972, -1372, 1272], 1, 'Début du règne du pharaon Akhénaton (date approchée).'],
    [[-1750, -1250, 1050], 1, 'Départ des Hébreux hors d’Égypte, selon le récit biblique.'],
    [[-1950, -1750, -1245], 2, 'Construction du temple d’Abou-Simbel, en Égypte.'],
    [[-1950, -1000, 950], 1, 'Débuts du travail du fer en Afrique (date approchée).'],
    [[-1850, -850, 850], 1, 'Composition de l’Odyssée, attribuée à Homère.'],
    [[-1850, -1607, -814], 2, 'Fondation de Carthage.'],
    [[-776, -76, 1876], 0, 'Premiers Jeux olympiques.'],
    [[-1953, -753, 953], 1, 'Fondation de Rome, selon la tradition.'],
    [[-750, 750, 1850], 0, 'Premières prédictions d’éclipses de Lune et de Soleil, à Babylone.'],
    [[-1803, -600, 903], 1, 'Thalès de Milet étudie la géométrie du triangle.'],
    [[-587, 287, 1387], 0, 'Prise de Jérusalem par Nabuchodonosor II.'],
    [[-1053, -500, 950], 1, 'École de Pythagore.'],
    [[-2000, 1900, 2000], 2, 'Dernière année du XXe siècle.'],
    [[-1053, 759, 1815], 2, 'Défaite de Napoléon à Waterloo.'],
    [[-53, 1116, 1914], 2, 'Début de la Première Guerre mondiale.'],
    [[-1252, 1590, 1789], 2, 'Prise de la Bastille.'],
    [[-853, 1055, 1945], 2, 'Fin de la Seconde Guerre mondiale.'],
    [[-1853, 1225, 1954], 2, 'Première greffe de rein réussie.'],
    [[-1246, 1429, 1968], 1, 'Jeanne d’Arc libère Orléans et fait sacrer Charles VII à Reims.'],
    [[-1079, 799, 1976], 2, 'Mort de Mao Zedong.'],
    [[-1725, 1727, 1945], 2, 'Bombes atomiques sur Hiroshima et Nagasaki.'],
    [[-225, 1271, 1725], 1, 'Départ de Marco Polo pour la Chine.'],
    [[-1357, 1337, 1917], 1, 'Début de la guerre de Cent Ans.'],
    [[-1689, 1227, 1440], 2, 'Gutenberg met au point l’imprimerie à caractères mobiles en Europe.'],
    [[-12, 1480, 1880], 1, 'Léonard de Vinci dessine un parachute.'],
    [[-1689, -312, 412], 1, 'Premier aqueduc romain.'],
    [[-1462, 1492, 1962], 1, 'Christophe Colomb atteint l’Amérique.'],
    [[-1551, -238, 1521], 1, 'En Égypte, le décret de Canope propose d’ajouter un jour au calendrier tous les quatre ans.'],
    [[-1920, -150, 1534], 1, 'Développement du parchemin à Pergame.'],
    [[-52, 925, 1968], 0, 'Vercingétorix assiégé dans Alésia.'],
    [[-58, 527, 1941], 0, 'Début de la guerre des Gaules.'],
    [[-875, -44, 1963], 1, 'Assassinat de Jules César.'],
    [[-1589, -30, 1340], 1, 'Mort de Cléopâtre.'],
    [[-1999, 33, 999], 1, 'Crucifixion de Jésus (date probable).'],
    [[-1225, -225, 70], 2, 'Destruction de Jérusalem par le Romain Titus.'],
    [[-52, 303, 1792], 1, 'Début de la grande persécution des chrétiens par l’empereur Dioclétien.'],
    [[-1912, -526, 406], 2, 'Des peuples germaniques franchissent le Rhin et entrent en Gaule.'],
    [[-712, 432, 1512], 1, 'Saint Patrick devient évêque d’Irlande, selon la tradition.'],
    [[-257, 451, 1917], 1, 'Attila battu aux champs Catalauniques.'],
    [[-786, 79, 1386], 1, 'Éruption du Vésuve et destruction de Pompéi.'],
    [[-1107, 499, 1107], 1, 'Le mathématicien indien Aryabhata écrit son traité.'],
    [[-525, 505, 1205], 0, 'Gautama devient le Bouddha, selon la tradition.'],
    [[-509, 309, 1789], 0, 'Fondation de la République romaine.'],
    [[-1782, -490, 1282], 1, 'Bataille de Marathon, entre les Grecs et l’Empire perse.'],
    [[-469, 490, 1299], 0, 'Naissance de Socrate, à Athènes.'],
    [[-450, 1623, 1933], 2, 'Hitler au pouvoir en Allemagne.'],
    [[-1225, -447, 1725], 1, 'Début de la construction du Parthénon, en Grèce.'],
    [[-400, 200, 1300], 0, 'Hippocrate écrit des traités de médecine.'],
    [[-350, 1350, 1750], 0, 'Héraclide du Pont propose que la Terre tourne sur elle-même.'],
    [[-1133, -333, 533], 1, 'Alexandre le Grand vainqueur de Darius III à Issos.'],
    [[-300, 323, 1702], 0, 'Euclide écrit les Éléments, un traité de géométrie.'],
    [[-1265, -250, 1655], 1, 'Archimède invente des machines de levage.'],
    [[-216, 626, 1991], 0, 'Hannibal vainqueur des Romains à Cannes, en Italie.'],
    [[-1216, -216, 1998], 2, 'La France championne du monde de football pour la première fois.'],
    [[-202, 702, 1902], 0, 'Scipion l’Africain vainqueur d’Hannibal à Zama.'],
    [[-906, -146, 1416], 1, 'Carthage détruite par Rome.'],
    [[-72, 502, 1702], 0, 'Révolte de l’esclave Spartacus contre Rome.'],
    [[-750, 850, 1450], 1, 'Invention de la poudre noire en Chine.'],
    [[-109, 629, 1729], 1, 'Dagobert, roi des Francs.'],
    [[-752, 732, 1492], 1, 'Charles Martel vainqueur à Poitiers.'],
    [[-793, 793, 1215], 1, 'Premiers raids vikings en Angleterre.'],
    [[-75, 800, 1804], 1, 'Charlemagne couronné empereur à Rome.'],
    [[-775, 628, 1715], 1, 'Le mathématicien indien Brahmagupta calcule avec des nombres négatifs.'],
    [[-1990, 200, 622], 2, 'Hégire : départ de Mahomet de La Mecque pour Médine.'],
    [[-1207, 1066, 1450], 1, 'Guillaume le Conquérant conquiert l’Angleterre.'],
    [[-1095, 195, 1095], 2, 'Appel à la première croisade.'],
    [[-1059, -405, 105], 2, 'Cai Lun améliore la fabrication du papier en Chine, environ mille ans avant son arrivée en Europe.'],
    [[-479, 1239, 1609], 2, 'Galilée fait ses premières observations avec une lunette astronomique.'],
    [[-1509, 1209, 1643], 2, 'Louis XIV devient roi de France.'],
    [[75, 1664, 1904], 1, 'Molière écrit Le Tartuffe.'],
    [[-775, 1285, 1751], 1, 'Premières lunettes de vue, en Italie.'],
    [[-775, 1509, 1776], 2, 'Indépendance des États-Unis.'],
    [[-1769, 809, 1789], 2, 'Début de la Révolution française.'],
    [[-105, 1831, 1995], 1, 'Victor Hugo publie Notre-Dame de Paris.'],
    [[-775, 1209, 1980], 2, 'Les jeux vidéo se répandent sur les premiers micro-ordinateurs.'],
    [[-1775, 1609, 1865], 2, 'Abolition de l’esclavage aux États-Unis.'],
    [[-1981, 1702, 1951], 2, 'Premières émissions de télévision en couleur, aux États-Unis.'],
    [[-227, 1205, 1957], 2, 'Un Spoutnik part dans l’espace avec la chienne Laïka à son bord.'],
    [[-1789, 1205, 1969], 2, 'Premiers pas sur la Lune.'],
    [[-1989, 1627, 2002], 2, 'Les pièces et les billets en euros arrivent en France.']
  ];
  const date = function (n) { return (n < 0 ? '−' : '+') + Math.abs(n); }; // une année s'écrit sans espace

  // Frise de −2000 à +2000 ; les dates sont écrites à trois hauteurs différentes pour ne pas se gêner.
  const frise = function (zone, dates) {
    const x = function (n) { return 360 + n * 0.15; }, AXE = 176;
    const svg = MEP.svg('svg', { viewBox: '0 0 720 260', role: 'img', 'aria-label': 'Frise chronologique de −2000 à +2000' }, zone);
    MEP.svg('path', { 'class': 'trait', d: 'M20 ' + AXE + 'H704m-10 -6l10 6l-10 6' }, svg);
    for (let n = -2000; n <= 2000; n += 500) {
      const grande = n % 1000 === 0;
      MEP.svg('path', { 'class': grande ? 'trait epais' : 'trait', d: 'M' + x(n) + ' ' + (AXE - (grande ? 11 : 7)) + 'v' + (grande ? 22 : 14) }, svg);
      if (grande) MEP.svg('text', { x: x(n), y: AXE + 34, 'text-anchor': 'middle', style: 'font-size:18px' }, svg, n ? date(n) : '0');
    }
    MEP.svg('text', { x: 200, y: AXE + 66, 'text-anchor': 'middle', style: 'font-size:18px' }, svg, '◄ avant Jésus-Christ');
    MEP.svg('text', { x: 520, y: AXE + 66, 'text-anchor': 'middle', style: 'font-size:18px' }, svg, 'après Jésus-Christ ►');
    const boites = dates.map(function (n, i) {
      const y = 28 + 44 * i, g = MEP.svg('g', {}, svg);
      MEP.svg('path', { 'class': 'trait', d: 'M' + x(n) + ' ' + (y + 17) + 'V' + (AXE - 2) }, g);
      MEP.svg('circle', { cx: x(n), cy: AXE, r: 5, style: 'fill:#1c2733' }, g);
      MEP.svg('rect', { x: x(n) - 38, y: y - 17, width: 76, height: 34, rx: 6, style: 'fill:#fff;stroke:#1c2733;stroke-width:1.8' }, g);
      MEP.svg('text', { x: x(n), y: y, dy: '.35em', 'text-anchor': 'middle', style: 'font-size:20px;font-weight:bold' }, g, date(n));
      return g;
    });
    return function (bonne) { // correction : la bonne date est encadrée d'un trait épais et cochée, les autres s'effacent
      boites.forEach(function (g, i) {
        if (i !== bonne) { g.style.opacity = .3; return; }
        svg.append(g);
        g.querySelector('rect').setAttribute('style', 'fill:#e4f3e7;stroke:#1d6b32;stroke-width:4');
        MEP.svg('text', { x: x(dates[i]) + (dates[i] > 1600 ? -56 : 56), y: 28 + 44 * i, dy: '.35em', 'text-anchor': 'middle', style: 'font-size:24px;font-weight:bold;fill:#1d6b32' }, g, '✓');
      });
    };
  };

  const exo = {
    id: '5N3s2ex1',
    titre: 'Exemple sur une frise chronologique',
    essais: 1,
    modules: ['choix', 'figures'],
    remarques: { vide: 'Il faut choisir une date !' },
    preparer: function (alea) { return alea.parmi(10, EVENEMENTS.map(function (e, i) { return i; })); },
    tirer: function (numero, alea, partie) { const e = EVENEMENTS[partie.serie[numero - 1]]; return { dates: e[0], bonne: e[1], evenement: e[2] }; },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return String(q.bonne); },
    explication: function (q) {
      const n = q.dates[q.bonne];
      return 'Cet événement est daté de ' + date(n) + ', c’est-à-dire ' + Math.abs(n) + (n < 0 ? ' avant' : ' après') + ' Jésus-Christ.';
    },
    consigne: function (q) {
      const h = MEP.html;
      return [h('p', {}, 'Choisis la date qui correspond à l’événement suivant :'), h('p', {}, h('strong', {}, q.evenement))];
    },
    saisie: function (q) { return { type: 'choix', colonnes: 3, choix: q.dates.map(function (n, i) { return [String(i), date(n)]; }) }; },
    figure: function (q, zone) {
      const montrer = frise(zone, q.dates);
      return { corriger: function () { montrer(q.bonne); } };
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Une date est repérée par un nombre relatif.'), h('ul', {}, [
        'Un événement qui a eu lieu avant Jésus-Christ a une date négative : 800 avant Jésus-Christ s’écrit −800.',
        'Un événement qui a eu lieu après Jésus-Christ a une date positive : 1000 après Jésus-Christ s’écrit +1000.',
        'Sur la frise, le temps passe de gauche à droite : −1800 est avant −800.'
      ].map(function (t) { return h('li', {}, t); })));
      frise(zone, [-1800, -800, 1000]);
      zone.lastChild.setAttribute('class', 'schema');
      zone.append(h('p', {}, 'Exemple : l’aiguille aimantée est connue en Chine vers l’an 1000 après Jésus-Christ. Sa date est +1000.'),
        h('p', {}, 'Cherche d’abord si l’événement s’est passé avant ou après Jésus-Christ, puis s’il est ancien ou récent. Tu peux utiliser un dictionnaire ou demander à ton professeur d’histoire-géographie.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
