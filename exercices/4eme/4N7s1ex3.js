/*
 * 4N7s1ex3.js — « Représentations graphiques »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = ['Loyer', 'Nourriture', 'Voiture', 'Loisirs', 'Autres'];
  const rangs = [0, 1, 2, 3, 4];
  // Fabriqués au premier usage : les modules communs ne sont pas encore chargés à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats, V = MEP.series4N7, T = S.T;
    const pc = function (q) { return V.tab([['Budget familial'].concat(NOMS), ['Pourcentage'].concat(q.n)]); }, serie = function (alea, partie) { return partie.serie; };
    const circulaire = function (zone, q) { MEP.dessinerSecteurs(zone, { parts: q.a.map(function (v, i) { return ['s' + i, NOMS[i], v]; }), total: 360, unite: '°' }); };
    const barres = function (zone, q) { MEP.dessinerBarres(zone, { barres: q.n.map(function (v, i) { return ['b' + i, NOMS[i], v]; }), max: 50, pas: 2, graduation: 10, titreY: 'Pourcentage du budget' }); };
    // Les deux graphiques, côte à côte si la place suffit
    const deux = function (q, zone) {
      const cote = function (titre, dessiner) { const d = MEP.html('div', { style: 'flex:1 1 300px;min-width:0' }, [V.p(titre)]); dessiner(d, q); return d; };
      zone.append(MEP.html('div', { style: 'display:flex;flex-wrap:wrap' }, [cote('Graphique 1', barres), cote('Graphique 2', circulaire)]));
      return null;
    };
    const GRAPHIQUES = { etiquette: 'Sélectionne le graphique sur lequel ta réponse est la plus visible.', choix: [['g1', 'Graphique 1'], ['g2', 'Graphique 2']] };
    return [
      { barres: true, tirer: serie, // cette question est traitée plus bas
        texte: function (q) { return ['Le tableau donne la répartition, en pourcentages, du budget d’une famille pour les principales dépenses.', pc(q), 'Construis le diagramme à barres correspondant aux données.']; },
        dire: function (q) { return ['La hauteur de chaque barre est donnée par le tableau. Un carreau représente 2 % : la barre « Loyer » monte jusqu’à ' + q.n[0] + '.']; },
        figure: function (q, zone, champ) { zone.append(champ('graphique')); return null; } },
      { tirer: serie,
        texte: function () { return [['On souhaite réaliser un ', MEP.html('strong', {}, 'diagramme circulaire'), ' pour représenter les dépenses de cette famille. Complète le tableau, sans arrondir.']]; },
        figure: function (q, zone, champ) { zone.append(V.tab([['Budget familial'].concat(NOMS, 'Total'), ['Pourcentage'].concat(q.n, champ('t')), ['Angle (°)'].concat(rangs.map(function (i) { return champ('r' + i); }), champ('c'))])); return null; },
        reponses: function (q) { const r = {}; q.n.forEach(function (v, i) { r['r' + i] = [MEP.decimal(36 * v, 1), NOMS[i] + ', angle']; }); r.t = [100, 'Total des pourcentages']; r.c = [360, 'Angle total']; return r; },
        dire: function (q) { return ['Le disque entier, 360°, représente 100 % du budget. Pour 1 %, l’angle est 360 ÷ 100 = 3,6°.'].concat(q.n.map(function (v, i) { return NOMS[i] + ' : ' + v + ' × 3,6 = ' + T(MEP.decimal(36 * v, 1)) + '.'; })); } },
      { tirer: serie,
        texte: function (q) { return ['Construis maintenant le diagramme circulaire représentant les dépenses de cette famille. Les angles ont été arrondis au degré près.', V.tab([['Budget familial'].concat(NOMS.map(function (n, i) { return n + ' (part ' + 'ABCDE'[i] + ')'; }), 'Total'), ['Pourcentage'].concat(q.n, 100), ['Angle (°)'].concat(q.a, 360)])]; },
        secteurs: function (q) { return { parts: rangs.map(function (i) { return ['s' + i, 'Part ' + 'ABCDE'[i]]; }), valeurs: q.a }; },
        dire: function (q) { return ['Chaque part a l’angle donné par le tableau : ' + q.a.map(function (v, i) { return NOMS[i] + ' ' + v + '°'; }).join(', ') + '.']; },
        figure: function (q, zone, champ) { zone.append(champ('graphique')); return null; } },
      { tirer: serie, texte: function (q, champ) { return ['Voici deux représentations du budget de cette famille.'].concat(V.questions(this.choix(q), champ)); }, figure: deux,
        choix: function (q) { return { a: { etiquette: 'Une part plus importante du budget est-elle consacrée à la voiture ou aux loisirs ?', choix: [['v', 'Voiture'], ['l', 'Loisirs']], bonne: q.n[2] > q.n[3] ? 'v' : 'l' }, g: Object.assign({ bonne: 'g1' }, GRAPHIQUES) }; },
        dire: function (q) { return ['Voiture : ' + q.n[2] + ' % ; loisirs : ' + q.n[3] + ' %.', 'Ces deux nombres sont proches. On compare plus facilement la hauteur de deux barres que l’angle de deux parts : le graphique 1 convient le mieux.']; } },
      { tirer: serie, texte: function (q, champ) { return ['Voici deux représentations du budget de cette famille.'].concat(V.questions(this.choix(q), champ)); }, figure: deux,
        choix: function () { return { a: { etiquette: 'Ensemble, loyer et nourriture représentent plus de la moitié du budget : vrai ou faux ?', choix: [['v', 'Vrai'], ['f', 'Faux']], bonne: 'v' }, g: Object.assign({ bonne: 'g2' }, GRAPHIQUES) }; },
        dire: function (q) { return ['Loyer et nourriture : ' + q.n[0] + ' + ' + q.n[1] + ' = ' + (q.n[0] + q.n[1]) + ', donc plus de 50 %.', 'Sur le graphique 2, on voit que ces deux parts réunies dépassent la moitié du disque.']; } }
    ];
  };

  const exo = {
    id: '4N7s1ex3',
    titre: 'Représentations graphiques',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'graphiques', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut répondre aux deux questions !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { b0: 'Tout est faux !', b1: 'Une seule barre est juste !', b2: 'Deux barres sont justes !', b3: 'Trois barres sont justes !', b4: 'Quatre barres sont justes !', faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !', e7: 'Sept erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // n : pourcentages, tous pairs ; a : angles arrondis au degré, de somme 360
    preparer: function (alea) {
      return MEP.fractions.jusqua(function () {
        const a = 2 * alea.entier(12, 18), b = 50 - a + 2 * alea.entier(1, 3), c = 2 * alea.entier(6, 11), d = c + alea.un([-4, -2, 2, 4]), n = [a, b, c, d, 100 - a - b - c - d];
        return { n: n, a: n.map(function (v) { return Math.round(36 * v / 10); }) };
      }, function (q) { return q.n[4] > 0 && MEP.stats.somme(q.a) === 360; });
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(V.tab([['Animal', 'Chats', 'Chiens', 'Oiseaux', 'Total'], ['Pourcentage', '45', '35', '20', '100'], ['Angle (°)', '162', '126', '72', '360']]));
      MEP.dessinerBarres(zone, { barres: [['a', 'Chats', 45], ['b', 'Chiens', 35], ['c', 'Oiseaux', 20]], max: 50, pas: 5, graduation: 10, titreY: 'Pourcentage' });
      zone.append(p('Diagramme à barres : la hauteur de chaque barre est donnée par le tableau. Regarde sur l’axe ce que représente un carreau. On compare facilement deux barres.'));
      MEP.dessinerSecteurs(zone, { parts: [['a', 'Chats', 162], ['b', 'Chiens', 126], ['c', 'Oiseaux', 72]], total: 360, unite: '°' });
      zone.append(p('Diagramme circulaire : les angles sont proportionnels aux pourcentages. Le disque entier, 360°, représente 100 %. Chats : 45 × 360 ÷ 100 = 162. On voit bien si une part, ou plusieurs parts réunies, dépassent la moitié du total.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });
  // Question 1 : diagramme à barres à régler, avec le nombre de barres justes dans le message.
  const commun = { verifier: exo.verifier, fautes: exo.fautes, solution: exo.solution, saisie: exo.saisie, exemples: exo.exemples };
  exo.verifier = function (q, r) {
    if (q.rang) return commun.verifier(q, r);
    const vides = rangs.filter(function (i) { return !r['b' + i]; }).length, bons = rangs.filter(function (i) { return r['b' + i] === String(q.n[i]); }).length;
    return vides === 5 ? 'vide' : vides ? 'incomplet' : bons === 5 ? 'juste' : 'b' + bons;
  };
  exo.fautes = function (q, r) { return q.rang ? commun.fautes(q, r) : rangs.filter(function (i) { return r['b' + i] !== String(q.n[i]); }).map(function (i) { return 'b' + i; }); };
  exo.solution = function (q) { if (q.rang) return commun.solution(q); const s = {}; q.n.forEach(function (v, i) { s['b' + i] = String(v); }); return s; };
  exo.saisie = function (q) { return q.rang ? commun.saisie(q) : { type: 'barres', diagramme: { barres: NOMS.map(function (n, i) { return ['b' + i, n]; }), max: 50, pas: 2, graduation: 10, titreX: 'Budget familial', titreY: 'Pourcentage' } }; };
  exo.exemples = function (q) { return q.rang ? commun.exemples(q) : []; };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
