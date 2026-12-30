/*
 * 4N7s4ex2.js — « D’autres moyennes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Vitesses : 20 ou 25 km/h à vélo, 50 ou 80 km/h en voiture. Un aller de 100 km dure donc un nombre d'heures décimal.
  // Fabriqués au premier usage : les modules communs ne sont pas encore chargés à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats, V = MEP.series4N7, T = S.T;
    const serie = function (alea, partie) { return partie.serie; }, xy = function (q) { return q.x * q.y; }, h = function (q) { return S.arrondi(2 * xy(q), q.x + q.y, 0); }, a = function (q) { return S.arrondi(q.x + q.y, 2, 1); };
    const heures = function (v) { return MEP.decimal(10000 / v, 2); }, carre = function (n) { return MEP.nb(n).fois(n); }, i = function (t) { return MEP.html('em', {}, t); };
    const signe = function (q) { return S.signe(2 * xy(q), q.x + q.y, 0); };
    // Racine carrée de xy, r chiffres après la virgule : par défaut, par excès, arrondie. Calcul exact, sur des entiers.
    const racine = function (q, r) { const E = Math.pow(10, r), n = xy(q) * E * E; let b = 0; while ((b + 1) * (b + 1) <= n) b++; return { exacte: b * b === n, defaut: MEP.decimal(b, r), exces: MEP.decimal(b * b === n ? b : b + 1, r), arrondie: MEP.decimal((2 * b + 1) * (2 * b + 1) <= 4 * n ? b + 1 : b, r) }; };
    return [
      V.nombre({ tirer: serie, valeur: a, texte: function (q) { return ['Calcule la moyenne des nombres ' + q.x + ' et ' + q.y + '.', 'Réponse : {reponse}']; }, dire: function (q) { return ['(' + q.x + ' + ' + q.y + ') ÷ 2 = ' + T(a(q)) + '.', 'Ce nombre est appelé la moyenne arithmétique de ' + q.x + ' et ' + q.y + '.']; } }),
      { tirer: serie, texte: function (q) { return ['Une personne fait un trajet aller à vélo de 100 km à une vitesse moyenne de ' + q.x + ' km/h. Elle fait le trajet retour, à nouveau 100 km, à une vitesse moyenne de ' + q.y + ' km/h, cette fois-ci en voiture. Calcule la durée des deux trajets, sous forme décimale.', 'Trajet aller : {d1} h', 'Trajet retour : {d2} h',
          'La durée totale du trajet aller-retour est donc de {d} h et sa longueur est de {l} km.', 'Donc la vitesse moyenne sur l’ensemble du trajet aller-retour est de {v} km/h (arrondir à l’unité si nécessaire).']; },
        reponses: function (q) { return { d1: [heures(q.x), 'Durée de l’aller'], d2: [heures(q.y), 'Durée du retour'], d: [heures(q.x).plus(heures(q.y)), 'Durée totale'], l: [200, 'Longueur totale'], v: [h(q), 'Vitesse moyenne'] }; },
        pieges: function (q) { return V.approches(2 * xy(q), q.x + q.y, 0, function (x) { return { d1: MEP.saisi(heures(q.x)), d2: MEP.saisi(heures(q.y)), d: MEP.saisi(heures(q.x).plus(heures(q.y))), l: '200', v: x }; }); },
        dire: function (q) { const d = heures(q.x).plus(heures(q.y)); return ['Durée = distance ÷ vitesse. Aller : 100 ÷ ' + q.x + ' = ' + T(heures(q.x)) + ' h ; retour : 100 ÷ ' + q.y + ' = ' + T(heures(q.y)) + ' h.', 'Durée totale : ' + T(heures(q.x)) + ' + ' + T(heures(q.y)) + ' = ' + d.texte() + ' h. Longueur : 100 + 100 = 200 km.', 'Vitesse moyenne : 200 ÷ ' + d.texte() + signe(q) + ', donc ' + (/≈/.test(signe(q)) ? 'environ ' : '') + h(q).texte() + ' km/h.']; } },
      V.nombre({ tirer: serie, valeur: h, pieges: function (q) { return V.approches(2 * xy(q), q.x + q.y, 0); },
        texte: function (q) { return ['Cette moyenne sur l’ensemble du trajet n’est pas la moyenne arithmétique des deux nombres ' + q.x + ' et ' + q.y + '. Elle est appelée la moyenne harmonique de ces deux nombres.', ['On montre que la moyenne harmonique de deux nombres ', i('x'), ' et ', i('y'), ' est ', MEP.fraction(MEP.html('span', {}, ['2', i('xy')]), MEP.html('span', {}, [i('x'), ' + ', i('y')])), '.'], 'Applique cette formule avec les nombres ' + q.x + ' et ' + q.y + '. Arrondis à l’unité si nécessaire.', 'Réponse : {reponse}']; },
        dire: function (q) { return [[MEP.fraction('2 × ' + q.x + ' × ' + q.y, q.x + ' + ' + q.y), ' = ', MEP.fraction(T(2 * xy(q)), String(q.x + q.y)), signe(q) + '. C’est la vitesse moyenne trouvée à la question précédente.']]; } }),
      { tirer: serie, texte: function (q) { return ['Imaginons maintenant que ' + q.x + ' et ' + q.y + ' sont les dimensions d’un rectangle, en cm. On cherche une valeur (moyenne) qui serait le côté d’un carré de même aire que ce rectangle. Complète les calculs suivants.', 'Aire du rectangle : {r} cm²',
          ['La moyenne arithmétique des nombres ' + q.x + ' et ' + q.y + ' est ', i('a'), ' = (' + q.x + ' + ' + q.y + ') ÷ 2 = ' + T(a(q)) + '.'], 'Aire d’un carré de côté ' + T(a(q)) + ' cm : {a} cm²',
          ['La moyenne harmonique des nombres ' + q.x + ' et ' + q.y + ' est ', i('h'), ' = (2 × ' + q.x + ' × ' + q.y + ') ÷ (' + q.x + ' + ' + q.y + ')' + signe(q) + '.'], 'Aire d’un carré de côté ' + T(h(q)) + ' cm : {h} cm²']; },
        reponses: function (q) { return { r: [xy(q), 'Aire du rectangle'], a: [carre(a(q)), 'Aire du premier carré'], h: [carre(h(q)), 'Aire du deuxième carré'] }; },
        dire: function (q) { return ['Rectangle : ' + q.x + ' × ' + q.y + ' = ' + T(xy(q)) + ' cm².', 'Premier carré : ' + T(a(q)) + ' × ' + T(a(q)) + ' = ' + T(carre(a(q))) + ' cm².', 'Deuxième carré : ' + T(h(q)) + ' × ' + T(h(q)) + ' = ' + T(carre(h(q))) + ' cm².', 'Aucun des deux carrés n’a la même aire que le rectangle.']; } },
      { tirer: serie, texte: function (q) { const e = racine(q, 1).exacte; return ['Ni la moyenne arithmétique, ni la moyenne harmonique des nombres ' + q.x + ' et ' + q.y + ' ne conviennent pour le côté d’un carré « moyen » qui aurait la même aire qu’un rectangle de largeur ' + q.x + ' cm et de longueur ' + q.y + ' cm.', ['On note ', i('c'), ' le côté de ce carré « moyen », en cm.'],
          [ 'On doit avoir ', i('c'), '² = {r}, donc ', i('c'), (e ? ' = ' : ' ≈ ') + '{c} cm' + (e ? '.' : ' (arrondir au dixième).')]]; },
        reponses: function (q) { return { r: [xy(q), 'c au carré'], c: [racine(q, 1).arrondie, 'Côté c'] }; },
        pieges: function (q) { const x = racine(q, 1), u = racine(q, 0).arrondie, l = [], s = MEP.saisi(xy(q)); [[x.defaut, 'defaut'], [x.exces, 'exces'], [u, 'unite']].forEach(function (p) { if (!p[0].egale(x.arrondie)) l.push([{ r: s, c: MEP.saisi(p[0]) }, p[1]]); }); return l; },
        dire: function (q) { const x = racine(q, 1); return [['Le carré a la même aire que le rectangle : ', i('c'), '² = ' + q.x + ' × ' + q.y + ' = ' + T(xy(q)) + '.'], [i('c'), ' = √(' + q.x + ' × ' + q.y + ')' + (x.exacte ? ' = ' : ' ≈ ') + x.arrondie.texte() + '. Avec la calculatrice, on utilise la touche √.'], 'Ce nombre est appelé la moyenne géométrique de ' + q.x + ' et ' + q.y + '.']; } }
    ];
  };

  const exo = {
    id: '4N7s4ex2',
    titre: 'D’autres moyennes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut aussi répondre à la dernière question !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', defaut: 'Tu as donné la valeur approchée par défaut !', exces: 'Tu as donné la valeur approchée par excès !', unite: 'Tu as donné la valeur arrondie à l’unité !', dixieme: 'Tu as donné la valeur arrondie à 0,1 près !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    preparer: function (alea) { return { x: alea.un([20, 25]), y: alea.un([50, 80]) }; },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      const i = function (t) { return MEP.html('em', {}, t); };
      zone.append(p('Exemple : un cycliste monte une côte de 20 km à 20 km/h, puis la redescend à 40 km/h.'), V.liste(['Montée : 20 ÷ 20 = 1 h. Descente : 20 ÷ 40 = 0,5 h. Durée totale : 1,5 h.', 'Longueur du trajet : 2 × 20 = 40 km.', 'Vitesse moyenne = distance totale ÷ durée totale = 40 ÷ 1,5 ≈ 27 km/h.', 'La moyenne arithmétique des vitesses est (20 + 40) ÷ 2 = 30 : ce n’est pas la vitesse moyenne.']),
        p(['Moyenne harmonique de ', i('x'), ' et ', i('y'), ' : ', MEP.fraction(MEP.html('span', {}, ['2', i('xy')]), MEP.html('span', {}, [i('x'), ' + ', i('y')])), '. Pour 20 et 40 : ', MEP.fraction('2 × 20 × 40', '20 + 40'), ' = ', MEP.fraction('1 600', '60'), ' ≈ 27.']),
        p('Un rectangle de 20 cm sur 40 cm a pour aire 800 cm². Le côté du carré de même aire est le nombre dont le carré est 800 : c’est √800 ≈ 28,3 cm (touche √ de la calculatrice).'));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
